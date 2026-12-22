const {chromium}=require('playwright');(async()=>{
let b=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-gpu']})
try{
let p=await b.newPage({viewport:{width:1440,height:900},deviceScaleFactor:Number(process.argv[2])||1});p.on('pageerror',e=>console.log('ERROR',e));p.on('console',m=>console.log(m.type(),m.text().slice(0,1400)))
await p.goto('file://'+process.cwd()+'/qa.html');await p.waitForFunction('window.qa?.frame()>4',null,{timeout:55000})
const shot=async k=>p.screenshot({path:'ride-'+k+'.jpg',quality:96}),key=k=>p.keyboard.press(k)
await key('Enter');await key('f');await key('e');await key('k');await key('z');await p.waitForTimeout(1100);await key('c')
await p.evaluate(()=>{
 let q=window.qa,drive=q.pilot(q.world.road.bypass)
 q.samples=[]
 function monitor(){
  q.samples.push([performance.now(),q.s.renderWidth,q.car.speed,q.s.time])
  requestAnimationFrame(monitor)
 }
 monitor()
 q.stats={start:q.s.time,frames:q.frame(),p:0,max:0,error:0,roads:[],damaged:false}
 q.control=(car,inp)=>{
  let c=drive(car),a=q.stats,r=car.wheels[0].surface
  if(a.roads.at(-1)!==r)a.roads.push(r)
  a.error=Math.max(a.error,drive.error);a.max=Math.max(a.max,Math.abs(car.drift)*180/Math.PI);a.p=drive.progress
  if(car.damage>0||drive.error>5)a.damaged=true
  if(a.p>1342.8)q.control=null
  return c
 }
})
for(let distance of [46,95,127,240,310,460,594,720,731,760,965,1200,1320,1342.8]){
 await p.waitForFunction(d=>qa.stats.p>=d||qa.stats.damaged,distance,{timeout:52000})
 let res=await p.evaluate(()=>{let {stats,car,s,frame}=qa;return{...stats,kmh:car.speed*3.6,x:car.x,z:car.z,damage:car.damage,t:s.time,elapsed:s.time-stats.start,passedFrames:frame()-stats.frames,window:s.window,playing:s.playing,drift:car.drift*180/Math.PI}})
 console.log(JSON.stringify(res));await shot(distance);if(res.damaged)break
}
const report=await p.evaluate(()=>{
  const dt=qa.samples.slice(1).map(([ms],i)=>ms-qa.samples[i][0]).sort((a,b)=>a-b)
  const widths={}
  for(let [,w] of qa.samples)widths[w]=(widths[w]||0)+1
  return {fps:dt.length*1000/(qa.samples.at(-1)[0]-qa.samples[0][0]),median:dt[Math.floor(dt.length/2)],p90:dt[Math.floor(.9*dt.length)],widths,final:qa.stats.p,high:qa.stats.max,dmg:qa.car.damage}
 })
 console.log('result',JSON.stringify(report))
 if(report.dmg||report.final<1342.8||report.high<14)throw Error('Drive incomplete')
}finally{await b.close()}})()
