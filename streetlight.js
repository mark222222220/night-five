// Cache static depth from the six strongest nearby downward light sources.
// Slots are attached to lamp identities, independently of the distance sort.
import * as T from 'three'
import {directional} from './sun.js'
const tileSize=768,cols=3,rows=2,total=cols*rows
export function makeStreetShadows(scene,u,town,pines,depthMat,needleDepth){
 const camera=new T.PerspectiveCamera(146,1,.22,22)
 camera.rotation.set(-Math.PI/2,0,0)
 const depth=new T.DepthTexture(tileSize*cols,tileSize*rows,T.UnsignedIntType)
 depth.compareFunction=T.LessEqualCompare
 depth.minFilter=depth.magFilter=T.LinearFilter
 const atlas=new T.WebGLRenderTarget(tileSize*cols,tileSize*rows,{depthTexture:depth})
 atlas.scissorTest=true
 u.lampDepth={value:depth}
 const coords=Array.from({length:12},()=>new T.Vector3())
 u.lampTile={value:coords}
 const slots=Array.from({length:total},(_,i)=>({i,x:i%cols,y:i/cols|0,source:null,stamp:0}))
 const hidden=[]
 function renderSlot(renderer,slot,lamp,time){
  slot.source=lamp;slot.stamp=time
  camera.position.set(lamp.x,lamp.y,lamp.z)
  camera.updateMatrixWorld()
  atlas.viewport.set(slot.x*tileSize,slot.y*tileSize,tileSize,tileSize)
  atlas.scissor.copy(atlas.viewport)
  renderer.setRenderTarget(atlas);renderer.clear()
  camera.layers.set(1);scene.overrideMaterial=depthMat
  renderer.render(scene,camera)
  pines.draw(camera,true,0)
  camera.layers.set(3);scene.overrideMaterial=needleDepth
  renderer.render(scene,camera)
  scene.overrideMaterial=null;renderer.setRenderTarget(null)
 }
 const direct=directional(scene,u,pines,depthMat,needleDepth,atlas)
 let initialized=false,wasDay=false
 return (renderer,s,frame)=>{
  u.sunMap.value=Number(s.day)
  if(s.day){
   direct(renderer,s,!wasDay)
   wasDay=true
   return
  }
  if(wasDay){
   for(const slot of slots)slot.source=null
   wasDay=initialized=false
  }
  const count=s.quality===2?6:s.quality===1?4:0
  for(let p of coords)p.set(0,0,0)
  if(!count&&initialized)return
  const lamps=town.lamps
  // If a previously stationary vehicle was shunted, invalidate its old silhouette.
  hidden.length=0
  for(let b of town.traffic){
   if(!b.route&&!b.free)continue
   if(b.mesh.visible){hidden.push(b.mesh);b.mesh.visible=false}
   if(b.free&&!b.route&&!b.invalidated){
    for(let slot of slots)if(slot.source&&(slot.source.x-b.x)**2+(slot.source.z-b.z)**2<24*24)slot.source=null
    b.invalidated=true
   }
  }
  const selected=lamps.slice(0,12).filter(l=>l.d<(l.y<4?19*19:45*45)).sort((a,b)=>{
    const weight=l=>(l.d+1)/(Math.abs(l.k)**1.48)
    return weight(a)-weight(b)
  }).slice(0,count)
  let updates=initialized?1:total
  for(let l of selected){
   if(!updates||slots.some(slot=>slot.source===l))continue
   let slot=slots.find(t=>!t.source)
   if(!slot)slot=slots.filter(t=>!selected.includes(t.source)).sort((a,b)=>a.stamp-b.stamp)[0]
   if(!slot)continue
   renderSlot(renderer,slot,l,s.time);updates--
  }
  if(!initialized&&updates===total){
    renderer.setRenderTarget(atlas);renderer.clear();renderer.setRenderTarget(null)
  }
  for(const slot of slots){
   let l=slot.source,i=lamps.indexOf(l)
   if(!l||i<0||i>11)continue
   let fade=Math.min(1,Math.max(.0,((l.y<4?19:45)-Math.sqrt(l.d))/6.))
   if(initialized&&frame>5&&slot.stamp>.25)fade*=Math.min(1,(s.time-slot.stamp)*6+Math.abs(l.d<100?.25:0))
   coords[i].set(slot.x,slot.y,fade)
  }
  for(let mesh of hidden)mesh.visible=true
  initialized=true
 }
}

export const streetVisibility=`
 uniform vec3 lampTile[12];
 float streetMask(vec3 d,vec3 N,vec3 tile) {
   if(tile.z<.001||d.y<.22)return 1.;
   vec2 local=vec2(-d.x,d.z)*(.15286534/d.y)+.5;
   float q=max(abs(local.x-.5),abs(local.y-.5));
   if(q>.486)return 1.;
   float c=max(0.,dot(normalize(d),N));
   float bias=.018+.056*(1.-c)+.002*d.y;
   float z=1.01010101*(1.-.22/max(.22,d.y-bias));
   vec2 uv=(tile.xy+local)*vec2(.333333333,.5);
   vec2 stepSize=vec2(.000434028,.000651042)*(.76+.048*d.y);
   float sum=texture(lampDepth,vec3(uv+stepSize*vec2(-.64,-.37),z));
   sum+=texture(lampDepth,vec3(uv+stepSize*vec2(.39,-.73),z));
   sum+=texture(lampDepth,vec3(uv+stepSize*vec2(.66,.42),z));
   sum+=texture(lampDepth,vec3(uv+stepSize*vec2(-.41,.74),z));
   return mix(1.,.095+.905*sum*.25,tile.z*(1.-smoothstep(.416,.486,q)));
 }
 // Intersect a ray with the two heights of the player's shell; its exterior
 // shell need not be drawn in front of the driver's camera.
 float bodyShade(vec3 p,vec3 d){
   vec2 rel=p.xz-pose.xy;
   if(dot(rel,rel)>73.||d.y<1.32||p.y>.92)return 1.;
   vec2 axis=pose.zw,axisZ=vec2(-pose.w,pose.z);
   vec2 r=vec2(dot(rel,axis),dot(rel,axisZ));
   vec2 v=vec2(dot(d.xz,axis),dot(d.xz,axisZ))/d.y;
   vec2 a=abs(r+v*(.89-p.y))-vec2(.86,2.19);
   vec2 b=abs(r+v*(1.31-p.y)-vec2(0.,.17))-vec2(.69,1.12);
   float t=min(max(a.x,a.y),max(b.x,b.y));
   return .137+.863*smoothstep(-.11,.17,t);
 }`
