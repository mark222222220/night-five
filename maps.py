"""Unpack or replace the 2K browser ground maps without recompressing them."""
import base64, json, sys
from pathlib import Path
source = Path('scan.js')
text = source.read_text()
maps, end = json.JSONDecoder().raw_decode(text, text.index('{'))
target = Path('maps')
if sys.argv[1:] == ['unpack']:
    target.mkdir(exist_ok=True)
    for name, url in maps.items():
        (target / (name + '.jpg')).write_bytes(base64.b64decode(url.split(',',1)[1]))
elif sys.argv[1:] == ['pack']:
    for name in maps:
        data = (target / (name + '.jpg')).read_bytes()
        if data[:2] != b'\xff\xd8':
            raise ValueError('JPEG required: ' + name)
        maps[name] = 'data:image/jpeg;base64,' + base64.b64encode(data).decode()
    source.write_text(text[:text.index('{')] + json.dumps(maps) + text[end:])
else:
    raise SystemExit('python3 maps.py unpack | python3 maps.py pack')
