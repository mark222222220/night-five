const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
const b=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-gpu']})
try{
 const p=await b.newPage({viewport:{width:1280,height:800}})
 await p.addInitScript(()=>{
  const decode=HTMLImageElement.prototype.decode
  let go;window.decoding=new Promise(resolve=>{go=resolve});window.resumeImages=go
  HTMLImageElement.prototype.decode=async function(){await decoding;return decode.call(this)}
 })
 await p.goto('file://'+process.cwd()+'/qa.html',{waitUntil:'domcontentloaded'})
 assert.ok(await p.evaluate(()=>!window.qa))
 await p.keyboard.down('ArrowUp')
 await p.evaluate(()=>resumeImages())
 await p.waitForFunction('window.qa?.frame()>3')
 await p.waitForTimeout(2750)
 await p.keyboard.up('ArrowUp')
 const state=await p.evaluate(()=>[qa.car.running,qa.car.speed*3.6,qa.car.z,qa.s.light]);console.log('held during boot',state)
 assert.ok(state[0]&&state[1]>8&&state[2]<103&&state[3]===1)
 await p.evaluate(()=>{window.dispatchEvent(new Event('blur'))})
 assert.ok(await p.evaluate(()=>qa.s.paused))
 await p.keyboard.down('w')
 assert.ok(await p.evaluate(()=>!qa.s.paused))
 await p.keyboard.up('w')
 console.log('blur resume OK')
 await p.reload({waitUntil:'domcontentloaded'})
 assert.ok(await p.evaluate(()=>!window.qa))
 await p.keyboard.press('0')
 await p.keyboard.down('w')
 await p.evaluate(()=>resumeImages())
 await p.waitForFunction('window.qa?.frame()>3',null,{timeout:55000})
 await p.waitForTimeout(1750)
 await p.keyboard.up('w')
 const pos=await p.evaluate(()=>[qa.car.running,qa.car.x,qa.car.z,qa.s.light])
 console.log('parking during boot',pos)
 assert.ok(pos[0]&&pos[1]>9&&Math.abs(pos[2]-50)<.2&&pos[3]===1)
}finally{await b.close()}
})()
