"""Favicon set for one site from its existing art (D120).

Writes favicon.ico (16/32/48), icon-192.png, icon-512.png and site.webmanifest
into <public dir>. apple-touch-icon.png is left as it is.

usage: python3 build_favicons.py <public dir> <badge.png> <ico source.png> "<name>" "<short>" <theme hex> <bg hex>
"""
import json, os, sys
from PIL import Image

pub, badge, ico_src, name, short, theme, bg = sys.argv[1:8]
art = Image.open(badge).convert('RGBA')
small = Image.open(ico_src).convert('RGBA')
small.resize((48, 48), Image.LANCZOS).save(os.path.join(pub, 'favicon.ico'), sizes=[(16, 16), (32, 32), (48, 48)])
for s in (192, 512):
    art.resize((s, s), Image.LANCZOS).save(os.path.join(pub, f'icon-{s}.png'), optimize=True)
manifest = {
    'name': name, 'short_name': short, 'start_url': '/', 'display': 'browser',
    'theme_color': theme, 'background_color': bg,
    'icons': [{'src': f'/icon-{s}.png', 'sizes': f'{s}x{s}', 'type': 'image/png'} for s in (192, 512)],
}
open(os.path.join(pub, 'site.webmanifest'), 'w').write(json.dumps(manifest, indent=2) + '\n')
print(pub, 'done')
