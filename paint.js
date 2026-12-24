// Colour swatches use sRGB. Window and paint shaders share the snow state.
export const finishes=[
 ['Графит','#596373'],['Чёрный оникс','#11141b'],['Альпийский белый','#f0f1ee'],['Титан','#a0a9b5'],
 ['Красный лак','#ca172f'],['Вишня','#690c26'],['Мандарин','#ff6021'],['Янтарь','#fcb72a'],
 ['Малахит','#126349'],['Лагуна','#06a6a6'],['Кобальт','#1644c9'],['Техно-фиолетовый','#59188d']
]
export function validPaint(opt){
 if(!/^#[0-9a-f]{6}$/i.test(opt.paint))opt.paint=finishes[0][1]
 if(!Number.isFinite(opt.coating)||opt.coating<0||opt.coating>100)opt.coating=70
}
export function tickSnow(c,s,opt,dt){
 const speed=Math.hypot(c.lateral,c.speed)
 const accumulation=opt.coating*.01
 const gust=Math.min(1,speed*.033)
 // The roof loses its loose layer first. Packed snow sticks to the arches.
 const spray=Math.max(c.bankLoad,...c.wheels.map(w=>w.plume))
 s.powder+=(accumulation*(1-.59*gust)-s.powder)*(1-Math.exp(-dt*(.014+.043*gust)))
 s.roadSnow+=(accumulation*Math.min(1,.11+.27*c.slip+.87*spray)-s.roadSnow)*(1-Math.exp(-dt*(.017+.78*spray+.07*c.slip)))
}
export function framePaint(camera,car,view,rect,width,height,id){
 const below=rect.width>width*.92
 const x=below?0:rect.width,y=below?rect.height:0
 const area=Math.max(.24,(width-x)/(height-y)),angle=car.yaw+view
 const dist=Math.max(5.25,5.25/area+1.88)*(id===2?1.09:1)
 camera.position.set(car.x-Math.sin(angle)*dist,1.14+dist*.131,car.z+Math.cos(angle)*dist)
 camera.fov=Math.min(104,2*Math.atan(Math.max(.36,.45/area)*height/(height-y))*180/Math.PI)
 camera.lookAt(car.x,(id===7?.83:.69)+car.heave,car.z)
 camera.setViewOffset(width,height,x*.5,y*.5,width,height)
 camera.updateProjectionMatrix();camera.updateMatrixWorld()
}
export function paintOptions(s,opt,range){
 let name=finishes.find(x=>x[1]===opt.paint)?.[0]||opt.paint.toUpperCase()
 return `<div class="inspect bodyShots">`+[['Спереди',2.43],['Сбоку',1.57],['Сзади',.67]].map(([label,v])=>
  `<button data-rotate="${v}" class="${s.angle===v?'active':''}">${label}</button>`).join('')+`</div>
  <div class="title"><strong>Цвет кузова</strong><span id="paintName">${name}</span></div>
  <div class="lacquers">`+finishes.map(([label,hex])=>`<button aria-label="${label}" title="${label}" style="--enamel:${hex}" data-color="${hex}" aria-pressed="${hex===opt.paint}"></button>`).join('')+
  `</div><label class="line">Свой оттенок<input type="color" id="customPaint" value="${opt.paint}"></label>
  `+range('coating','Снег на кузове',0,100,5,'%')+`<div class="pair"><button data-cover="0">Очистить</button><button data-cover="100">Засыпать снегом</button></div>
  <p>На ходу рыхлый снег слетает с крыши. В сугробах он набивается в арки и оседает на порогах.</p>`
}
