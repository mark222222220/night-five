import * as T from 'three'
const clamp=(x,a,b)=>Math.max(a,Math.min(x,b))
const num=x=>Math.floor(x).toLocaleString('ru-RU')
const white='#f4fbff',ice='#6dffe4',amber='#ffb468',red='#ff5a47'
const bold='"Avenir Next Condensed","Arial Narrow","Helvetica Neue",Arial,sans-serif'
function type(g,str,x,y,size,color=white,align='center',italic=true){
 g.textAlign=align;g.fillStyle=color
 g.font=(italic?'italic ':'')+'900 '+size+'px '+bold
 g.fillText(str,x,y)
}
function rule(g,x,y,w,h,tint){
 g.fillStyle=tint;g.fillRect(x,y,w,h)
}
function arc(g,r,start,end,w,c){
 g.beginPath();g.strokeStyle=c;g.lineWidth=w;g.arc(0,0,r,start,end);g.stroke()
}
function drawDial(g,c,v,gear){
 const start=2.422,span=4.58,rev=clamp(c.rpm/7000,0,1),theta=start+span*rev
 const hot=rev>.845?red:ice
 g.save();g.translate(146,146)
 const shade=g.createRadialGradient(-15,-27,10,0,0,147)
 shade.addColorStop(0,'#1c3443bd');shade.addColorStop(.58,'#071522df');shade.addColorStop(.78,'#06101ada');shade.addColorStop(.93,'#09111a61');shade.addColorStop(1,'#0c182200')
 g.fillStyle=shade;g.fillRect(-146,-146,292,292)
 arc(g,121,start,start+span,2,'#d7f4ff96')
 arc(g,104,start,start+span,14,'#adc7da38')
 arc(g,104,start+span*.85,start+span,14,'#ff553858')
 g.shadowColor=hot;g.shadowBlur=10
 arc(g,104,start,theta,13,hot)
 g.shadowBlur=0
 for(let i=0;i<=70;i++){
  const t=start+span*i/70,long=i%10===0,mid=i%5===0
  arc(g,116,t-.006,t+.006,long?13:mid?9:4,i>=60?red:long?white:'#cfe6eeae')
  if(i<70)arc(g,104,t-.007,t+.007,16,'#071821ba')
  if(long)type(g,String(i/10),Math.cos(t)*86,Math.sin(t)*86+5,16,i>=60?'#ff9572':white)
 }
 g.save();g.rotate(theta)
 g.shadowBlur=9;g.shadowColor=hot
 rule(g,94,-1.7,36,3.4,white)
 g.restore()
 g.save();g.transform(.92,0,-.045,1,0,0)
 const digits=String(v).padStart(3,'0')
 for(let j=0;j<3;j++)type(g,digits[j],(j-1)*45,24,80,j<3-String(v).length?'#94afbf52':white)
 g.restore()
 type(g,'КМ/Ч',0,48,14,'#cfdee7','center',false)
 type(g,'×1000',0,-44,11,'#aac1cc','center',false)
 // The two arcs under the gear show throttle and brake pressure.
 arc(g,99,.92,2.22,5,'#abcad542')
 arc(g,99,2.22-.61*c.throttle,2.22,5,ice)
 arc(g,99,.92,.92+.61*Math.max(c.hand,c.brake),5,red)
 g.beginPath();g.moveTo(-26,65);g.lineTo(30,65);g.lineTo(22,99);g.lineTo(-34,99);g.closePath()
 g.fillStyle=hot;g.fill()
 type(g,String(gear),-2,92,28,'#08151e')
 g.restore()
}

