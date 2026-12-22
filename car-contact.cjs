const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs')
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-gpu']})
 try{
 const p=await b.newPage({viewport:{width:1360,height:850}}),errors=[]
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 await p.goto('file://'+process.cwd()+'/qa.html')
 await p.waitForFunction('window.qa?.frame()>4')
 const data=await p.evaluate(()=>{
  const q=qa,tw=q.world.town,traffic=tw.traffic
  q.pause(true);document.getElementById('pause').hidden=true
  q.s.light=1
  const a=q.car,b=traffic[2],x0=b.x,z0=b.z,geo=b.near.attributes.position,stored=geo.data.array.slice(0)
  a.reset(-2,86,Math.PI+.28);a.ignite()
  let start=null,touch=null,st=null
  for(let i=0;i<120*6;i++){
   q.physics(1/120,{keys:true,gas:a.damage?0:1})
   if(b.damage&&start===null){start=i;touch=[b.vx,b.vz,b.spin];st=a.speed}
   if(i%8===0)q.capture(8/120,false)
  }
  const changed=geo.data.array.filter((value,i)=>i%9<3&&Math.abs(value-stored[i])>.0002).length
  return {start,touch,speedAfter:st,us:a.damage,them:b.damage,dx:b.x-x0,dz:b.z-z0,changed,finite:geo.data.array.every(Number.isFinite),free:b.free}
 })
 console.log(data)
 assert.ok(data.free&&data.us>0&&data.them>0&&data.finite&&data.changed>100&&Math.hypot(data.dx,data.dz)>.5)
 const npc=await p.evaluate(()=>{
  const q=qa,r=q.world.road,v=q.world.town.traffic.findLast(c=>c.route&&!c.free),a=q.car
  a.reset(v.x+11,v.z,0)
  const origin=[v.x,v.z,v.yaw]
  const trials=[]
  for(let i=0;i<1500;i++){
    if(i%240===0)a.reset(v.x+11,v.z,0)
    q.physics(1/120,{gas:0})
    if(i%30===0){
     const x=v.x-.756*Math.cos(v.yaw),z=v.z-.756*Math.sin(v.yaw)
     trials.push([r.surface(x,z),q.world.pack.height(x,z)])
    }
  }
  return {origin,trials}
 })
 console.log(npc)
 assert.ok(npc.trials.some(([s,y])=>s==='ice'&&y===0))
 assert.ok(npc.trials.some(([s,y])=>s==='packed'&&y<-.015))
 assert.deepEqual(errors,[])
 }finally{await b.close()}
})()
