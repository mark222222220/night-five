const {chromium}=require('playwright'),fs=require('node:fs')
;(async()=>{
 let b=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-gpu']})
 try{
 let p=await b.newPage({viewport:{width:1440,height:900}})
 p.on('console',m=>console.log(m.type(),m.text().slice(0,340)))
 p.on('pageerror',e=>console.log('ERROR',e.message.slice(0,300)))
 await p.goto('file://'+process.cwd()+'/qa.html')
 await p.waitForFunction('window.qa?.frame()>6',null,{timeout:50000})
 await p.keyboard.press('w');await p.waitForTimeout(1000)
 await p.evaluate(()=>{
  let q=qa
  console.log('frame',q.frame(),'mask tris',q.drawExterior.depthOnly.children[0]?.geometry.index.count/3)
  q.pause(true)
  document.getElementById('pause').hidden=true
  q.pic=(yaw,pitch,occlude)=>{
   q.look(yaw,pitch)
   q.drawExterior.depthOnly.visible=occlude
   q.render(0)
   return q.renderer.domElement.toDataURL('image/png').split(',')[1]
  }
 })
 let i=0
 for(let [yaw,tilt] of [[0,0],[.903,.04],[1.6,.05],[3.147,.025],[-.64,.11],[0,.54],[.72,-.16],[.125,.22]]){
  for(let mode of [true,false]){
   let data=await p.evaluate(a=>qa.pic(...a),[yaw,tilt,mode])
   fs.writeFileSync('cover-'+i+'-'+(+mode)+'.png',Buffer.from(data,'base64'))
  }
  i++
 }
 }finally{await b.close()}
})()