function strip(g,v,gear,c){
 g.save();g.translate(34,215)
 const bg=g.createLinearGradient(0,0,229,0)
 bg.addColorStop(0,'#05141b00');bg.addColorStop(.33,'#071822cb');bg.addColorStop(1,'#040c16d9')
 rule(g,0,0,229,69,bg)
 type(g,v,110,45,48,white,'right')
 type(g,'КМ/Ч',119,42,15,'#ccdae3','left',false)
 g.save();g.transform(1,0,-.17,1,0,0)
 rule(g,182,12,39,35,ice)
 type(g,gear,202,39,26,'#091e2d')
 for(let i=0;i<35;i++)rule(g,31+i*5.45,54,4.2,5,i<c.rpm*.005?i>=30?red:ice:'#b2c4cd52')
 g.restore();g.restore()
}
function panel(g,d,time){
 const active=d.pot>0,done=d.result>0
 if(!active&&!done)return
 const hue=done&&d.busted?red:d.mult>=4?amber:ice
 const pct=active?d.left/1.5:d.result/2.2
 const growth=active?Math.min(1,d.time*8):Math.min(1,(2.21-d.result)*7)
 const pulse=active&&d.mult>1?Math.max(0,1-(d.time%1.6)*3.1):0
 g.save();g.globalAlpha=Math.min(1,pct*6,.35+growth)
 g.translate(230,77-(1-growth)*11);g.scale(.94+.06*growth+.085*pulse,.94+.06*growth+.085*pulse)
 const bg=g.createLinearGradient(-219,0,219,0)
 for(const [x,c] of [[0,'#00172100'],[.24,'#03141ebf'],[.49,'#061725eb'],[.77,'#051624c7'],[1,'#05162400']])bg.addColorStop(x,c)
 g.save();g.transform(1,0,-.225,1,0,0)
 rule(g,-219,-42,438,87,bg)
 rule(g,-169,42,338,3,'#b4d7de4d')
 const left=Math.round(169*pct)
 g.shadowBlur=8;g.shadowColor=hue
 rule(g,-left,41,left*2,4,hue);g.shadowBlur=0
 if(!done){
  for(let i=0;i<5;i++){
   const shift=(time*110+13*i)%56
   g.globalAlpha=(1-shift/56)*.78
   rule(g,146+shift,26-10*i,17,1.8,hue)
   rule(g,-155-shift,24-10*i,17,1.8,hue)
  }
 }
 g.globalAlpha=1
 const tag=done?(d.busted?'СЕРИЯ СОРВАНА':'СЕРИЯ ЗАЧТЕНА'):'ДРИФТ   /   '+Math.round(d.angle)+'°'
 rule(g,-85,-57,170,28,hue)
 for(let i=0;i<3;i++){
  rule(g,-96-8*i,-57,5,28,hue)
  rule(g,91+8*i,-57,5,28,hue)
 }
 g.restore()
 type(g,tag,9,-37,17,'#08141d')
 const n=num(active?d.pot:d.last),bonus=active?'×'+d.mult:d.busted?'': '+'+d.coins+' ₵'
 const font=n.length>6?48:64
 g.font='italic 900 '+font+'px '+bold
 const cnt=g.measureText(n).width
 g.font='italic 900 34px '+bold
 const w=bonus?g.measureText(bonus).width+14:0
 type(g,n,-w/2,24,font,white)
 type(g,bonus,cnt/2+6,21,34,active?hue:amber)
 g.restore()
}

