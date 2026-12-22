const {chromium}=require('playwright');(async()=>{
let b=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-gpu']})
try{
 let p=await b.newPage({viewport:{width:1440,height:900}})
 p.on('pageerror',e=>console.log('Err',e.message));p.on('console',m=>console.log(m.type(),m.text().slice(0,1200)))
 await p.goto('file://'+process.cwd()+'/qa.html');await p.waitForFunction('window.qa?.frame()>4',null,{timeout:30000})
 const dump=async k=>console.log(k,await p.evaluate(()=>{let c=qa.car;return [(c.speed*3.6).toFixed(2),c.running,c.gear,c.x.toFixed(2),c.z.toFixed(2),c.yaw.toFixed(3),c.steer.toFixed(3),c.damage.toFixed(2),qa.frame(),qa.s.time,qa.s.light]}))
 await dump('initial')
 for(let key of ['w','ArrowUp','ц']){
  if(key==='ц')await p.evaluate(()=>window.dispatchEvent(new KeyboardEvent('keydown',{key:'ц',code:'KeyW'})));else await p.keyboard.down(key)
  await p.waitForTimeout(3500);await dump(key)
  if(key==='w'){await p.keyboard.down('d');await p.waitForTimeout(130);await p.keyboard.up('d');await p.waitForTimeout(600);await dump('tap')}
  if(key==='ц')await p.evaluate(()=>window.dispatchEvent(new KeyboardEvent('keyup',{key:'ц',code:'KeyW'})));else await p.keyboard.up(key)
  await p.keyboard.press('p')
 }
}finally{await b.close()}})()
