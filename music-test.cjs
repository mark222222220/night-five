const {chromium}=require('playwright'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-gpu','--mute-audio']})
 try{
 const p=await b.newPage({viewport:{width:1366,height:850},locale:'ru-RU'})
 const errors=[],links=[],media=[]
 p.on('pageerror',e=>{errors.push(e.message.slice(0,200));console.log(errors.at(-1))})
 p.on('request',r=>{if(/^https?:/.test(r.url())&&r.isNavigationRequest())links.push(r.url().slice(0,90))})
 p.on('response',r=>{
   if(r.request().resourceType()==='media'&&r.ok()&&r.url().startsWith('https://')){
     const host=new URL(r.url()).hostname
     if(/(^|\.)yandex\.(net|ru|com)$/.test(host))media.push([host,r.status()])
   }
 })
 const artist=process.argv.includes('--artist')
 const key=k=>p.keyboard.press(k)
 await p.goto('file://'+path.resolve(process.argv[2]||'qa.html'),{timeout:100000});await p.waitForFunction('document.getElementById("boot").hidden',null,{timeout:100000})
 assert.equal(links.length,0)
 await key('k');await key('y')
 await p.locator('#musicUrl').fill('https://music.yandex.ru.evil.invalid/track/1')
 await p.locator('#yConnect').click()
 assert.equal(await p.locator('#ySlot iframe').count(),0)
 await p.locator('#musicUrl').fill(artist?'https://music.yandex.ru/artist/3095130?utm_source=web&utm_medium=copy_link':'https://music.yandex.ru/album/419460/track/71263?utm_source=copy-link')
 await p.locator('#yConnect').click()
 const f=p.frameLocator('#ySlot iframe')
 const timer=async()=>{
   const txt=await f.locator('body').innerText({timeout:15000})
   const match=txt.match(/(?:^|\n)(\d+):([0-5]\d)(?=\n|$)/)
   return match?60*Number(match[1])+Number(match[2]):null
 }
 // The player controls appear before buffering has finished. The widget
 // creates its playback counter later, once the media can actually play.
 const waitUntilPlaying=async(minimum,timeout)=>{
   const started=Date.now()
   let last=null
   do{
     last=await timer()
     if(last!==null&&last>=minimum)return last
     await p.waitForTimeout(300)
   }while(Date.now()-started<timeout)
   throw Error('Playback did not reach '+minimum+'s. Last counter '+last+', media '+JSON.stringify(media))
 }
 await f.getByText(artist?'Хаски':'Gimme Shelter',{exact:true}).first().waitFor({state:'visible',timeout:50000})
 await f.locator('button').first().waitFor({state:'visible',timeout:33000})
 console.log('embed',links,await timer())
 const clicked=Date.now()
 await f.locator('button').first().click({timeout:20000})
 await p.waitForTimeout(3800)
 await p.screenshot({path:'music35-start.jpg',quality:90})
 console.log('widget', (await f.locator('body').innerText()).slice(0,200))
 const before=await waitUntilPlaying(1,35000)
 console.log('before',before,'seconds, startup ms',Date.now()-clicked,'media',media)
 await p.screenshot({path:'music32.jpg',quality:94})
 await p.locator('#play').click()
 await p.keyboard.down('w')
 await p.waitForTimeout(3800)
 await p.keyboard.up('w')
 const frame=await p.locator('#ySlot iframe').elementHandle()
 await key('o')
 await p.locator('#yReturn').waitFor({state:'visible',timeout:4500})
 await p.waitForTimeout(500)
 await p.screenshot({path:'aux35.jpg',quality:94})
 assert.ok(await frame.evaluate(n=>n===document.querySelector('#ySlot iframe')))
 if(await p.evaluate(()=>!!window.qa))assert.ok(await p.evaluate(()=>!qa.s.paused&&qa.s.deck&&qa.s.ym&&qa.car.speed>0))
 console.log('rapid control',await timer(),'iframe same',await p.locator('#ySlot iframe').boundingBox())
 await p.locator('#yReturn').click()
 await p.keyboard.press(']')
 await p.locator('#yReturn').waitFor({state:'visible',timeout:4500})
 await p.locator('#yChange').click()
 assert.ok(await frame.evaluate(n=>n===document.querySelector('#ySlot iframe')))
 const after=await waitUntilPlaying(before+2,15000)
 await p.screenshot({path:'music32after.jpg',quality:94});console.log('after',after, await p.evaluate(()=>window.qa?[qa.car.speed,qa.s.ym,qa.s.playing]:null))
 await p.getByText('Камера',{exact:true}).click()
 await p.locator('button[data-view=out]').click()
 await p.screenshot({path:'settings32.jpg',quality:94})
 await p.getByText('Музыка',{exact:true}).click()
 console.log('music again',await timer())
 await p.locator('#yStop').click()
 assert.equal(await p.locator('#ySlot iframe').count(),0)
 await p.locator('#pp').click()
 await p.locator('#play').click()
 await key('1')
 console.log('errors',errors,await p.evaluate(()=>window.qa?[qa.s.exterior,qa.s.ym,qa.s.playing]:null))
 assert.deepEqual(errors,[])
 assert.ok(before>0&&after>=before+2)
 assert.ok(media.length>0,'Expected a successful Yandex media response')
 }finally{await b.close()}
})()
