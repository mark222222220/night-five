// Canonicalize a public link to an official Music widget. Never inject
// arbitrary iframe markup, pass sharing parameters, or handle account tokens.
export function musicLink(input) {
 let raw=String(input??'').trim()
 if(raw.length>4096)return null
 if(/^<iframe\s/i.test(raw)) raw=raw.match(/\ssrc\s*=\s*["']([^"']+)["']/i)?.[1]||''
 if(raw.startsWith('//'))raw='https:'+raw
 if(/^music\.yandex\./i.test(raw))raw='https://'+raw
 let url
 try {url=new URL(raw)} catch {return null}
 if(!/^https?:$/.test(url.protocol)||url.username||url.password||url.port||
    !/^music\.yandex\.(ru|com|by|kz|uz|net|com\.tr)$/.test(url.hostname))return null
 let path=url.pathname.replace(/^\/(iframe\/?)?/,'').replace(/\/+$/,'')
 if(!path&&url.hash)path=url.hash.replace(/^#\/?/,'').split('?')[0]
 let old=path.match(/^track\/(\d{1,15})\/(\d{1,15})$/)
 if(old)path='album/'+old[2]+'/track/'+old[1]
 let legacy=path.match(/^users\/([a-z0-9_@.-]{1,100})\/playlists\/(\d{1,15})$/i)
 if(legacy)path='playlist/'+legacy[1]+'/'+legacy[2]
 const artist=path.match(/^artist\/(\d{1,15})(?:\/(?:tracks|albums|info|similar|compilations))?$/)
 if(artist)path='artist/'+artist[1]
 const track=/^(?:album\/\d{1,15}\/)?track\/\d{1,15}$/.test(path)
 const album=/^album\/\d{1,15}$/.test(path)
 const list=/^playlists\/(?:[a-z]{1,10}\.)?[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(path)
 const userList=path.match(/^playlist\/([a-z0-9_@.-]{1,100})\/(\d{1,15})$/i)
 if(!(artist||track||album||list||userList)||userList&&/^\.+$/.test(userList[1]))return null
 const root='https://music.yandex.ru/'
 return {url:root+(userList?'users/'+userList[1]+'/playlists/'+userList[2]:path),src:root+'iframe/'+path,track,artist:!!artist}
}
export function makeYandex(s,sound,refresh){
 const $=id=>document.getElementById(id)
 const url=$('musicUrl'),info=$('yMessage'),slot=$('ySlot'),form=$('yLink'),open=$('yVisit')
 const key='N5-Music-URL'
 let embed=null
 const hint=message=>{info.textContent=message}
 function clear(){
   s.ym=false;embed=null;slot.replaceChildren();slot.hidden=true
   $('yStop').hidden=true;$('yConnect').textContent='Подключить'
   $('yStatus').textContent='По ссылке'
   open.href='https://music.yandex.ru/';open.textContent='Открыть Яндекс Музыку ↗'
   hint('Вставь ссылку из меню «Поделиться». Вход в свой аккаунт доступен у Яндекса.')
 }
 function disconnect(){clear();refresh()}
 function connect(){
  const item=musicLink(url.value)
  if(!item){url.setCustomValidity('Нужна ссылка music.yandex.ru на исполнителя, трек, альбом или открытый плейлист.');url.reportValidity();return}
  url.value=item.url
  if(s.playing)sound.toggle()
  // Keep the frame mounted across pause tabs and on return to the game.
  if(!embed||embed.src!==item.src){
   const f=document.createElement('iframe')
   f.title='Плеер Яндекс Музыки';f.allow='autoplay; encrypted-media; fullscreen'
   f.referrerPolicy='no-referrer'
   f.src=item.src;f.height='414'
   slot.hidden=false;slot.replaceChildren(f);embed=f
  }
  s.ym=true
  open.href=item.url;open.textContent='Открыть в Яндекс Музыке ↗'
  $('yStatus').textContent='Плеер Яндекса'
  $('yStop').hidden=false;$('yConnect').textContent='Заменить'
  hint(item.artist?'Выбери песню в плеере и нажми ▶, затем «Продолжить». В поездке открой этот же плеер с магнитолы.':'Нажми ▶ в плеере, затем «Продолжить». Если плеер недоступен, открой ссылку у Яндекса. Своей библиотекой управляй на сайте сервиса.')
  try{localStorage.setItem(key,item.url)}catch{}
  refresh()
 }
 clear()
 try{url.value=musicLink(localStorage.getItem(key))?.url||''}catch{}
 form.onsubmit=e=>{e.preventDefault();connect()}
 url.oninput=()=>url.setCustomValidity('')
 $('yStop').onclick=()=>{url.value='';url.setCustomValidity('');try{localStorage.removeItem(key)}catch{}disconnect()}
 return {disconnect}
}
