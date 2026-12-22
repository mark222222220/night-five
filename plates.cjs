// Vector lettering for our fictional traffic. Rasterized once for Blender.
const {chromium}=require("playwright")
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'})
 try{
 const t=await b.newPage()
 const page=await t.evaluate(()=>{
 const c=document.createElement('canvas');c.width=2048;c.height=464
 const g=c.getContext('2d')
 const plates=['А748РК','В316ТМ','О513НТ','С993ЕК','У041НС','А197РВ','М508КЕ','Е988ТР','С223МУ','Р853ХС','К114ВА','В705АХ','Е352ХМ','У717НТ','С681АР','М409РВ']
 function write(a,x,y,w,h){
  g.save();g.translate(x,y);g.font='bold 100px Arial';g.scale(w/g.measureText(a).width,h/70);g.fillText(a,0,0);g.restore()
 }
 let seed=14
 const rnd=()=>(seed=seed*16807%2147483647)/2147483647
 for(let [i,reg] of plates.entries()){
  g.save();g.translate(i%4*512,Math.floor(i/4)*116)
  g.fillStyle='#272b31';g.fillRect(0,0,512,116);g.fillStyle='#dedfd7';g.beginPath();g.roundRect(4,4,504,108,10);g.fill()
  g.strokeStyle='#1d1e20';g.lineWidth=4;g.beginPath();g.roundRect(8,8,496,100,8);g.stroke()
  g.fillStyle='#16191c';g.fillRect(378,9,4,98)
  for(let j=0;j<6;j++){
   let digit=j>0&&j<4
   write(reg[j],[42,96,152,208,265,316][j],96,digit?44:39,digit?78:56)
  }
  let area=['82','23','92','82','82','82','77','23'][i%8]
  for(let j=0;j<2;j++)write(area[j],402+j*42,72,35,53)
  write('RUS',401,97,43,16)
  for(let [k,tint] of ['#fffaf0','#244677','#a73125'].entries()){g.fillStyle=tint;g.fillRect(450,80+k*6,31,6)}
  for(let x of [23,491]){
   g.fillStyle='#3c3937';g.beginPath();g.arc(x,58,4,0,2*Math.PI);g.fill()
   g.fillStyle='#c1bdb3';g.beginPath();g.arc(x-.7,57,2.6,0,2*Math.PI);g.fill()
  }
  let streak=g.createLinearGradient(0,31,0,114)
  streak.addColorStop(0,'#81786400');streak.addColorStop(.86,'#675f4f4e');streak.addColorStop(1,'#5e574ec6')
  g.fillStyle=streak;g.fillRect(0,4,512,109)
  for(let j=0;j<2200;j++){
   const a=rnd();g.fillStyle='rgba(68,56,45,'+(.07+.4*rnd())+')'
   g.fillRect(8+rnd()*495,106-a*a*99,rnd()*3,rnd()*3)
  }
  g.restore()
 }
 return c.toDataURL().split(',')[1]
 })
 require('node:fs').writeFileSync('plates.png',Buffer.from(page,'base64'))
 }finally{await b.close()}
})()
