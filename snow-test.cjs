const {chromium}=require('playwright'),fs=require('node:fs'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-gpu']})
 try{
 const p=await b.newPage({viewport:{width:1536,height:960}})
 p.on('pageerror',e=>console.log('error',e.message.slice(0,400)));p.on('console',m=>{if(m.type()!=='log')console.log(m.type(),m.text().slice(0,600))})
 await p.goto('file://'+process.cwd()+'/qa.html')
 await p.waitForFunction('window.qa?.frame()>4')
 let pre=process.argv[2]||'fresh'
 // Stop in the renderer. A slow screenshot round trip must not carry the
 // car beyond the near-resolution window while photographing the first trail.
 await p.evaluate(()=>{
   qa.control=(c,input)=>{
    if(c.z<73){
     qa.control=null
     qa.pause(true)
     document.getElementById('pause').hidden=true
     return {}
    }
    return input
   }
 })
 await p.keyboard.down('w')
 await p.waitForFunction('qa.car.z<73&&qa.s.paused')
 await p.keyboard.up('w')
 console.log('capture z',await p.evaluate(()=>qa.car.z))
 await p.screenshot({path:pre+'mirror.jpg',quality:97})
 await p.evaluate(()=>{
  const q=qa
  q.pause(true);document.getElementById('pause').hidden=true
  q.still=(pos,at,fov=65)=>{
    q.render(.001)
    const {renderer,world}=q,c=q.eye.clone()
    c.position.set(...pos);c.lookAt(...at);c.fov=fov;c.updateProjectionMatrix();c.updateMatrixWorld()
    world.draw(c,false,2)
    renderer.setRenderTarget(null);renderer.clear();renderer.render(world.scene,c)
    return renderer.domElement.toDataURL('image/jpeg',.966).split(',')[1]
  }
  q.dig=(x,z,meters,yaw=0)=>{
   q.car.reset(x,z,yaw);q.car.ignite()
   let n=0
   while(q.car.distance<meters&&n++<120*30&&(!q.car.damage)){
    q.physics(1/120,{keys:true,gas:1})
   }
   q.render(.001)
   return [q.car.x,q.car.z,q.car.distance,q.car.damage]
  }
  q.profile=(x,z)=>Array.from({length:35},(_,i)=>Math.round(q.world.pack.height(x+(i-17)*.02,z)*1000))
 })
 async function shot(name,pos,at,fov){
   const data=await p.evaluate(args=>qa.still(...args),[pos,at,fov])
   fs.writeFileSync(pre+name+'.jpg',Buffer.from(data,'base64'))
 }
 const profile=async(x,z)=>await p.evaluate(([x,z])=>qa.profile(x,z),[x,z])
 let first=await profile(-.745,85)
 console.log('first',first.join(','),await p.evaluate(()=>[qa.world.pack.stats(),qa.car.wheels.map(w=>[w.bed,w.rut,w.spray])]))
 await shot('side',[2.42,.75,83],[0,0,85],51)
 await shot('back',[0,1.31,76],[0,0,89])
 await shot('tire',[-.12,.45,85.32],[-.74,0,85],57)
 await shot('over',[.08,1.61,85.49],[0,0,85.31],49)
 await p.evaluate(()=>qa.car.reset(0,0,0));await p.evaluate(()=>qa.render(.01))
 const persist=await profile(-.745,85)
 assert.deepEqual(persist,first)
 await p.evaluate(()=>qa.car.reset(0,72,0))
 await shot('return',[2.42,.75,83],[0,0,85],51)
 console.log('second run',await p.evaluate(()=>qa.dig(0,105,34)))
 let second=await profile(-.745,85)
 console.log('second',second.join(','))
 await shot('twice',[-.15,.18,86],[-.74,0,85],58)
 console.log('asphalt',await p.evaluate(()=>qa.dig(0,31,25)))
 const wet=await profile(-.745,21)
 console.log('wet depth',Math.min(...wet))
 assert.ok(Math.min(...first)<-15&&Math.max(...first)>6&&Math.min(...second)<=Math.min(...first)&&Math.min(...wet)===0)
 let loose=await p.evaluate(()=>{
  let r=qa.world.road
  for(let z=113;z>-230;z-=5)for(let x=-12;x<19;x+=1){
    if(Math.abs(x)<9||x>12||x<-12)continue
    if(Array.from({length:15},(_,j)=>r.surface(x,z-j)==='loose'&&!qa.world.town.nearby(x,z-j).some(o=>Math.hypot(x-o.x,z-j-o.z)<o.r+4)).every(Boolean))return [x,z]
  }
 })
 if(loose){
  let [x,z]=loose;console.log('loose drive',loose,await p.evaluate(([x,z])=>qa.dig(x,z,11),loose))
  let snow=await profile(x-.745,z-5);console.log('loose',snow.join(','))
  await shot('yard',[x+1.7,1.01,z-7],[x,.41,z-5],54)
  assert.ok(Math.min(...snow)<Math.min(...first))
 }
 console.log('all OK')
 }finally{await b.close()}
})()
