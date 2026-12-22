const session=require('./mini-driver.cjs'),assert=require('node:assert/strict')
session(async (p,save)=>{
 await p.evaluate(()=>{
   const q=qa
   q.action('Digit0');q.still=()=>q.capture(0)
   q.advance=(number)=>{
    for(let n=0;n<number;n++){
     for(let i=0;i<4;i++)q.physics(1/120,q.input())
     q.capture(1/30,false)
    }
    return [q.cam.rotation.y,q.cam.rotation.x,q.cam.rotation.z,q.cam.fov,q.car.speed,q.car.drift]
   }
 })
 const advance=async(n,id)=>{
  const arr=await p.evaluate(n=>qa.advance(n),n)
  console.log(id,arr.map(v=>+v.toFixed(3)))
  if(id)await save('newmist'+id+'.jpg');return arr
 }
 await p.keyboard.down('w')
 await advance(84)
 
 const peek=await advance(21,'straight')
 assert.ok(peek[3]>64&&peek[4]>10)
 await advance(9)
 await p.keyboard.down('a')
 await p.keyboard.down('Space')
 await advance(15,'turn')
 await p.keyboard.up('Space')
 await advance(21,'drift')
 await advance(17,'plume')
 await p.keyboard.up('a');await p.keyboard.up('w')
 await advance(19,'exit')
 await p.keyboard.down('Tab')
 await advance(9,'check')
 await p.keyboard.down('s')
 await advance(9,'brake')
 await advance(13,'brake2')
 await advance(11,'brake3')
 await advance(11,'brake4')
 await p.keyboard.up('s')
 await advance(20,'fade')
 await p.keyboard.up('Tab')
 const forward=await advance(25,'exit2')
 assert.ok(forward[3]>64)
 await p.keyboard.press('Escape')
 await p.screenshot({path:'newmistmenu.jpg'})
})
