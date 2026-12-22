const session=require('./mini-driver.cjs'),assert=require('node:assert/strict')
const prefix=process.argv[2]||'v32'
session(async (p,save)=>{
 await p.evaluate(()=>{
  const q=qa,c=q.car
  q.still=()=>q.capture(0)
  q.run=(frames)=>{
   for(let i=0;i<frames;i++){
    for(let j=0;j<4;j++)q.physics(1/120,q.input())
    q.capture(1/30,false)
   }
   return [c.x,c.z,c.speed*3.6,c.drift*57.2958,c.damage,q.s.exterior,q.exterior.root.visible,q.eye.fov,...q.eye.position.toArray()].map(x=>typeof x==='number'?+x.toFixed(3):x)
  }
 })
 const frames=async(n,k)=>{let r=await p.evaluate(n=>qa.run(n),n);if(k){console.log(k,r.join(','));await save(prefix+k+'.jpg')}return r}
 const key=k=>p.keyboard.press(k)
 await key('3');await key('Enter');await key('f')
 await frames(30,'rear')
 for(let [yaw,t,k] of [[.63,0,'rear3'],[Math.PI,0,'front'],[2.55,-.098,'nose'],[-Math.PI/2,.01,'side'],[.03,.36,'high']]){
  await p.evaluate(([a,t])=>qa.look(a,t),[yaw,t])
  await frames(3,k)
 }
 await key('i');await key('0');await p.keyboard.down('w')
 await frames(114,'fast')
 await p.keyboard.down('a');await p.keyboard.down('Space')
 await frames(15,'kick')
 await p.keyboard.up('Space');await frames(24,'smoke')
 const r=await frames(14,'slide');assert.ok(r[3]>15&&r[4]===0&&r[5]&&r[6])
 await p.keyboard.up('a');await p.keyboard.up('w')
 await frames(11,'coast')
 await p.keyboard.down('Tab');await frames(10,'ahead');await p.keyboard.up('Tab')
 await key('1');const a=await frames(5,'in');assert.equal(a[6],false)
})
