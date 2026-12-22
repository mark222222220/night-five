import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const load=async file=>import('data:text/javascript;base64,'+readFileSync(file).toString('base64'))
const {makeCar}=await load('vehicle.js'),{makeDriver}=await load('viewpoint.js')
const toDegrees=180/Math.PI
function trial(direction,entry,road,pattern,trail=true,frameRate=60){
 const a=makeCar(()=>road),head=makeDriver()
 a.ignite()
 let i=0
 while(a.speed*3.6<entry && i++<12000)a.step(1/120,{keys:true,gas:1})
 assert.ok(i<12000)
 a.yaw=0;a.x=0;a.z=0
 let result=[],debt=0,tick=0
 for(let frame=1;frame<=frameRate*6;frame++){
  debt+=1/frameRate
  while(debt+1e-11>=1/120){
   const t=tick/120
   const [steer,gas,hand]=pattern(t)
   a.step(1/120,{steer:direction*steer,gas,hand,trail,keys:true})
   head.tick(1/120,a,{time:t})
   debt-=1/120
   result.push([a.yaw*toDegrees,a.drift*toDegrees,head.pose.bank*5,a.speed*3.6,a.x,a.steer*toDegrees,head.pose.look*toDegrees,a.yawRate*toDegrees])
   tick++
  }
 }
 assert.equal(tick,720)
 assert.ok(result.flat().every(Number.isFinite))
 return result
}
const rounded=v=>+(v.toFixed(2)),max=(a,i)=>Math.max(...a.map(row=>row[i])),min=(a,i)=>Math.min(...a.map(row=>row[i]))
const tap=t=>[+(t<.4),t<.43?.7:.28,0]
const slide=t=>[+(t<1.3),+(t<1.6),+(t<.46)]
const sTurn=t=>[+(t<.58)-+(t>1.35&&t<2.08),t<2?.84:.4,0]
const fall=t=>[+(t<2.8),1,+(t<1.17)]
const compare=[]
for(let entry of [15,30,50,60,80,110]){
 const r=trial(1,entry,'packed',tap)
 const l=trial(-1,entry,'packed',tap)
 assert.ok(r[29][0]>.35&&l[29][0]<-.35)
 assert.ok(r[71][0]>4.3&&l[71][0]<-4.3)
 assert.ok(r[200][4]>0&&l[200][4]<0)
 assert.ok(r[71][2]>1&&l[71][2]<-1)
 assert.ok(Math.abs(r[180][0]+l[180][0])<2)
 compare.push([entry,r[29][0],r[71][0],l[71][0],max(r,2),min(l,2)].map(rounded))
}
console.log('Tap gas 70%, entry, yaw .25s right, .6s R/L, max lean R/L',compare)
const test=trial(-1,55,'packed',slide)
for(let rate of [15,24,30,50,60,75,90,120,144])assert.deepEqual(test,trial(-1,55,'packed',slide,true,rate))
console.log('120 Hz fixed step, camera and car paths identical from 15 to 144 fps')
for(let road of ['packed','loose','wet','ice','slush']){
 let r=trial(1,53,road,sTurn)
 console.log(road,'peak yaw rate, sideslip', [min(r,7),max(r,7),min(r,1),max(r,1)].map(rounded))
 assert.ok(max(r,7)>8&&min(r,7)<-8)
}
let slideL=trial(-1,60,'packed',slide),slideR=trial(1,60,'packed',slide)
let spin=trial(1,65,'packed',fall,false)
console.log('Slide, left and right, uncontrolled yaw', [max(slideL,1),min(slideR,1),max(spin,0)].map(rounded))
assert.ok(max(slideL,1)>19&&min(slideR,1)<-19&&max(spin,0)>150)
