import {unzlibSync} from 'three/addons/libs/fflate.module.js'
import * as T from 'three'
import {parts,payload} from './winterdata.js'
const geom={}
export function model(id){if(!geom[id])throw Error('Модель '+id);return geom[id]}
export async function winter(){
 let raw=atob(payload),byte=new Uint8Array(raw.length)
 for(let i=0;i<raw.length;i++)byte[i]=raw.charCodeAt(i)
 const buf=unzlibSync(byte).slice().buffer
 for(let [name,[at,n,ni]] of Object.entries(parts)){
  let geo=geom[name]=new T.BufferGeometry()
  if(name.endsWith('L1'))geom[name.replace('L1','L0')]??=geo
  const float=new Float32Array(buf,at,n*5),ints=new Int16Array(buf,at,n*10),pos=new Float32Array(n*3),norm=new Float32Array(n*3),uv=new Float32Array(n*2),kind=new Uint8Array(n),color=new Float32Array(n*3)
  let colors=[0x574135,0x213429,0x395143,0xf8f7f1,0xa99b88,0x473933,0xbac8da,0x787976,0xe3e2d7,0x0c0d10,0xf4512b,0x203449,0x1c477a,0x212429,0x4c4a48,0x445567].map(x=>new T.Color(x))
  for(let i=0;i<n;i++){
   let m=ints[i*10+9]
   if(m>=32){
    uv[i*2]=((m-32)%101)/100;uv[i*2+1]=Math.floor((m-32)/101)/100;m=16
   }
   kind[i]=m
   for(let j=0;j<3;j++){pos[i*3+j]=float[i*5+j];norm[i*3+j]=ints[i*10+j+6]/32767}
   (colors[m]||colors[3]).toArray(color,i*3)
  }
  geo.setAttribute('position',new T.BufferAttribute(pos,3));geo.setAttribute('normal',new T.BufferAttribute(norm,3))
  geo.setAttribute('uv',new T.BufferAttribute(uv,2));geo.setAttribute('bark',new T.BufferAttribute(kind,1));geo.setAttribute('color',new T.BufferAttribute(color,3))
  geo.setIndex(new T.BufferAttribute(new Uint32Array(buf,at+n*20,ni),1))
  geo.computeBoundingSphere()
 }
}
export function forest(scene,trees,mat){
 const batches=[],tmp=new T.Object3D(),forward=new T.Vector3(),delta=new T.Vector3()
 for(let i=0;i<7;i++) for(let lod=0;lod<3;lod++){
  let mesh=new T.InstancedMesh(model((i<3?'Spruce'+i:i<5?'Birch'+(i-3):'Thicket'+(i-5))+'L'+lod),mat,[190,740,3600][lod])
  mesh.frustumCulled=false;mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);mesh.count=0;mesh.userData.trees=true
  batches.push(mesh);scene.add(mesh)
 }
 const data=trees.map(({x,z,h,evergreen,shrub,variant},i)=>{
  let t=evergreen?i%3:3+i%2,v=h/(evergreen?12:10)
  if(shrub){t=5+variant;v=h}
  tmp.position.set(x,shrub?.17:-.24,z);tmp.scale.set(v,v,v);tmp.rotation.set(.016*Math.sin(x*5.7),x*12.86,.013*Math.sin(z*12.2))
  tmp.updateMatrix();return {m:tmp.matrix.clone(),x,z,t:t*3}
 })
 let nearby=[],limit=118
 function gather(c,range=118){
  limit=range+4
  nearby=data.filter(t=>(t.x-c.x)**2+(t.z-c.z)**2<(limit+13)**2)
 }
 function add(item,lod,mask){
  const m=batches[item.t+lod]
  if(m.count>=m.instanceMatrix.count)return
  m.setMatrixAt(m.count,item.m)
  // Use the spare component of an affine instance matrix for pixel coverage.
  // Both the depth and colour shaders reconstruct a homogeneous w of one.
  m.instanceMatrix.array[16*m.count+3]=mask
  m.count++
 }
 function draw(cam,mirror,quality,center){
  cam.getWorldDirection(forward)
  let x=cam.matrixWorld.elements[12],z=cam.matrixWorld.elements[14],cs=Math.cos(Math.min(3.12,Math.atan(Math.tan(Math.abs(cam.fov)*Math.PI/360)*cam.aspect)+.19+Math.abs(Math.asin(Math.max(-1,Math.min(1,forward.y))))))
  if(center){x=center.x;z=center.z;cs=-2}
  let max=center?85:mirror?Math.min(limit,135):limit
  for(let m of batches)m.count=0
  for(let item of nearby){
   const dx=item.x-x,dz=item.z-z,dist=Math.hypot(dx,dz),bush=item.t>=15
   if(dist>max||dist>5&&dx*forward.x+dz*forward.z<cs*dist-6)continue
   if(mirror){add(item,dist<(center?36:20)?1:2,1);continue}
   const d0=bush?16:[14,21,26][quality],d1=bush?49:[48,64,78][quality]
   const end=bush?Math.min(max,108):max
   if(dist>=end)continue
   if(dist>end-23&&bush){add(item,2,1-T.MathUtils.smoothstep(dist,end-23,end));continue}
   if(dist<d0){add(item,0,1);continue}
   if(dist>=d1+18){add(item,2,1);continue}
   if(dist>=d0+9&&dist<d1){add(item,1,1);continue}
   const n=dist<d1?0:1,begin=n?d1:d0
   const f=1-T.MathUtils.smoothstep(dist,begin,begin+(n?18:9))
   if(f>0)add(item,n,f)
   if(f<1)add(item,n+1,f===0?1:-f)
  }
  for(let m of batches){m.visible=m.count>0;if(m.visible){m.instanceMatrix.clearUpdateRanges();m.instanceMatrix.addUpdateRange(0,16*m.count);m.instanceMatrix.needsUpdate=true}}
 }
 return {draw,gather}
}
