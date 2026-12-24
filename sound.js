// A standalone real-time mix. Field recording sources and edits are in SOUND.md.
import {samples} from './recordings.js'
export function makeSound(s,levels={}) {
  const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), sin=Math.sin, rnd=Math.random;
  const songs=[
    {title:'NEVA',bpm:86,root:38,swing:.055,
     chords:[[0,3,7,10,14],[-4,0,3,7,10],[-9,-2,2,5,9],[-2,2,5,9,14]],
     lead:[15,0,0,14,0,10,0,0, 0,7,0,10,0,0,0,0, 0,0,0,7,10,0,14,0, 12,0,0,0,0,0,0,0]},
    {title:'VIADUCT',bpm:108,root:33,swing:0,
     chords:[[0,3,7,10,14],[3,7,10,14,17],[-2,2,5,9,14],[-4,0,3,7,14]],
     lead:[19,0,0,15,0,0,14,0, 12,0,7,0,0,0,10,0, 9,0,0,12,0,0,14,0, 0,7,0,12,0,0,0,0]},
    {title:'BLUE HOUR',bpm:71,root:40,swing:.09,
     chords:[[-4,0,3,7,14],[-2,2,5,7,12],[0,3,7,14,19],[-5,2,5,7,10]],
     lead:[0,0,7,0,0,0,10,0, 0,0,14,0,0,0,0,0, 15,0,14,0,0,0,0,0, 10,0,0,0,7,0,0,0]}
  ];
  let C,lim,master,inCab,street,outside,shell,engine,pipe,other,radio,carVolume,roadVolume,fxVolume;
  let noise,fan,heater,echoL,echoR,muffler,sweep,airRush,passPan,starter;
  let player,playerSrc,fileGain,files=[],localURL='',index=0,seq=0,startTime=0,album,pad,keys,bass,pulse,tail,send,beat,active=false;
  let output,makeup,clean,fm,comp,staticBus,noiseFloor,station=true,fxValue=-1;
  let treble,pre,baffle,bodyBand,presence,tuningLevel;
  let prevRun=false,prevStart=false,lastGear=0,lastBlink=false,lastWindow=0,lastWipe=0,wipeDir=0,wetBefore=false,shifting=false;
  let lastImpact=-1,lastCrunch=-1,primed=false,lifting=false,prevLoad=0;
  const loops={},bank={},rpmBase={};
  const arcing=(v,l,h)=>{let u=clamp((v-l)/(h-l));return u*u*(3-2*u)};
  // Decode ahead of the first gesture. PCM preserves the precise loop seams
  // across WebKit and Blink without relying on an MP3 decoder's encoder delay.
  const pcm={}
  for(const [name,[sr,hz,data]] of Object.entries(samples)){
    const raw=atob(data),p=new Float32Array(raw.length/2)
    for(let j=0;j<p.length;j++)p[j]=(raw.charCodeAt(j*2)|(raw.charCodeAt(j*2+1)<<24)>>16)/32768
    pcm[name]=[sr,p];rpmBase[name]=hz*20;
  }
  s.playing=false;s.audioError='';s.radioFx=clamp(s.radioFx??.67);
  const fileTitle=f=>f.name.replace(/\.[^.]+$/,'')||'AUX';
  const tracks=()=>[...songs.map(row=>row.title),...files.map(fileTitle)];
  function label(){
    const row=songs[index];
    s.trackIndex=index;s.trackTitle=row?.title||fileTitle(files[index-songs.length]);
    s.track=String(index+1).padStart(2,'0')+'  '+s.trackTitle;
    s.trackTime=0;s.trackDuration=row?128*60/row.bpm:0;
  }
  label();
  const now=()=>C.currentTime;
  function glide(p,x,t=.038){
    if(Number.isFinite(x) && p.goal!==x){ p.setTargetAtTime(x,now(),t); p.goal=x; }
  }
  function gain(dest,v=0){
    const g=C.createGain();g.gain.value=v;if(dest)g.connect(dest);return g;
  }
  function pan(dest,value=0){
    const p=C.createStereoPanner();p.pan.value=value;p.connect(dest);return p;
  }
  function filter(dest,type,f,q=.75){
    const n=C.createBiquadFilter();n.type=type;n.frequency.value=f;n.Q.value=q;n.connect(dest);return n;
  }
  function delayed(dest,t,g,cutoff){
    const d=C.createDelay(1), mix=gain(filter(dest,'lowpass',cutoff),g);
    d.delayTime.value=t;d.connect(mix);return {d,mix};
  }
  function wave(coeff){return C.createPeriodicWave(new Float32Array(coeff.length+1),new Float32Array([0,...coeff]));}
  function osc(type,hz){
    const o=C.createOscillator();
    if(typeof type==='string')o.type=type;else o.setPeriodicWave(type);
    o.frequency.value=hz;return o;
  }
  function randomBuffer(grainy){
    const b=C.createBuffer(1,Math.round(C.sampleRate*2.77),C.sampleRate),d=b.getChannelData(0);
    let env=0;
    for(let i=0;i<d.length;i++){
      if(grainy){env*=.991;if(rnd()<.0017)env+=rnd()*.84;}
      d[i]=(rnd()*2-1)*(grainy?Math.min(1,env+.024):1);
    }
    return b;
  }
  function hiss(buf,rate=1){
    const n=C.createBufferSource();n.buffer=buf;n.loop=true;n.playbackRate.value=rate;return n;
  }
  function loop(dest,type,f,shape,cut,q){
    const g=gain(dest),bq=shape&&filter(g,shape,cut,q);
    const isBuf=type===noise;
    const n=isBuf?hiss(type,f):osc(type,f);n.connect(bq||g);
    if(isBuf)n.start(0,rnd()*type.duration);else n.start();
    return {n,g:g.gain,p:isBuf?n.playbackRate:n.frequency,b:bq?.frequency};
  }
  function set(v,lvl,f,cut,t=.04){glide(v.g,lvl,t);glide(v.p,f,t);if(v.b)glide(v.b,cut,t);}
  function shape(n,dest,level,t,dur,attack=.002,tune=null,end=null){
    const g=gain(dest);n.connect(g);const v=g.gain;
    v.setValueAtTime(.00001,t);v.linearRampToValueAtTime(Math.max(.0001,level),t+attack);
    v.exponentialRampToValueAtTime(.00001,t+dur);
    if(end && tune){n.frequency.setValueAtTime(tune,t);n.frequency.exponentialRampToValueAtTime(end,t+dur*.52);}
    if(n.buffer)n.start(t,rnd()*n.buffer.duration);else n.start(t);
    n.stop(t+dur+.012);
  }
  function tap(f,end,amp,t,dur,type='sine',dest=inCab,attack=.002){
    shape(osc(type,f),dest,amp,t,dur,attack,f,end);
  }
  function burst(cut,q,amp,t,dur,dest=inCab,attack=.0015,mode='bandpass'){
    const n=hiss(noise);shape(n,filter(dest,mode,cut,q),amp,t,dur,attack);
  }
  function bed(name,dest,panPos=0,startAt=0,id=name){
    const rec=bank[name],g=gain(panPos?pan(dest,panPos):dest)
    const n=C.createBufferSource();n.buffer=rec;n.loop=true;n.connect(g)
    n.playbackRate.value=rpmBase[name]?780/rpmBase[name]:1
    n.start(0,startAt);loops[id]={n,g:g.gain,p:n.playbackRate}
  }
  function play(name,level,dest=inCab,rate=1,position=0,delay=0,offset=0){
    const n=C.createBufferSource(),g=gain(position?pan(dest,position):dest,level)
    n.buffer=bank[name];n.playbackRate.value=rate;n.connect(g);n.start(now()+.002+delay,offset)
    return g.gain
  }
  // Keep the receiver separate from the cabin and engine. Both music paths
  // pass through the same compressor, so its lookahead can't cause combing.
  function receiver(){
    output=gain(master);makeup=gain(output,1);
    comp=C.createDynamicsCompressor();
    comp.threshold.value=-17;comp.ratio.value=1;comp.knee.value=9;
    comp.attack.value=.012;comp.release.value=.195;comp.connect(makeup);
    radio=gain(null,1);clean=gain(comp,1);fm=gain(comp);
    radio.connect(clean);
    treble=filter(fm,'lowpass',6650,-1);
    const tone=(dest,hz,q,db)=>{
      const b=filter(dest,'peaking',hz,q);b.gain.value=db;return b;
    };
    presence=tone(treble,1740,.91,2.7);
    const cone=bodyBand=tone(tone(presence,550,.84,-1.8),154,.99,3.8);
    const valve=C.createWaveShaper();
    valve.curve=Float32Array.from({length:4097},(_,i)=>{
      const x=i/2048-1;return .51*Math.tanh(x*(2.64+.38*x));
    });
    baffle=filter(cone,'highpass',73,-1);
    valve.connect(baffle);
    pre=filter(valve,'lowpass',9100,-1);
    // A centred mix of L and R, plus a little of the original stereo field.
    const centre=gain(pre,.69);
    centre.channelCount=1;centre.channelCountMode='explicit';
    radio.connect(centre);radio.connect(gain(pre,.31));
    for(const [p,t,a] of [[-.66,.0042,.074],[.48,.0073,.057]]){
      const r=delayed(pan(cone,p),t,a,3250);centre.connect(r.d);
    }
    staticBus=filter(fm,'highpass',930,-2);
    tuningLevel=gain(staticBus);
    noiseFloor=loop(filter(staticBus,'lowpass',7780,-2),noise,1.1,'bandpass',4220,.93);
    const drift=osc('sine',.59);
    drift.connect(gain(noiseFloor.b,575));drift.start();
    coloration();
  }
  function coloration(){
    const k=clamp(s.radioFx??.67);
    if(k===fxValue)return;
    const old=k*k,ratio=1+2.45*k;
    // Offset the compressor's automatic makeup gain at small signal levels.
    const trim=.73*10**(-.37*(1-1/ratio));
    const setValue=(param,v)=>{
      if(fxValue<0)param.value=v;
      else glide(param,v,.018);
    };
    setValue(clean.gain,1-k);setValue(fm.gain,k);setValue(comp.ratio,ratio);
    setValue(treble.frequency,8120-5140*old);setValue(pre.frequency,10220-6610*old);
    setValue(baffle.frequency,52+116*old);
    setValue(bodyBand.frequency,136+115*old);setValue(bodyBand.gain,3.4+2.8*old);
    setValue(presence.gain,1.9+3.1*old);
    setValue(makeup.gain,trim);setValue(noiseFloor.g,.004+.025*old);
    setValue(tuningLevel.gain,.36+.64*old);
    fxValue=k;
  }
  function tune(){
    const t=now()+.002;
    const band=filter(tuningLevel,'bandpass',1560,1.35);
    const n=hiss(noise),v=gain(band);
    n.connect(v);n.start(t,rnd()*noise.duration);n.stop(t+.257);
    for(const [ms,hz,vol] of [[0,1130,0],[16,2690,.24],[53,5810,.16],
                              [78,3290,.07],[96,2030,.225],[165,3980,.025],[245,2540,0]]){
      band.frequency.linearRampToValueAtTime(hz,t+ms*.001);
      v.gain.linearRampToValueAtTime(vol,t+ms*.001);
    }
    burst(3700,.72,.14,t+.059,.24,tuningLevel,.017);
    tap(1860,910,.024,t+.032,.21,'sine',tuningLevel,.018);
  }
  function init(){
    C=new (globalThis.AudioContext||globalThis.webkitAudioContext)({latencyHint:'interactive'});
    for(const [id,[sr,arr]] of Object.entries(pcm)){
      const b=bank[id]=C.createBuffer(1,arr.length,sr);b.copyToChannel(arr,0);delete pcm[id]
    }
    noise=randomBuffer(false)
    lim=C.createDynamicsCompressor();lim.threshold.value=-10;lim.ratio.value=5;lim.knee.value=10;
    lim.attack.value=.003;lim.release.value=.18;
    const ceiling=C.createWaveShaper();
    ceiling.curve=Float32Array.from({length:4097},(_,i)=>.963*Math.tanh((i/2048-1)*1.11));
    lim.connect(ceiling);ceiling.connect(C.destination);
    master=gain(filter(lim,'highpass',27,.57),s.paused?0:.94);
    carVolume=gain(master,levels.motorLevel??1)
    roadVolume=gain(master,levels.roadLevel??.9)
    fxVolume=gain(master,levels.fxLevel??.8)
    inCab=gain(fxVolume,1);
    outside=filter(roadVolume,'lowpass',1400,.64);street=gain(outside,.46);
    shell=filter(carVolume,'lowpass',1720,.61);engine=gain(shell,1)
    muffler=filter(carVolume,'lowpass',490,.72);pipe=gain(muffler,.57)
    // The passenger cell gives very short reflections. Distant building
    // returns are in a second bus, stronger at the driver's open window.
    for(const [p,t,a,f] of [[-.67,.0036,.14,3600],[.72,.0087,.118,3020],[.23,.015,.089,1960]]){
      const r=delayed(pan(fxVolume,p),t,a,f)
      inCab.connect(r.d)
    }
    echoL=delayed(pan(carVolume,-.76),.061,.035,1650)
    echoR=delayed(pan(carVolume,.75),.103,.028,1920)
    engine.connect(echoL.d);pipe.connect(echoR.d)
    engine.connect(echoR.d);pipe.connect(echoL.d)
    for(let name of ['idle','low','pull','cruise','manifold','head','intake'])bed(name,engine)
    for(let name of ['idleTail','exhaust','runoff','throat'])bed(name,pipe)
    bed('wind',street,-.31);bed('wet',street,.15);bed('snow',street,-.23)
    bed('scrub',street,.14);bed('granules',street,-.095);bed('road',roadVolume)
    // Contact through the wheel arches is audible with the window shut.
    // Decorrelation comes from separate offsets, loads and wheel speeds.
    const arches=filter(filter(roadVolume,'lowpass',4540,.57),'highpass',372,.59)
    bed('snow',arches,-.69,1.47,'sprayL')
    bed('snow',arches,.63,.37,'sprayR')
    bed('granules',arches,-.47,.88,'crushL')
    bed('granules',arches,.54,2.39,'crushR')
    bed('up',inCab,-.59);bed('down',inCab,-.61)
    passPan=pan(street,0);other=gain(passPan,1)
    fan=loop(pan(inCab,.22),noise,.88,'bandpass',460,.8)
    heater=loop(inCab,noise,1,'lowpass',200,.58)
    airRush=loop(pan(street,-.68),noise,1,'lowpass',236,.67)
    receiver();
    pad=wave([1,.36,.26,.11,.085,.054,.039,.025]);
    keys=wave([1,.26,.02,.18,.015,.11,.03,.02,.01]);
    bass=wave([1,.34,.13,.04]);
    pulse=wave([1,.24,.14,.07,.034,.028,.016]);
    if(index>=songs.length)playFile();
  }
  function unlock(){
    if(!C){
      if(!(globalThis.AudioContext||globalThis.webkitAudioContext))return;
      init();
    }
    if(C.state==='suspended'||C.state==='interrupted')C.resume().catch(()=>{});
  }
  function fx(name,k=1){
    if(!C)return
    const t=now()+.002,rate=.958+rnd()*.08
    if(name==='impact'){
      k=clamp(k,.04)
      if(t-lastImpact<.118)return
      lastImpact=t
      play('impact',.26+1.38*k,inCab,.87+.16*rnd(),0,0,.032)
      if(k>.28)play('glass',Math.min(.96,1.25*(k-.27)),inCab,.84+rnd()*.22,0,.022)
      tap(101,33,.04+.38*k,t,.24+.15*k)
      burst(142,.83,.15+k*.76,t,.16+.31*k)
    }else if(name==='washer'){
      burst(2950,.7,.25*k,t+.082,.91,inCab,.094)
    }else if(name==='horn'){
      play('horn',.83*k,engine,.955,.012)
    }else if(name==='door'){
      play('latch',.52*k,inCab,rate,-.51)
    }else if(name==='relay'){
      play(lastBlink?'signalOn':'signalOff',.396*k,inCab,rate,-.19)
    }else if(name==='hand'){
      play('leverB',.41*k,inCab,.78,.31)
    }else{
      play('switch',.31*k,inCab,rate,.17)
    }
  }
  function newMix(){
    if(album)glide(album.gain,0,.009);
    album=gain(radio,1.57);send=gain(album,.86);
    const delay=delayed(pan(album,.41),beat*.75,.21,3600);
    send.connect(delay.d);
    tail=delayed(pan(album,-.53),beat,.13,2400);send.connect(tail.d);
  }
  function note(type,midi,t,len,a,mix=send,attack=.012,detune=0){
    const hz=440*2**((midi-69)/12),n=osc(type,hz);n.detune.value=detune;
    const g=gain(mix),v=g.gain;n.connect(g);
    v.setValueAtTime(.00001,t);v.linearRampToValueAtTime(a,t+attack);
    v.exponentialRampToValueAtTime(a*.38,t+len*.60+attack);
    v.exponentialRampToValueAtTime(.00001,t+len+attack);
    n.start(t);n.stop(t+len+attack+.01);
  }
  function compose(step,t){
    const row=songs[index],bar=step>>4,i=step%16,col=row.chords[bar%4],base=row.root,
          drive=index===1,dream=index===2,part=bar>>2,beatOn=part!==4 && (!dream||part>0);
    if(i%2)t+=beat*row.swing;
    if(!i){
      for(let h=1;h<5;h++){
        const key=base+col[h]+12;
        note(pad,key,t+h*.01,beat*5.15,.046,send,drive?.14:.31);
        note('sine',key,t+h*.012,beat*5.4,.018,send,.22,-7);
      }
    }
    if(!i || (drive && i%4===2) || (!drive && i===10) || (!dream && i===14 && bar%2)){
      const end=i===14,up=drive && i%4===2;
      note(bass,base+col[0]+(up?12:end?7:0),t+.005,beat*(drive?.48:end?.5:i?1.6:2.67),up?.079:.154,album,.016);
    }
    if((drive&&i%2===0)||(!drive&&i%4===2&&(!dream||part>1))){
      const m=[2,4,3,1,2,4,3,2][i>>1];
      note(drive?pulse:keys,base+col[m]+24,t,beat*(drive?.84:1.75),.048,send,.011);
    }
    const top=row.lead[step%32];
    if(top && part!==3 && part!==7){
      const pitch=base+top+24+(bar%8===7?-5:0);
      note(keys,pitch,t,beat*(dream?3:1.7),.084,send,.012);
      note('sine',pitch+12,t,beat*.59,.018,send,.007,3);
    }
    if(beatOn){
      if((drive && i%4===0)||(!drive && (i===0 || i===10 || (bar%2===1&&i===7)))){
        tap(127,42,.28,t,.35,'sine',album,.004);burst(1500,.85,.09,t,.033,album);
      }
      if(i===4||i===12){
        tap(205,112,.076,t,.13,'sine',album);burst(2100,.79,dream?.095:.16,t+.01,.205,album);
        burst(1260,1.5,.082,t+.021,.13,send);
      }
      if(i%2===0)burst(7400,.88,i%4?.059:.032,t,i%4?.13:.061,album,.002,'highpass');
    }
  }
  // The final music gate also silences receiver hiss and tuning transients.
  function level(param,value){
    if(param.goal===value)return;
    const t=now();
    if(param.cancelAndHoldAtTime)param.cancelAndHoldAtTime(t);
    else {const v=param.value;param.cancelScheduledValues(t);param.setValueAtTime(v,t);}
    param.linearRampToValueAtTime(value,t+(value?.024:.012));param.goal=value;
  }
  function stopFile(){
    if(!player)return;
    const old=player,src=playerSrc,vol=fileGain,url=localURL;
    old.onerror=old.onended=old.onloadedmetadata=old.onplaying=null;
    player=playerSrc=fileGain=null;localURL='';
    level(vol.gain,0);
    setTimeout(()=>{
      old.pause();src.disconnect();vol.disconnect();
      old.removeAttribute('src');old.load();URL.revokeObjectURL(url);
    },42);
  }
  function fileError(){
    s.audioError='Файл не воспроизводится. Выберите MP3, AAC или WAV.';
    s.playing=false;active=false;level(output.gain,0);
  }
  function resumeFile(){
    const u=localURL;
    player.play().catch(e=>{if(u===localURL&&e.name!=='AbortError'&&s.playing&&!s.paused&&!s.ym)fileError();});
  }
  function playFile(){
    player=new Audio();
    fileGain=gain(radio);
    playerSrc=C.createMediaElementSource(player);playerSrc.connect(fileGain);
    player.onended=()=>{if(s.playing&&!s.paused&&!s.ym)next(1);};
    player.onerror=fileError;
    player.onloadedmetadata=()=>{if(Number.isFinite(player.duration))s.trackDuration=player.duration;};
    player.onplaying=()=>{if(player)music();};
    localURL=URL.createObjectURL(files[index-songs.length]);
    player.src=localURL;
  }
  function select(i){
    if(!Number.isInteger(i)||i<0||i>=songs.length+files.length)return;
    unlock();stopFile();
    if(album)level(album.gain,0);
    album=null;index=i;seq=0;active=false;station=true;
    s.playing=true;s.audioError='';label();
    if(!C)return;
    if(i>=songs.length)playFile();
    music();
  }
  function next(delta=1){
    const count=songs.length+files.length;
    select(((index+delta)%count+count)%count);
  }
  function toggle(){
    unlock();s.playing=!s.playing;s.audioError='';
    if(!C)return;
    if(player?.error&&s.playing){select(index);return;}
    music();
  }
  function load(fileList){
    if(!fileList?.length)return;
    files=Array.from(fileList);select(songs.length);
  }
  function music(){
    coloration();
    const on=!!s.playing&&!s.paused&&!s.ym,t=now(),local=index>=songs.length;
    if(active!==on){
      active=on;
      if(local){
        if(on){level(fileGain.gain,1);resumeFile();}
        else player.pause();
      }else if(on){
        beat=60/songs[index].bpm;
        const preroll=station&&s.volume!==0?.138*fxValue*fxValue:0;
        newMix();startTime=t+.012+preroll-s.trackTime;
        seq=Math.ceil(s.trackTime*4/beat);
      }else{
        s.trackTime=clamp(t-startTime,0,s.trackDuration);
        if(album)level(album.gain,0);
        album=null;
      }
    }
    const ready=on&&(!local||(!player.paused&&player.readyState>=3));
    const volume=ready?clamp(s.volume??.52):0;
    level(output.gain,volume);
    if(ready&&station){
      station=false;
      if(volume&&fxValue)tune();
    }
    if(local){
      if(Number.isFinite(player.currentTime))s.trackTime=player.currentTime;
      return;
    }
    if(!on)return;
    s.trackTime=clamp(t-startTime,0,s.trackDuration);
    if(s.trackTime>=s.trackDuration){next(1);return;}
    // Schedule from the song clock. Don't replay missed beats after a stall.
    const step=beat/4;
    if(startTime+seq*step<t-.1)seq=Math.ceil((t-startTime)/step);
    while(seq<512&&startTime+seq*step<t+.13){
      compose(seq,Math.max(startTime+seq*step,t+.002));seq++;
    }
  }
  function update(dt,car){
    if(!C)return
    glide(master.gain,s.paused?0:.94,.016);music()
    glide(carVolume.gain,levels.motorLevel??1)
    glide(fxVolume.gain,levels.fxLevel??.82)
    glide(roadVolume.gain,levels.roadLevel??.91)
    if(s.paused)return
    const t=now(),clock=s.time??t,o=Math.sqrt(clamp(s.window||0)),city=s.city===false?0:1
    const running=!!car.running,start=car.starting>0,gas=clamp(s.gas||0)
    const damage=clamp(car.damage||0),rpm=clamp(car.rpm||0,650,6900)
    const speed=Math.hypot(car.speed||0,car.lateral||0),v=clamp(speed/31),roll=clamp(speed/4)
    const walls=city*arcing(11-Math.abs(car.x||0),0,4)*arcing(14-Math.abs((car.z||0)+5),0,8)
    // The outside camera hears the tailpipe directly. Use a short
    // ramp when switching seats, and keep the radio on the same bus.
    const out=s.exterior?1:0
    glide(inCab.gain,out?.45:1,.16)
    glide(outside.frequency,out?9650:1470+o*10500,.12)
    glide(street.gain,out?.985:.492+.61*o,.12)
    glide(shell.frequency,out?3550+gas*1500:1370+o*3500+gas*930,.08)
    glide(muffler.frequency,out?4320+gas*2260:682+o*4020+gas*1290,.09)
    glide(pipe.gain,out?1.27:.61+.49*o,.12)
    glide(echoL.mix.gain,.008+city*(.042+.058*o)+walls*.192,.15)
    glide(echoR.mix.gain,.005+city*(.033+.018*o)+walls*.136,.18)
    if(start&&!prevStart){
      play('key',.295,inCab,1.08,-.1,0,.16)
      starter=play('start',.635,engine,1.07)
      play('turnover',.465,pipe,1.22,0,0,.095)
    }
    if(!running&&prevRun){
      play('stop',.449,engine,1.03)
      if(starter)glide(starter,0,.055)
    }
    if(prevStart&&!start&&!running&&starter)glide(starter,0,.04)
    prevStart=start;prevRun=running
    const load=(car.engineLoad??gas)*(1-.59*clamp(car.clutch||0)),rev=arcing(rpm,1150,4950)
    const swell=running?(.82+.035*sin(5.7*t)+.011*sin(71*t))*(1-damage*.23):0
    const idle=1-arcing(rpm,816,1188),low=1-arcing(rpm,1170,1610),mid=1-arcing(rpm,1500,2760),high=1-arcing(rpm,2720,4210)
    // Distinct firing order and intake colour over the same field recordings.
    const four=car.model===1||car.model===3||car.model===7,eight=car.model===2||car.model===4
    const orderRatio=four?2/3:eight?4/3:car.model===5?5/6:1
    const pitch=rpm*orderRatio*(1+.0027*sin(t*7.2)+.0012*sin(t*28.7)+damage*.008*sin(70*t))
    const order=(name,k,multiple=1)=>{
      const voice=loops[name];glide(voice.g,k*swell,.039)
      glide(voice.p,pitch*multiple/rpmBase[name],.031)
    }
    order('idle',.48*idle)
    order('idleTail',(four?.37:eight?.69:.55)*idle,eight?1:2)
    order('low',(.51+.21*load)*(1-idle)*low)
    order('pull',.69*load*(1-low)*mid)
    order('cruise',.47*(1-.89*load)*(1-low)*mid)
    order('manifold',(.158+.39*load)*(1-mid)*high)
    order('head',(.315+.22*load)*(1-high),four?1:.5)
    order('exhaust',(.367+.73*load)*(1-mid)*(.66+.34*high)*(eight?1.26:four?.72:1),eight?.5:1)
    order('runoff',(.41+.16*rev)*(1-load)*(1-mid),.5)
    set(loops.throat,swell*(.032+.276*rev+.08*load)*(.18+load),.566+.0037*Math.sqrt(rpm)+rpm*.00010,0,.062)
    set(loops.intake,swell*load*(.13+.26*rev),.67+rpm*.000131,0,.052)
    if(prevLoad>.54&&load<.39&&rpm>2600&&running&&car.shiftTime<.05)burst(400,.63,.138,t,.27,engine,.019)
    prevLoad=load
    if(car.gear!==lastGear&&running&&speed>1.3)play(car.gear%2?'leverA':'leverB',.289,inCab,.94+.12*rnd(),.32)
    lastGear=car.gear
    if(car.hand>.46&&!shifting)fx('hand')
    shifting=car.hand>.46
    // Individual tyre contact materials and the volume of snow displaced.
    let wet=0,loose=0,slush=0,frozen=0,old=0
    for(const wheel of car.wheels||[]){
      old+=.25*(wheel.rut||0)
      switch(wheel.surface){
        case 'ice':frozen+=.25;break
        case 'wet':wet+=.25;break
        case 'loose':loose+=.25;break
        case 'slush':slush+=.25;break
      }
    }
    const drift=clamp(Math.max(car.slip||0,Math.abs(car.drift||0)*2.5)),white=Math.max(0,1-wet-frozen)
    const moving=clamp(speed/7+.24*drift)
    for(let j=0;j<2;j++){
      const w=car.wheels?.[2+j],side=j?'R':'L'
      const contact=w&&w.surface!=='wet'&&w.surface!=='ice'?1:0
      const slip=clamp((w?.slip??drift)*.77+Math.abs(car.drift||0)*1.47)
      const bank=clamp((w?.plume||0)+(car.wheels?.[j]?.plume||0)*.6),looseSnow=clamp((w?.spray??.65)+bank*.55)
      const pressure=clamp((w?.load??3720)/3750,.52,1.42)
      const scatter=moving*bank*.65+moving*contact*(.22+.78*looseSnow)*pressure*(.22+.78*slip)
      const tone=(j?1.047:.957)+.082*pressure
      const bias=j?1:1+.37*o
      set(loops['spray'+side],.37*scatter*bias,(.77+.4*v+.16*slip)*tone,0,.075)
      set(loops['crush'+side],.216*scatter*bias*(1-.35*v),(.8+.43*v+.075*slip)*tone,0,.054)
    }
    const dust=moving*white*(1-.18*old)
    set(loops.road,roll*(.056+.126*v+.122*wet)*(1-.8*frozen),.73+.41*v,0,.102)
    set(loops.snow,dust*(.196+.16*v+.23*slush+.21*loose+.29*drift),.56+.65*v+.16*drift,0,.077)
    set(loops.wet,moving*(.495*wet+.28*slush+.058*white),.73+.51*v,0,.068)
    set(loops.scrub,dust*(.048+.465*drift+.21*loose+.13*slush),.82+.42*drift+.27*v,0,.056)
    set(loops.granules,dust*(.24+.18*loose+.13*drift)*(.96-.51*v),.75+.46*v+.19*drift,0,.05)
    if(wet>0&&!wetBefore&&speed>4)burst(205,.79,.358,t,.45,roadVolume,.034)
    wetBefore=wet>0
    set(loops.wind,.084+o*.112+.139*v*v,.96+.21*v,0,.22)
    set(airRush,(.07+.54*v*v)*(.12+o),1,128+143*v+30*sin(.77*clock),.12)
    const near=clamp(s.traffic||0)
    if(!primed){primed=true;if(city&&clock<6)play('passing',.123,other,1.05,0,0,2.2)}
    if(near>.40&&t-lastCrunch>6){play('passing',.39,other,1.24,0,0,2.96);lastCrunch=t}
    glide(passPan.pan,clamp(s.passSide??(.85*Math.tanh(clock-2.9)),-1,1),.12)
    const vent=clamp(((s.heat||0)+(s.defrost?1.75:0))/4.3)
    set(fan,.227*vent,1,454+vent*625,.22);set(heater,vent*.29,1,136+160*vent,.23)
    const change=s.window-lastWindow,changing=Math.abs(change)>.000001
    if(changing&&!lifting)play('latch',.20,inCab,1.15,-.62)
    if(!changing&&lifting&&(s.window===0||s.window>=1))play('latch',.31,inCab,.98,-.63)
    lifting=changing
    set(loops.down,change>.000001?.258:0,1.07,0,.032)
    set(loops.up,change<-.000001?.27:0,1.12,0,.032)
    lastWindow=s.window
    const dir=Math.sign((s.wipe||0)-lastWipe)
    if(dir!==wipeDir){
      const fast=s.wiper===3?1.5:1
      if(dir>0)play('sweepOut',.286,inCab,fast*1.066,-.13)
      else if(dir<0)play('sweepIn',.24,inCab,fast*.92,.17)
      wipeDir=dir
    }
    lastWipe=s.wipe||0
    const blink=!!(s.turn&&s.blink)
    if(lastBlink!==blink){lastBlink=blink;fx('relay')}
  }
  return {unlock,update,fx,load,next,toggle,tracks,select};
}
