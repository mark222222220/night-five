const {chromium}=require('playwright');(async()=>{
let b=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-gpu']})
try{
let p=await b.newPage({viewport:{width:1440,height:900}})
p.on('pageerror',e=>console.log('ERROR',e));p.on('console',m=>console.log(m.type(),m.text().slice(0,900)))
const press=async k=>p.keyboard.press(k),wait=ms=>p.waitForTimeout(ms),shot=k=>p.screenshot({path:'pole-'+k+'.jpg',quality:96})
await p.goto('file://'+process.cwd()+'/qa.html');await p.waitForFunction('window.qa?.frame()>3',null,{timeout:55000})
await press('f');await wait(300);await shot('spawn');await p.waitForFunction('qa.s.time>=9')
await p.evaluate(()=>{
 qa.car.reset(0,-12,-.203)
 qa.action('Enter');qa.trafficStart=qa.world.town.traffic.filter(v=>v.route).map(c=>[c.x,c.z])
 let n=0
 qa.control=(a,inp)=>{
  if(a.damage)qa.control=null
  return {...inp,gas:!a.damage && n++>175?1:0}
 }
});await wait(960);await shot('pre')
await p.waitForFunction('qa.car.damage>.01',null,{timeout:10000});await wait(78);await shot('hit');await wait(1300);await shot('after')
let status=()=>p.evaluate(()=>{let c=qa.car;return [c.x,c.z,c.speed,c.damage,c.dent,c.wheels.map(w=>w.locked),c.leftLight,c.rightLight,c.running,c.disabled,c.pull]})
console.log('traffic',await p.evaluate(()=>[qa.trafficStart,qa.world.town.traffic.filter(v=>v.damage>0).length]));console.log('post',await status());const st=await status()
if(!st[5][0]||st[6]!==0||st[7]!==1)throw Error('Unexpected collision site')
await press('m');await wait(1200);await shot('repaired');console.log('fixed',await status())
}finally{await b.close()}
})()
