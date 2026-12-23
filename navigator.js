// The navigator uses the very same samples as the tyre/snow surface.
const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
function network(paths){
 const nodes=[],grid=new Map()
 const link=(v,w)=>{const d=distance(v,w);v.links.push([w,d]);w.links.push([v,d])}
 for(const path of paths){
  let start,prev
  for(const sample of path.a){
   const v={x:sample.x,z:sample.z,links:[],path}
   if(prev)link(prev,v)
   start??=v;prev=v
   const x=Math.floor(v.x/4),z=Math.floor(v.z/4)
   for(let i=x-1;i<=x+1;i++)for(let j=z-1;j<=z+1;j++){
    for(const n of grid.get(i+j*1024)||[])if(n.path!==path&&distance(n,v)<3.15)link(v,n)
   }
   const key=x+z*1024
   if(!grid.has(key))grid.set(key,[])
   grid.get(key).push(v);nodes.push(v)
  }
  if(path.loop)link(start,prev)
 }
 function nearest(p){
  let best=Infinity,at
  for(const v of nodes){
   const d=(p.x-v.x)**2+(p.z-v.z)**2
   if(d<best){best=d;at=v}
  }
  return at
 }
 // One shortest-path tree per destination. Driving only walks the chosen chain.
 function route(dest){
  const goal=nearest(dest)
  for(const v of nodes){v.d=Infinity;v.next=null}
  goal.d=0
  const queue=[goal]
  for(let j=0;j<queue.length;j++){
   const v=queue[j]
   for(const [w,d] of v.links)if(v.d+d<w.d-.000001){
    w.d=v.d+d;w.next=v;queue.push(w)
   }
  }
  return goal
 }
 return {nearest,route}
}
export function navigation(s,car,world,opt,pause){
 const {road,town}=world,{nearest,route}=network(road.paths)
 const teal='#64ffe1',gold='#ffc27a',paper='#eefcfe'
 const landmarks=[['Старт',0,105,'⌂'],['Парковка',43,49,'P'],['Мост',0,-5,'≡'],['Северный',77,-102,'С'],['Лес',-169.53,-42.37,'▲']]
 const mini=document.createElement('button')
 mini.id='mini';mini.setAttribute('aria-label','Открыть карту')
 const radar=document.createElement('canvas')
 radar.width=radar.height=428
 mini.append(radar)
 const modal=document.createElement('section')
 modal.id='atlas';modal.hidden=mini.hidden=true
 modal.setAttribute('role','dialog');modal.setAttribute('aria-label','Карта района')
 modal.innerHTML='<div class="paperMap"><canvas width="1280" height="1280" aria-label="Сеть дорог"></canvas></div><div class="navList"><small>НОЧНАЯ ПЯТЁРКА　 /　 НАВИГАЦИЯ</small><h2>Карта района</h2><p>Выбери место или нажми на дорогу.</p><div class="spots">'+landmarks.map(([name,x,z,glyph],i)=>'<button data-spot="'+i+'"><i>'+glyph+'</i>'+name+'</button>').join('')+'</div><output></output><button id="clearPath">Убрать маршрут</button><button id="returnRoad">К рулю</button></div>'
 document.getElementById('game').after(mini,modal)
 const large=modal.querySelector('canvas'),out=modal.querySelector('output'),clear=modal.querySelector('#clearPath')
 const sheet=document.createElement('canvas')
 sheet.width=sheet.height=1792
 const b=sheet.getContext('2d')
 // Store north up in a square of 640 metres centred on the circuit.
 b.fillStyle='#0a1a24';b.fillRect(0,0,1792,1792)
 b.scale(2.8,2.8);b.translate(320,380)
 b.fillStyle='#123334'
 for(const tree of town.allTrees){
  b.beginPath();b.arc(tree.x,tree.z,tree.h*.39,0,Math.PI*2);b.fill()
 }
 b.lineWidth=.25;b.strokeStyle='#7badbd35';b.beginPath()
 for(let n=-380;n<=340;n+=20){b.moveTo(-320,n);b.lineTo(320,n);b.moveTo(n,-380);b.lineTo(n,260)}
 b.stroke()
 for(const [name,x,z,a,scale] of town.instances){
  if(!/^(Flat|Garage|Gable)/.test(name))continue
  b.save();b.translate(x,z);b.rotate(a)
  b.fillStyle=name.startsWith('Garage')?'#395157':'#2c4553'
  b.fillRect(-6*scale,-5.7,12*scale,11.4);b.restore()
 }
 b.fillStyle='#496878';b.fillRect(22,12,45,43)
 b.lineJoin=b.lineCap='round'
 for(const pass of [0,1,2])for(const path of road.paths){
  b.beginPath()
  for(const p of path.a)b.lineTo(p.x,p.z)
  if(path.loop)b.closePath()
  b.lineWidth=pass===0?path.w+1.6:pass===1?path.w*.86:1.04
  b.strokeStyle=pass===0?'#091620':pass===1?(path.kind==='forest'?'#557880':'#7893a3'):'#eafaff88'
  b.setLineDash(pass===2?[3.5,4]:[])
  b.stroke()
 }
 b.setLineDash([])
 for(const z of [-11,1]){
  b.fillStyle='#0c2434';b.fillRect(-16,z-1.6,32,3.2)
  b.fillStyle='#8cbbcf';b.fillRect(-16,z-.65,32,1.3)
 }
 let target=null,spot=-1,last=-1,via=null,arrived=0
 function select(id,p){
  spot=id;target=p||{x:landmarks[id][1],z:landmarks[id][2]}
  target=route(target);via=nearest(car);arrived=0
  paintLarge()
 }
 function marker(g,x,y,r,text,fg=paper,bg='#243f51'){
  g.beginPath();g.arc(x,y,r,0,Math.PI*2)
  g.fillStyle=bg;g.fill();g.strokeStyle=fg;g.lineWidth=r*.11;g.stroke()
  g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle'
  g.font='900 '+r*1.35+'px Arial';g.fillText(text,x,y+.05*r)
 }
 function arrow(g,size){
  g.beginPath();g.moveTo(0,-size);g.lineTo(.79*size,.84*size);g.lineTo(0,.54*size);g.lineTo(-.79*size,.84*size);g.closePath()
  g.fillStyle=paper;g.lineWidth=size*.28;g.strokeStyle='#061115';g.lineJoin='round';g.stroke();g.fill()
  g.shadowColor=teal;g.shadowBlur=10
  g.fillStyle=teal;g.beginPath();g.moveTo(0,-size*.62);g.lineTo(.51*size,.5*size);g.lineTo(0,.27*size);g.lineTo(-.51*size,.5*size);g.fill();g.shadowBlur=0
 }
 function drawRoads(g,big){
  g.drawImage(sheet,-320,-380,640,640)
  if(target&&via&&Number.isFinite(via.d)){
   g.lineJoin=g.lineCap='round';g.beginPath()
   for(let n=via;n;n=n.next)g.lineTo(n.x,n.z)
   g.strokeStyle='#093a41';g.lineWidth=big?6:5;g.stroke()
   g.strokeStyle=teal;g.lineWidth=big?3.7:3;g.stroke()
  }
  for(const vehicle of town.traffic)if(vehicle.route){
   g.beginPath();g.arc(vehicle.x,vehicle.z,big?2.75:2,0,Math.PI*2);g.fillStyle=gold;g.fill()
  }
  if(big){
   g.font='bold 14px Arial';g.textAlign='center';g.fillStyle='#94b6bf'
   g.fillText('ОБЪЕЗДНАЯ',-100,-257);g.fillText('ЖИЛОЙ РАЙОН',31,187)
   g.fillText('СЕВЕРНЫЙ',106,-145)
  }
  landmarks.forEach(([,x,z,icon],i)=>{
   if(i===spot||!big&&Math.hypot(x-car.x,z-car.z)<14)return
   g.save();g.translate(x,z);if(!big)g.rotate(car.yaw)
   marker(g,0,0,big?11:6.5,icon,i===1?gold:paper);g.restore()
  })
  if(target){
   g.save();g.translate(target.x,target.z);if(!big)g.rotate(car.yaw)
   marker(g,0,0,big?12:7,'◆','#061721',teal);g.restore()
  }
 }
 function paintLarge(){
  const g=large.getContext('2d');g.setTransform(2,0,0,2,640,760)
  drawRoads(g,true)
  g.save();g.translate(car.x,car.z);g.rotate(car.yaw);arrow(g,14);g.restore()
  marker(g,276,-338,15,'С',paper,'#0b1720')
  out.textContent=target?(spot<0?'Точка на карте':landmarks[spot][0])+'　·　'+(Number.isFinite(via.d)?Math.round(via.d+distance(car,via))+' м':'Вне сети дорог'):''
  clear.hidden=!target
  for(const btn of modal.querySelectorAll('[data-spot]'))btn.setAttribute('aria-pressed',String(+btn.dataset.spot===spot))
 }
 function open(on){
  modal.hidden=!on
  if(on){via=nearest(car);paintLarge();modal.querySelector('#returnRoad').focus({preventScroll:true})}
  else last=-1
 }
 modal.onclick=e=>{
  const btn=e.target.closest('button')
  if(btn?.dataset.spot!=null)select(+btn.dataset.spot)
  if(btn===clear){target=null;spot=-1;paintLarge()}
  if(btn?.id==='returnRoad')pause(false)
  if(e.target===large){
   const r=large.getBoundingClientRect()
   select(-1,{x:(e.clientX-r.left)*640/r.width-320,z:(e.clientY-r.top)*640/r.height-380})
  }
 }
 mini.onclick=()=>pause(true,7)
 function update(outside,hidden){
  mini.hidden=s.paused||s.deck||!opt.mapVisible||hidden
  if(mini.hidden)return
  mini.classList.toggle('cockpit',!outside)
  if(last>=0&&s.time-last<.04&&s.time>=last)return
  last=s.time
  if(target){
   via=nearest(car)
   if(distance(car,target)<9){target=null;spot=-1;arrived=s.time+3}
  }
  const g=radar.getContext('2d'),scale=1.27-Math.min(.39,Math.abs(car.speed)*.013)
  g.setTransform(2,0,0,2,214,214);g.clearRect(-107,-107,214,214)
  g.save();g.beginPath();g.arc(0,0,97,0,Math.PI*2);g.clip()
  g.fillStyle='#091922';g.fillRect(-100,-100,200,200)
  g.save();g.translate(0,11);g.scale(scale,scale);g.rotate(-car.yaw);g.translate(-car.x,-car.z)
  drawRoads(g,false);g.restore()
  const rim=g.createRadialGradient(0,0,34,0,0,100)
  rim.addColorStop(0,'#00000000');rim.addColorStop(1,'#00121f99')
  g.fillStyle=rim;g.fillRect(-100,-100,200,200)
  g.save();g.translate(0,11);arrow(g,14);g.restore()
  g.restore()
  g.beginPath();g.arc(0,0,98,0,Math.PI*2);g.lineWidth=4;g.strokeStyle='#091b27d4';g.stroke()
  g.lineWidth=1.4;g.strokeStyle='#d3faffba';g.stroke()
  marker(g,-89*Math.sin(car.yaw),-89*Math.cos(car.yaw),10,'С',teal,'#122733')
  if(target||arrived>s.time){
   g.fillStyle='#09232af5';g.beginPath();g.roundRect(-45,76,90,25,10);g.fill()
   g.font='bold 16px Arial';g.fillStyle=teal
   g.fillText(!target?'На месте':Number.isFinite(via.d)?Math.round(via.d+distance(car,via))+' м':'Вне сети',0,89)
  }
 }
 return {open,update,get target(){return target},get metres(){return via?.d}}
}
