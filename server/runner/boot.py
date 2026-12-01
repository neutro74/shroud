# Starts a person's Python program inside the sandbox. matplotlib's show() saves each figure and tells the
# server through stderr, which sends it to the page as an image.
import os, sys, runpy, atexit, importlib.abc, importlib.util

os.environ.setdefault('MPLBACKEND', 'Agg')
OUT = '/work/.out'
_count = [0]


def _show(*args, **kwargs):
    import matplotlib.pyplot as plt
    os.makedirs(OUT, exist_ok=True)
    for num in plt.get_fignums():
        _count[0] += 1
        path = f'{OUT}/{_count[0]}.png'
        plt.figure(num).savefig(path, dpi=110, bbox_inches='tight')
        sys.stdout.flush()
        sys.stderr.write(f'\x1b]shroud-img;{path}\x07')
        sys.stderr.flush()
    plt.close('all')


class _PyplotHook(importlib.abc.MetaPathFinder):
    def find_spec(self, name, path, target=None):
        if name != 'matplotlib.pyplot':
            return None
        sys.meta_path.remove(self)
        spec = importlib.util.find_spec(name)
        run = spec.loader.exec_module

        def exec_module(module):
            run(module)
            module.show = _show
            atexit.register(lambda: module.get_fignums() and _show())

        spec.loader.exec_module = exec_module
        return spec


sys.meta_path.insert(0, _PyplotHook())
sys.argv = ['main.py']
sys.path.insert(0, '/work')
try:
    runpy.run_path('/work/main.py', run_name='__main__')
except SystemExit:
    raise
except BaseException as e:
    # Tracebacks show the person's own code, not this starter.
    import traceback
    tb = e.__traceback__
    while tb and not tb.tb_frame.f_code.co_filename.startswith('/work/'):
        tb = tb.tb_next
    sys.stdout.flush()
    sys.stderr.write(''.join(traceback.format_exception(type(e), e, tb)))
    sys.exit(1)
