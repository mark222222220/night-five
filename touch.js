export function touch(s,action,unlock){
 const dock=document.createElement('section')
 dock.id='touch';dock.setAttribute('aria-label','Управление')
 document.getElementById('game').after(dock)
 const held=new Map()
 const add=(name,keys)=>{
  const div=document.createElement('div')
  div.className=name;dock.append(div)
  for(const [code,label,desc] of keys){
   const b=document.createElement('button')
   b.dataset.drive=code;b.innerText=label;b.setAttribute('aria-label',desc||label);div.append(b)
   b.onpointerdown=e=>{
    e.preventDefault()
    if(s.paused)return
    if(b.hasPointerCapture?.(e.pointerId)===false)try{b.setPointerCapture(e.pointerId)}catch{}
    unlock()
    if(name!=='tools'){held.set(e.pointerId,code);b.classList.add('pressed')}
    action(code)
   }
   b.onlostpointercapture=b.onpointercancel=b.onpointerup=e=>{
    held.delete(e.pointerId);b.classList.remove('pressed')
   }
   b.oncontextmenu=e=>e.preventDefault()
  }
 }
 add('tools',[['Escape','Ⅱ','Пауза'],['Digit6','Гараж'],['Digit3','Камера'],['KeyO','♫','Магнитола'],['KeyM','↻','Ремонт']])
 add('steer',[['KeyA','‹','Влево'],['KeyD','›','Вправо']])
 add('pedals',[['Space','Ручник'],['KeyS','Тормоз','Тормоз и задний ход'],['KeyW','Газ']])
 function release(){held.clear();dock.querySelectorAll('.pressed').forEach(b=>b.classList.remove('pressed'))}
 addEventListener('blur',release)
 return {down:code=>{for(const k of held.values())if(k===code)return true;return false},
   update:()=>{dock.hidden=s.paused||s.deck;if(dock.hidden&&held.size)release()},release}
}
