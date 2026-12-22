// Frame-accurate capture of the cockpit and chase cameras in the QA build.
// A test driver supplies inputs at 120 Hz. A separate audio pass renders the
// same Web Audio graph using the recorded drivetrain and cabin states.
const {chromium}=require('playwright'), fs=require('node:fs'), assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-gpu']})
 const dest='film'
 fs.mkdirSync(dest,{recursive:true})
 try{
 const p=await browser.newPage({viewport:{width:1536,height:960}})
 const err=[]
 p.on('pageerror',e=>{console.log(e.message.slice(0,450));err.push(e.message)})
 p.on('console',m=>{if(m.type()==='error')err.push(m.text())})
 await p.addInitScript(()=>{
   let orig=window.requestAnimationFrame.bind(window)
   window.requestAnimationFrame=f=>orig(t=>{if(!window.still)f(t)})
 })
 await p.goto('file://'+process.cwd()+'/qa.html')
 await p.waitForFunction('window.qa?.frame()>4',null,{timeout:55000})
 await p.evaluate(()=>{
  window.still=true
  const q=qa,{car:c,s}=q, drive=q.pilot(q.world.road.bypass)
  let tick=0,segment=0,parking=0
  // Replay the parking-lot test through the actual keyboard handlers.
  const parkKeys={0:['KeyW'],114:['KeyA','Space'],129:['-Space'],167:['-KeyA','-KeyW'],205:['Tab'],195:['KeyS'],270:['-Tab'],239:['-KeyS']}
  function parkingKeys(frame){
   for(let code of parkKeys[frame]||[]){
    let release=code.startsWith('-')
    window.dispatchEvent(new KeyboardEvent(release?'keyup':'keydown',{code:code.replace('-','')}))
   }
  }
  s.paused=false
  document.getElementById('pause').hidden=true
  const keys={16:'Enter',46:'KeyF',60:'KeyE',175:'KeyZ',276:'KeyX',326:'KeyC'}
  const advance=()=>{for(let j=0;j<4;j++){
   const u=segment===2?q.input():drive(c)
   if(tick<93)u.gas=0
   else if(tick<259)u.gas=1
   q.physics(1/120,u)
  }}
  const only=(object,names)=>Object.fromEntries(names.split(' ').map(n=>[n,object[n]]))
  window.take=()=>{
   if(segment===2){
    const f=tick-parking
    parkingKeys(f)
    // The test driver's free look settles behind the boot before turning.
    if(f<111)q.look(-.94*(.5+.5*Math.cos(Math.PI*f/110)),-.11*(1-f/110))
    if(f>=205&&f<270)q.look(-.55*Math.sin((f-205)*Math.PI/65),-.09*Math.sin((f-205)*Math.PI/65))
   }
   let event=keys[tick]
   if(event)q.action(event)
   advance()
   let data=q.capture(1/30)
   const a=only(s,'exterior time window volume gas city traffic passSide turn blink heat defrost wipe wiper')
   const b=only(c,'running starting x z rpm engineLoad clutch damage speed lateral gear hand shiftTime slip drift')
   b.wheels=c.wheels.map(w=>only(w,'surface rut spray load slip'))
   const d=segment===2?(tick-parking+1)/30:drive.progress
   const state={a,b,event,segment,d,bank:q.eye.rotation.z,fov:q.eye.fov}
   tick++
   const target=(segment===0&&d>154)?647:null
   if(segment===1&&d>793){
    segment=2;parking=tick
    q.action('Digit0');s.wiper=0
   }
   if(target){
    segment++
    // Simulate the road between excerpts at the same fixed step.
    let limit=2100
    while(drive.progress<target&&limit-->0&&!c.damage){
     advance();tick++
     if(tick%4===0)q.capture(4/30,false)
    }
    if(limit<=0||c.damage)throw Error('Off course at '+drive.progress)
    q.action('Digit3')
   }
   return {data,state}
  }
 })
 let states=[]
 for(let i=0;i<1650;i++){
  let {data,state}=await p.evaluate(()=>take())
  if(i%60===0||states.at(-1)?.segment!==state.segment)console.log('Frame',i,'part',state.segment,'m',state.d.toFixed(2),'v',(state.b.speed*3.6).toFixed(2),'drift',(state.b.drift*180/Math.PI).toFixed(2),new Date().toISOString())
  fs.writeFileSync(dest+'/'+String(i).padStart(4,'0')+'.jpg',Buffer.from(data,'base64'))
  states.push(state)
  if(state.b.damage||err.length)throw Error('capture '+i+' '+err.join(' ').slice(0,480))
  if(state.segment===2&&state.d>=9.45)break
 }
 fs.writeFileSync(dest+'/drives.json',JSON.stringify(states))
 console.log('Recorded',states.length,'peak drift',Math.max(...states.map(s=>Math.abs(s.b.drift)*180/Math.PI)))
 assert.ok(states.at(-1).segment===2&&states.at(-1).d>=9.45)
 assert.ok(states.some(s=>s.segment===2&&Math.abs(s.b.drift)>.58)&&states.some(s=>s.segment===2&&s.a.exterior&&s.fov>38))
 console.log('Max lean',Math.max(...states.map(s=>Math.abs(s.bank)*180/Math.PI)))
 }finally{await browser.close()}
})()
