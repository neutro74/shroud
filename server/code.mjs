// Runs people's code on the Pi: Python (with numpy, pandas, matplotlib, scipy, sympy…), JavaScript (Node), C
// and C++. Each run gets a bubblewrap sandbox with no network, a read-only system, its own empty folder and
// limits on CPU, memory, file size and time. Output streams to the page as live events; typed input goes to
// the program's stdin.
import { spawn, spawnSync } from 'node:child_process';
import { mkdirSync, writeFileSync, readFileSync, rmSync, existsSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomBytes } from 'node:crypto';
import { StringDecoder } from 'node:string_decoder';
import { DATA_DIR } from './store.mjs';
import { HttpError } from './accounts.mjs';
import { emit } from './live.mjs';

const RUN_DIR = join(DATA_DIR, 'run');
const BOOT = join(dirname(fileURLToPath(import.meta.url)), 'runner', 'boot.py');
const PY_ENV = process.env.CODE_PYTHON_ENV || '/opt/shroud-py';
const PYTHON = existsSync(join(PY_ENV, 'bin/python')) ? join(PY_ENV, 'bin/python') : '/usr/bin/python3';
const HAS_BWRAP = spawnSync('bwrap', ['--version']).status === 0;
const MAX_RUNS = 4;
const MAX_TIME = 180_000;
const MAX_OUTPUT = 2 * 1024 * 1024;
mkdirSync(RUN_DIR, { recursive: true, mode: 0o700 });

const fail = (status, message) => {
  throw new HttpError(status, message);
};

export const LANGS = {
  python: { file: 'main.py', run: [PYTHON, '-u', '/runner/boot.py'], mem: '1G' },
  javascript: { file: 'main.js', run: ['/usr/bin/node', '--max-old-space-size=384', 'main.js'], mem: '8G' },
  c: { file: 'main.c', build: ['/usr/bin/gcc', '-O2', '-Wall', '-o', 'main', 'main.c', '-lm'], run: ['./main'], mem: '1G' },
  cpp: { file: 'main.cpp', build: ['/usr/bin/g++', '-O2', '-Wall', '-std=c++20', '-o', 'main', 'main.cpp'], run: ['./main'], mem: '1G' },
};

const runs = new Map();

// The sandbox: only /usr, the Python environment and the run's folder are visible; no network, no host
// processes; the program runs under prlimit.
function sandboxed(dir, argv, mem) {
  const limits = ['/usr/bin/prlimit', '--cpu=30', `--as=${mem === '8G' ? 8 * 1024 ** 3 : 1024 ** 3}`, '--fsize=52428800', '--nofile=256', '--'];
  if (!HAS_BWRAP) {
    if (process.env.CODE_UNSAFE !== '1') fail(503, 'Running code needs bubblewrap on the server.');
    return { cmd: argv[0], args: argv.slice(1), cwd: dir };
  }
  const args = [
    '--unshare-all', '--die-with-parent', '--new-session',
    '--ro-bind', '/usr', '/usr', '--symlink', 'usr/lib', '/lib', '--symlink', 'usr/bin', '/bin', '--symlink', 'usr/sbin', '/sbin',
    ...(existsSync('/usr/lib64') ? ['--symlink', 'usr/lib64', '/lib64'] : []),
    '--ro-bind-try', '/etc/alternatives', '/etc/alternatives', '--ro-bind-try', '/etc/fonts', '/etc/fonts', '--ro-bind-try', '/etc/ld.so.cache', '/etc/ld.so.cache',
    '--ro-bind-try', PY_ENV, PY_ENV, '--ro-bind', BOOT, '/runner/boot.py',
    '--proc', '/proc', '--dev', '/dev', '--tmpfs', '/tmp',
    '--bind', dir, '/work', '--chdir', '/work',
    '--clearenv', '--setenv', 'PATH', '/usr/bin:/bin', '--setenv', 'HOME', '/work', '--setenv', 'LANG', 'C.UTF-8',
    '--setenv', 'PYTHONDONTWRITEBYTECODE', '1', '--setenv', 'MPLCONFIGDIR', '/tmp', '--setenv', 'TERM', 'xterm-256color',
    '--setenv', 'FORCE_COLOR', '1', '--setenv', 'COLUMNS', '100',
    ...limits, ...argv,
  ];
  return { cmd: 'bwrap', args, cwd: dir };
}

function step(run, argv, mem, onStdout) {
  return new Promise((resolve) => {
    const s = sandboxed(run.dir, argv, mem);
    const child = spawn(s.cmd, s.args, { cwd: s.cwd, stdio: ['pipe', 'pipe', 'pipe'] });
    run.child = child;
    child.stdout.on('data', (b) => onStdout('out', b));
    child.stderr.on('data', (b) => onStdout('err', b));
    child.stdin.on('error', () => {});
    child.on('error', (e) => {
      onStdout('err', Buffer.from(`Could not start: ${e.message}\n`));
      resolve({ code: -1 });
    });
    child.on('close', (code, signal) => resolve({ code, signal }));
  });
}

