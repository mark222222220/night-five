const session=require('./mini-driver.cjs'),fs=require('node:fs'),assert=require('node:assert/strict')
session(async (p,save,errors)=>{
 await p.evaluate(()=>{
  const q=qa,{s,car:c}=q
  q.still=(frames=4)=>{
   for(let i=0;i<frames;i++){
    for(let j=0;j<4;j++)q.physics(1/120,q.input())
    q.capture(1/30,false)
   }
   return q.capture(1/30)
  }
 })
 const key=k=>p.keyboard.press(k)
 const shot=async(name,n)=>{await save(name+'.jpg',[n]);console.log(name,await p.evaluate(()=>[qa.s.clock,qa.s.day,qa.renderer.getContext().getError()]))}
 await shot('day36in')
 await key('3');await shot('day36out')
 await p.evaluate(()=>qa.look(-.89,-.078));await shot('day36side')
 await key('4');await shot('night36side')
 await key('i');await shot('night36out')
 await key('1');await shot('night36in')
 await key('4');await key('0');await key('3');await shot('day36park')
 await p.evaluate(()=>{const q=qa,road=q.world.road.bypass;const a=road.at(348);q.car.reset(a.x,a.z,a.yaw);q.chase.reset();q.action('KeyI')})
 await shot('day36forest')
 await key('1');await shot('day36trees')
 await p.evaluate(()=>qa.car.reset(0,30,0))
 await shot('day36bridge')
 assert.ok(!errors.length)
})
