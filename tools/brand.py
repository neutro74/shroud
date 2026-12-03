# Makes Veil's brand files in brand/: the mark, app tiles, wordmark and lockups (in white and black), banners, and
# animated versions. Text is drawn as outlines from Geist, so the files look right without the font installed.
# Run: python3 tools/brand.py   (then node tools/brand-png.mjs for the PNG renders)
import math, os, random
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

ROOT = os.path.join(os.path.dirname(__file__), '..')
OUT = os.path.join(ROOT, 'brand')
FONT = os.path.join(ROOT, 'node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2')
BODY = 'M16 3.5C21.25 3.5 25 7.9 25 13.4V22.5C25 24.6 25.4 26.4 26.2 28.2C24.4 29.3 22 28.6 20.8 26.6C19.6 28.4 18 29.2 16 29.2C14 29.2 12.4 28.4 11.2 26.6C10 28.6 7.6 29.3 5.8 28.2C6.6 26.4 7 24.6 7 22.5V13.4C7 7.9 10.75 3.5 16 3.5Z'
EYES = 'M10.8 14.4A1.7 2.3 0 1 0 14.2 14.4A1.7 2.3 0 1 0 10.8 14.4ZM17.8 14.4A1.7 2.3 0 1 0 21.2 14.4A1.7 2.3 0 1 0 17.8 14.4Z'
INK, PAPER = '#f4f4f5', '#0b0b0c'

_fonts = {}
def font(weight):
    if weight not in _fonts:
        f = TTFont(FONT)
        _fonts[weight] = instantiateVariableFont(f, {'wght': weight})
    return _fonts[weight]

def text_path(s, size, weight=700, tracking=-0.03):
    """The text as one SVG path, its baseline at y=0, starting at x=0. Returns (d, width, cap height)."""
    f = font(weight)
    upm = f['head'].unitsPerEm
    cmap = f.getBestCmap()
    gs = f.getGlyphSet()
    k = size / upm
    pen = SVGPathPen(gs)
    x = 0
    for ch in s:
        g = cmap.get(ord(ch))
        if g is None:
            continue
        gs[g].draw(TransformPen(pen, (k, 0, 0, -k, x, 0)))
        x += gs[g].width * k + tracking * size
    x -= tracking * size
    cap = f['OS/2'].sCapHeight * k
    return pen.getCommands(), x, cap

def svg(w, h, body, defs='', style=''):
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}">{"<defs>" + defs + "</defs>" if defs else ""}{"<style>" + style + "</style>" if style else ""}{body}</svg>\n'

def mark(color, x=0, y=0, s=1, cls=''):
    return f'<g transform="translate({x} {y}) scale({s})"{f" class=\"{cls}\"" if cls else ""}><path d="{BODY}{EYES}" fill-rule="evenodd" fill="{color}"/></g>'

def write(name, content):
    with open(os.path.join(OUT, name), 'w') as f:
        f.write(content)
    print('wrote', name)

os.makedirs(OUT, exist_ok=True)

# The mark alone.
for name, c in (('mark-white.svg', INK), ('mark-black.svg', PAPER)):
    write(name, svg(32, 32, mark(c)))

# App tiles: the mark in a rounded square, dark and light.
def tile(bg_from, bg_to, fg, edge):
    defs = f'<linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{bg_from}"/><stop offset="1" stop-color="{bg_to}"/></linearGradient>'
    body = f'<rect width="512" height="512" rx="116" fill="url(#g)"/><rect x="1" y="1" width="510" height="510" rx="115" fill="none" stroke="{edge}" stroke-width="2"/>' + mark(fg, 96, 92, 10)
    return svg(512, 512, body, defs)
write('tile-dark.svg', tile('#232326', '#0b0b0c', INK, 'rgba(255,255,255,0.08)'))
write('tile-light.svg', tile('#ffffff', '#e7e7ea', PAPER, 'rgba(0,0,0,0.06)'))

# Wordmark and lockups.
WD, WW, WCAP = text_path('Veil', 100, 700)
for name, c in (('wordmark-white.svg', INK), ('wordmark-black.svg', PAPER)):
    write(name, svg(math.ceil(WW) + 4, 100, f'<path d="{WD}" fill="{c}" transform="translate(2 86)"/>'))

def lockup(c, size=100):
    m = size * 1.16
    gap = size * 0.28
    w = m + gap + WW * size / 100
    body = mark(c, 0, (size - m) / 2 - size * 0.02, m / 32) + f'<path d="{WD}" fill="{c}" transform="translate({m + gap} {size * 0.86}) scale({size / 100})"/>'
    return math.ceil(w) + 2, size, body
for name, c in (('lockup-white.svg', INK), ('lockup-black.svg', PAPER)):
    w, h, body = lockup(c)
    write(name, svg(w, h, body))

