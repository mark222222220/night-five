// Deterministic vehicle tests, without a renderer or road geometry.
// Every manoeuvre runs through step(), including the standing start.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const load=async file=>import('data:text/javascript;base64,'+readFileSync(file).toString('base64'))
const {makeCar}=await load('vehicle.js')
const hz=120,h=1/hz,deg=180/Math.PI
const rounded=n=>+n.toFixed(2)
const speed=c=>Math.hypot(c.speed,c.lateral)*3.6
function start(surface,arcade=true,extra={},nearby){
 const car=makeCar(()=>surface,nearby)
 car.ignite()
 let ticks=0
 while(car.speed*3.6<50&&ticks<20*hz){
  car.step(h,{gas:1,keys:true,arcade,...extra})
  ticks++
 }
 assert.ok(ticks<20*hz,surface+' failed to reach 50 km/h')
 return {car,seconds:ticks*h}
}
function run(surface,hand,dir=1,extra={},fps=60){
 const {car,seconds}=start(surface,true,extra)
 let frames=[],ticks=0
 for(let f=1;f<=fps*10;f++){
  const due=Math.floor(f*hz/fps)
  while(ticks<due){
   const t=ticks/hz
   car.step(h,{arcade:true,keys:true,gas:+(t<8),hand:+(t<hand),steer:t<4?dir:t<8?-dir:0,...extra})
   frames.push({yaw:dir*car.yaw*deg,beta:-dir*car.drift*deg,rate:dir*car.yawRate*deg,speed:speed(car),forward:car.speed*3.6,x:car.x,z:car.z})
   ticks++
  }
 }
 assert.equal(ticks,hz*10)
 assert.ok(frames.every(row=>Object.values(row).every(Number.isFinite)))
 const hold=frames.slice(hz,4*hz)
 const peak=Math.max(...frames.slice(0,4*hz).map(r=>r.beta))
 const crossover=frames.slice(4*hz).findIndex(r=>r.beta<0)*h
 const exit=frames.slice(8*hz).findIndex(r=>Math.abs(r.beta)<2)*h
 assert.ok(hold.every(r=>r.beta>25&&r.beta<45&&r.forward>25&&r.speed<85),surface+' sustained slide')
 assert.ok(hold.at(-1).yaw-hold[0].yaw>21,surface+' arc')
 assert.ok(crossover>.2&&crossover<.9,surface+' transition')
 assert.ok(frames[7*hz].beta < -25,surface+' opposite lock')
 assert.ok(exit>.4&&exit<1.4&&Math.abs(frames.at(-1).beta)<.5,surface+' recovery')
 return {seconds,peak,crossover,exit,frames}
}
const table=[]
for(const road of ['packed','loose','slush','ice','wet']){
 const regular=run(road,0),kick=run(road,.5)
 const reflected=run(road,.5,-1)
 assert.ok(Math.abs(reflected.peak-kick.peak)<1)
 assert.ok(kick.peak>regular.peak+3)
 table.push({surface:road,launch50s:rounded(regular.seconds),yaw250ms:rounded(regular.frames[29].yaw),
  throttleDeg:rounded(regular.peak),withHandDeg:rounded(kick.peak),reverseSlideSec:rounded(kick.crossover),
  recoverSec:rounded(kick.exit),kmh4s:rounded(kick.frames[479].speed),forwardKmh4s:rounded(kick.frames[479].forward)})
}
console.table(table)
const stock=start('packed',false),normal=run('packed',0)
const firstTurn=normal.frames[29].yaw
for(let n=0;n<30;n++)stock.car.step(h,{keys:true,gas:1,steer:1})
console.log('Packed snow without arcade assist, 0 to 50 s and yaw at 250 ms',rounded(stock.seconds),rounded(stock.car.yaw*deg))
assert.ok(stock.seconds-normal.seconds>.48&&firstTurn>stock.car.yaw*deg*1.35)
assert.ok(table[3].launch50s>table[0].launch50s*2)
assert.ok(table[3].throttleDeg>table[4].throttleDeg)
for(const fps of [15,30,75,120,144])assert.deepEqual(normal.frames,run('packed',0,1,{},fps).frames)
run('packed',.3,1,{wheel:true,keys:false})
run('packed',.25,1,{keys:false})
run('packed',0,1,{trail:false})
const cars=[makeCar(()=>'packed'),makeCar(()=>'packed')]
for(const car of cars)car.ignite()
for(let n=0;n<1200;n++){
 const k={keys:true,gas:+(n<750),steer:n>480&&n<611?.87:0,hand:+(n>=490&&n<520),brake:+(n>910)}
 cars[0].step(h,k);cars[1].step(h,{...k,arcade:false})
}
assert.equal(JSON.stringify(cars[0]),JSON.stringify(cars[1]))
for(const c of cars)c.reset()
const manual=cars[0],back=cars[1]
manual.ignite();back.ignite()
for(let n=0;n<300;n++){
 manual.step(h,{manual:true,arcade:true,gas:1,clutch:1})
 back.step(h,{brake:1,arcade:true})
}
assert.ok(Math.abs(manual.speed)<.01&&manual.rpm>4000)
assert.ok(back.gear===-1&&back.speed<-2)
for(let n=0;n<960;n++)manual.step(h,{manual:true,arcade:true,gas:1,steer:+(n>340),keys:true})
assert.ok(manual.gear===1&&manual.speed*3.6<58)
manual.shift(1)
assert.equal(manual.gear,2)
const obstacles=[]
const pole=start('packed',true,{},()=>obstacles).car
obstacles.push({x:pole.x-.66,z:pole.z-5,r:.2,kind:'pole'})
for(let i=0;i<80;i++)pole.step(h,{arcade:true,gas:1,keys:true})
assert.ok(pole.damage>.25&&pole.leftLight<pole.rightLight)
pole.repair()
assert.ok(pole.leftLight===1&&pole.damage===0)
console.log('Passed both directions, 15–144 fps, analog controls, manual clutch, reverse, impact and repair.')
