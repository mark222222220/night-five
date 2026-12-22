const {chromium}=require('playwright'),fs=require('node:fs')
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-gpu']})
 try{
 const p=await b.newPage({viewport:{width:1040,height:720}})
 const err=[]
 p.on('pageerror',e=>{console.log('error',e.message.slice(0,1300));err.push(e.message)})
 p.on('console',m=>{if(m.type()!=='log')console.log(m.type(),m.text().slice(0,2200))})
 await p.goto('file://'+process.cwd()+'/qa.html')
 await p.waitForFunction('window.qa?.frame()>3')
 const data=await p.evaluate(()=>qa.bake(qa))
 if(err.length||data.length<60000)throw Error('render failed')
 fs.writeFileSync('reflections.jpg',Buffer.from(data,'base64'))
 fs.writeFileSync('reflections.js',"export default 'data:image/jpeg;base64,"+data+"'\n")
 console.log('Baked',data.length)
 }finally{await b.close()}
})()