export function instruments(s,c,opt,score){
 const hud=document.createElement('div')
 hud.id='telemetry';hud.style.cssText='position:fixed;inset:0;pointer-events:none;overflow:hidden'
 document.getElementById('game').after(hud)
 function canvas(w,h,css){
  const el=document.createElement('canvas'),g=el.getContext('2d')
  el.width=w*2;el.height=h*2;g.scale(2,2)
  el.style.cssText='position:absolute;height:auto;'+css
  hud.appendChild(el);return g
 }
 const dial=canvas(292,292,''),board=canvas(460,146,'')
 dial.canvas.className='rpm';board.canvas.className='combo'
 const balance=document.createElement('div');balance.id='balance';balance.innerHTML='<span></span><small></small>';hud.append(balance)
 let wallet=''
 const marks=c.wheels.map((_,i)=>{const el=document.createElement('div')
  el.className='wheelScore';el.dataset.tyre=i
  el.innerHTML='<i></i><b></b>'
  hud.appendChild(el)
  return {el,v:new T.Vector3(),idx:i}
 })
 let size='',lastA='',lastB=''
 return (cam,out,hidden,coins)=>{
  hud.hidden=s.paused||!opt.instruments||s.deck||hidden
  if(hud.hidden)return
  const w=innerWidth,h=innerHeight,unit=clamp(Math.min(w/1270,h/820),.68,1.3)
  const tag=w+'x'+h+out
  if(tag!==size){
   size=tag;hud.classList.toggle('interior',!out)
   hud.style.setProperty('--pin',clamp(unit,.74,1.2))
  }
  const v=Math.round(Math.hypot(c.speed,c.lateral)*3.6),gear=c.gear<0?'R':c.gear||'N'
  const a=[v,gear,out,c.rpm/40|0,c.throttle*50|0,c.brake*50|0,c.hand*50|0].join()
  if(a!==lastA){
    dial.clearRect(0,0,292,292)
    if(out)drawDial(dial,c,v,gear)
    else strip(dial,v,gear,c)
    lastA=a
  }
  const b=[out,coins,score.pot|0,score.mult,score.left*70|0,score.last,score.result*60|0,score.total,score.pot?Math.floor(s.time*45):0].join()
  if(b!==lastB){
    board.clearRect(0,0,460,146)
    panel(board,score,s.time)
    const value=coins+'|'+score.total
    if(wallet!==value){
     balance.firstChild.textContent=num(coins)
     balance.lastChild.textContent=score.total?num(score.total)+' очк.':''
     wallet=value
    }
    lastB=b
  }
  const show=out&&score.pot>0
  for(const p of marks){
   p.el.hidden=!show
   if(!show)continue
   const t=c.wheels[p.idx]
   p.v.set(t.x,.27+t.travel*.43,t.z).project(cam)
   p.x=(1+p.v.x)*w*.5;p.y=(1-p.v.y)*h*.5
   p.el.hidden=p.v.z>=1||p.v.z<0||p.x<0||p.x>w||p.y<0||p.y>h
  }
  if(!show)return
  for(const p of marks){
    if(p.el.hidden)continue
    const n=p.idx,other=marks[n^1],axle=marks[n^2]
    let dir=p.x>other.x?1:-1
    if(Math.abs(p.x-other.x)<72*unit)dir=p.x>axle.x?1:-1
    const close=Math.abs(p.x-other.x)<72*unit
    let rise=(p.y<axle.y?-24:24)*unit
    if(close)rise=(p.y<other.y?-40:37)*unit
    let dx=dir*(n<2?86:56)*unit,dy=rise
    const px=clamp(p.x+dx,44,w-44)
    let py=clamp(p.y+dy,46,h-26)
    for(const seen of marks){
      if(seen.idx>=n||seen.el.hidden)continue
      if(Math.abs(px-seen.px)<73*unit&&Math.abs(py-seen.py)<31*unit)py=seen.py+(rise>0?33:-33)*unit
    }
    p.px=px;p.py=py
    dx=px-p.x;dy=py-p.y
    p.el.style.transform=`translate3d(${p.x}px,${p.y}px,0)`
    const l=p.el.firstChild,d=p.el.lastChild
    l.style.width=Math.hypot(dx,dy)+'px';l.style.transform='rotate('+Math.atan2(dy,dx)+'rad)'
    d.style.transform=`translate(${dx}px,${dy}px) translate(-50%,-50%) scale(var(--pin)) skew(-9deg)`
    d.textContent='+'+num(score.points[n])
    p.el.style.opacity=String(Math.min(1,score.left*3))
  }
 }
}