def stacked(c):
    m = 150
    w = max(m, WW) + 20
    body = mark(c, (w - m) / 2, 0, m / 32) + f'<path d="{WD}" fill="{c}" transform="translate({(w - WW) / 2} {m + 100})"/>'
    return svg(math.ceil(w), m + 120, body)
write('lockup-stacked-white.svg', stacked(INK))
write('lockup-stacked-black.svg', stacked(PAPER))

# Banners: the lockup over Veil's default background, Waves: stacked bands of slow rolling waves.
TAG = 'A private browser and desktop that lives in a tab.'
TD, TW, _ = text_path(TAG, 30, 420, -0.005)

def mix(a, b, t):
    A = [int(a[i:i + 2], 16) for i in (1, 3, 5)]
    B = [int(b[i:i + 2], 16) for i in (1, 3, 5)]
    return '#' + ''.join(f'{round(x + (y - x) * t):02x}' for x, y in zip(A, B))

# The dark theme's colours, as the app's Waves uses them.
SKY = ('#0a0a0a', '#111111')
LAYERS = [mix('#111111', '#ededed', k) for k in (0.04, 0.07, 0.1, 0.135, 0.17)]

LOOP = 12  # seconds: the animated banner repeats exactly after this

def bands(seed):
    # Each band is a few sines that repeat across the width; each sine moves a whole number of its own wavelengths
    # every LOOP seconds, so the waves change shape as they roll and still come back to where they started.
    rnd = random.Random(seed)
    n = len(LAYERS)
    out = []
    for i in range(n):
        k = i / (n - 1)
        way = 1 if i % 2 else -1
        terms = [(c, rnd.uniform(0, 2 * math.pi), wt, way * (1 if j % 2 == 0 else 2)) for j, (c, wt) in enumerate(((2, 1.0), (3, 0.6), (4, 0.35), (6, 0.15)))]
        out.append((0.56 + k * 0.34, 0.05 + k * 0.035, terms))
    return out

def wave_path(w, h, band, t=0.0, pts=96):
    base, amp, terms = band
    norm = sum(x[2] for x in terms)
    f = lambda x: sum(wt * math.sin(2 * math.pi * (c * x / w - n * t / LOOP) + ph) for c, ph, wt, n in terms) / norm
    step = w / pts
    xy = [(i * step, h * (base + f(i * step) * amp)) for i in range(pts + 1)]
    return f'M0 {h}L' + 'L'.join(f'{x:.1f} {y:.1f}' for x, y in xy) + f'L{w} {h}Z'

def waves(w, h, seed, animate=False, t=0.0):
    out = ''
    for band, col in zip(bands(seed), LAYERS):
        if animate:
            # The same loop as the GIF, as SMIL so it plays inside an <img> too (GitHub's README included).
            frames = ';'.join(wave_path(w, h, band, LOOP * j / 48, 72) for j in range(49))
            out += f'<path d="{wave_path(w, h, band, 0, 72)}" fill="{col}"><animate attributeName="d" dur="{LOOP}s" repeatCount="indefinite" values="{frames}"/></path>'
        else:
            out += f'<path d="{wave_path(w, h, band, t)}" fill="{col}"/>'
    return out

def banner(w, h, animate=False, seed=7, t=None):
    defs = f'<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{SKY[0]}"/><stop offset="1" stop-color="{SKY[1]}"/></linearGradient>'
    size = h * 0.2
    lw, lh, lbody = lockup(INK, size)
    lx, ly = (w - lw) / 2, h * 0.2
    tscale = h / 640
    tx, ty = (w - TW * tscale) / 2, ly + lh + h * 0.1
    style = ''
    if animate:
        style = '.lk{animation:fl 6s ease-in-out infinite}@keyframes fl{50%{transform:translateY(-6px)}}'
    # A single frame of the animation (for the GIF): the waves at time t, and the lockup where its float has it.
    lift = 0 if t is None else -3 * (1 - math.cos(2 * math.pi * t / 6))
    body = (f'<rect width="{w}" height="{h}" fill="url(#sky)"/>' + waves(w, h, seed, animate, t or 0.0)
            + f'<g class="lk"><g transform="translate({lx:.1f} {ly + lift:.1f})">{lbody}</g></g>'
            + f'<path d="{TD}" fill="#a1a1aa" transform="translate({tx:.1f} {ty:.1f}) scale({tscale})"/>')
    return svg(w, h, body, defs, style)
write('banner.svg', banner(1280, 640))
write('banner-wide.svg', banner(1600, 400, seed=11))
write('banner-animated.svg', banner(1280, 640, animate=True))
FRAMES = os.path.join(os.path.dirname(OUT), 'build', 'banner-frames')
os.makedirs(FRAMES, exist_ok=True)
for j in range(LOOP * 15):
    with open(os.path.join(FRAMES, f'f{j:03d}.svg'), 'w') as fh:
        fh.write(banner(1280, 640, seed=7, t=j / 15))

