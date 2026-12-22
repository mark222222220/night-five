const session=require('./mini-driver.cjs'),assert=require('node:assert/strict')
session(async (p,save)=>{
 const key=k=>p.keyboard.press(k)
 await key('3');await key('Enter');await key('f')
 await p.evaluate(()=>{
  const q=qa
  q.still=()=>q.capture(0)
  q.act=(n)=>{
    for(let i=0;i<n;i++){
     for(let j=0;j<4;j++)q.physics(1/120,q.input())
     q.capture(1/30,false)
    }
  }
  q.act(33)
 })
 const meta=await p.evaluate(()=>{
  const {wheels,brakes,root,uniforms}=qa.exterior
  const maps=['prisms','badge','airFreshener','headNormal','rimLabel'].map(n=>uniforms[n].value.image.width)
  return [maps,wheels.length,brakes.length,root.visible]
 })
 console.log('maps, wheels and callipers',meta)
 assert.deepEqual(meta,[[256,2048,256,2048,512],4,4,true])
 const snap=async(k,n,angle,tilt)=>{
  await p.evaluate(([n,a,t])=>{qa.look(a,t);qa.act(n)},[n,angle,tilt])
  await save('e34-'+k+'.jpg')
 }
 await snap('default',4,.677,-.084)
 await snap('face',3,2.38,-.112)
 await key('g');await key('v')
 await snap('main',3,2.95,-.096)
 await key('v');await key('g');await key('0');await p.keyboard.down('w')
 await snap('speed',112,0,0)
 await p.keyboard.down('a');await p.keyboard.down('Space')
 await p.evaluate(()=>qa.act(16));await p.keyboard.up('Space')
 await snap('slip',40,0,0)
 const data=await p.evaluate(()=>{
  const {car:c,exterior:{wheels:w,brakes:b}}=qa
  return {steer:c.steer,drift:c.drift*180/Math.PI,speed:c.speed*3.6,damage:c.damage,wheels:w.map((m,i)=>[m.rotation.x,b[i].rotation.x,m.rotation.y,b[i].rotation.y,m.position.distanceTo(b[i].position)])}
 })
 console.log(data)
 assert.ok(data.drift>25&&data.damage===0&&Math.abs(data.steer)>.03)
 for(const [a,b,x,y,d]of data.wheels)assert.ok(a!==0&&b===0&&x===y&&d<1e-6)
 await p.keyboard.up('w');await p.keyboard.up('a')
 await key('1');await p.evaluate(()=>qa.act(4))
 assert.equal(await p.evaluate(()=>qa.exterior.root.visible),false)
})
