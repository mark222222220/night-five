import * as T from 'three'
import {unzlibSync} from 'three/addons/libs/fflate.module.js'
import designs from './fresh-data.js'

export const finishes={
 interior:['Обивка салона',['Графит','#38383a'],['Коньяк','#a45a2e'],['Бордовая','#762531'],['Песочная','#ccae8a'],['Океан','#2e4e6a'],['Олива','#566149']],
 inserts:['Вставки',['Орех','#824530'],['Чёрный ясень','#312e2e'],['Алюминий','#b6c0c6'],['Карбон','#4b535c']],
 wrap:['Кожа руля',['Чёрная','#2b292a'],['Шоколад','#693921'],['Бордовая','#862031'],['Дымчатая','#636873'],['Слоновая кость','#d4c3a6']],
 seam:['Строчка',['Льняная','#998777'],['Красная','#eb3535'],['Золотая','#e29948'],['Голубая','#419cc5'],['Белая','#ece2d5']],
 gloves:['Перчатки',['Графит','#484445'],['Ореховые','#ae5a2c'],['Красные','#bf1c29'],['Чёрные','#201f24'],['Кремовые','#d6c6a9'],['Синие','#274e98']],
 texture:['Фактура перчаток',['Гладкая кожа','Кожа'],['Перфорация','Перфорация'],['Замша','Замша']],
 jacket:['Рукава',['Тёмно-синие','#303540'],['Чёрные','#191a1e'],['Хаки','#56604a'],['Светлые','#a59d90'],['Винные','#692437']],
 fresh:['Ароматизатор',['Хвоя','Ёлочка'],['Вишня','Вишни'],['Ночной джаз','Винил'],['Кедр','Флакон'],['Цитрус','Кассета'],['Без подвески','Снять']]
}
export const stock=Object.fromEntries(Object.keys(finishes).map(k=>[k,0]))
export function sanitize(o){
 for(const k in finishes)if(!Number.isInteger(o[k])||o[k]<0||o[k]>=finishes[k].length-1)o[k]=0
}
function rgb(key,i){return new T.Color(finishes[key][1+i][1])}
function decode(n,src){
 const bytes=unzlibSync(Uint8Array.from(atob(src),a=>a.charCodeAt(0)))
 const data=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength)
 const g=new T.BufferGeometry(),p=new Float32Array(3*n),norm=new Int8Array(3*n)
 for(let i=0;i<n;i++)for(let j=0;j<3;j++){
  p[3*i+j]=data.getInt16(9*i+2*j,true)/100000
  norm[3*i+j]=data.getInt8(9*i+6+j)
 }
 g.setAttribute('position',new T.BufferAttribute(p,3))
 g.setAttribute('normal',new T.BufferAttribute(norm,3,true))
 g.setIndex(new T.BufferAttribute(new Uint16Array(bytes.slice(9*n+n%2).buffer),1))
 return g
}
const geometry=[]
// A shared hanging point lets every Blender model swing with the same cord.
export function ornaments(parent,exterior=false){
 const original=parent.children.filter(o=>!o.userData.code),cache={}
 let active=-1,current
 return (id,day)=>{
  if(id!==active){
   if(current)current.visible=false
   if(!exterior){
    parent.visible=id!==5
    for(const o of original)o.visible=id===0||o.name.endsWith('• thread')
   }
   active=id;current=cache[id]
   if(!current&&designs[id-1]){
    current=cache[id]=new T.Group()
    current.name='Ароматизатор • '+finishes.fresh[id+1][1]
    parent.add(current)
    const group=geometry[id]??=[]
    designs[id-1].forEach(([name,color,roughness,metalness,count,data],i)=>{
     const g=group[i]??=decode(count,data)
     const m=exterior?new T.MeshBasicMaterial({color}):new T.MeshStandardMaterial({color,roughness,metalness,envMapIntensity:.35,emissive:color,emissiveIntensity:.047})
     const mesh=new T.Mesh(g,m)
     mesh.castShadow=mesh.receiveShadow=!exterior
     mesh.name=name;mesh.userData.color=color
     current.add(mesh)
    })
   }
   if(current)current.visible=true
  }
  if(exterior&&current&&current.userData.day!==day){
   for(const m of current.children)m.material.color.setHex(m.userData.color).multiplyScalar(day?.68:.17)
   current.userData.day=day
  }
 }
}
function veneer(carbon){
 const c=document.createElement('canvas');c.width=c.height=512
 const g=c.getContext('2d'),im=g.createImageData(512,512)
 let state=8
 for(let y=0;y<512;y++)for(let x=0;x<512;x++){
  const i=(y*512+x)*4
  state=(Math.imul(state,1664525)+1013904223)>>>0
  const hash=state/4294967296
  const a=(x+y+512)>>3,b=(y-x+512)>>3,flip=(a+b*3)%4<2
  const v=(flip?x+y+512:y-x+512)%8
  const level=carbon?88+(flip?38:4)+57*Math.sin(Math.PI*v/8)+13*(v%2)+hash*7:
    174+14*Math.sin(y*4.4)+9*Math.sin(y*17.64)+17*hash+9*Math.sin(x*.027+y*7.3)
  im.data[i]=im.data[i+1]=im.data[i+2]=level;im.data[i+3]=255
 }
 g.putImageData(im,0,0)
 const map=new T.CanvasTexture(c);map.wrapS=map.wrapT=T.RepeatWrapping;map.anisotropy=6;map.repeat.set(carbon?3:1,carbon?3:1)
 return map
}
export function dresser(m,hands,branch){
 const hang=ornaments(branch)
 const stockColor=Object.fromEntries(Object.keys(m).map(k=>[k,m[k].color.clone()]))
 const wood=m.wood.map,woodNormal=m.wood.normalMap
 const synthetic=[]
 const ratio=(key,i)=>{const a=rgb(key,i),b=rgb(key,0);return a.setRGB(a.r/b.r,a.g/b.g,a.b/b.b)}
 const color=(key,tone,amount=1)=>m[key].color.copy(stockColor[key]).multiply(tone.clone().lerp(new T.Color(1,1,1),1-amount))
 let last=''
 return (s,options)=>{
  if(!options)return
  const o=options
  const id=[o.interior,o.inserts,o.wrap,o.seam,o.gloves,o.texture,o.jacket,o.fresh].join('/')
  if(id===last)return
  last=id
  const leather=ratio('interior',o.interior)
  for(const key of ['card','seat','saddle','leather'])color(key,leather)
  for(const key of ['matte','plastic','carpet'])color(key,leather,key==='matte'?.52:key==='plastic'?.14:.3)
  for(const key of ['rim','pad'])color(key,ratio('wrap',o.wrap),key==='rim'?1:.71)
  color('stitch',ratio('seam',o.seam))
  const trim=m.wood,kind=o.inserts
  trim.map=kind<2?wood:(synthetic[kind]??=veneer(kind===3))
  trim.normalMap=woodNormal
  trim.normalScale.setScalar([.64,.52,.085,.16][kind])
  trim.metalness=[0,.05,.67,.29][kind];trim.roughness=[.263,.29,.315,.225][kind]
  trim.envMapIntensity=kind===2?.94:.49
  trim.color.copy(kind===0?stockColor.wood:rgb('inserts',kind)).multiplyScalar([1,1.39,1.85,.94][kind])
  const [glove,sleeve,thread]=hands
  glove.color.copy(ratio('gloves',o.gloves))
  glove.userData.finish.value=o.texture
  glove.normalScale.setScalar(o.texture===2?.32:.74)
  glove.roughness=o.texture===2?1:[.93,.77,.71,.89,.76,.82][o.gloves]
  sleeve.color.copy(ratio('jacket',o.jacket))
  thread.color.copy(ratio('seam',o.seam))
  hang(o.fresh,s.day)
 }
}

