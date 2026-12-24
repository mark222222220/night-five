import {driftFigures} from './driftFigures.js'

const clamp=(x,a,b)=>Math.max(a,Math.min(x,b))
const ease=(t)=>{t=clamp(t,0,1);return t*t*(3-2*t)}
const fmt=new Intl.NumberFormat('ru-RU',{maximumFractionDigits:0})
const num=n=>fmt.format(Math.floor(n))
const snow='#f2f5f4',pale='#ced9df',lamp='#ffc18c'
const font='"Helvetica Neue",Arial,sans-serif'

function ink(g,x,y,t,h,color,weight=500,anchor='center'){
 g.textAlign=anchor;g.fillStyle=color;g.font=weight+' '+h+'px '+font
 g.fillText(t,x,y)
}
function haze(g,x,y,width,height,opacity){
 g.save();g.translate(x,y);g.scale(width,height)
 const shade=g.createRadialGradient(0,0,0,0,0,1)
 shade.addColorStop(0,'rgba(9,17,27,'+opacity+')')
 shade.addColorStop(.52,'rgba(9,17,27,'+(opacity*.64)+')')
 shade.addColorStop(1,'rgba(9,17,27,0)')
 g.fillStyle=shade;g.fillRect(-1,-1,2,2);g.restore()
}
// Match the warm instrument lights. No opaque dial over the road.
function speedometer(g,c,v,gear,day,cabin){
 g.clearRect(0,0,232,134)
 haze(g,123,76,120,67,day?.68:.34)
 g.save()
 g.shadowColor='#080e18';g.shadowBlur=6;g.shadowOffsetY=1
 ink(g,143,84,String(v),cabin?59:66,snow,300,'right')
 ink(g,159,57,String(gear),21,lamp,500,'left')
 ink(g,158,82,'км/ч',15,pale,400,'left')
 g.shadowBlur=2
 const a=53,len=140,ratio=clamp(c.rpm/7000,0,1),hot=ratio>.865
 g.fillStyle='#dae5e85e';g.fillRect(a,100,len,1.3)
 g.fillStyle=hot?'#ff8b67':lamp
 g.fillRect(a,99.5,ratio*len,2)
 for(let i=0;i<=7;i++){
  g.fillStyle=i>5?'#ffad88c2':'#eef4f69c'
  g.fillRect(a+i*20,94,1.25,3)
 }
 // Thin, opposing pedal traces appear only under load.
 g.fillStyle='#d2e3edb0';g.fillRect(a,106,c.throttle*64,1.25)
 g.fillStyle='#ff9979';g.fillRect(a+len,106,-Math.max(c.hand,c.brake)*64,1.25)
 g.restore()
}
function series(g,d,day,outside){
 g.clearRect(0,0,362,99)
 const active=d.pot>0
 if(!active&&!d.result)return
 const alpha=active?ease(d.time/.24):ease(d.result/.53)*(outside?ease((1.14-d.result)/.21):1)
 const compact=outside&&active
 const v=compact?Math.round(d.angle)+'°':active?num(d.pot):num(d.last)
 const more=active?'×'+d.mult:d.busted?'Срыв':'+'+num(d.coins)+' ₵'
 const label=compact?'':active?Math.round(d.angle)+'°':d.busted?'Занос':'Итог'
 g.save();g.globalAlpha=alpha
 haze(g,181,49,180,50,day?.63:.36)
 g.shadowColor='#080e17';g.shadowBlur=6;g.shadowOffsetY=1
 const h=compact?22:v.length>7?26:33
 g.font='500 '+h+'px '+font
 const half=Math.max(22,g.measureText(v).width/2)
 ink(g,compact?160:181,compact?58:59,v,h,snow)
 ink(g,181-half-15,57,label,17,pale,400,'right')
 ink(g,compact?193:181+half+15,57,more,19,d.busted?'#ff9b80':lamp,500,'left')
 const time=active?d.left/1.5:d.result/(outside?1.14:2.2)
 const len=compact?47:half+55
 g.fillStyle='#ecf2fa47';g.fillRect(181-len,73,len*2,1.5)
 g.fillStyle=active?'#e1ebefd2':lamp;g.fillRect(181-len*time,73,len*time*2,1.5)
 g.restore()
}

export function instruments(s,c,opt,score,wheels,renderer){
 const hud=document.createElement('div')
 hud.id='telemetry';hud.hidden=true
 document.getElementById('game').after(hud)
 function canvas(w,h,style){
  const el=document.createElement('canvas'),g=el.getContext('2d')
  el.width=w*2;el.height=h*2;el.className=style;g.scale(2,2)
  hud.appendChild(el);return g
 }
 const dial=canvas(232,134,'rpm'),board=canvas(362,99,'combo')
 const balance=document.createElement('div');balance.id='balance';hud.append(balance)
 const figures=driftFigures(renderer,wheels)
 let size='',lastA='',lastB='',lastTick=-1,wallet=''
 function draw(cam,out,hidden,coins){
  hud.hidden=s.paused||!opt.instruments||s.deck||hidden
  if(hud.hidden){figures.draw(cam,score,0,false,true);lastTick=-1;return}
  const w=innerWidth,h=innerHeight
  const tag=[w,h,out,s.day].join()
  const cut=size!==tag||lastTick<0||s.time-lastTick>.22||lastTick>s.time
  const dt=clamp(s.time-lastTick,0,.1)
  lastTick=s.time
  if(size!==tag){
   size=tag;hud.classList.toggle('interior',!out);hud.classList.toggle('day',s.day)
  }
  const v=Math.round(Math.hypot(c.speed,c.lateral)*3.6),gear=c.gear<0?'R':c.gear||'N'
  const a=[v,gear,out,s.day,c.rpm/35|0,c.throttle*30|0,c.brake*30|0,c.hand*30|0].join()
  if(a!==lastA){speedometer(dial,c,v,gear,s.day,!out);lastA=a}
  const b=[out,s.day,score.pot|0,score.mult,score.left*70|0,score.last,score.result*60|0,score.busted,score.coins,Math.round(score.angle),Math.min(16,score.time*65|0)].join()
  if(b!==lastB){
   series(board,score,s.day,out)
   lastB=b
  }
  const amount=coins+'|'+score.total
  if(wallet!==amount){
   balance.textContent=(score.total?num(score.total)+' очк.    ':'')+num(coins)+' ₵'
   wallet=amount
  }
  balance.style.opacity=String(score.result&&!score.busted?ease((2.2-score.result)/.24)*ease(score.result/.74):0)
  figures.draw(cam,score,dt,out,cut)
 }
 return Object.assign(draw,{figures})
}
