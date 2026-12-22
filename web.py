"""Generate the GitHub Pages build. Large modules are shared with the offline build."""
import json, subprocess, re
from pathlib import Path
files=sorted(p.name for p in Path('.').glob('*.js') if p.stat().st_size>500000 and p.name not in {'pack.js','drive.js'})
subprocess.run(['esbuild','main.js','--define:QA=false','--minify','--bundle','--format=esm',
                '--legal-comments=inline','--outfile=drive.js']+['--external:./'+f for f in files],check=True)
app=Path('drive.js')
assert app.stat().st_size<2000000
with app.open('a') as f:
 f.write('\n/*\n'+Path('THREE-LICENSE.txt').read_text()+'\n'+Path('FFLATE-LICENSE.txt').read_text()+'\n*/\n')
html=Path('page.html').read_text()
manifest=[['./'+p,Path(p).stat().st_size] for p in files]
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
html=html.replace('</head>',style+'</head>').replace('<b>12:17</b><small></small>','''<div class="edition">BMW E34　/　3.6</div><div class="intro">Ночная пятёрка</div><small></small><b role="status">Загрузка · 0%</b><button hidden id="retry">Повторить загрузку</button>''')
script="""<script type="module">
const queue=MANIFEST, total=queue.reduce((sum,p)=>sum+p[1],0);
const screen=document.querySelector('#boot'), status=screen.querySelector('b');
let loaded=0, failed=false;
async function load(){
 while(!failed && queue.length){
  const [url,size]=queue.shift();
  await import(url);
  if(failed)return;
  loaded+=size;
  const percent=Math.round(100*loaded/total);
  screen.style.setProperty('--complete',percent+'%');
  status.textContent=loaded===total?'Подготовка города…':'Загрузка · '+percent+'%';
 }
}
try {
 await Promise.all(Array.from({length:5},load));
 await import('./drive.js');
} catch(error){
 failed=true;
 status.textContent='Не удалось загрузить игру. Проверь соединение и обнови страницу.';
 const button=screen.querySelector('#retry');
 button.hidden=false;
 button.onclick=()=>location.reload();
 console.error(error);
}
</script>""".replace('MANIFEST',json.dumps(manifest))
Path('index.html').write_text(html.replace('<script>/*APP*/</script>',script))
print(len(files),'game modules,',sum(n for _,n in manifest),'bytes')
