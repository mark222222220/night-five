import {gunzipSync} from 'three/addons/libs/fflate.module.js'
const files=GAME_FILES
const box=document.getElementById('boot'),status=box.querySelector('b'),retry=document.getElementById('retry')
const compact=globalThis.__compact=matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>1||/Android|iPhone|iPad/.test(navigator.userAgent)||navigator.connection?.saveData||new URLSearchParams(location.search).has('lite')
const data=globalThis.__data={},chunks=new Map(),progress=new Map()
const list=files.common.concat(compact?files.mobile:files.desktop)
const total=list.reduce((n,r)=>n+r[1],0)
let running=false,entered=false
if(compact)document.getElementById('keysHelp').textContent='Управление на экране · Удобнее играть горизонтально'
function message(note){
 let amount=0
 for(const n of progress.values())amount+=n
 const p=Math.floor(100*amount/total)
 box.style.setProperty('--complete',p+'%')
 status.textContent=note||'Загрузка · '+p+'%　'+(amount/1e6).toFixed(1)+' / '+(total/1e6).toFixed(1)+' МБ'
}
const sleep=t=>new Promise(r=>setTimeout(r,t))
async function download([name,size,version],background=false){
 for(let trial=0;trial<3;trial++){
  let timeout
  const stop=new AbortController()
  function watch(){clearTimeout(timeout);timeout=setTimeout(()=>stop.abort(),19000)}
  try{
   watch()
   const r=await fetch('./'+name+'?v='+version+(trial?'&r='+trial:''),{signal:stop.signal,cache:trial?'reload':'force-cache'})
   if(!r.ok)throw Error('HTTP '+r.status)
   let bytes
   if(r.body?.getReader){
    bytes=new Uint8Array(size)
    const reader=r.body.getReader()
    let pos=0
    for(;;){
     const {done,value}=await reader.read()
     if(done)break
     watch();bytes.set(value,pos);pos+=value.length
     if(!background){progress.set(name,pos);message()}
    }
    if(pos!==size)throw Error('Неполный файл')
   }else bytes=new Uint8Array(await r.arrayBuffer())
   if(bytes.length!==size)throw Error('Размер файла')
   if(!background){progress.set(name,size);message()}
   return bytes
  }catch(e){
   if(trial===2||!navigator.onLine)throw Error(name+' · '+e.message)
   if(!background)message('Восстанавливаем соединение…')
   await sleep((trial+1)*550)
  }finally{clearTimeout(timeout)}
 }
}
async function moduleFor(bytes){
 const url=URL.createObjectURL(new Blob([bytes],{type:'text/javascript'}))
 try{return await import(url)}finally{URL.revokeObjectURL(url)}
}
async function detail(){
 if(compact||navigator.connection?.saveData)return
 while(!box.hidden)await sleep(300)
 if(!globalThis.__detail||!document.getElementById('fail').hidden)return
 for(const item of files.hd){
  while(document.hidden)await sleep(1000)
  try{
   const m=await moduleFor(await download(item,true))
   for(const [key,url] of Object.entries(m.default||m.bark))await globalThis.__detail(key,url)
  }catch{ /* The smaller mip remains bound. */ }
 }
}
async function start(){
 if(running)return
 running=true;retry.hidden=true
 if(!document.getElementById('game').getContext('webgl2',{alpha:false,antialias:!compact,powerPreference:'high-performance'})){
  message('WebGL 2 недоступен. Открой игру в Safari или Chrome с аппаратным ускорением.')
  retry.hidden=false;running=false;return
 }
 const missing=list.filter(([key])=>!chunks.has(key))
 let error
 async function work(){
  while(missing.length&&!error){
   const item=missing.shift()
   try{chunks.set(item[0],await download(item))}
   catch(e){error=e}
  }
 }
 try{
  message()
  await Promise.all(Array.from({length:5},work))
  if(error)throw error
  message('Собираем город…')
  await sleep(45)
  const groups={}
  for(const [path] of list)if(path.endsWith('.bin'))(groups[path.split('-')[0]]??=[]).push(path)
  for(const names of Object.values(groups)){
   const raw=new Uint8Array(await new Blob(names.map(key=>chunks.get(key))).arrayBuffer())
   Object.assign(data,JSON.parse(new TextDecoder().decode(gunzipSync(raw))))
  }
  for(const [path] of list){
   if(path.endsWith('.bin')||path==='drive.js')continue
   const m=await moduleFor(chunks.get(path))
   for(const [name,value] of Object.entries(m))data[name==='default'?files.names[path]:name]=value
  }
  const engine=chunks.get('drive.js')
  entered=true;chunks.clear()
  message('Готовим освещение…')
  await sleep(40)
  await moduleFor(engine)
  delete globalThis.__data
  detail()
 }catch(err){
  console.warn(err)
  message(navigator.onLine?'Не загрузился файл '+err.message.slice(0,68)+'. Повтори попытку.':'Связь прервалась. Продолжим, когда появится интернет.')
  retry.hidden=false;running=false
 }
}
retry.onclick=()=>entered?location.reload():start()
addEventListener('online',()=>{if(!entered&&!retry.hidden)start()})
start()
