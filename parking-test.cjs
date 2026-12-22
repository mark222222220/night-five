const session=require('./mini-driver.cjs'),fs=require('node:fs'),assert=require('node:assert/strict')
const prefix=process.argv[2]||'park4'
session(async (p,save)=>{
 await p.evaluate(()=>{
  const q=qa,c=q.car
  q.action('Digit0');q.still=(mode=0)=>{
   if(mode===0)return q.capture(0)
   if(mode===1){
    q.look(-.57,.130)
    const f=q.cam.fov
    q.s.paused=true;q.s.preview='left'
    const shot=q.capture(0)
    q.s.paused=false;q.s.preview=null;q.look(0,0)
    return shot
   }
   const cam=q.eye.clone(),sr=Math.sin(c.yaw),cr=Math.cos(c.yaw)
   const loc=(x,y,z)=>[c.x+cr*x-sr*z,y,c.z+sr*x+cr*z]
   if(mode===2){cam.position.set(...loc(0,1.25,1.92));cam.lookAt(...loc(0,.31,10));cam.fov=65}
   if(mode===3){cam.position.set(...loc(1.30,1.31,-.55));cam.lookAt(...loc(1.30,.26,4.8));cam.fov=65}
   if(mode===4){cam.position.set(c.x,36,c.z+8);cam.lookAt(c.x,0,c.z+8.01);cam.fov=79}
   cam.updateProjectionMatrix();cam.updateMatrixWorld()
   q.world.draw(cam,false,2);const r=q.renderer
   r.setRenderTarget(null);r.clear();r.render(q.world.scene,cam)
   return r.domElement.toDataURL('image/jpeg',.965).split(',')[1]
  }
  let t=0
  q.records=[]
  q.frames=(count)=>{
   for(let i=0;i<count;i++){
    for(let j=0;j<4;j++){q.physics(1/120,q.input());t++}
    q.capture(1/30,false)
    const vap=q.world.scene.getObjectByName('Снежная взвесь')
    q.records.push([t/120,c.x,c.z,c.speed*3.6,c.yaw*57.2958,c.drift*57.2958,c.steer*57.2958,q.cam.rotation.y*57.2958,q.cam.rotation.z*57.2958,c.damage,vap?.geometry.instanceCount||0].map(x=>+x.toFixed(3)))
   }
   return q.records.at(-1)
  }
 })
 const frames=async(n,k)=>{console.log(k,JSON.stringify(await p.evaluate(n=>qa.frames(n),n)));if(k)await save(prefix+k+'.jpg')}
 const on=k=>p.keyboard.down(k),off=k=>p.keyboard.up(k)
 await p.keyboard.press('h');await on('w');await frames(96,'entry');await save(prefix+'straightwake.jpg',[2]);await frames(18,'turn')
 await on('a');await on('Space')
 await frames(15,'kick')
 await off('Space')
 await frames(21,'slide')
 await save(prefix+'left.jpg',[1]);await save(prefix+'wake.jpg',[2]);await save(prefix+'flank.jpg',[3])
 await frames(17,'apex')
 const hud=await p.locator('#read').innerText()
 console.log(hud)
 assert.ok(hud.includes('Занос '))
 await off('a');await off('w')
 await frames(11,'coast');await save(prefix+'wake2.jpg',[2])
 await frames(17,'exit')
 await on('s');await frames(44,'stop');await off('s')
 await frames(42,'end');await save(prefix+'over.jpg',[4])
 const rows=await p.evaluate(()=>qa.records)
 fs.writeFileSync(prefix+'.json',JSON.stringify(rows))
 const peak=i=>Math.max(...rows.map(r=>Math.abs(r[i])))
 const duration=rows.filter(r=>Math.abs(r[5])>15).length/30
 console.log('max drift',peak(5),'duration > 15',duration,'roll',peak(8),'yaw offset',peak(7),'damage',peak(9),'mist',peak(10))
 assert.ok(peak(5)>16&&peak(8)>2&&peak(9)===0&&peak(10)>20)
})
