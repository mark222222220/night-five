// Play the live radio and drift on the training lot at 120 Hz.
// The DOM player and WebGL cabin are captured together. Bounce the same
// audio graph with the recorded states to avoid recorder timing jitter.
const {chromium}=require('playwright'),fs=require('node:fs'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-gpu','--mute-audio']})
 const dir='take35'
 fs.mkdirSync(dir,{recursive:true})
 try{
  const p=await b.newPage({viewport:{width:1440,height:900}})
  const errors=[]
  p.on('pageerror',e=>{errors.push(e.message);console.log(e.message.slice(0,320))})
  await p.addInitScript(()=>{
   const orig=window.requestAnimationFrame.bind(window)
   window.requestAnimationFrame=f=>orig(t=>{if(!window.hold)f(t)})
   window.AudioContext=class{constructor(){
    const a=new OfflineAudioContext(2,20*48000,48000)
    Object.defineProperties(a,{currentTime:{get:()=>window.time35||0},state:{get:()=>'running'}})
    return a
   }}
  })
  await p.goto('file://'+process.cwd()+'/qa.html')
  await p.waitForFunction('window.qa?.frame()>4',null,{timeout:55000})
  await p.evaluate(()=>{
   window.hold=true
   const q=qa,{s,car:c}=q
   const only=(o,ks)=>Object.fromEntries(ks.split(' ').map(k=>[k,o[k]]))
   const inputs={0:['KeyO'],10:['KeyK'],61:['BracketRight'],106:['KeyO'],129:['Digit3','Digit0','KeyW'],219:['KeyA','Space'],231:['-Space'],277:['-KeyW'],292:['-KeyA'],299:['KeyS'],342:['-KeyS']}
   s.volume=q.opt.volume=.82
   window.take35=n=>{
    window.time35=n/30
    const keys=inputs[n]||[]
    for(const k of keys){
     const code=k.replace('-','')
     window.dispatchEvent(new KeyboardEvent(k[0]==='-'?'keyup':'keydown',{code}))
     if(!['KeyW','KeyS','KeyA','Space'].includes(code))window.dispatchEvent(new KeyboardEvent('keyup',{code}))
    }
    const input=q.input()
    for(let i=0;i<4;i++)q.physics(1/120,input)
    const data=q.capture(1/30,n>=106)
    const a=only(s,'time radioFx volume exterior window gas city traffic passSide turn blink heat defrost wipe wiper')
    const b=only(c,'running starting x z rpm engineLoad clutch damage speed lateral gear hand shiftTime slip drift')
    b.wheels=c.wheels.map(w=>only(w,'surface rut spray load slip'))
    return {data,state:{a,b,keys},clock:s.trackTime}
   }
  })
  let states=[]
  for(let n=0;n<360;n++){
   const {data,state,clock}=await p.evaluate(n=>take35(n),n)
   const file=dir+'/'+String(n).padStart(4,'0')+'.jpg'
   if(data)fs.writeFileSync(file,Buffer.from(data,'base64'))
   else await p.screenshot({path:file,quality:96})
   if(n%30===0)console.log(n,clock.toFixed(2),[state.b.x,state.b.z,3.6*Math.hypot(state.b.lateral,state.b.speed),state.b.drift*57.296,state.b.damage].map(x=>+x.toFixed(3)))
   states.push(state)
  }
  fs.writeFileSync(dir+'/drives.json',JSON.stringify(states))
  const peak=Math.max(...states.map(s=>Math.abs(s.b.drift)*180/Math.PI))
  console.log('peak',peak,'damage',states.at(-1).b.damage)
  assert.ok(peak>32&&states.at(-1).b.damage===0)
  assert.deepEqual(errors,[])
 }finally{await b.close()}
})()