# The mark, animated: it floats, sways a little at the hem, and its eye-slit blinks now and then.
anim_style = ('.f{animation:float 4s ease-in-out infinite}@keyframes float{50%{transform:translateY(-1.6px)}}'
              '.e{animation:blink 4s ease-in-out infinite;transform-origin:16px 14.4px;transform-box:view-box}'
              '@keyframes blink{0%,58%,66%,100%{transform:scaleY(1)}62%{transform:scaleY(.1)}}')
def animated_mark(c):
    body = (f'<mask id="m"><g class="f"><path d="{BODY}" fill="#fff"/><path class="e" d="{EYES}" fill="#000"/></g></mask>'
            f'<g transform="translate(0 2) scale(1.875)"><rect width="32" height="32" fill="{c}" mask="url(#m)"/></g>')
    return svg(64, 64, body, '', anim_style)
write('mark-animated-white.svg', animated_mark(INK))
write('mark-animated-black.svg', animated_mark(PAPER))

# How Veil works, as a picture for the README: your browser, the Veil server, the web, and what each one sees.
def card(x, y, w, h, icon, title, lines):
    out = f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="22" fill="#151518" stroke="#2a2a2f" stroke-width="1.5"/>'
    out += icon(x + 28, y + 30)
    d, tw, _ = text_path(title, 26, 650, -0.01)
    out += f'<path d="{d}" fill="{INK}" transform="translate({x + 28} {y + 112})"/>'
    for k, line in enumerate(lines):
        d, _, _ = text_path(line, 17, 420, 0)
        out += f'<path d="{d}" fill="#a1a1aa" transform="translate({x + 28} {y + 146 + k * 26})"/>'
    return out

def arrow(x1, x2, y, label):
    out = f'<line x1="{x1}" y1="{y}" x2="{x2 - 10}" y2="{y}" stroke="#52525b" stroke-width="2" stroke-dasharray="1 7" stroke-linecap="round"/>'
    out += f'<path d="M{x2 - 12} {y - 7} L{x2} {y} L{x2 - 12} {y + 7}" fill="none" stroke="#71717a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
    d, lw, _ = text_path(label, 15, 520, 0)
    return out + f'<path d="{d}" fill="#a1a1aa" transform="translate({(x1 + x2) / 2 - lw / 2:.1f} {y - 16})"/>'

ICON_VEIL = lambda x, y: f'<rect x="{x}" y="{y}" width="48" height="48" rx="13" fill="#232327"/>' + mark(INK, x + 8, y + 7, 1.0)
ICON_SERVER = lambda x, y: (f'<rect x="{x}" y="{y}" width="48" height="48" rx="13" fill="#232327"/>'
                           + ''.join(f'<rect x="{x + 11}" y="{y + 11 + k * 10}" width="26" height="7" rx="2" fill="none" stroke="{INK}" stroke-width="1.8"/><circle cx="{x + 32}" cy="{y + 14.5 + k * 10}" r="1.3" fill="{INK}"/>' for k in range(3)))
ICON_WEB = lambda x, y: (f'<rect x="{x}" y="{y}" width="48" height="48" rx="13" fill="#232327"/>'
                        f'<g fill="none" stroke="{INK}" stroke-width="1.8"><circle cx="{x + 24}" cy="{y + 24}" r="12"/><ellipse cx="{x + 24}" cy="{y + 24}" rx="5" ry="12"/><path d="M{x + 12} {y + 24}H{x + 36}"/></g>')

def diagram():
    W, H = 1280, 330
    cw, chh, y = 330, 210, 40
    xs = [40, 475, 910]
    body = f'<rect width="{W}" height="{H}" rx="28" fill="#0b0b0c"/>'
    body += card(xs[0], y, cw, chh, ICON_VEIL, 'Your browser', ['Veil runs here, and so does', 'the encryption for every site.'])
    body += card(xs[1], y, cw, chh, ICON_SERVER, 'Veil server', ['Relays traffic it can\'t read, and', 'keeps accounts, chat and sync.'])
    body += card(xs[2], y, cw, chh, ICON_WEB, 'The web', ['Sites see the server,', 'never your network.'])
    body += arrow(xs[0] + cw + 12, xs[1] - 12, y + chh / 2, 'Encrypted')
    body += arrow(xs[1] + cw + 12, xs[2] - 12, y + chh / 2, 'Encrypted')
    d, lw, _ = text_path('The server only moves encrypted traffic and sees which sites you reach, not what is on them.', 17, 420, 0)
    body += f'<path d="{d}" fill="#71717a" transform="translate({(W - lw) / 2:.1f} {H - 34})"/>'
    return svg(W, H, body)
write('how-it-works.svg', diagram())
