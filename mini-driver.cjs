const {chromium}=require('playwright'),fs=require('node:fs'),assert=require('node:assert/strict')
module.exports=async function session(run,options={}) {
 const b=await chromium.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-gpu']})
 try{
  let p=await b.newPage({viewport:{width:1536,height:960},...options})
  const errors=[]
  p.on('pageerror',e=>{const msg=e.message.slice(0,540);console.log('error',msg);errors.push(msg)})
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,680)); if(m.type()!=='debug')console.log(m.type(),m.text().slice(0,590))})
  await p.addInitScript(()=>{
   const orig=window.requestAnimationFrame.bind(window)
   window.requestAnimationFrame=f=>orig(t=>{if(!window.hold)f(t)})
  })
  await p.goto('file://'+process.cwd()+'/qa.html')
  await p.waitForFunction('window.qa?.frame()>5',null,{timeout:50000})
  await p.evaluate(()=>{window.hold=true;qa.s.paused=false;document.getElementById('pause').hidden=true})
  const save=async (path,args=[])=>fs.writeFileSync(path,Buffer.from(await p.evaluate(a=>qa.still(...a),args),'base64'))
  await run(p,save,errors)
  assert.deepEqual(errors,[])
 }finally{await b.close()}
}
