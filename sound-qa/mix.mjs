import fs from 'node:fs'
import {OfflineAudioContext} from 'node-web-audio-api'
import {makeSound} from '../sound.js'
import {makeCar} from '../vehicle.js'
const rate=32000,dur=24,C=new OfflineAudioContext(2,rate*dur,rate)
let t=0
Object.defineProperties(C,{currentTime:{get(){return t}},state:{get(){return 'running'}}})
globalThis.AudioContext=class{constructor(){return C}}
let s={window:0,volume:.5,gas:0,time:0,city:true,traffic:0,turn:0,blink:false}
const audio=makeSound(s);audio.unlock()
let car=makeCar(()=>t<9?'packed':t<13?'wet':'loose',()=>[],(n)=>audio.fx('impact',n))
for(let i=0;i<dur*120;i++){
 t=s.time=i/120
 if(i===54)car.ignite()
 if(i===1740)audio.fx('horn')
 if(i===2240)audio.fx('impact',.92)
 if(i===2440)car.ignite()
 if(i===2650)audio.toggle()
 s.window=Math.max(0,Math.min(1,(t-8)/2,(18-t)/2))
 s.turn=t>=2&&t<4.2?1:0;s.blink=t%.84<.42
 s.wipe=t>=3&&t<4?Math.sin(Math.PI*t)**2:0
 car.step(1/120,{keys:true,gas:t>=4.2&&t<13.5?1:0,brake:t>=13.5&&t<=19?1:0,hand:t>14.8&&t<16?1:0})
 s.gas=car.throttle
 if(!(i%2))audio.update(1/60,car)
 if(!(i%60))console.log(t,(car.speed*3.6).toFixed(1),Math.round(car.rpm),car.gear)
}
const res=await C.startRendering()
let l=res.getChannelData(0),r=res.getChannelData(1)
let buf=new Float32Array(l.length*2)
for(let i=0;i<l.length;i++){buf[i*2]=l[i];buf[i*2+1]=r[i]}
fs.writeFileSync('mix.raw',new Uint8Array(buf.buffer))
