import {readFileSync} from 'node:fs'
import {strict as assert} from 'node:assert'
const {makeCar}=await import('data:text/javascript;base64,'+readFileSync('vehicle.js').toString('base64'))
function run(fps){
 const car=makeCar((x,z)=>z<28?'wet':x<-.2?'loose':'packed')
 car.reset(0,105,0);car.ignite()
 const dt=1/120
 let carry=0,i=0,snow=0,front=0
 for(let f=0;f<fps*8;f++){
  carry+=1/fps
  while(carry+1e-11>=dt){
   const t=i*dt
   car.step(dt,{gas:t<6?1:.4,brake:t>7?.42:0,steer:t>3&&t<3.35?.75:t>4&&t<4.5?-.48:0,keys:true})
   if(car.wheels[0].surface!==car.wheels[1].surface)snow++
   if(car.wheels[0].surface==='wet')front++
   i++;carry-=dt
  }
 }
 return [i,snow,front,car.speed,car.yaw,car.x,car.z,car.rpm,car.gear,car.roll,car.steer]
}
let baseline=run(120)
assert.ok(baseline[0]===960&&baseline[1]>0&&baseline[2]>0)
for(let fps of [15,24,30,48,60,75,90,120,144]){
 const value=run(fps)
 assert.deepEqual(value,baseline)
 console.log(fps,'Hz',value.slice(0,7).map(x=>+x.toFixed(4)))
}
