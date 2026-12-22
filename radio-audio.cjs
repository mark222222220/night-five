const fs=require('node:fs'),path=require('node:path')
const {chromium}=require('playwright')
const read=name=>fs.readFileSync(path.join(__dirname,name),'utf8')
const source=read('recordings.js').replace('export const','const')+'\n'+read('sound.js').replace(/^import .*$/m,'').replace('export function','function')
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--mute-audio']})
 try{
 const p=await b.newPage()
 p.on('console',v=>console.log(v.text()))
 p.on('pageerror',v=>console.error(v.message))
 await p.addScriptTag({content:source})
 if(!process.argv.includes('--live')){
 const data=await p.evaluate(async(full)=>{
  const Native=AudioContext,rate=44100,levels={motorLevel:0,roadLevel:0,fxLevel:0},idle={wheels:[]}
  const assert=(cond,msg)=>{if(!cond)throw Error(msg)}
  let seed=1;const random=Math.random
  const db=v=>Math.round(20*Math.log10(Math.max(1e-8,v))*10)/10
  function measure(b,start=0,end=b.duration){
    let l=b.getChannelData(0),r=b.getChannelData(1),sum=0,peak=0,side=0,hi=0,frames=0
    for(let i=Math.round(start*rate);i<Math.round(end*rate);i++){
      peak=Math.max(peak,Math.abs(l[i]),Math.abs(r[i]))
      sum+=l[i]**2+r[i]**2;side+=(l[i]-r[i])**2
      hi+=Math.pow(l[i]-(l[i-1]||0),2)
      frames++
    }
    const rms=Math.sqrt(sum/(frames*2))
    return {rms:db(rms),peak:db(peak),sides:db(Math.sqrt(side/frames)/rms),hi:db(Math.sqrt(hi/frames)/rms)}
  }
  async function offline(k,length,mode='song',n=1){
    Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
    seed=833
    const C=new OfflineAudioContext(2,Math.ceil(rate*length),rate)
    window.AudioContext=class{constructor(){return C}}
    const s={volume:.92,radioFx:k,city:false,window:0}
    const audio=makeSound(s,levels)
    audio.select(n)
    assert(s.trackIndex===n&&s.trackTitle===audio.tracks()[n]&&s.playing,'song choice')
    const tick=()=>audio.update(.05,idle)
    tick()
    const schedule=[]
    for(let i=1;i<length*20-1;i++){
      schedule.push(C.suspend(i/20).then(()=>{
        if(mode==='gates'){
          if(i===12)s.volume=0
          if(i===20)s.volume=.96
          if(i===28)s.ym=true
          if(i===37)s.ym=false
          if(i===46)s.paused=true
          if(i===55)s.paused=false
          if(i===64)audio.toggle()
          if(i===73)audio.next(-1)
          if(i===80){s.radioFx=0;audio.next(1)}
        }
        tick();return C.resume()
      }))
    }
    const out=await C.startRendering();await Promise.all(schedule)
    if(mode==='cycle')assert(s.trackIndex===0&&s.trackTime>.2&&s.playing,'built-in auto wrap')
    const stat=measure(out)
    console.log('render',s.trackTitle,k,mode,JSON.stringify(stat))
    assert(stat.peak<-.5&&stat.rms>-40,'gain or clipping')
    if(mode==='gates'){
      for(const [a,b] of [[.9,.98],[1.68,1.8],[2.6,2.7],[3.5,3.6]]){
        const test=measure(out,a,b);console.log('gate after',a,test.peak)
        assert(test.peak<-85,'leak at '+a)
      }
    }
    return out
  }
  const len=4*4*60/108+.163
  const a=await offline(0,len),b=await offline(1,len)
  await offline(.67,4.7,'gates',2)
  await offline(.67,5.63,'song',0)
  if(full)await offline(.67,109,'cycle',2)
  Math.random=random
  const dry=measure(a,.4),wet=measure(b,.4)
  assert(wet.sides<dry.sides-3,'stereo narrowing')
  assert(Math.abs(dry.rms-wet.rms)<3,'loudness mismatch')
  const gap=Math.floor(rate*.33),n=a.length*2+gap,pcm=new Int16Array(n*2)
  const scale=.85/10**(Math.max(measure(a).peak,measure(b).peak)/20)
  for(const [idx,song] of [a,b].entries())for(let c=0;c<2;c++){
    const x=song.getChannelData(c)
    for(let i=0;i<song.length;i++){
      const fade=Math.min(1,(song.length-1-i)/(.255*rate))
      const value=scale*x[i]*Math.sin(Math.PI/2*fade)**2
      assert(Math.abs(value)<1,'WAV peak')
      pcm[((idx*(a.length+gap)+i)*2)+c]=Math.round(value*32767)
    }
  }
  window.AudioContext=Native
  const bytes=new Uint8Array(pcm.buffer)
  let raw=''
  for(let i=0;i<bytes.length;i+=16000)raw+=String.fromCharCode(...bytes.subarray(i,i+16000))
  return btoa(raw)
 },process.argv.includes('--full'))
 const wave=Buffer.from(data,'base64')
 const header=Buffer.alloc(44)
 header.write('RIFF');header.writeUInt32LE(36+wave.length,4);header.write('WAVEfmt ',8)
 header.writeUInt32LE(16,16);header.writeUInt16LE(1,20);header.writeUInt16LE(2,22)
 header.writeUInt32LE(44100,24);header.writeUInt32LE(44100*4,28);header.writeUInt16LE(4,32);header.writeUInt16LE(16,34)
 header.write('data',36);header.writeUInt32LE(wave.length,40)
 fs.writeFileSync(path.join(__dirname,'ab35.wav'),Buffer.concat([header,wave]))
 console.log('A/B WAV complete')
 await p.goto('about:blank');await p.addScriptTag({content:source})
 }
 await p.evaluate(async()=>{
  const Native=AudioContext,C=new Native(),probe=C.createAnalyser()
  probe.fftSize=2048;probe.connect(C.destination)
  window.AudioContext=class{constructor(){
    return new Proxy(C,{get(target,key){
      if(key==='destination')return probe
      const x=target[key];return typeof x==='function'?x.bind(target):x
    }})
  }}
  const sleep=ms=>new Promise(r=>setTimeout(r,ms))
  const assert=(cond,msg)=>{if(!cond)throw Error(msg)}
  const s={volume:1,city:false,window:0}
  const audio=makeSound(s,{motorLevel:0,roadLevel:0,fxLevel:0})
  const update=()=>audio.update(.016,{wheels:[]})
  const poll=setInterval(update,16)
  function peak(){
    const buf=new Float32Array(probe.fftSize)
    probe.getFloatTimeDomainData(buf)
    return Math.max(...buf.map(Math.abs))
  }
  async function check(condition,label){
    for(let i=0;i<80;i++){
      if(condition()){console.log(label,'OK',s.trackIndex,s.trackTime.toFixed(2),peak().toFixed(5));return}
      await sleep(30)
    }
    throw Error(label+' '+C.state+' '+C.currentTime+' '+JSON.stringify(s))
  }
  function testFile(name,seconds=4){
    const count=Math.floor(44100*seconds),buf=new ArrayBuffer(44+4*count)
    const view=new DataView(buf),pcm=new Int16Array(buf,44)
    for(const [offset,str] of [[0,'RIFF'],[8,'WAVEfmt '],[36,'data']]){
      for(let i=0;i<str.length;i++)view.setUint8(offset+i,str.charCodeAt(i))
    }
    for(const [offset,num] of [[4,36+count*4],[16,16],[24,44100],[28,176400],[40,4*count]])view.setUint32(offset,num,true)
    for(const [offset,num] of [[20,1],[22,2],[32,4],[34,16]])view.setUint16(offset,num,true)
    for(let i=0;i<count;i++){
      pcm[i*2]=Math.round(32767*Math.sin(i*2*Math.PI*320/44100))
      pcm[i*2+1]=Math.round(32767*Math.sin(i*2*Math.PI*530/44100))
    }
    return new File([buf],name,{type:'audio/wav'})
  }
  async function gate(key,value,normal,freeze){
    s[key]=value;update();await sleep(250)
    const t=s.trackTime
    await sleep(110)
    assert(peak()===0,key+' leaked audio')
    if(freeze)assert(t===s.trackTime,key+' leaked time')
    console.log(key,'mute OK')
    s[key]=normal;update()
    await check(()=>peak()>.01&&s.trackTime>t,key+' resume')
  }
  try{
    assert(s.radioFx===.67&&s.trackIndex===0&&!s.playing,'initial')
    audio.next(-1);assert(s.trackIndex===2&&s.playing,'wrap backwards')
    audio.toggle();assert(!s.playing,'toggle off')
    audio.next(1);assert(s.trackIndex===0&&s.playing,'wrap forwards')
    await check(()=>peak()>.01&&s.trackTime>.2,'builtin start')
    await gate('paused',true,false,true)
    s.paused=true;update()
    audio.load([testFile('Тест.flac.wav'),testFile('Short.wav',.5)])
    assert(s.trackIndex===3&&s.trackTitle==='Тест.flac'&&s.track==='04  Тест.flac','titles')
    assert(audio.tracks().join('|')==='NEVA|VIADUCT|BLUE HOUR|Тест.flac|Short','list')
    await sleep(230)
    assert(s.trackTime===0&&peak()===0,'menu selection')
    s.paused=false;update()
    await check(()=>s.trackTime>.08&&s.trackDuration===4&&peak()>.1&&peak()<.99,'file playback')
    await gate('paused',true,false,true)
    await gate('ym',true,false,true)
    await gate('volume',0,1,false)
    audio.toggle();await sleep(230);assert(!s.playing&&peak()===0,'pause local')
    audio.next(-1);assert(s.trackIndex===2&&s.playing,'local -> built-in')
    audio.next(1);assert(s.trackIndex===3&&s.playing,'built-in -> local')
    audio.next(1);audio.next(1);assert(s.trackIndex===0&&s.playing,'file wrap')
    audio.next(-1);assert(s.trackIndex===4,'reverse wrap')
    await check(()=>s.trackIndex===4&&s.trackTime>.065&&peak()>.05,'last track')
    await check(()=>s.trackIndex===0&&s.trackTime>.1&&peak()>.01,'automatic file wrap')
    audio.select(1);assert(s.trackIndex===1&&s.trackDuration>70,'manual select')
    assert(!s.audioError,'media error')
    console.log('radio controls OK')
  }finally{clearInterval(poll);await C.close()}
 })
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exitCode=1})
