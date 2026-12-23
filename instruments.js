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
function halo(g,x,y,r){
 const v=g.createRadialGradient(x,y,0,x,y,r)
 v.addColorStop(0,'#051019e8');v.addColorStop(.58,'#07141ec4');v.addColorStop(.83,'#09162377');v.addColorStop(1,'#0a142000')
 g.fillStyle=v;g.fillRect(x-r,y-r,2*r,2*r)
}
function arc(g,r,start,end,w,c){
 g.beginPath();g.strokeStyle=c;g.lineWidth=w;g.arc(0,0,r,start,end);g.stroke()
}
function drawDial(g,c,v,gear){
 const start=2.49,step=.638,rpm=clamp(c.rpm/1000,0,7),hot=rpm>6
 g.save();g.translate(146,146)
 halo(g,0,0,146)
 arc(g,104,start,start+step*7,15,'#031523c2')
 arc(g,123,start,start+step*7,1.4,'#e4faff73')
 for(let j=0;j<=70;j++){
   const a=start+j*step/10,t=j%10===0
   const color=j>=60?red:ice
   arc(g,104,a-.021,a+.021,12,j<=rpm*10&&rpm>0?color:j>=60?'#ff665577':'#95b3c079')
   arc(g,115,a-.007,a+.007,t?12:j%5?3:6,t?white:'#c5e1edaf')
   if(t)type(g,j/10,Math.cos(a)*85,Math.sin(a)*85+5,15,j>50?red:white)
 }
 const ad=start+step*rpm
 g.save();g.rotate(ad)
 g.shadowColor=hot?red:ice;g.shadowBlur=8
 rule(g,92,-1.7,38,3.4,white);g.restore()
 type(g,gear,0,-34,27,hot?red:ice)
 g.save();g.transform(.92,0,-.045,1,0,0)
 const digits=String(v).padStart(3,'0')
 for(let k=0;k<3;k++)type(g,digits[k],(k-1)*42,33,76,k<3-String(v).length?'#a1bdc152':white)
 g.restore()
 type(g,'км/ч',0,57,16,ice,'center',false)
 for(let i=0;i<2;i++){
  const y=77+i*10
  rule(g,-39,y,78,4,'#93b7c754')
  rule(g,-39,y,78*(i?Math.max(c.brake,c.hand):c.throttle),4,i?red:ice)
 }
 g.restore()
}
function strip(g,v,gear,c){
 g.save();g.translate(2,238)
 const bg=g.createLinearGradient(0,0,171,0)
 bg.addColorStop(0,'#050a0d00');bg.addColorStop(.46,'#08101ac2');bg.addColorStop(1,'#06080bde')
 rule(g,0,0,171,51,bg)
 type(g,v,95,34,35,white,'right')
 type(g,'км/ч',103,33,13,'#ecddca','left',false)
 type(g,gear,153,33,22,amber)
 for(let i=0;i<28;i++)rule(g,34+i*4.85,42,3.7,3,i<c.rpm*.004?i>=24?red:amber:'#9a928b70')
 g.restore()
}
function panel(g,d,coins,cabin){
 const active=d.pot>0,done=d.result>0
 if(cabin&&!active&&!done)return
 g.save()
 const hue=done&&d.busted?red:cabin?amber:ice
 const grad=g.createLinearGradient(0,0,290,0)
 grad.addColorStop(0,'#06131de6');grad.addColorStop(.55,'#04131bba');grad.addColorStop(1,'#07152500')
 if(!cabin){
  rule(g,0,108,252,31,grad)
  g.strokeStyle=amber;g.lineWidth=2;g.beginPath();g.arc(16,123,7.7,0,Math.PI*2);g.stroke()
  type(g,'₵',16,127,11,amber)
  type(g,num(coins),33,129,18,white,'left')
  if(d.total)type(g,num(d.total)+' очк.',108,128,15,'#dae9ec','left')
 }
 if(active||done){
  const n=active?d.pot:d.last,front=active?'ДРИФТ   '+Math.round(d.angle)+'°':d.busted?'СЕРИЯ СОРВАНА':'СЕРИЯ   +'+d.coins+' ₵'
  rule(g,0,12,298,88,grad)
  rule(g,0,12,4,88,hue)
  type(g,front,17,37,16,hue,'left')
  type(g,num(n),14,83,44,white,'left')
  if(active){
   type(g,'×'+d.mult,Math.min(218,38+g.measureText(num(n)).width),82,29,hue,'left')
   rule(g,0,97,212,3,'#9cc9d840');rule(g,0,97,212*d.left/1.5,3,hue)
  }
 }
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
 const dial=canvas(292,292,''),board=canvas(300,144,'')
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
   const dim=out?248*unit:202*unit
   dial.canvas.style.cssText='position:absolute;width:'+dim+'px;right:'+(out?10*unit:-64*unit)+'px;bottom:'+(out?0:14*unit)+'px'
   board.canvas.style.cssText='position:absolute;left:'+22*unit+'px;bottom:'+(out?21:0)*unit+'px;width:'+(out?300:219)*unit+'px'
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
  const b=[out,coins,score.pot|0,score.mult,score.left*70|0,score.last,score.result>0].join()
  if(b!==lastB){
    board.clearRect(0,0,300,144)
    panel(board,score,coins,!out)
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
