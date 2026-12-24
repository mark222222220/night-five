import {touch} from './touch.js'
import {makeScore} from './scoring.js'
import {garage} from './garage.js'
import {navigation} from './navigator.js'
import {instruments} from './instruments.js'
import {framePaint,tickSnow} from './paint.js'
import {stock,sanitize} from './trim.js'
import {makeAutoProbe} from './autoProbe.js'
import {makeChase} from './chase.js'
import {makeE34} from './e34.js'
import {makeDriver} from './viewpoint.js'
import {makeGrain} from './grain.js'
import {pacing} from './resolution.js'
import {lens} from './lens.js'
import {makeEnv} from './env.js'
import {bodywork} from "./panels.js"
import * as T from 'three'
import {makeWorld} from './world.js'
import {makeCabin,primeUpholstery} from './cabin.js'
import {makeCar} from './vehicle.js'
import {makeSound} from './sound.js'
import {makeGlass} from './glass.js'
import {clamp} from './roads.js'
import {makeUI} from './ui.js'
async function run(){
const $=id=>document.getElementById(id),D=Math.PI/180,lerp=(a,b,k)=>a+(b-a)*k
const phone=globalThis.__compact??matchMedia('(pointer:coarse)').matches
const preset={...stock,cabMotion:8,instruments:true,mapVisible:true,day:true,brightness:100,seat:1.5,height:0,back:0,fov:66,pitch:9.5,sens:1,motion:.88,bank:5,grain:1.55,precip:1.65,chaseDist:6.1,chaseLift:2.15,exterior:phone,blur:phone?.1:.55,trail:true,shake:.84,lead:true,dead:.09,curve:1,quality:phone?0:2,adaptive:true,manual:false,
  rear:0,rearY:0,left:0,leftY:0,right:0,rightY:0,motorLevel:1,fxLevel:.85,roadLevel:.92,volume:.48,radioFx:.67,wheel:false,steerAxis:0,gasAxis:2,brakeAxis:3,clutchAxis:-1,invert:true,haptic:.54,arcade:true,sport:true}
let saved={}
try{saved=JSON.parse(localStorage.getItem('N5-03')||'{}')}catch{}
const maps=saved.keys||{},opt={...preset,...saved.opt}
sanitize(opt)
// One-time migration of the old fine-grain default. Keep the user's
// seat, key assignments and any explicit choice to turn the grain off.
if(!saved.v32&&opt.grain===.6)opt.grain=preset.grain
if(!saved.v33&&opt.chaseDist===6.7&&opt.chaseLift===2.55){
 opt.chaseDist=preset.chaseDist;opt.chaseLift=preset.chaseLift
}
function save(){try{localStorage.setItem('N5-03',JSON.stringify({opt,keys:maps,v32:true,v33:true}))}catch{}}
const s={day:opt.day,brightness:opt.brightness/100,exterior:opt.exterior,time:0,clock:opt.day?'12:17':'02:17',light:0,window:0,heat:0,defrost:false,turn:0,blink:false,wiper:0,wipe:0,wash:0,sweep:0,lamp:0,cold:false,traffic:0,paused:false,playing:false,volume:opt.volume,radioFx:opt.radioFx,deck:false,track:'',radioTouch:0,gas:0,hand:0,quality:opt.quality}
document.querySelector('#boot b').textContent=globalThis.__compact!=null?'Подготовка города…':s.clock
function updateClock(){
 const clock=(s.day?737:137)+Math.floor(s.time/60)
 s.clock=String(Math.floor(clock/60)%24).padStart(2,'0')+':'+String(clock%60).padStart(2,'0')
}
const gl=$('game').getContext('webgl2',{antialias:!phone,powerPreference:'high-performance',alpha:false})
if(!gl){$('fail').hidden=false;throw Error('WebGL 2')}
const renderer=new T.WebGLRenderer({canvas:$('game'),context:gl,antialias:true})
renderer.autoClear=false
renderer.shadowMap.enabled=true
renderer.shadowMap.type=T.PCFSoftShadowMap
const drawExterior=lens(renderer),grain=makeGrain(renderer),driver=makeDriver()
// Remember held driving keys while geometry and textures are decoding.
const sound=makeSound(s,opt),earlyHeld=new Set()
let earlyDay=false,earlyIgnition=false,earlyParking=false,earlyView=null,earlyMusic=null
function earlyDown(e){
 if(e.metaKey||e.ctrlKey||e.altKey)return
 let code=physical(e)
 if(['KeyO','KeyY','KeyK','Digit5','Digit6'].includes(name(code))&&!e.repeat)earlyMusic=name(code)
 if(name(code)==='Digit4'&&!e.repeat)earlyDay=!earlyDay
 if(name(code)==='Enter'&&!e.repeat)earlyIgnition=true
 if(name(code)==='Digit0'&&!e.repeat)earlyParking=true
 if(['Digit3','Digit1'].includes(name(code))&&!e.repeat)earlyView=name(code)
 earlyHeld.add(code)
 try{sound.unlock()}catch{}
}
function name(code){return Object.keys(maps).find(k=>maps[k]===code)||code}
function earlyUp(e){earlyHeld.delete(physical(e))}
function earlyBlur(){earlyHeld.clear();earlyDay=earlyIgnition=earlyParking=false;earlyView=earlyMusic=null}
addEventListener('keydown',earlyDown,true)
addEventListener('keyup',earlyUp,true)
addEventListener('blur',earlyBlur)
const textures=primeUpholstery()
textures.catch(()=>{}) // loadMaterials will report decoding errors at boot
const world=await makeWorld(), car=makeCar(world.road.surface,world.town.nearby,(a,side,f,kind)=>{
 sound.fx('impact',a);shock=Math.max(shock,a);sideHit=side;impactKind=kind
})
car.reset(0,105,0)
const chase=makeChase(world.town.nearby),exterior=makeE34(world.scene,world.u)
const autoProbe=makeAutoProbe(world,exterior)
exterior.root.visible=false
const shell=new T.Scene(),cam=new T.PerspectiveCamera(64,1,.015,7),eye=new T.PerspectiveCamera(64,1,.045,315)
const mirrors={},mirrorCams=[],mirrorTex={}
for(let [id,w,h,fo] of [['rear',640,180,20],['left',384,220,36],['right',384,220,36]]){
 let tex=mirrors[id]=new T.WebGLRenderTarget(w,h)
 mirrorTex[id]=tex.texture
 mirrorCams.push({id,cam:new T.PerspectiveCamera(fo,w/h,.12,298),tex})
}
const panels=bodywork(shell),cabin=await makeCabin(shell,mirrorTex),glass=makeGlass(shell,drawExterior),lighting=makeEnv(renderer,shell)
drawExterior.cover(shell,cam)
let width,height,frame=0,changed=true
await textures
await exterior.ready
const pace=pacing(px=>{
 const pixel=px/Math.max(width,height)
 renderer.setDrawingBufferSize(width,height,pixel)
 s.renderWidth=renderer.domElement.width
})
function resize(){
 width=innerWidth;height=innerHeight
 s.quality=opt.quality;s.brightness=opt.brightness/100
 pace.configure(Math.min(phone?(opt.quality===0?896:1350):Infinity,Math.max(width,height)*(devicePixelRatio||1)),opt)
 cam.aspect=eye.aspect=width/height;changed=true
}
addEventListener('resize',resize);resize()
let usedPedal=false,resumeOnDrive=false
let held=new Set(),hud=false,phase=-1,wipeWait=0,aim=0,tilt=0,radio=0,glance=0,glanceSpeed=0,focus=false,edge=0,gamepad=null,padEvents=[],turnArmed=false,turnStart=0,
 shock=0,sideHit=1,impactKind='',winTarget=0,winHeld=0,last=0,acc=0
const garageUI=garage(s,car,opt,save,resize,()=>{score.reset();chase.reset();driver.reset();shock=0;cameraMode(true)},exterior.prepare)
await exterior.prepare(garageUI.state.chosen)
const score=makeScore(garageUI.reward)
const navMap=navigation(s,car,world,opt,pause)
const meters=instruments(s,car,opt,score,exterior.wheels,renderer)
const fingers=touch(s,action,()=>sound.unlock())
let ui=makeUI({garageUI,opt,preset,s,car,maps,save,action,world,resize,pause,sound})

const arrows={KeyW:'ArrowUp',KeyS:'ArrowDown',KeyA:'ArrowLeft',KeyD:'ArrowRight'}
const down=code=>fingers.down(code)||held.has(maps[code]||code)||!!arrows[code]&&held.has(arrows[code])&&!Object.values(maps).includes(arrows[code])
function easyStart(){
 if(car.disabled)return
 if(!car.running&&!car.starting){
  if(!opt.manual)car.gear=1
  car.ignite()
  if(!s.light)s.light=1
 }
}
function showDeck(on){
 s.deck=on
 // Centre the actual dashboard only when stopped in the driver's seat.
 focus=on&&!s.exterior&&!s.ym&&Math.abs(car.speed)<1
 if(focus)aim=tilt=edge=0
 ui.deck.show()
}
function resetView(){showDeck(false);aim=tilt=edge=0;held.delete(maps.Tab||'Tab')}
function cameraMode(out){
 s.exterior=opt.exterior=!!out
 resetView();glance=glanceSpeed=radio=0;chase.reset()
 changed=true;save()
}
function pause(next=!s.paused,page=0,studio=null){
 s.paused=next;fingers.release();resumeOnDrive=false;held.clear();winHeld=0;edge=0;changed=true
 s.preview=null;s.studio=studio
 s.atlas=!!next&&page===7
 navMap.open(s.atlas)
 if(s.atlas){showDeck(false);ui.close()}
 else if(s.paused){showDeck(false);ui.open(page)}
 else {ui.close();screen.focus({preventScroll:true})}
 sound.update(0,car)
}
function action(code,viaClick=false){
 if(viaClick&&(code==='ArrowUp'||code==='ArrowDown'))code=code==='ArrowUp'?'Period':'Comma'
 if(code==='Escape'){if(s.deck){if(!ui.deck.fold())showDeck(false)}else pause();return}
 if(code==='Digit7'){pause(!s.atlas,7);return}
 if(s.paused&&!viaClick)return
 if(code==='KeyY'){pause(true,4);return}
 if(code==='Digit6'){pause(true,6);return}
 if(code==='Digit5'){pause(true,5,viaClick?'scent':'cabin');return}
 const music=['KeyK','BracketLeft','BracketRight','Minus','Equal','Digit2']
 if(s.ym&&music.includes(code)){showDeck(true);return}
 if(music.includes(code))s.radioKey=code
 switch(code){
 case 'KeyW':case 'KeyS':case 'ArrowUp':case 'ArrowDown':easyStart();return
 case 'KeyA':case 'KeyD':case 'Space':case 'ShiftLeft':case 'Tab':return
 case 'Enter':car.ignite();break
 case 'KeyF':s.light=s.light?0:1;break
 case 'KeyG':s.light=s.light===2?1:2;break
 case 'KeyQ':case 'KeyR':case 'KeyV':{
  let t=code==='KeyQ'?-1:code==='KeyR'?1:2
  s.turn=t===s.turn?0:t;turnArmed=false;turnStart=s.time;break
 }
 case 'KeyE':if(phase<0)phase=0;break
 case 'KeyT':s.wash=1.5;phase=Math.max(phase,0);sound.fx('washer');break
 case 'KeyC':s.wiper=(s.wiper+1)%4;if(s.wiper&&phase<0)phase=0;break
 case 'KeyB':s.heat=(s.heat+1)%4;break
 case 'KeyN':s.defrost=!s.defrost;break
 case 'KeyZ':case 'KeyX':winTarget=code==='KeyZ'?1:0;winHeld=viaClick?0:s.time+.001;break
 case 'KeyH':hud=!hud;ui.hud(hud);return
 case 'Digit4':
  s.day=opt.day=!s.day;updateClock();changed=true;save()
  if(s.paused)ui.refresh()
  return
 case 'Digit3':cameraMode(!s.exterior);return
 case 'Digit1':cameraMode(false);return
 case 'KeyO':showDeck(!s.deck);break
 case 'Digit2':ui.deck.flip();break
 case 'KeyI':resetView();return
 case 'KeyK':sound.toggle();s.radioTouch=.6;break
 case 'BracketLeft':case 'BracketRight':sound.next(code==='BracketLeft'?-1:1);s.radioTouch=.6;break
 case 'Minus':case 'Equal':ui.deck.adjust('volume',opt.volume+(code==='Minus'?-.05:.05));break
 case 'KeyL':$('songs').click();return
 case 'Period':case 'Comma':opt.manual=true;car.shift(code==='Period'?1:-1);save();break
 case 'KeyU':opt.manual=!opt.manual;save();break
 case 'KeyJ':sound.fx('horn');return
 case 'KeyM':restore(false);break
 case 'KeyP':restore(true);break
 case 'Digit0':restore('parking');break
 default:return
 }
 if(music.includes(code))ui.deck.notice(code)
 sound.fx('click')
}
function restore(home){
 score.reset()
 
 if(home==='parking'){
  car.reset(8,50,Math.PI/2);s.light=1;s.turn=0;car.ignite()
 }else if(home){car.reset(0,105,0);s.light=0;s.turn=0}
 else{
  let nearest=null,dist=Infinity
  for(let road of world.road.paths)for(let p of road.a){
   let d=(p.x-car.x)**2+(p.z-car.z)**2
   if(d<dist&&!world.town.nearby(p.x,p.z).some(o=>(p.x-o.x)**2+(p.z-o.z)**2<(o.r+2.45)**2)){nearest=p;dist=d}
  }
  if(nearest){
   let yaw=nearest.yaw
   if(Math.cos(yaw-car.yaw)<0)yaw+=Math.PI
   car.reset(nearest.x,nearest.z,yaw)
  }else car.reset(0,105,0)
  car.ignite()
 }
 shock=radio=glance=glanceSpeed=0;driver.reset();chase.reset();resetView();changed=true
}
function physical(e){
 if(/^Numpad[01234567]$/.test(e.code))return 'Digit'+e.code.at(-1)
 if(e.code&&e.code!=='Unidentified')return e.code==='NumpadEnter'?'Enter':e.code
 let key=(e.key||'').toLowerCase()
 let i='йцукенгшщзфывапролдячсмить'.indexOf(key)
 if(i>=0&&key)return 'Key'+'QWERTYUIOPASDFGHJKLZXCVBNM'[i]
 if(/^[a-z]$/.test(key))return 'Key'+key.toUpperCase()
 if(['х','ъ','[',']','-','=','+'].includes(key))return ({'х':'BracketLeft','ъ':'BracketRight','[':'BracketLeft',']':'BracketRight','-':'Minus','=':'Equal','+':'Equal'})[key]
 if(/^[01234567]$/.test(key))return 'Digit'+key
 if(key===' ')return 'Space'
 return e.key||''
}
addEventListener('keydown',e=>{
 if(e.metaKey||e.altKey||e.ctrlKey)return
 const code=physical(e)
 if(ui.capture(code)){e.preventDefault();return}
 if(resumeOnDrive&&['KeyW','KeyS','ArrowUp','ArrowDown','Enter','Digit0','KeyP','KeyM'].includes(name(code)))pause(false)
 if(s.paused&&code!=='Escape'){
  if(!e.repeat&&e.target.id!=='musicUrl'){
   if(name(code)==='Digit7'){e.preventDefault();pause(!s.atlas,7)}
   else if(name(code)==='Digit4'&&!s.atlas){e.preventDefault();action('Digit4',true)}
   else if(name(code)==='Digit6'){e.preventDefault();if(s.garage)pause(false);else pause(true,6)}
   else if(name(code)==='Digit5'){e.preventDefault();if(s.studio)pause(false);else pause(true,5)}
   else if(name(code)==='KeyY'){e.preventDefault();pause(false)}
   else if(name(code)==='KeyO'&&$('toDeck')){e.preventDefault();pause(false);action('KeyO')}
  }
  return
 }
 e.preventDefault();let wasHeld=held.has(code);held.add(code)
 if(!wasHeld||['Minus','Equal'].includes(name(code)))action(name(code))
 try{sound.unlock()}catch{}
},true)
addEventListener('keyup',e=>{
 let code=physical(e)
 held.delete(code)
 if(['KeyX','KeyZ'].includes(name(code))&&winHeld){
  if(s.time-winHeld>.25)winTarget=s.window
  winHeld=0
 }
},true)
$('songs').onchange=e=>{if(e.target.files.length){if(s.ym)ui.ym.disconnect()
 sound.load(e.target.files);s.radioKey='KeyL';s.radioTouch=.6
 ui.deck.library();if(s.paused)ui.refresh();else ui.deck.show()};e.target.value=''}
let pointer=null,ray=new T.Raycaster()
function pick(e){
 if(s.exterior)return null
 ray.setFromCamera(new T.Vector2(e.clientX/width*2-1,1-e.clientY/height*2),cam)
 return cabin.pick(ray)
}
let screen=$('game')
screen.tabIndex=0;screen.focus({preventScroll:true})
removeEventListener('keydown',earlyDown,true)
removeEventListener('keyup',earlyUp,true)
removeEventListener('blur',earlyBlur)
if(!document.hidden){
 if(earlyDay)action("Digit4")
 if(earlyView)action(earlyView)
 if(earlyParking)action('Digit0')
 else if(earlyIgnition)action('Enter')
 for(const code of earlyHeld)if(['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowLeft','ArrowDown','ArrowRight','Space','ShiftLeft'].includes(name(code))){
  held.add(code);action(name(code))
 }
 if(earlyMusic)action(earlyMusic)
}
earlyHeld.clear()
screen.oncontextmenu=e=>e.preventDefault()
let saveZoom
screen.addEventListener('wheel',e=>{
 if(s.paused||e.ctrlKey||e.metaKey)return
 if(!s.exterior){
  if(!s.ym&&['Equal','Minus','BracketLeft','BracketRight','KeyK','KeyO','KeyL'].includes(pick(e)))ui.deck.wheel(e)
  return
 }
 e.preventDefault()
 const delta=e.deltaY*(e.deltaMode===1?12:1)
 opt.chaseDist=Math.round(100*clamp(opt.chaseDist+delta*.007,4.7,9.5))/100
 clearTimeout(saveZoom);saveZoom=setTimeout(save,330)
},{passive:false})
screen.onpointerleave=()=>ui.deck.hint()
screen.onpointerdown=e=>{
 ui.deck.hint()
 if(s.paused)return
 screen.focus({preventScroll:true});sound.unlock()
 if(e.button===2){resetView();return}
 pointer={x:e.clientX,y:e.clientY,dist:0};screen.setPointerCapture(e.pointerId)
}
screen.onpointermove=e=>{
 if(s.paused)return
 if(!pointer){const key=pick(e);screen.style.cursor=key?'pointer':'grab';ui.deck.hint(e,key);return}
 let dx=e.clientX-pointer.x,dy=e.clientY-pointer.y
 pointer.x=e.clientX;pointer.y=e.clientY;pointer.dist+=Math.abs(dx)+Math.abs(dy)
 if(pointer.dist<3)return
 screen.style.cursor='grabbing'
 if(focus){aim=.14*radio;tilt=.35*radio;focus=false}
 aim+=dx*.0041*opt.sens;tilt=clamp(tilt+dy*.0035*opt.sens,-1.48,1.24)
 edge=e.clientX<5?-1:e.clientX>width-5?1:0
}
screen.onpointerup=e=>{
 if(!s.paused&&pointer?.dist<4){let k=pick(e);if(k)action(k,true)}
 pointer=null;edge=0;screen.style.cursor='grab'
}
screen.onpointercancel=()=>{pointer=null;edge=0}
addEventListener('blur',()=>{
 held.clear();pointer=null;edge=0
 // Clicking the cross-origin player blurs window while the tab retains focus.
 function checkFocus(){
  if((car.running||car.starting)&&!s.paused){pause(true);resumeOnDrive=true}
 }
 if(s.ym&&s.deck)setTimeout(()=>{if(!document.hasFocus())checkFocus()},0)
 else checkFocus()
})
addEventListener('visibilitychange',()=>{if(document.hidden&&!s.paused){pause(true);resumeOnDrive=true};last=0})
function pad(){
 try{gamepad=Array.from(navigator.getGamepads?.()||[]).find(Boolean)}catch{return}
 if(!gamepad)return
 let b=gamepad.buttons,events={0:'Enter',1:'KeyE',2:'KeyF',3:'KeyK',4:'Comma',5:'Period',8:'KeyM',9:'Escape',10:'KeyI',12:'KeyG',13:'KeyO',14:'KeyQ',15:'KeyR'}
 if(s.deck&&!s.ym){events[4]='BracketLeft';events[5]='BracketRight'}
 for(let k in events){
  let value=b[k]?.pressed
  if(value&&!padEvents[k]){sound.unlock();action(events[k])}
  padEvents[k]=value
 }
 if(frame%5===0&&opt.haptic&&!s.paused){
  let actuator=gamepad.vibrationActuator
  let strong=clamp(.4*car.rumble+shock+Math.abs(car.feedback||0)*.6),weak=clamp(.55*car.slip+.08*car.rumble)
  if(actuator?.playEffect&&(strong+weak)>.04){
   try{actuator.playEffect('dual-rumble',{duration:95,strongMagnitude:strong*opt.haptic,weakMagnitude:weak*opt.haptic}).catch(()=>{})}catch{}
  }
 }
}
function input(){
 let buttons=gamepad?.buttons,axes=gamepad?.axes,wheel=!!gamepad&&opt.wheel
 const dead=value=>Math.sign(value)*clamp((Math.abs(value)-opt.dead)/(1-opt.dead))
 const axis=i=>i<0||axes?.[i]===undefined?0:clamp((1+(opt.invert?-1:1)*axes[i])*.5)
 let x=dead(axes?.[wheel?opt.steerAxis:0]||0)
 let key=Number(down('KeyD'))-Number(down('KeyA'))
 let steeringKeys=down('KeyD')||down('KeyA')
 let steer=clamp((steeringKeys?key:x)*opt.curve,-1,1)
 let pressed=buttons?.[7]?.value>.05||buttons?.[6]?.value>.05||wheel&&axis(opt.gasAxis)>.55
 if(pressed&&!usedPedal)easyStart()
 usedPedal=pressed
 return {steer,keys:!wheel&&(steeringKeys||Math.abs(x)<.001),gas:down('KeyW')?1:wheel?axis(opt.gasAxis):buttons?.[7]?.value||0,brake:down('KeyS')?1:wheel?axis(opt.brakeAxis):buttons?.[6]?.value||0,hand:down('Space')?1:buttons?.[11]?.value||0,clutch:down('ShiftLeft')?1:wheel?axis(opt.clutchAxis):0,manual:opt.manual,wheel,arcade:opt.arcade,sport:opt.sport,trail:opt.trail}
}
function physics(dt,inp){
 if(QA&&window.qa.control)inp=qa.control(car,inp)
 world.town.tick(dt);car.step(dt,inp);world.pack.tick(car,dt);score.tick(car,dt);tickSnow(car,s,opt,dt);world.pack.convoy(car,world.town.traffic,world.road.surface)
 if(Math.abs(car.x)>306||Math.abs(car.z+60)>306)restore(false);s.gas=car.throttle;s.hand=car.hand;s.repairKey=(maps.KeyM||'KeyM').replace(/^Key|^Digit/,'')
 s.time+=dt
 shock*=Math.exp(-dt*5)
 let slow=t=>1-Math.exp(-dt*t)
 if(s.turn&&s.turn!==2){
  if(s.turn*car.steer>.035)turnArmed=true
  if(turnArmed&&car.steer*s.turn<.012)s.turn=0
 }
 s.blink=!!s.turn&&(s.time-turnStart)%.84<.42
 s.window+=clamp(winTarget-s.window,-dt*.54,dt*.54)
 s.wash=Math.max(0,s.wash-dt)
 if(phase<0){
  wipeWait-=dt
  if(s.wash>0||s.wiper&&wipeWait<=0)phase=0
 }else{
  phase+=dt*(s.wiper===3?1.52:1.01)
  if(phase>=1){phase=-1;wipeWait=s.wiper===1?3.3:.076}
 }
 s.wipe=s.sweep=phase<0?0:Math.sin(Math.PI*phase)**2
 s.radioTouch=Math.max(0,s.radioTouch-dt)
 if(focus&&(Math.abs(car.speed)>1.4||inp.gas>.1))focus=false
 radio+=((focus?1:0)-radio)*slow(8)
 // Drivers can briefly check the plume and the tracks without losing their
 // previous head orientation or changing the chosen mirror adjustment.
 const target=down('Tab')?1:0
 glanceSpeed+=((target-glance)*21*21-42*glanceSpeed)*dt
 glance+=glanceSpeed*dt
 if(Math.abs(target-glance)<.0001){glance=target;glanceSpeed=0}
 driver.tick(dt,car,s);if(s.exterior)chase.tick(dt,car)
 let x=gamepad&&!opt.wheel?gamepad.axes[2]||0:0,y=gamepad&&!opt.wheel?gamepad.axes[3]||0:0
 aim+=dt*opt.sens*(edge*2.25+(Math.abs(x)>.18?x*2.74:0))
 if(Math.abs(y)>.18)tilt=clamp(tilt+dt*y*2.2,-1.48,1.24)
 updateClock()
}
function render(dt){
 const factor=opt.cabMotion*.01
 let sn=Math.sin(car.yaw),cs=Math.cos(car.yaw),j=shock*opt.shake*factor,m=opt.motion*factor,t=s.time
 const h=driver.pose,flow=(1-radio),follow=opt.lead?h.look*factor:0
 const bank=h.bank*D*opt.bank*factor*flow*(1-.91*glance)
 let yaw=aim+follow
 let rx=opt.pitch*D+tilt+m*h.nod+bank*Math.sin(yaw)*.66+j*.047*Math.sin(t*77)
 let px=h.side*m+sideHit*j*.036*Math.sin(t*53)
 let py=opt.height*.01+m*(h.lift+h.breath)+j*.039*Math.sin(t*78)
 let pz=(opt.seat+opt.back*.49)*.01+h.surge*m
 px+=.295*T.MathUtils.smoothstep(-Math.cos(yaw),.15,.98);px=lerp(px,.255,radio);py=lerp(py,0,radio);pz=lerp(pz,0,radio)
 let pitch=lerp(rx,.49,radio)
 yaw=lerp(yaw,.14,radio)
 // Gentle, optional peripheral widening. No change to world speed or steering.
 const spread=h.focus*Math.min(1,m*1.15)
 cam.fov=eye.fov=lerp(Math.max(opt.fov+spread,2*Math.atan(.79/cam.aspect)/D),Math.max(30,2*Math.atan(.28/cam.aspect)/D),radio)
 if(glance>0){
   const center=Math.atan2(.248192-px,.48384+pz)
   const up=Math.atan2(py-.12096,Math.hypot(.248192-px,.48384+pz))
   const delta=center-yaw
   yaw+=Math.atan2(Math.sin(delta),Math.cos(delta))*glance
   pitch=lerp(pitch,up+.056,glance)
   cam.fov=eye.fov=lerp(cam.fov,Math.max(24,2*Math.atan(.264/cam.aspect)/D),glance)
 }
 cam.fov=eye.fov=Math.min(114,cam.fov)
 if(s.paused&&s.preview){
   let angles={left:[-.52,.16],right:[1.24,.11],rear:[.69,-.214]}[s.preview]
   if(angles){[yaw,pitch]=angles;cam.fov=eye.fov=43;px=py=pz=0}
  }
 if(s.studio&&s.paused){
   const rect=$('pause').getBoundingClientRect()
   const below=rect.width>width*.92
   const gapX=below?0:rect.width,gapY=below?rect.height:0
   const from={
    cabin:[.01,.021,.081,.254,.39,61,.724],
    wheel:[0,-.076,.046,0,.399,48,.522],
    scent:[.059,.022,.005,.381,.066,16,.146],
    wood:[.242,-.024,.016,.208,.47,41,.397]
   }[s.studio]
   let f,a
   ;[px,py,pz,yaw,pitch,f,a]=from
   cam.fov=eye.fov=Math.min(125,2*Math.atan(Math.max(Math.tan(.5*f*D)*height/(height-gapY),a*height/(width-gapX)))/D)
   for(const lens of [cam,eye])lens.setViewOffset(width,height,gapX*.5,gapY*.5,width,height)
  }else if(cam.view?.enabled||eye.view?.enabled){
   cam.clearViewOffset();eye.clearViewOffset()
  }
  cam.updateProjectionMatrix();eye.updateProjectionMatrix()
 cam.position.set(px,py,pz);cam.rotation.set(-pitch,-yaw,s.studio?0:(s.preview?0:bank*Math.cos(yaw))+j*.035*Math.sin(t*67),'YXZ')
 let outside=s.garage||s.exterior&&!(s.paused&&(s.preview||s.studio))
 if(s.garage)framePaint(eye,car,s.angle,$('pause').getBoundingClientRect(),width,height,s.carView)
 const cameraCut=s.garage||outside&&chase.update(eye,car,opt,h,dt,aim,tilt,down('Tab'),shock*opt.shake,t)
 let local=(camera,x,y,z)=>camera.position.set(car.x+cs*x-sn*z,y,car.z+sn*x+cs*z)
 if(!outside){local(eye,px-.335,1.254+py+car.heave*factor,pz+.10)
 eye.rotation.set(-pitch,-yaw-car.yaw,cam.rotation.z+Math.max(-.012,Math.min(.012,car.roll*.21))*m*Math.cos(yaw),'YXZ')}
 world.update(dt,car,s);world.pack.upload(renderer,car);world.shadows(renderer,car,s,frame)
 exterior.update(dt,car,s,outside,opt)
 autoProbe(renderer,car,s,outside)
 glass(dt,s,car,opt.precip)
 lighting(s);panels(car,s);cabin.update(dt,car,s,opt);sound.update(dt,car)
 let count=opt.quality===0?6:3
 if(!outside)for(let i=0;i<3;i++){
  let {id,tex,cam:mc}=mirrorCams[i]
  // While looking into it, update the centre mirror at the display rate.
  if(!changed&&frame%count!==i&&!(i===0&&glance>.24))continue
  local(mc,[0,-.88,.88][i],i?1.13:1.35,i?-.5:1.97)
  mc.rotation.set(-.114+opt[id+'Y']*D,-car.yaw+Math.PI+[0,-.255,.255][i]-opt[id]*D,0,'YXZ')
  world.draw(mc,true,s.quality);renderer.setRenderTarget(tex);renderer.clear();renderer.render(world.scene,mc)
 }
 const discontinuous=changed||cameraCut
 changed=false
 world.reflect(renderer,eye,car,s,frame);world.draw(eye,false,s.quality);drawExterior(world.scene,eye,s,dt,discontinuous?0:opt.blur*(outside?1:.36),outside)
 if(!outside){renderer.clearDepth();renderer.render(shell,cam)}
 grain(s,opt.grain)
 navMap.update(outside,glance>.1)
 meters(eye,outside,glance>.1||s.paused,garageUI.state.coins)
 fingers.update()
 ui.deck.update()
 if(hud)ui.status()
 if(!$('boot').hidden)$('boot').hidden=true
}
function animate(now){
 const nextFrame=requestAnimationFrame(animate)
 try{tickFrame(now)}catch(e){cancelAnimationFrame(nextFrame);failed(e)}
}
function tickFrame(now){
 let dt=last?clamp((now-last)/1000,0,.22):.016
 last=now;frame++;pad()
 if(s.paused){
  if(changed)render(0)
  if(frame%18===0)ui.pad(gamepad)
  return
 }
 if(frame>=10)pace.count(dt)
 acc+=dt;let controls=input()
 while(acc+1e-11>=1/120){physics(1/120,controls);acc-=1/120}
 render(dt)
}
if(QA){window.qa={meters,navMap,garageUI,score,sound,pick,exterior,chase,driver,grain,pace,drawExterior,shell,bake:require('./bake-probes.js').bake,world,car,s,opt,cam,eye,renderer,physics,input,action,render,pause,step:(dt,controls)=>{physics(dt,controls)},look:(a,t=0)=>{aim=a;tilt=t},pose:()=>[aim,tilt],frame:()=>frame,
 capture(dt,output=true){frame++;render(dt);if(output)return renderer.domElement.toDataURL('image/jpeg',.961).split(',')[1]},
 pilot:require('./lap-test.js').pilot}}
requestAnimationFrame(animate)

}
function failed(e){
 const boot=document.getElementById('boot'),err=document.getElementById('fail')
 boot.hidden=true;err.hidden=false
 err.textContent='Не получилось запустить игру. '+e.message+' '
 const b=document.createElement('button');b.textContent='Запустить заново';b.onclick=()=>location.reload();err.appendChild(b)
 console.error(e)
}
run().catch(failed)
