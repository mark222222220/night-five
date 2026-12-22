const {chromium}=require('playwright')
;(async()=>{
const b=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-gpu']})
try{
const p=await b.newPage({viewport:{width:1536,height:960},deviceScaleFactor:+process.argv[2]||1})
p.on('pageerror',e=>console.log('ERR',e.message.slice(0,300)));p.on('console',m=>{if(['error','warning'].includes(m.type()))console.log(m.type(),m.text().slice(0,600))})
await p.goto('file://'+process.cwd()+'/'+(process.argv[3]||'qa.html'));await p.waitForFunction('window.qa?.frame()>6',null,{timeout:35000})
console.log('start',await p.evaluate(()=>{
 let {world:w,renderer:r}=qa,gl=r.getContext(),debug=gl.getExtension("WEBGL_debug_renderer_info")
 const names={},name=t=>{if(!t)return 'screen';return t.width+'x'+t.height}
 const root=r.render, counts={}
 let i=r.info;i.autoReset=false
 const samples=[];let running=false
 r.render=function(scene,cam){
  let id=name(r.getRenderTarget())+(scene===w.scene?'w':scene.children.length>3?'c':'p')+cam.layers.mask
  let before=performance.now()
  const a=i.render.calls,t=i.render.triangles
  if(!window.perfSkip||!window.perfSkip.test(id))root.call(r,scene,cam)
  if(running){
   const entry=counts[id]??=( {count:0,ms:0,tris:0,calls:0})
   entry.ms+=(performance.now()-before);entry.tris+=i.render.triangles-t;entry.calls+=i.render.calls-a;entry.count++
  }
 }
 const frame=()=>new Promise(res=>requestAnimationFrame(res))
 window.profile=async(n,skip,run)=>{
  window.perfSkip=skip?new RegExp(skip):null
  for(let k in counts)delete counts[k]
  await frame();await frame()
  let times=[],start=performance.now()
  running=true
  for(let j=0;j<n;j++){
    let last=performance.now()
    i.reset();await frame()
    times.push(performance.now()-last)
  }
  running=false
  let fps=n*1000/(performance.now()-start)
  times.sort((a,b)=>a-b)
  const round=v=>Math.round(v*100)/100
  let a=Object.fromEntries(Object.entries(counts).map(([k,v])=>[k,[round(v.calls/n), Math.round(v.tris/n), round(v.ms/n)]]))
  return {fps:round(fps),p50:round(times[n>>1]),p90:round(times[Math.floor(n*.9)]),...run?{passes:a}:{}}
 }
 return [performance.now(),gl.drawingBufferWidth,gl.drawingBufferHeight,debug?gl.getParameter(debug.UNMASKED_RENDERER_WEBGL):'n/a',i.memory]
}))
await p.keyboard.press('Enter');await p.keyboard.press('f');await p.waitForTimeout(500)
for(let d of [0,93,296,555]){
 await p.evaluate(d=>{if(!d)return;let pt=qa.world.road.bypass.at(d);qa.car.reset(pt.x,pt.z,pt.yaw);qa.car.running=true;qa.look(0,0)},d)
 console.log(d,JSON.stringify(await p.evaluate(()=>profile(42,'',1))))
}
if(!process.argv[4])for(let skip of ['^screen','1024x512','^576x344','384x220|640x180','^1536x960|^2240x1400','.*']){
 console.log(skip,JSON.stringify(await p.evaluate(skip=>profile(28,skip,0),skip)))
}
console.log('end',await p.evaluate(()=>[qa.renderer.info.memory,qa.world.pack.stats()]))
}finally{await b.close()}
})()
