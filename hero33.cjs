const session=require('./mini-driver.cjs'),assert=require('node:assert/strict')
session(async (p,save)=>{
 await p.evaluate(()=>{
  const q=qa
  q.still=()=>q.capture(0)
  q.act=(n)=>{
   for(let i=0;i<n;i++){
    for(let j=0;j<4;j++)q.physics(1/120,q.input())
    q.capture(1/30,false)
   }
  }
  q.opt.grain=.9;q.opt.chaseDist=5.1;q.opt.chaseLift=1.5;q.opt.fov=61
 })
 const key=k=>p.keyboard.press(k)
 await key('3');await key('Enter');await key('f')
 await p.evaluate(()=>qa.act(36))
 for(let [yaw,t,k] of [[.72,-.059,'left'],[2.48,-.043,'front'],[-2.65,-.04,'face'],[-.58,-.03,'right'],[.01,0,'rear'],[.99,.092,'side']]){
  await p.evaluate(([a,t])=>{qa.look(a,t);qa.act(3)},[yaw,t])
  await save('hero33'+k+'.jpg')
 }
 assert.equal(await p.evaluate(()=>qa.exterior.uniforms.live.value),1)
 await p.evaluate(()=>{qa.s.quality=0;qa.act(2)})
 assert.equal(await p.evaluate(()=>qa.exterior.uniforms.live.value),0)
 console.log('Six close-ups, real-time reflections and fallback OK')
})
