import {stock,finishes} from './trim.js'
import {makeDeck} from './deck.js'
import {makeYandex} from './yandex.js'
export function makeUI({garageUI,opt,preset,s,car,maps,save,action,world,resize,pause,sound}){
 const $=id=>document.getElementById(id),pane=$('pane'),nav=document.querySelector('nav')
 const surfaces={packed:'Укатанный снег',loose:'Рыхлый снег',wet:'Мокрый асфальт',ice:'Лёд',slush:'Снежная каша'}
 const scroll=$('scroller'),ym=makeYandex(s,sound,refresh)
 const keys={Digit7:'Карта района',Digit6:'Гараж и магазин',Digit5:'Настройка салона',Digit4:'Сменить день и ночь',Digit3:'Сменить вид камеры',Digit1:'Вид из салона',KeyY:'Яндекс Музыка',
  Enter:'Зажигание',KeyW:'Газ',KeyS:'Тормоз и задний ход',KeyA:'Поворот влево',KeyD:'Поворот вправо',Space:'Ручник',Period:'Передача выше',Comma:'Передача ниже',ShiftLeft:'Сцепление',KeyU:'Помощь с передачами',KeyF:'Ближний свет',KeyG:'Дальний свет',KeyQ:'Левый поворотник',KeyR:'Правый поворотник',KeyV:'Аварийка',KeyE:'Один взмах',KeyC:'Режим щёток',KeyT:'Омыватель',KeyB:'Печка',KeyN:'Обдув стекла',KeyZ:'Опустить стекло',KeyX:'Поднять стекло',KeyJ:'Сигнал',KeyI:'Взгляд на дорогу',Tab:'Смотреть в зеркало, пока нажата',KeyO:'Открыть магнитолу',Digit2:'Эффект радио',KeyK:'Пуск и пауза',BracketLeft:'Предыдущий трек',BracketRight:'Следующий трек',Minus:'Тише',Equal:'Громче',KeyL:'Открыть аудиофайлы',KeyM:'Ремонт на дороге',KeyP:'Вернуться домой',Digit0:'Выехать на парковку',KeyH:'Подсказки'}
 let tabs=['Поездка','Камера','Клавиши','Руль','Музыка','Салон','Гараж'],tab=0,pending=null
 let str=k=>({Period:'>',Comma:'<',ArrowLeft:'←',ArrowRight:'→',ArrowUp:'↑',ArrowDown:'↓',BracketLeft:'[',BracketRight:']',Minus:'−',Equal:'+',Space:'Пробел',ShiftLeft:'Shift',ShiftRight:'Shift R'}[k]||k.replace(/^Key|^Digit/,''))
 const bind=k=>str(maps[k]||k)
 const deck=makeDeck({s,opt,action,save,sound,ym,bind})
 const line=(n,v)=>'<div class="line"><span>'+n+'</span>'+v+'</div>'
 const btn=(id,n)=>'<button id="'+id+'">'+n+'</button>'
 const toggle=(k,n)=>'<label class="line">'+n+'<input type=checkbox data-k="'+k+'" '+(opt[k]?'checked':'')+'></label>'
 function range(k,label,a,b,step=1,unit=''){
  return '<label class="slider"><div class="title">'+label+'<output>'+opt[k]+unit+'</output></div><input data-k="'+k+'" type="range" min="'+a+'" max="'+b+'" step="'+step+'" value="'+opt[k]+'" data-unit="'+unit+'"></label>'
 }
 function list(k,label,arr,first=0){return line(label,'<select data-k="'+k+'">'+arr.map((n,i)=>'<option '+(i+first===opt[k]?'selected':'')+' value="'+(i+first)+'">'+n+'</option>').join('')+'</select>')}
 function mix(k,label){
  return '<label class="slider"><div class="title">'+label+'<output>'+Math.round(opt[k]*100)+'%</output></div><input type="range" min="0" max="1" step="0.01" value="'+opt[k]+'" data-k="'+k+'"></label>'
 }
 function district(){
  let m=$('map'),g=m.getContext('2d')
  g.scale(1.14,1.14);g.translate(344,340)
  g.strokeStyle='#1c252b';g.lineWidth=1
  for(let i=-350;i<450;i+=50){g.beginPath();g.moveTo(-400,i);g.lineTo(400,i);g.moveTo(i,-400);g.lineTo(i,250);g.stroke()}
  g.lineCap=g.lineJoin='round'
  g.fillStyle='#525f62';g.fillRect(22,12,45,43)
  for(let road of world.road.paths.slice().reverse()){
   g.beginPath()
   for(let {x,z} of road.a)g.lineTo(x,z)
   if(road.loop)g.closePath()
   g.strokeStyle=road.kind==='forest'?'#94bcb4':'#566368';g.lineWidth=road.w*.75;g.stroke()
  }
  g.strokeStyle='#c2c3b8';g.lineWidth=3;g.strokeRect(-21,-11,42,12)
  g.font='bold 19px Arial';g.fillStyle='#c5dcd5';g.fillText('Объездная',-144,-175)
  g.fillStyle='#dde2dd';g.fillText('Парковка',79,35);g.fillText('Двор',20,111)
  g.fillStyle='#ff994e';g.translate(car.x,car.z);g.rotate(car.yaw);g.beginPath();g.moveTo(0,-18);g.lineTo(12,11);g.lineTo(0,7);g.lineTo(-12,11);g.closePath();g.strokeStyle='#121415';g.lineWidth=5;g.stroke();g.fill()
 }
 const viewsStudio={cabin:'Общий вид',wheel:'Руль',wood:'Вставки',scent:'Подвеска'}
 function configure(){
  const view=s.studio
  const cameras=Object.entries(viewsStudio).map(([k,label])=>'<button data-inspect="'+k+'" class="'+(k===view?'active':'')+'">'+label+'</button>').join('')
  let parts=''
  for(const [k,[label,...choices]] of Object.entries(finishes)){
   const active=opt[k],scents=k==='fresh'||k==='texture'
   const variants=choices.map(([name,tint],i)=>{
    const chip=scents?tint:'<i style="--dye:'+tint+'"></i>'
    return '<button type="button" aria-pressed="'+(active===i)+'" aria-label="'+label+' · '+name+'" title="'+name+'" data-part="'+k+'" data-number="'+i+'">'+chip+'</button>'
   }).join('')
   parts+='<section class="choice"><div class="title"><strong>'+label+'</strong><span>'+choices[active][0]+'</span></div><div class="'+(scents?'scents':'tones')+'">'+variants+'</div></section>'
  }
  pane.innerHTML='<div class="inspect">'+cameras+'</div>'+parts+'<button id="stockInterior">Вернуть заводской салон</button>'
 }
 s.refreshGarage=()=>{if(tab===6&&s.garage)refresh()}
 function refresh(){
  const previous=s.studio
  s.studio=tab===5?(previous||'cabin'):null
  $('pause').classList.toggle('studio',tab===5||tab===6)
  garageUI.enter(tab===6)
  $('pause').classList.toggle('garage',tab===6)
  if(s.preview||previous||s.studio){s.preview=null;resize()}
  let top=scroll.scrollTop
  nav.innerHTML=tabs.map((v,i)=>'<button data-tab="'+i+'" class="'+(i===tab?'active':'')+'">'+v+'</button>').join('')
  document.querySelector('time').textContent=s.clock
  $('ym').hidden=tab!==4
  $('pause').classList.toggle('withMusic',tab===4)
  const daylight='<div class="pair viewmode daylight" role="group" aria-label="Время суток"><button data-sun="day" aria-pressed="'+s.day+'" class="'+(s.day?'active':'')+'">День</button><button data-sun="night" aria-pressed="'+!s.day+'" class="'+(!s.day?'active':'')+'">Ночь</button></div>'
  const views=()=>'<div class="pair viewmode"><button data-view="in" class="'+(s.exterior?'':'active')+'">Салон　'+bind('Digit1')+'</button><button data-view="out" class="'+(s.exterior?'active':'')+'">От третьего лица　'+bind('Digit3')+'</button></div>'
  if(tab===0){
   let damage=car.disabled?'Нет хода':car.damage>.02?'Повреждения '+Math.round(car.damage*100)+'%':car.running?'Мотор работает':'Мотор выключен'
   pane.innerHTML=views()+daylight+'<div class="title"><strong>'+garageUI.name()+'</strong><span>'+damage+'</span></div><canvas id="map" width=680 height=640></canvas><div class="pair">'+btn('repair','Ремонт')+btn('park','На парковку')+btn('home','Домой')+'</div>'+
    '<p>'+bind('Enter')+' зажигание　 '+bind('KeyF')+' фары　 '+bind('KeyE')+' дворники<br>'+['KeyW','KeyA','KeyS','KeyD'].map(bind).join(' ')+' или стрелки　 '+bind('Space')+' ручник　 '+bind('KeyH')+' подсказки<br>'+bind('Digit0')+' парковка　 '+bind('KeyP')+' двор　 '+bind('KeyM')+' ремонт</p>'+
    list('quality','Графика',['Экономная','Обычная','Высокая'])+toggle('adaptive','Подстраивать разрешение под нагрузку')+toggle('arcade','Аркадный дрифт')+toggle('sport','Ускоренный разгон')+toggle('manual','Переключать передачи вручную')+'<p>Магнитола открывается клавишей '+bind('KeyO')+', Яндекс Музыка — '+bind('KeyY')+'. Удерживай '+bind('Tab')+', чтобы посмотреть назад. Вращай камеру мышью. Правый клик или '+bind('KeyI')+' вернёт взгляд на дорогу. На приборной панели можно нажимать кнопки.</p>'
   pane.insertAdjacentHTML('beforeend','<p class="credits">Модель <a target="_blank" rel="noopener noreferrer" href="https://sketchfab.com/3d-models/bmw-e34-stance-style-ffe1a3a1bcb34e0bb80f1aa41c9edb46">BMW E34 [stance style]</a> · Myedsu<br>Диски <a target="_blank" rel="noopener noreferrer" href="https://sketchfab.com/3d-models/bbs-lm-93fbcf56ebab4be99f00b8b1246b6010">BBS LM</a> · Lexyc16　<a target="_blank" rel="noopener noreferrer" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a><br>Для игры изменены материалы, свет, подвеска, номерные знаки и анимация.</p><p class="credits">ВАЗ-2101 · <a target="_blank" rel="noopener noreferrer" href="https://sketchfab.com/3d-models/1971-lada-vaz-2101-f0c95779843542f59744f6f83ebd1c74">Andrasfi Games</a> · <a target="_blank" rel="noopener noreferrer" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a><br>Mercedes-Benz W140 · <a target="_blank" rel="noopener noreferrer" href="https://github.com/drivesim-org/driving-simulator.blend/tree/312e79f9c1c70b78193965b8e69934f9a77caf85/models/mb_w140">drivesim-org</a> · <a target="_blank" rel="noopener noreferrer" href="https://github.com/mark222222220/night-five/blob/main/W140-LICENSE.txt">AGPL-3.0-only</a><br>Для обеих машин адаптированы сетки, материалы, оптика и колёса.</p><p class="credits">ВАЗ-2109 · <a target="_blank" rel="noopener noreferrer" href="https://sketchfab.com/3d-models/ancient-lada-2109-raw-f79bcdfc65804d2ab525bf893ba1e420">Nik</a><br>BMW M5 F10 · <a target="_blank" rel="noopener noreferrer" href="https://sketchfab.com/3d-models/bmw-m5-2012-b767bf3e6faf46d6b4919254996cb163">Blueky</a><br>Mercedes-Benz 300 D W123 · <a target="_blank" rel="noopener noreferrer" href="https://sketchfab.com/3d-models/mercedes-benz-300d-w123-8ba814a14e2e41dab69f127bdbf222d8">lazercar</a><br>Mercedes-Benz 300 SL · <a target="_blank" rel="noopener noreferrer" href="https://sketchfab.com/3d-models/mercedes-benz-300-sl-gullwing-505241c829c540a4921533000736904e">Lexyc16</a><br>ВАЗ-2121 · <a target="_blank" rel="noopener noreferrer" href="https://sketchfab.com/3d-models/lada-niva-1600-2121-f6f344ba44464afcaecd6e73ac59f50b">marcteuber</a><br>Диски AMG · <a target="_blank" rel="noopener noreferrer" href="https://sketchfab.com/3d-models/amg-wheel-512e16add0604358bc222fa3624b0444">Essaie</a><br><a target="_blank" rel="noopener noreferrer" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> · Геометрия, материалы, колёса и светотехника адаптированы для игры. <a target="_blank" rel="noopener noreferrer" href="https://github.com/mark222222220/night-five/blob/main/VEHICLES.md">Исходники и изменения</a></p>')
   district()
   $('map').title='Открыть карту · '+bind('Digit7')
   $('map').onclick=()=>pause(true,7)
   if(car.damage>0){
    let report=[car.leftLight<.7&&'Левая фара повреждена',car.rightLight<.7&&'Правая фара повреждена',car.wheels.some(w=>w.locked)&&'Заклинило колесо',Math.abs(car.pull)>.014&&'Нарушено рулевое управление',!car.running&&'Двигатель заглох'].filter(Boolean)
    if(report.length)$('map').insertAdjacentHTML('afterend','<p>'+report.join(' · ')+'</p>')
   }
   $('repair').onclick=()=>{action('KeyM',true);pause(false)}
   $('home').onclick=()=>{action('KeyP',true);pause(false)}
   $('park').onclick=()=>{action('Digit0',true);pause(false)}
   $('map').insertAdjacentHTML('afterend',opt.arcade?'<p>Для дрифта разгонись на парковке, держи газ и поверни. Коротко нажми '+bind('Space')+', чтобы увеличить угол заноса. Отпусти руль для выхода.</p>':'<p>Для заноса на парковке набери 45–50 км/ч. Удерживая газ, нажми '+bind('KeyA')+' и на полсекунды зажми '+bind('Space')+'. Отпусти ручник, через секунду отпусти '+bind('KeyA')+' и сбрось газ.</p>')
  }
  if(tab===1){
   pane.innerHTML=views()+daylight+range('brightness','Яркость камеры',65,155,5,'%')+range('cabMotion','Движение камеры в салоне',0,100,1,'%')+toggle('instruments','Спидометр и очки дрифта')+toggle('mapVisible','Мини-карта')+(s.exterior?'<h2>Камера за машиной</h2>'+range('chaseDist','Расстояние',4.7,9.5,.1,' м')+range('chaseLift','Высота',1.45,3.8,.05,' м')+'<p>Потяни мышью, чтобы осмотреть машину. Колесо меняет расстояние. Удерживай '+bind('Tab')+', чтобы посмотреть назад.</p>':'')+
    '<h2>Эффекты</h2>'+range('grain','Зерно плёнки',0,2.8,.05)+range('precip','Капли и снег на стекле',0,2.5,.05)+range('blur','Смаз в движении',0,1.5,.05)+
    '<h2>Посадка</h2>'+range('height','Высота',-6,7,.5,' см')+range('seat','Вперёд / назад',-5,10,.5,' см')+range('back','Спинка',-6,12,.5,'°')+
    '<h2>Объектив и взгляд</h2>'+range('fov','Поле зрения',50,88,1,'°')+range('pitch','Наклон головы',-3,25,.5,'°')+range('sens','Чувствительность мыши',.25,2.7,.05)+range('motion','Покачивание',0,1.5,.05)+range('shake','Тряска при ударе',0,1.5,.05)+range('bank','Наклон в поворотах',0,10,.5,'°')+toggle('lead','Смотреть в сторону выхода из заноса')+
    '<h2>Зеркала</h2>'+[['rear','Салонное'],['left','Левое'],['right','Правое']].map(([id,title])=>range(id,title+' по горизонтали',-25,25,1,'°')+range(id+'Y',title+' по вертикали',-13,13,1,'°')).join('')+btn('defaultCam','Вернуть исходную посадку')
   $('defaultCam').onclick=()=>{for(let el of pane.querySelectorAll('[data-k]'))opt[el.dataset.k]=preset[el.dataset.k];save();resize();refresh()}
  }
  if(tab===2){
   pane.innerHTML='<h2>Клавиатура</h2><p>Нажми на клавишу в списке и задай новую. Esc отменит выбор. Положение клавиш сохраняется при смене языка.</p>'+
   Object.entries(keys).map(([k,n])=>line(n,'<button data-key="'+k+'">'+(pending===k?'Нажми…':bind(k))+'</button>')).join('')+
   '<p>В ручном режиме переключай передачи клавишами &lt; и &gt;. Между первой и задней есть нейтраль. Удерживай сцепление, чтобы разъединить двигатель и коробку.</p>'+btn('resetKey','Сбросить клавиши')
   $('resetKey').onclick=()=>{for(let k in maps)delete maps[k];pending=null;save();refresh()}
  }
  if(tab===3){
   let axes=['Ось 1','Ось 2','Ось 3','Ось 4','Ось 5','Ось 6','Ось 7','Ось 8']
   pane.innerHTML='<h2>Контроллер</h2><p id="padinfo"></p>'+range('curve','Чувствительность руля',.35,1.65,.05)+range('dead','Мёртвая зона',0,.4,.01)+range('haptic','Сила вибрации',0,1,.05)+
    toggle('trail','Свободный ход руля при отпускании клавиш')+
    toggle('wheel','Игровой руль с педалями')+list('steerAxis','Руль',axes)+list('gasAxis','Газ',axes)+list('brakeAxis','Тормоз',axes)+list('clutchAxis','Сцепление',['Нет',...axes],-1)+toggle('invert','Инвертировать ход педалей')+
    '<p>На геймпаде левый стик управляет рулём, правый — взглядом. Крестовина вниз открывает магнитолу. Пока она открыта, LB и RB меняют песни, Y управляет паузой. RT и LT отвечают за газ и тормоз. A запускает двигатель, X включает фары, B — щётки, нажатие правого стика — ручник. Для вибрации нужна поддержка браузера и устройства. Силовое сопротивление руля недоступно.</p>'
   pad()
  }
  if(tab===4){
   pane.innerHTML='<div class="title" style="margin-bottom:12px"><strong style="font-size:18px">Магнитола</strong>'+btn('toDeck','Открыть в игре · '+bind('KeyO'))+'</div><div class="title"><span id="song"></span><b>'+(s.playing?'Играет':'Пауза')+'</b></div><p>Нажми '+bind('KeyO')+', чтобы открыть магнитолу. Нажми на название песни для выбора из списка. Клавиши '+bind('BracketLeft')+' и '+bind('BracketRight')+' переключают треки, '+bind('KeyK')+' включает паузу.</p><div class="pair">'+btn('prev','Назад')+btn('pp',s.playing?'Пауза':'Играть')+btn('next','Дальше')+'</div><br>'+mix('volume','Громкость')+mix('radioFx','Эффект радио · FM')+'<p id="radioHelp">При 0% звук чистый. Чем выше значение, тем сильнее искажения и шум эфира. Клавиша '+bind('Digit2')+' включает и отключает эффект.</p>'+btn('local','Выбрать аудиофайлы')+'<h2>Звук в салоне</h2>'+range('motorLevel','Двигатель',0,1.35,.05)+range('roadLevel','Дорога и ветер',0,1.35,.05)+range('fxLevel','Механизмы и удары',0,1.35,.05)+'<p>Музыка с устройства доступна до закрытия игры. Звук возобновится после выхода из меню.</p><p>'+s.audioError+'</p>'
   $('toDeck').onclick=()=>{pause(false);action('KeyO')}
   if(s.ym){
    $('song').textContent='Вход AUX'
    $('song').nextElementSibling.textContent='Яндекс'
    $('pp').parentElement.hidden=true
    $('pane').querySelector('[data-k=volume]').closest('label').hidden=true
    $('pane').querySelector('[data-k=radioFx]').closest('label').hidden=true
    $('radioHelp').hidden=true
    $('song').parentElement.nextElementSibling.textContent='В дороге нажми '+bind('KeyO')+', чтобы открыть плеер Яндекса. Он воспроизводит музыку напрямую, без эффекта FM.'
    $('local').insertAdjacentHTML('beforebegin',btn('radioBack','Вернуться к магнитоле'))
    $('radioBack').onclick=()=>ym.disconnect()
   }else $('song').textContent=s.track
   for(let [id,key] of [['prev','BracketLeft'],['next','BracketRight'],['pp','KeyK'],['local','KeyL']])$(id).onclick=()=>{action(key,true);refresh()}
  }
  if(tab===5)configure()
  if(tab===6)pane.innerHTML=garageUI.html(range)
  scroll.scrollTop=top
 }
 function pad(g){
  if($('padinfo'))$('padinfo').textContent=g?g.id+' · '+g.axes.map((x,i)=>(i+1)+' = '+x.toFixed(2)).join('　'):'Нажми любую кнопку на подключённом геймпаде или руле.'
 }
 nav.onclick=e=>{if(e.target.dataset.tab){tab=Number(e.target.dataset.tab);pending=null;scroll.scrollTop=0;refresh()}}
 pane.onclick=e=>{
  const button=e.target.closest('button')
  if(tab===6&&button&&garageUI.click(button)){refresh();return}
  if(button?.dataset.part){
   const key=button.dataset.part
   opt[key]=Number(button.dataset.number)
   s.studio=({fresh:'scent',texture:'wheel',gloves:'wheel',wrap:'wheel',seam:'wheel',inserts:'wood'})[key]||'cabin'
   save();refresh();return
  }
  if(button?.dataset.inspect){s.studio=button.dataset.inspect;refresh();return}
  if(button?.id==='stockInterior'){Object.assign(opt,stock);s.studio='cabin';save();refresh();return}
  if(e.target.dataset.sun){
   if((e.target.dataset.sun==='day')!==s.day)action('Digit4',true)
   return
  }
  if(e.target.dataset.view){
   if((e.target.dataset.view==='out')!==s.exterior){action('Digit3',true);refresh()}
   return
  }
  if(e.target.dataset.key){pending=e.target.dataset.key;refresh()}}
 pane.oninput=e=>{
  let el=e.target,k=el.dataset.k
  if(el.id==='customPaint'){
   garageUI.paint(el.value);$('paintName').textContent=s.enamel.toUpperCase()
   pane.querySelectorAll('[data-color]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.color===s.enamel)))
   return
  }
  if(k==='coating')garageUI.cover(+el.value)
  if(!k)return
  if(k==='radioFx'||k==='volume'){
   deck.adjust(k,Number(el.value))
   el.parentNode.querySelector('output').textContent=Math.round(100*opt[k])+'%'
   return
  }
  opt[k]=el.type==='checkbox'?el.checked:Number(el.value)
  if(k==='arcade'){save();refresh();return}
  if(el.type==='range')el.parentNode.querySelector('output').textContent=el.value+el.dataset.unit
  s.preview=k.match(/^(left|rear|right)/)?.[1];s.volume=opt.volume;save();resize()
 }
 function capture(code){
  if(!pending)return false
  if(code!=='Escape'){
   let swap=Object.keys(keys).find(k=>(maps[k]||k)===code)
   if(swap)maps[swap]=maps[pending]||pending
   maps[pending]=code
  }
  pending=null;save();refresh();return true
 }
 $('play').onclick=()=>pause(false);$('settings').onclick=()=>pause(true)
 $('full').onclick=async()=>{
  try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('full').textContent='Недоступно'}
 }
 document.onfullscreenchange=()=>$('full').textContent=document.fullscreenElement?'В окно':'Во весь экран'
 function status(){
  const speed=Math.hypot(car.speed,car.lateral)*3.6
  const slide=speed>8&&car.speed>1?Math.round(Math.abs(car.drift)*180/Math.PI):0
  const slip=slide>=4?'　<strong>Занос '+slide+'°</strong>':''
  $('read').innerHTML='<strong>'+Math.round(speed)+' км/ч</strong>　'+(car.gear===0?'N':car.gear<0?'R':car.gear)+'　'+(opt.manual?'МКПП':'Авто')+'　'+surfaces[car.wheels[0].surface]+slip
  $('tip').textContent=car.disabled?bind('KeyM')+'  ремонт':(!car.running?bind('Enter')+'  зажигание　'+bind('KeyW')+'  поехать　':'')+bind('KeyF')+'  фары　'+bind('KeyE')+'  щётки　'+bind('Digit3')+'  камера　'+bind('Digit4')+(s.day?'  ночь　':'  день　')+bind('Digit5')+'  салон　'+bind('KeyO')+'  магнитола　'+bind('Tab')+(s.exterior?'  назад　':'  зеркало　')+bind('Digit0')+'  парковка　'+bind('KeyH')+'  скрыть'
 }
 return {pad,capture,refresh,status,ym,deck,open(page=0){tab=page;pending=null;$('pause').hidden=false;refresh();scroll.scrollTop=s.studio==='scent'?scroll.scrollHeight:0},close(){garageUI.enter(false);$('pause').hidden=true;$('pause').classList.remove('studio');pending=null},hud(v){$('hud').hidden=!v}}
}
