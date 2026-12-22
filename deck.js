// The physical controls, keys and this panel share one transport.
export function makeDeck({s,opt,action,save,sound,ym,bind}){
 const $=id=>document.getElementById(id)
 const icons={
  back:'M6 4h2v16H6z M19 4v16L8 12z',
  next:'M16 4h2v16h-2z M5 4l11 8-11 8z',
  play:'M6 3.8v16.4l14-8.2z',pause:'M5 4h5v16H5z M14 4h5v16h-5z',
  list:'M3 5h14v2H3z M3 11h10v2H3z M3 17h8v2H3z M15 12l7 4.5-7 4.5z',
  close:'M5 6.4 6.4 5l5.6 5.6L17.6 5 19 6.4 13.4 12l5.6 5.6-1.4 1.4L12 13.4 6.4 19 5 17.6l5.6-5.6z',
  file:'M2 5h8l2 2h10v13H2z M11 9v3H8v2h3v3h2v-3h3v-2h-3V9z',
 }
 const icon=id=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="'+icons[id]+'"/></svg>'
 const key=(id,code,shape)=>'<button type="button" id="'+id+'" data-action="'+code+'">'+icon(shape)+'</button>'
 const f=$('deck')
 f.innerHTML=`
  <div id="dList" hidden>
   <div class="dHead"><strong>Список треков</strong><button id="dAdd" data-action="KeyL">+ Аудиофайлы</button><button id="dFold" aria-label="Свернуть список">`+icon('close')+`</button></div>
   <div id="dTracks"></div>
  </div>
  <div id="dBar">
   <div class="dKeys">`+key('dPrev','BracketLeft','back')+key('dPlay','KeyK','play')+key('dNext','BracketRight','next')+`</div>
   <button id="dDial" aria-controls="dList" aria-expanded="false" title="Открыть список треков">
    <span class="dMeta"><span id="dSource"></span><span id="dCount"></span><span id="dTime"></span></span>
    <span class="dName"><strong id="dSong"></strong>`+icon('list')+`</span><i id="dProgress"></i>
   </button>
   <div id="dMix">
    <div><button id="dFM" data-action="Digit2" aria-label="Эффект радио">FM</button><input id="dRange" type="range" min="0" max="100" step="1" aria-label="Эффект радио"><output id="dFx"></output></div>
    <div><button id="dMute" title="Включить или выключить звук музыки">VOL</button><input id="dLevel" type="range" min="0" max="100" step="1" aria-label="Громкость музыки"><output id="dVol"></output></div>
   </div>
   <div class="dTools">`+key('dFile','KeyL','file')+`<button id="dLink" data-action="KeyY">Я</button></div>
   `+key('dClose','KeyO','close')+`
  </div>`
 const bar=$('dBar'),list=$('dList'),rows=$('dTracks'),out=$('dNote'),tip=$('dHint'),panel=$('pause')
 const titles={Digit5:'Сменить ароматизатор',KeyO:'Магнитола',KeyY:'Яндекс Музыка и настройки',KeyK:'Играть',KeyL:'Выбрать аудиофайлы',BracketLeft:'Предыдущий трек',BracketRight:'Следующий трек',Minus:'Тише',Equal:'Громче',Digit2:'Эффект радио'}
 let prevFx=s.radioFx||.67,prevVol=s.volume||.48,names=sound.tracks(),last='',time=-1,lastID=s.trackIndex,hideNote
 const fmt=n=>String(n).padStart(2,'0')
 const clock=t=>Math.floor(t/60)+':'+fmt(Math.floor(t%60))
 const percent=k=>Math.round(k*100)
 function levels(){
  for(const [slider,output,k] of [['dRange','dFx',s.radioFx],['dLevel','dVol',s.volume]]){
   const v=percent(k)
   $(slider).value=v;$(slider).style.setProperty('--pos',v+'%')
   $(slider).setAttribute('aria-valuetext',v+'%')
   $(output).textContent=v+'%'
  }
  $('dFM').setAttribute('aria-pressed',!!s.radioFx)
  $('dMute').setAttribute('aria-pressed',!s.volume)
  $('dMute').setAttribute('aria-label',s.volume?'Выключить звук музыки':'Включить звук музыки')
 }
 function adjust(k,v){
  const n=Math.max(0,Math.min(1,percent(v)/100))
  if(k==='volume'){
   s.radioKey=n>s.volume?'Equal':'Minus';s.radioTouch=.6
   if(n)prevVol=n
  }else if(n)prevFx=n
  s[k]=opt[k]=n
  save();levels()
 }
 function flip(){adjust('radioFx',s.radioFx?0:prevFx)}
 function fold(){
  if(list.hidden)return false
  list.hidden=true;$('dDial').setAttribute('aria-expanded','false')
  return true
 }
 function highlight(scroll){
  if(list.hidden)return
  rows.querySelector('[aria-current]')?.removeAttribute('aria-current')
  const active=rows.children[s.trackIndex]
  active?.setAttribute('aria-current','true')
  if(scroll)active?.scrollIntoView({block:'nearest'})
 }
 function expand(){
  if(fold())return
  if(!rows.childElementCount){
   const items=document.createDocumentFragment()
   names.forEach((name,index)=>{
    const row=document.createElement('button')
    row.dataset.track=index
    row.innerHTML='<small>'+fmt(index+1)+'</small><span></span>'+icon('play')
    row.querySelector('span').textContent=name;row.title=name
    items.append(row)
   })
   rows.append(items)
  }
  list.hidden=false;$('dDial').setAttribute('aria-expanded','true')
  highlight(true)
 }
 function library(){names=sound.tracks();fold();rows.replaceChildren();last=''}
 function notice(code){
  lastID=s.trackIndex
  if(s.paused||s.deck||s.ym)return
  const info=code==='Digit2'?(s.radioFx?'Эффект FM   '+percent(s.radioFx)+'%':'Чистый звук'):
   code==='Minus'||code==='Equal'?'Громкость   '+percent(s.volume)+'%':
   s.audioError||((s.playing?'▶  ':'Ⅱ  ')+s.track)
  out.textContent=info;out.hidden=false
  clearTimeout(hideNote);hideNote=setTimeout(()=>out.hidden=true,1950)
 }
 function update(){
  if(s.paused||s.ym)return
  if(s.trackIndex!==lastID){notice();highlight(true)}
  if(!s.deck)return
  const name=s.trackTitle
  const val=[s.trackIndex,s.playing,s.radioFx,s.audioError].join('/')
  if(val!==last){
   last=val
   $('dPlay').innerHTML=icon(s.playing?'pause':'play')
   $('dPlay').setAttribute('aria-label',s.playing?'Пауза':'Играть')
   $('dPlay').title=(s.playing?'Пауза':'Играть')+' · '+bind('KeyK')
   $('dCount').textContent=fmt(s.trackIndex+1)+' / '+fmt(names.length)
   $('dSource').textContent=(s.radioFx?'FM':'HI-FI')+(s.playing?'':' · Ⅱ')
   $('dSong').textContent=s.audioError||name
   $('dDial').setAttribute('aria-label',name+' · Список треков')
   $('dDial').title=name+' · Список треков'
   highlight(true)
   time=-1
  }
  const t=s.trackTime||0
  if(Math.floor(t*5)===time)return
  time=Math.floor(t*5)
  $('dTime').textContent=clock(t)+(s.trackDuration?' / '+clock(s.trackDuration):'')
  $('dProgress').style.transform='scaleX('+Math.min(1,t/(s.trackDuration||1))+')'
 }
 function fit(){
  if(s.deck&&s.ym){
   const scale=Math.min(.83,(innerWidth-38)/560,(innerHeight-96)/380)
   $('ySlot').style.setProperty('--scale',Math.max(.25,scale))
  }
 }
 function show(){
  hint();fold();out.hidden=true
  f.hidden=!s.deck||s.ym
  const aux=s.deck&&s.ym
  panel.setAttribute('aria-label',aux?'Плеер Яндекса':'Пауза')
  panel.classList.toggle('quick',aux)
  if(!s.paused)panel.hidden=!aux
  if(!s.deck)return
  if(aux){
   $('ym').hidden=false
   $('yReturn').textContent='К рулю  ·  '+bind('KeyO')
   $('scroller').scrollTop=0;fit()
  }else{
   for(let b of bar.querySelectorAll('button[data-action]')){
    const code=b.dataset.action, label=code==='KeyO'?'Закрыть магнитолу':titles[code]
    b.title=label+' · '+bind(code);b.setAttribute('aria-label',label)
   }
   last='';levels();update()
  }
 }
 function hint(e,code){
  tip.hidden=!e||!titles[code]||s.paused
  if(tip.hidden)return
  const title=s.ym&&code!=='KeyL'&&code!=='Digit5'?'Плеер Яндекса':code==='KeyK'&&s.playing?'Пауза':titles[code]
  tip.textContent=title+'  ·  '+bind(code)
  tip.style.left=Math.max(6,Math.min(innerWidth-tip.offsetWidth-6,e.clientX+12))+'px'
  tip.style.top=Math.max(4,e.clientY-39)+'px'
 }
 function wheel(e){
  if(e.ctrlKey||e.metaKey||!e.deltaY||s.ym||s.paused)return
  e.preventDefault()
  const k=e.target=== $('dRange')?'radioFx':'volume'
  const step=Math.min(5,Math.max(1,Math.round(Math.abs(e.deltaY)/20)))/100
  adjust(k,s[k]-Math.sign(e.deltaY)*step)
  notice(k==='volume'?'Equal':'Digit2')
 }
 function drive(){$('game').focus({preventScroll:true})}
 f.addEventListener('click',e=>{
  const b=e.target.closest('button')
  if(!b)return
  sound.unlock()
  if(b.dataset.action){action(b.dataset.action,true)}
  else if(b.hasAttribute('data-track')){
   const i=Number(b.dataset.track)
   s.radioKey=i<s.trackIndex?'BracketLeft':'BracketRight';s.radioTouch=.6
   sound.select(i);sound.fx('click');fold()
  }
  else if(b.id==='dDial')expand()
  else if(b.id==='dFold')fold()
  else if(b.id==='dMute')adjust('volume',s.volume?0:prevVol)
  update();if(!s.paused)drive()
 })
 $('dRange').oninput=e=>adjust('radioFx',e.target.value/100)
 $('dLevel').oninput=e=>adjust('volume',e.target.value/100)
 bar.addEventListener('wheel',wheel,{passive:false})
 $('yReturn').onclick=()=>{action('KeyO');drive()}
 $('yChange').onclick=()=>action('KeyY')
 $('yRadio').onclick=()=>{ym.disconnect();show();drive()}
 addEventListener('resize',fit)
 return {show,update,flip,adjust,fold,hint,notice,library,wheel}
}
