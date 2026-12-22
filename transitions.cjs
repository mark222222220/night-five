const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
const browser=await chromium.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-gpu']})
try{
 const p=await browser.newPage({viewport:{width:1440,height:900},deviceScaleFactor:2})
 const errors=[]
 p.on('console',m=>{if(['warning','error'].includes(m.type()))errors.push(m.text().slice(0,320))})
 p.on('pageerror',e=>errors.push(e.message.slice(0,300)))
 await p.goto('file://'+process.cwd()+'/qa.html')
 await p.waitForFunction('window.qa?.frame()>6',null,{timeout:50000})
 const key=k=>p.keyboard.press(k), wait=t=>p.waitForTimeout(t)
 const stats=()=>p.evaluate(()=>[qa.renderer.domElement.width,qa.renderer.domElement.height,qa.opt.quality,qa.opt.adaptive,qa.opt.sport])
 await key('w');await wait(750)
 await key('Escape')
 const check=async(name,v)=>{const a=await stats();console.log(name,a);assert.deepEqual(a,v)}
 const on=async(k,state)=>{await p.locator('[data-k='+k+']').setChecked(state);await wait(160)}
 const select=async n=>{await p.locator('[data-k=quality]').selectOption(String(n));await wait(450)}
 await on('adaptive',false);await on('sport',false)
 await check('native',[2240,1400,2,false,false])
 for(const [quality,w,h] of [[0,1152,720],[1,1600,1000],[2,2240,1400]]){
  await select(quality);await check('level '+quality,[w,h,quality,false,false])
  await key('Escape');await wait(520)
  await p.screenshot({path:'quality-'+quality+'.jpg',quality:94,scale:'css'})
  await key('Escape')
 }
 await on('sport',true);await on('adaptive',true)
 await p.evaluate(()=>{for(let j=0;j<38;j++)qa.pace.count(.073)})
 await check('drop',[1200,750,2,true,true])
 await key('Escape');await wait(180)
 await p.screenshot({path:'quality-lowest.jpg',quality:94,scale:'css'})
 await p.evaluate(()=>{for(let j=0;j<2000;j++)qa.pace.count(.0167)})
 await check('recover',[2240,1400,2,true,true])
 await p.setViewportSize({width:1100,height:720})
 await wait(140)
 await key('o');await wait(950)
 await p.screenshot({path:'quality-radio.jpg',quality:96,scale:'css'})
 await key('o');await wait(600)
 const statsEnd=await p.evaluate(()=>[qa.s.light,qa.car.running,qa.car.gear,qa.s.paused,qa.renderer.getContext().getError()])
 console.log('after',statsEnd)
 assert.deepEqual(statsEnd,[1,true,1,false,0])
 assert.deepEqual(errors,[])
}finally{await browser.close()}
})()
