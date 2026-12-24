"""Generate a standalone engine and a versioned Pages asset manifest."""
import hashlib, json, subprocess, tempfile, shutil
from pathlib import Path
import sys
if '--mips' in sys.argv or not Path('packs').exists():
 for part in Path('packs').glob('*.bin'):part.unlink()
 subprocess.run(['node','compact.mjs'],check=True)
sources={
 'scan':'scan','birch':'bark','scans3':'skins rooms','frond':'branch','townTextures':'images',
 'townLabels':'default:labels plates','reflections':'default:reflections','townMesh':'default:town',
 'winterdata':'parts payload','cabin-data':'default:cabin','hands-data':'default:hands',
 'recordings':'samples','e34Maps':'maps','e34Mesh':'model','fresh-data':'default:designs','vaz':'default:vaz','w140':'default:w140'
}
garage=['vaz','w140','samara','m5','w123','gullwing','niva']
sources.update({name:'default:'+name for name in garage})
with tempfile.TemporaryDirectory(dir='.') as tmp:
 stage=Path(tmp)
 for p in Path('.').glob('*.js'):
  if p.stem in ('pack','drive'):continue
  if p.stem in sources:
   text=''
   for k in sources[p.stem].split():
    if ':' in k:text+='export default globalThis.__data.'+k.split(':')[1]+';'
    else:text+='export const '+k+'=globalThis.__data.'+k+';'
   (stage/p.name).write_text(text)
  else:shutil.copy(p,stage/p.name)
 subprocess.run(['esbuild',str(stage/'main.js'),'--define:QA=false','--minify','--bundle','--format=esm',
                '--legal-comments=inline','--outfile=drive.js'],check=True)
 loader=subprocess.check_output(['esbuild','loader.mjs','--bundle','--minify','--format=esm'],text=True)
with Path('drive.js').open('a') as f:
 f.write('\n/*\n'+Path('FONT-LICENSE.txt').read_text()+'\n'+Path('THREE-LICENSE.txt').read_text()+'\n'+Path('FFLATE-LICENSE.txt').read_text()+'\n*/\n')
def entry(name):
 p=Path(name)
 return [str(p),p.stat().st_size,hashlib.sha256(p.read_bytes()).hexdigest()[:14]]
shared=[entry(n+'.js') for n in ('e34Mesh','fresh-data') if n in sources]+[entry('drive.js')]
full=[entry(k+'.js') for k in sources if k not in ('scan','birch','scans3','e34Mesh','fresh-data',*garage)]
small=[entry(p) for p in sorted(Path('packs').glob('*.bin')) if not p.name.startswith('detail-')]
detail=[entry(p) for p in sorted(Path('packs').glob('detail-*.bin'))]
assert detail,'Rebuild the texture packs using --mips'
mip=[row for row in small if 'surfaces' in row[0]]
high=[entry(p) for p in [*sorted(Path('.').glob('scan-*.js')),*sorted(Path('.').glob('skins-*.js')),Path('birch.js')]]
manifest=dict(garage=[entry(n+".js") for n in garage],common=shared,desktop=full+detail,mobile=small,hd=full+mip+high,
 names={k+'.js':v.split(':')[-1].split()[0] for k,v in sources.items() if ':' in v})
html=Path('page.html').read_text()
style="""<link rel="icon" href="lights.svg" type="image/svg+xml">
<style>
#boot{background:linear-gradient(180deg,#07101b91,#06090df2),url(./winter.jpg) center/cover;padding:24px;z-index:6}
#boot .intro{color:#fff;font-size:clamp(28px,5vw,58px);letter-spacing:-.04em;font-weight:750;line-height:1.04}
#boot .edition{color:#ffb174;font:600 12px Menlo,monospace;letter-spacing:.15em;margin-bottom:16px}
#boot small{width:min(360px,75vw);height:3px;margin:26px auto 10px;background:#ffffff33;border-radius:4px}
#boot small:before{animation:none;width:var(--complete,0%);transition:width .22s}
#boot b{font:500 14px Menlo,monospace;letter-spacing:.03em;color:#ffe1c1;text-shadow:none;margin:0 auto 28px}
#boot button{margin:0 auto 16px}
</style>"""
html=html.replace('</head>',style+'</head>').replace('<b>12:17</b><small></small>','''<div class="edition">ЗИМНИЙ СЕЗОН　/　4.3</div><div class="intro">Ночная пятёрка</div><small></small><b role="status">Загрузка · 0%</b><button hidden id="retry">Повторить загрузку</button>''')
script='<script type="module">'+loader.replace("GAME_FILES",json.dumps(manifest))+'</script>'
assert 'GAME_FILES' in loader
html=html.replace('</head>','<style>#boot b{max-width:90vw;line-height:1.55}#boot #retry{padding:10px 24px}#boot [data-compact]{font-size:13px}</style></head>')
Path('index.html').write_text(html.replace('<script>/*APP*/</script>',script))
for mode in ['desktop','mobile']:print(mode,sum(row[1] for row in shared+manifest[mode]))
