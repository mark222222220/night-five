const {chromium}=require('playwright'),fs=require('node:fs')
;(async()=>{
 const browser=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-gpu']})
 try{
 let page=await browser.newPage({viewport:{width:1480,height:930}})
 let errors=[]
 page.on('pageerror',e=>{console.log('error',e.message.slice(0,1300));errors.push(e.message)})
 page.on('console',m=>{if(m.type()!=='log')console.log(m.type(),m.text().slice(0,2200))})
 await page.goto('file://'+process.cwd()+'/qa.html')
 await page.waitForFunction('window.qa?.frame()>4')
 let pre=process.argv[2]||'street'
 console.log('start',await page.evaluate(()=>performance.now()))
 await page.keyboard.press('Enter');await page.keyboard.press('f')
 await page.waitForTimeout(850);await page.screenshot({path:pre+'on.jpg',quality:98})
 console.log('locations',await page.evaluate(()=>{
  const q=qa
  q.pause(true);document.getElementById('pause').hidden=true
  q.still=([pos,at,fov=65,car,light=1])=>{
    if(car){q.car.reset(...car);q.s.light=light;q.car.running=true}
    q.render(.00001)
    const {renderer,world}=q,c=q.eye.clone()
    c.position.set(...pos);c.lookAt(...at);c.fov=fov;c.updateProjectionMatrix();c.updateMatrixWorld()
    world.draw(c,false,2)
    renderer.setRenderTarget(null);renderer.clear();renderer.render(world.scene,c)
    return renderer.domElement.toDataURL('image/jpeg',.984).split(',')[1]
  }
  return q.world.town.instances.filter(i=>i[0].startsWith('Flat')).slice(0,5)
 }))
 async function shot(name,...args){
   const data=await page.evaluate(args=>qa.still(args),args)
   fs.writeFileSync(pre+name+'.jpg',Buffer.from(data,'base64'))
 }
 await shot('rear',[-2.87,1.27,101.3],[-5.2,.75,97],45,[0,105,-.42])
 await shot('detail',[-4.01,1.001,99.34],[-5.32,.61,99.12],55,[-4,105,-.224])
 await shot('rubber',[-3.13,.52,98.1],[-4.36,.44,98.29],58,[-1,105,-.42])
 await shot('backauto',[-2.36,1.48,93.54],[-5.2,.83,97.06],47,[0,90,-2.46])
 await shot('sedan',[.64,1.3,110.52],[5.41,.91,109.01],54,[0,115,.83])
 await shot('doors',[-5.6,1.54,96],[-11.12,2.04,91],53,[-2,95,-.95])
 await shot('porch',[-5.13,1.44,91],[-10.31,1.19,91.4],54,[-1,91,-1.58])
 await shot('glass',[-7.35,5.31,92],[-11.63,5,91],54)
 await shot('houses',[2,2.11,107],[-11.,6.31,90],53,[0,104,.04])
 await shot('parked',[-1.1,1.51,76.2],[-5.4,.8,80],41,[-.11,74,-2.36])
 await shot('junction',[.25,1.47,68],[1,1.9,43],54,[0,71,0])
 await shot('pole',[1.8,1.18,88.16],[5.3,1.,85],53,[1,90,.61])
 await shot('branch',[.38,1.45,98],[-8.2,3.29,91],46,[0,97,-.76],2)
 await shot('pillar',[1.34,1.04,1.97],[-8,2.6,-8],57,[2,2,-.71],1)
 if(errors.length) throw Error(errors.join('\n').slice(0,1210))
 }finally{await browser.close()}
})()
