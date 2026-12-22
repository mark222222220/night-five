import {readFileSync,writeFileSync} from 'node:fs'
const {makeCar}=await import('data:text/javascript;base64,'+readFileSync(process.argv[2]||'vehicle.js').toString('base64'))
const Hz=120,dt=1/Hz,d=180/Math.PI
function launch(surface,target){
 let a=makeCar(()=>surface)
 a.ignite()
 let n=0
 while(a.speed*3.6<target&&n++<2800)a.step(dt,{keys:true,gas:1})
 a.x=a.z=a.yaw=0
 return a
}
const run=(speed,turnLen,gas=1,hand=0,counter=0,road='packed',log=false)=>{
 const a=launch(road,speed)
 let rows=[],summary=[],nMax=0,peakR=0,maxAx=0,release,peakFront,peakSlip=0
 for(let n=0;n<480;n++){
  let t=n/Hz
  const steer=t<turnLen?1:t<turnLen+counter?-1:0
  a.step(dt,{keys:true,gas,steer,hand:t<hand?1:0})
  let values=[t+dt,a.speed*3.6,a.steer*d,a.yaw*d,a.yawRate*d,a.drift*d,a.ax, a.lateral,a.x, -a.z, a.wheels[2].skid,a.slip,a.gear,a.rpm]
  if(log&&n%18===17)rows.push(values.slice(0,14).map(x=>+x.toFixed(2)).join(' '))
  if(n===29||n===71||n===119||n===239||n===479)summary.push(+(a.yaw*d).toFixed(1))
  peakSlip=Math.max(peakSlip,a.wheels[2].skid)
  peakR=Math.max(peakR,Math.abs(a.yawRate*d))
  maxAx=Math.max(maxAx,Math.abs(a.ax))
  nMax=Math.max(nMax,Math.abs(a.drift*d))
 }
 if(log)console.log('sec kmh steer yaw rate drift ax vy x -z skid slip gear rpm\n'+rows.join('\n'))
 return [speed,turnLen,gas,hand,counter,'=',...summary,'|',+nMax.toFixed(1),+peakR.toFixed(1),+(a.speed*3.6).toFixed(0),+peakSlip.toFixed(2),+(a.drift*d).toFixed(1),+a.x.toFixed(1),-a.z.toFixed(1)].join('\t')
}
if(process.argv.length>3){
 const [s,l,g,h,c,r]=process.argv.slice(3)
 console.log(run(+s,+l,+g,+h,+c,r||'packed',true))
}else{
 console.log('kmh len gas hb counter   yaw .25 .6  1  2  4  | drift peakRate speed spin slipend x -z')
 for(let s of [20,40,60,80,110]){
 for(let l of [.16,.5,1.25,2.5])console.log(run(s,l))
 console.log(run(s,1.25,.2))
 console.log(run(s,.72,1,.36,.54))
 }
}
