"""Build BIMI SVG Tiny PS logos from each brand's existing badge art (D120).

Traces a posterized copy of the badge with vtracer, then wraps the paths in an
SVG Tiny PS document (square, solid background, <title>, no raster, no x/y on
the root). Raises filter_speckle until the file is 32 KB or less.

usage: python3 build_bimi.py <src.png> <out.svg> "<Title>" <mode>
  mode "q12": posterize to 12 colors first (clean flat art, e.g. Lantern Learn).
  mode "n5,8": no posterizing; vtracer color_precision 5, layer_difference 8
               (keeps faces in small painted art, e.g. Rocket & Raven).
"""
import os, re, sys, tempfile
import vtracer
from PIL import Image, ImageEnhance, ImageFilter

src, out, title, mode = sys.argv[1:5]
RES, PAD = int(os.environ.get('BIMI_RES', 256)), 0.92
LIMIT = 32 * 1024

im = Image.open(src).convert('RGB').resize((RES, RES), Image.LANCZOS)
if mode.startswith('q'):
    im = im.filter(ImageFilter.MedianFilter(3))
    im = im.quantize(colors=int(mode[1:]), method=Image.Quantize.FASTOCTREE, kmeans=3).convert('RGB')
    cp, ld = 8, 1
else:
    im = ImageEnhance.Contrast(im).enhance(1.15).filter(ImageFilter.MedianFilter(3))
    cp, ld = map(int, mode[1:].split(','))
bg = '#%02x%02x%02x' % im.getpixel((1, 1))
tmp = tempfile.mkdtemp()
q = os.path.join(tmp, 'q.png'); im.save(q)

def minify(d):
    d = re.sub(r'\s*([MLCQZ])\s*', r'\1', d.strip())
    return re.sub(r'\s+', ' ', d)

for speckle in range(8, 40, 2):
    raw = os.path.join(tmp, 'raw.svg')
    vtracer.convert_image_to_svg_py(q, raw, colormode='color', hierarchical='stacked', mode='spline',
        filter_speckle=speckle, color_precision=cp, layer_difference=ld, corner_threshold=60,
        length_threshold=5, splice_threshold=45, path_precision=0)
    paths = []
    for m in re.finditer(r'<path d="([^"]+)" fill="(#[0-9A-Fa-f]{6})" transform="translate\((-?[\d.]+),(-?[\d.]+)\)"/>', open(raw).read()):
        d, fill, x, y = m.groups()
        x, y = (f'{float(v):.1f}'.rstrip('0').rstrip('.') for v in (x, y))
        t = '' if (x, y) == ('0', '0') else f' transform="translate({x} {y})"'
        paths.append(f'<path d="{minify(d)}" fill="{fill.lower()}"{t}/>')
    off = RES * (1 - PAD) / 2
    svg = (f'<svg version="1.2" baseProfile="tiny-ps" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {RES} {RES}">'
           f'<title>{title}</title><rect width="{RES}" height="{RES}" fill="{bg}"/>'
           f'<g transform="translate({off:g} {off:g}) scale({PAD})">' + ''.join(paths) + '</g></svg>\n')
    assert len(paths) == open(raw).read().count('<path'), 'unparsed paths'
    if len(svg.encode()) <= LIMIT:
        break
open(out, 'w').write(svg)
print(out, len(svg.encode()), 'bytes, speckle', speckle, 'paths', len(paths), 'bg', bg)