function finish(run) {
  clearTimeout(run.timer);
  clearTimeout(run.flushTimer);
  flush(run);
  runs.delete(run.id);
  try {
    rmSync(run.dir, { recursive: true, force: true });
  } catch {}
}

function flush(run) {
  run.flushTimer = null;
  for (const s of ['out', 'err']) {
    if (!run.pending[s]) continue;
    emit([run.user], 'code', { id: run.id, s, d: run.pending[s] });
    run.pending[s] = '';
  }
}

// Text from the program, batched a few times a second. Image markers from boot.py become image events.
function output(run, stream, buf) {
  run.bytes += buf.length;
  if (run.bytes > MAX_OUTPUT) {
    if (!run.capped) {
      run.capped = true;
      run.pending.err += '\n[Output limit reached; the program was stopped.]\n';
      run.child?.kill('SIGKILL');
    }
    return;
  }
  let text = run.decoders[stream].write(buf);
  if (stream === 'err') {
    text = text.replace(/\x1b\]shroud-img;(\/work\/\.out\/\d+\.png)\x07/g, (_, path) => {
      flush(run);
      try {
        const file = join(run.dir, path.slice('/work/'.length));
        if (statSync(file).size < 3 * 1024 * 1024) emit([run.user], 'code', { id: run.id, s: 'img', d: readFileSync(file).toString('base64') });
      } catch {}
      return '';
    });
  }
  run.pending[stream] += text;
  if (!run.flushTimer) run.flushTimer = setTimeout(() => flush(run), 40);
}


async function execute(run, lang) {
  const t0 = Date.now();
  const on = (s, b) => output(run, s, b);
  if (lang.build) {
    emit([run.user], 'code', { id: run.id, s: 'status', d: 'Compiling…' });
    const b = await step(run, lang.build, '1G', on);
    if (b.code !== 0) {
      flush(run);
      emit([run.user], 'code', { id: run.id, s: 'exit', d: { code: b.code, ms: Date.now() - t0, compile: true } });
      return finish(run);
    }
  }
  emit([run.user], 'code', { id: run.id, s: 'status', d: 'Running' });
  const r = await step(run, lang.run, lang.mem, on);
  flush(run);
  emit([run.user], 'code', { id: run.id, s: 'exit', d: { code: r.code, signal: r.signal, ms: Date.now() - t0, timeout: run.timedOut } });
  finish(run);
}

const NAME = /^[A-Za-z0-9_][A-Za-z0-9_.-]{0,60}$/;

export const codeRoutes = {
  'GET /code/langs': () => ({ langs: Object.keys(LANGS), sandbox: HAS_BWRAP }),

  'POST /code/run': ({ user, body }) => {
    const lang = LANGS[body.lang];
    if (!lang) fail(400, 'Unknown language.');
    const code = typeof body.code === 'string' ? body.code : '';
    if (code.length > 500_000) fail(413, 'That program is too long.');
    for (const r of runs.values()) if (r.user === user.id) r.child?.kill('SIGKILL');
    if (runs.size >= MAX_RUNS) fail(429, 'The server is busy running other code. Try again in a moment.');
    const id = randomBytes(8).toString('hex');
    const dir = join(RUN_DIR, id);
    mkdirSync(join(dir, '.out'), { recursive: true });
    writeFileSync(join(dir, lang.file), code);
    // Extra files (modules, data) beside the main one.
    let size = code.length;
    for (const f of Array.isArray(body.files) ? body.files.slice(0, 20) : []) {
      if (!NAME.test(String(f?.name)) || f.name === lang.file || typeof f.content !== 'string') continue;
      size += f.content.length;
      if (size > 2_000_000) fail(413, 'Those files are too big.');
      writeFileSync(join(dir, f.name), f.content);
    }
    const run = { id, user: user.id, dir, child: null, pending: { out: '', err: '' }, bytes: 0, decoders: { out: new StringDecoder('utf8'), err: new StringDecoder('utf8') } };
    run.timer = setTimeout(() => {
      run.timedOut = true;
      run.child?.kill('SIGKILL');
    }, MAX_TIME);
    runs.set(id, run);
    execute(run, lang);
    return { id };
  },

  'POST /code/input': ({ user, body }) => {
    const run = runs.get(String(body.id));
    if (!run || run.user !== user.id || !run.child) return { gone: true };
    if (body.eof) run.child.stdin.end();
    else run.child.stdin.write(String(body.text ?? '').slice(0, 100_000) + '\n');
    return {};
  },

  'POST /code/stop': ({ user, body }) => {
    const run = runs.get(String(body.id));
    if (run && run.user === user.id) run.child?.kill('SIGKILL');
    return {};
  },
};
