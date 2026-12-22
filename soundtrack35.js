import {makeSound} from './sound.js'
window.bounce=async states=>{
 const rate=48000
 const total=states.length*(rate/30)
 const ac=new OfflineAudioContext(2,total,rate)
 globalThis.AudioContext=class{constructor(){return ac}}
 const s={...states[0].a,playing:false}
 const snd=makeSound(s,{motorLevel:1,roadLevel:.92,fxLevel:.85})
 snd.unlock()
 const apply=i=>{
  const {a,b,keys}=states[i]
  Object.assign(s,a)
  for(const key of keys){
   if(key==='KeyK')snd.toggle()
   if(key==='BracketRight')snd.next(1)
   if(['KeyO','KeyK','BracketRight','Digit0'].includes(key))snd.fx('click')
  }
  snd.update(1/30,b)
 }
 apply(0)
 const waits=states.slice(1).map((_,i)=>ac.suspend((i+1)/30).then(()=>{
  apply(i+1)
  return ac.resume()
 }))
 const out=await ac.startRendering()
 await Promise.all(waits)
 const L=out.getChannelData(0),R=out.getChannelData(1)
 const buf=new Float32Array(total*2)
 const cuts=states.flatMap((v,i)=>i&&states[i-1].segment!==v.segment?[i*1600]:[])
 for(let i=0;i<total;i++){
  const volume=Math.min(1,i/2400,(total-i)/18400,...cuts.map(x=>Math.abs(i-x)/1600))
  buf[i*2]=L[i]*volume;buf[i*2+1]=R[i]*volume
 }
 let u=new Uint8Array(buf.buffer),output=''
 for(let i=0;i<u.length;i+=24000)output+=String.fromCharCode(...u.subarray(i,i+24000))
 return btoa(output)
}
