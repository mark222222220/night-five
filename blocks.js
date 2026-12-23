import {gunzipSync} from 'three/addons/libs/fflate.module.js'
import * as T from 'three'
import {wayfinding} from './details.js'
import {rnd,clamp} from './roads.js'
import meshBank from './townMesh.js'
import {townReady} from './townShader.js'
async function loadTownGeometry() {
 const encoded=atob(meshBank),bytes=new Uint8Array(encoded.length)
 for(let i=0;i<bytes.length;i++)bytes[i]=encoded.charCodeAt(i)
 const raw=gunzipSync(bytes).slice().buffer
 const entries={},decoder=new TextDecoder()
 let offset=0
 while(offset<raw.byteLength){
  const name=decoder.decode(new Uint8Array(raw,offset,16)).split('\0')[0]
  const [count,length]=new Uint32Array(raw,offset+16,2);offset+=24
  const array=new Float32Array(raw,offset,count*9);offset+=array.byteLength
  const indices=new (count<65536?Uint16Array:Uint32Array)(raw,offset,length);offset+=indices.byteLength
  if(name.startsWith('Auto')){
   const tag=16*(1+Number(name.slice(4,6)))
   for(let i=8;i<array.length;i+=9)array[i]+=tag
  }
  const normals=new Int8Array(raw,offset,count*3);offset+=normals.byteLength;offset=(offset+3)&~3
  const geo=new T.BufferGeometry(),buff=new T.InterleavedBuffer(array,9)
  for(const [n,size,start] of [['position',3,0],['tint',3,3],['uv',2,6],['mode',1,8]])geo.setAttribute(n,new T.InterleavedBufferAttribute(buff,size,start))
  geo.setAttribute('normal',new T.BufferAttribute(normals,3,true))
  geo.setIndex(new T.BufferAttribute(indices,1));geo.computeBoundingSphere();geo.computeBoundingBox()
  geo.name=name;entries[name]=geo
  if(name.endsWith('Far'))entries[name.slice(0,-3)]??=geo
  if(name.startsWith('FlatFar'))entries[name.replace('Far','')]??=geo
 }
 return entries
}
export async function district(scene,road,material,glow){
 const [library]=await Promise.all([loadTownGeometry(),townReady()])
 const instances=[],props=[]
 // Near and distant meshes share a transform. Each pair uses complementary samples.
 function blendMaterial(){
   return new T.ShaderMaterial({uniforms:{...material.uniforms,lodCoverage:{value:1}},side:material.side,
    vertexShader:material.vertexShader,fragmentShader:material.fragmentShader})
 }
 function blend(entry,dist,start,span){
   const {mesh,near,far,wheels}=entry
   if(!far||far===near){
    if(wheels)for(const hub of wheels)hub.visible=false
    return
   }
   const f=1-T.MathUtils.smoothstep(dist,start,start+span)
   if(f<=0||f>=1){
    if(entry.ghost)entry.ghost.visible=false
    mesh.geometry=f===1?near:far;mesh.material=material
    if(wheels)for(const hub of wheels){hub.visible=f===1;hub.material=material}
    return
   }
   if(!entry.ghost){
    entry.ghost=new T.Mesh(far,blendMaterial())
    entry.ghost.name=mesh.name+' · distance'
    entry.ghost.layers.mask=mesh.layers.mask
    entry.blendMat=blendMaterial();mesh.add(entry.ghost)
   }
   mesh.geometry=near;mesh.material=entry.blendMat
   entry.blendMat.uniforms.lodCoverage.value=f
   entry.ghost.visible=true;entry.ghost.material.uniforms.lodCoverage.value=-f
   if(wheels)for(const hub of wheels){hub.visible=true;hub.material=entry.blendMat}
 }
 function place(name,x,z,yaw=0,scale=1,far=null){
  const mesh=new T.Mesh(library[name],material)
  mesh.scale.x=scale;mesh.position.set(x,0,z);mesh.rotation.y=-yaw;mesh.updateMatrix()
  mesh.matrixAutoUpdate=false
  mesh.name=name;scene.add(mesh)
  instances.push([name,x,z,yaw,scale])
  const radius=library[name].boundingSphere.radius
  props.push({mesh,radius,near:library[name],far:far&&library[far],x,z,lod:name.startsWith("Flat")?48:39})
  return mesh
 }

 const grid=new Map(),lamps=[],allTrees=[],traffic=[]
 const id=(x,z,b=12)=>Math.floor(x/b)*10000+Math.floor(z/b)
 const nearby=(x,z)=>{
  let out=grid.get(id(x,z))||[]
  for(let car of traffic) if((car.x-x)**2+(car.z-z)**2<75)out=out.concat(car.parts)
  return out
 }
 function solid(x,z,r,kind='wall'){
  let obj={x,z,r,kind}
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
   let key=id(x+i*12,z+j*12)
   if(!grid.has(key))grid.set(key,[])
   grid.get(key).push(obj)
  }
  return obj
 }
 function light(x,y,z,k=1,halo=1){
  lamps.push({x,y,z,k,d:0})
  glow(x,y,z,k,halo)
 }
 const areas=[],entries=[]
 function house(x,z,length,angle=0){
  const c=Math.cos(angle),s=Math.sin(angle)
  const pt=(i,j,k)=>[x+i*c-s*k,j,z+i*s+c*k]
  const a=length*.5,b=~~(rnd()*4),n=Math.round(length/12),step=length/n
  for(let j=0;j<n;j++){
   const t=b%2?n-j-1:j
   let [xx,,zz]=pt(-a+(j+.5)*step,0,0)
   place('Flat'+t,xx,zz,angle,step/12,'FlatFar'+t)
  }
  areas.push([x,z,c,s,a+1,7])
  for(let d of [-1,1]){
   const [edge,,depth]=pt(a*d,0,0)
   place('Gable',edge,depth,angle)
   for(let j=0;j<n;j++){
    const active=d===1||j<4&&rnd()<.4
    const [xx,y,zz]=pt(-a+(j+.5)*step,2.546,d*6.88)
    entries.push({x:xx,z:zz,ax:-s*d,az:c*d})
    road.clearWalk(xx,zz,-s*d,c*d,step*.50)
    if(active)light(xx,y,zz,.39,.23)
    else lamps.push({x:xx,y,z:zz,k:.22,d:0})
   }
   // Keep the seeded random sequence stable when swapping facade detail.
   if(d<0)for(let j=n;j<4;j++)rnd()
   for(let i=0;i<32;i++)rnd()
   for(let i=-a;i<a;i+=1.6){let [xx,,zz]=pt(i,0,5.65*d);solid(xx,zz,.88)}
   for(let k=-6;k<=6;k+=1.6){let [xx,,zz]=pt((a-.37)*d,0,k);solid(xx,zz,.79)}
  }
  road.ao(x,z,length*.655,8.85,.82,angle)
 }
 function garage(x,z,n){
  for(let j=0;j<n;j++){
   let xx=x+j*3.45
   place('Garage'+j,xx,z,0,1,'GarageFar'+j)
   for(let k of [-1.7,0,1.7])solid(xx,z+k,1.48)
   road.ao(xx,z,3.13,4.88,.69)
  }
  areas.push([x+1.7*(n-1),z,1,0,n*1.72,3])
 }
 house(-17,91,57,Math.PI/2);house(24,92,54,Math.PI/2)
 house(-36,33,44);house(51,61.9,36)
 house(-51,93,48,Math.PI/2);house(-58,157,42)
 house(47,96,49,Math.PI/2);house(124,108,51)
 house(110,25,39);house(157,61,45,Math.PI/2)
 house(103,-34,51);house(145,-49,45,Math.PI/2)
 house(35,-22,42);house(32,-44,42)
 house(-35,-19,45,Math.PI/2);house(-93,-27,54,Math.PI/2)
 house(-92,25,39);house(-35,-65,36)
 house(74,-123,66);house(199,42,59,Math.PI/2)
 garage(-54,63,8);garage(97,63,13);garage(-49,10,10);garage(11,123,6)
 function pole(x,z,angle,cold=false){
  const c=Math.cos(angle),s=Math.sin(angle)
  place(cold?'Mercury':'Sodium',x,z,angle,1,cold?'MercuryFar':'SodiumFar')
  light(x+1.95*c,6.955,z+1.95*s,cold?-.86:1)
  solid(x,z,.145,'pole');road.ao(x,z,1.55)
 }
 pole(5.25,85,Math.PI);pole(-5.37,65,0,true)
 pole(7.47,39,Math.PI);pole(-7.68,15,0);pole(7.7,-15,Math.PI,true);pole(-7.53,-45,0)
 pole(-6.8,108.8,0)
 for(let [i,{at,len,w}] of road.paths.entries()){
  for(let d=17;d<len-7;d+=i===0?41:i===1?30:35){
   let side=rnd()>.68?-1:1,{x,z,yaw}=at(d,side*(w/2+.75))
   if(Math.abs(x)<10&&z<126&&z> -65||i===1&&x<8&&z<132||road.read(x,z)>77)continue
   pole(x,z,yaw+(side>0?Math.PI:0),rnd()<.27)
  }
 }
 for(let [x0,z0,x1,z1] of [[-6.8,108.8,-5.37,65],[5.25,85,7.47,39],[-5.37,65,-7.68,15]]){
  place('Catenary',x0,z0,Math.atan2(z1-z0,x1-x0),Math.hypot(x1-x0,z1-z0)/20)
 }
 place('Bridge',0,-5)
 for(let i of [-23,-9,9,23])for(let k of [-4,2.4]){
  solid(i,k-5,.94);road.ao(i,k-5,3)
  if(Math.abs(i)<10)light(i*.72,5.4,k-5,.4,.42)
 }
 function tree(x,z,h,evergreen=true){
  // Keep full-grown trunks out of the shoveled stairwell paths.
  for(let entry of entries){
   let dx=x-entry.x,dz=z-entry.z,ux=entry.az,uz=-entry.ax
   if(dx*dx+dz*dz>35)continue
   let v=dx*entry.ax+dz*entry.az,u=dx*ux+dz*uz
   if(v>-.31&&v<4.61&&Math.abs(u)<1.41){
    const step=(u<0?-1:1)*(1.94-Math.abs(u))
    x+=ux*step;z+=uz*step
   }
  }
  allTrees.push({x,z,h,evergreen})
  const w=h*(evergreen?.344:.473)
  rnd();rnd()
  solid(x,z,h*.018,'tree');road.ao(x,z,w*.89,w*.9,.73)
 }
 for(let t of [[8.7,79,11],[-7.5,69,10.5],[-10,59,13],[12.4,68,12],[10,100,14],[-8.23,94.19,12],[15,61,12],[-8,106,11]])tree(...t,rnd()<.55)
 for(let i=0;i<11030;i++){
  let x=rnd()*630-315,z=rnd()*606-360,city=x> -145&&x<206&&z> -118&&z<163
  if(city&&rnd()<.62||road.read(x,z)>5||x> -12&&x<17&&z>61&&z<116)continue
  if(areas.some(([xx,zz,c,s,w,d])=>Math.abs((x-xx)*c+(z-zz)*s)<w+1&&Math.abs((z-zz)*c-(x-xx)*s)<d+1))continue
  if(nearby(x,z).some(o=>(x-o.x)**2+(z-o.z)**2<6))continue
  tree(x,z,(city?5:7)+rnd()*10,rnd()>(city?.48:.07))
 }
 // Understorey follows the ploughed verges. Its placement uses its own
 // deterministic sequence so the road, traffic and collision map stay fixed.
 let plantSeed=51526
 const chance=()=>(plantSeed=(plantSeed*16807)%2147483647)/2147483647
 function bush(x,z,h,variant){
  if(road.read(x,z)>48)return
  if(entries.some(e=>Math.abs((x-e.x)*e.az-(z-e.z)*e.ax)<1.44&&Math.hypot(x-e.x,z-e.z)<4.84))return
  if(areas.some(([xx,zz,c,s,w,d])=>Math.abs((x-xx)*c+(z-zz)*s)<w&&Math.abs((z-zz)*c-(x-xx)*s)<d-.38))return
  if(nearby(x,z).some(o=>(x-o.x)**2+(z-o.z)**2<(o.r+.51)**2))return
  allTrees.push({x,z,h,shrub:true,variant})
  road.ao(x,z,h*1.18,h,.37)
 }
 for(let {at,w,len} of road.paths){
  for(let j=2.2;j<len;j+=6.7+chance()*21.3){
   const side=chance()>.5?-1:1,number=1+Math.floor(chance()*4.3)
   for(let k=0;k<number;k++){
    let t=j+k*(1.14+.58*chance())
    let a=at(t,side*(w*.5+1.13+2.22*chance()))
    bush(a.x,a.z,.68+.61*chance(),Number(chance()<.33))
   }
  }
 }
 for(const [x,z,h,v] of [[-7.03,86,1,0],[-7.38,87.8,.96,1],[-8.35,104,.88,0],[7.41,82,1.13,1],[8.09,88.74,1.08,0],[8.41,90.19,1.2,1],[7.62,95.6,.89,0],[10.9,95.1,1.06,1],[-7.31,73.5,.84,1],[7.36,69.56,.91,0],[-7.32,98.82,.98,1]])bush(x,z,h,v)
 function auto(x,z,yaw,route,d=0,speed=0){
  const moving=!!route,name='Auto'+String(traffic.length).padStart(2,'0')
  const mesh=new T.Mesh(library[name],material)
  mesh.name=name
  const wheels=[]
  for(let side of [-1,1])for(let off of [-1.317,1.343]){
   let hub=new T.Mesh(library['Wheel'+traffic.length%3],material)
   hub.name=name+' • '+(side<0?'L':'R')+(off<0?'F':'R')
   hub.position.set(side*.756,.311,off);hub.scale.x=side
   mesh.add(hub);wheels.push(hub)
  }
  rnd()
  if(!moving){
   road.ao(x,z,1.55,3.19,.67,yaw)
  }
  const car={x,z,yaw,route,d,speed,mesh,wheels,near:library[name],far:library[name+"Far"],parts:[],vx:0,vz:0,damage:0,free:false}
  scene.add(mesh)
  function hit(dx,dz,a,offset){
   // Use the same three collision circles for a local dent at the struck panel.
   const c=Math.cos(car.yaw),s=Math.sin(car.yaw),m=Math.max(.001,Math.hypot(dx,dz))
   const right=(dx*c+dz*s)/m,back=(-dx*s+dz*c)/m
   car.free=true;car.vx+=dx;car.vz+=dz
   car.spin=clamp((car.spin||0)+right*m*offset*.28,-4,4)
   if(a<.018)return
   const crush=Math.min(.14*a+1.19*a*a,1-car.damage)
   car.damage+=crush
   if(crush<=0)return
   mesh.geometry=car.near
   const {position:p,tint}=car.near.attributes
   for(let i=0;i<p.count;i++){
    const x=p.getX(i),z=p.getZ(i),y=p.getY(i)
    const r2=(x+.9*right)**2+(z+offset+.9*back)**2+1.4*(y-.6)**2
    const k=crush*Math.exp(-r2*1.2)
    if(k<.001)continue
    p.setXYZ(i,x+.55*right*k,y+.075*k*Math.sin(11*z+7*x),z+.55*back*k)
    tint.setXYZ(i,tint.getX(i)*(1-.45*k),tint.getY(i)*(1-.45*k),tint.getZ(i)*(1-.45*k))
   }
   p.needsUpdate=true
  }
  for(let offset of [-1.27,0,1.27])car.parts.push({x,z,r:.90,kind:'car',offset,hit:(dx,dz,a)=>hit(dx,dz,a,offset)})
  traffic.push(car)
  if(moving)for(let j of [-1,1])glow(.6*j,.67,-2.38,1,.42,mesh)
  updateBody(car,0)
  instances.push([name,car.x,car.z,car.yaw,1])
 }
 function updateBody(b,dt){
  if(b.free){
   b.x+=b.vx*dt;b.z+=b.vz*dt;b.yaw+=b.spin*dt
   b.vx*=Math.exp(-1.43*dt);b.vz*=Math.exp(-1.43*dt);b.spin*=Math.exp(-1.8*dt)
  }else if(b.route){
   b.d+=dt*b.speed
   Object.assign(b,b.route.at(b.d,b.speed<0?-2.72:2.35))
   if(b.speed<0)b.yaw+=Math.PI
   b.vx=Math.abs(b.speed)*Math.sin(b.yaw);b.vz=-Math.abs(b.speed)*Math.cos(b.yaw)
  }
  const rolling=b.vx*Math.sin(b.yaw)-b.vz*Math.cos(b.yaw)
  for(let wheel of b.wheels)wheel.rotation.x-=rolling*dt/.323
  b.mesh.position.set(b.x,0,b.z);b.mesh.rotation.y=-b.yaw
  for(let p of b.parts)Object.assign(p,{x:b.x+Math.sin(b.yaw)*p.offset,z:b.z-Math.cos(b.yaw)*p.offset,vx:b.vx,vz:b.vz})
 }
 for(let [x,z,a] of [[-5.4,80,0],[5.58,72,3.19],[-5.2,97,3.09],[5.44,109,0],[-5.4,119,.18],[-28,43,1.57],[-35,43,1.6],[90,57,1.5],[139,53,-1.6],[68,-97,0],[-118,10,3.14],[68,134,-1.5],[98,82,0]])auto(x,z,a)
 auto(0,0,0,road.ring,143,-9.1);auto(0,0,0,road.ring,280,7.4);auto(0,0,0,road.bypass,470,10.7)
 const signsUpdate=wayfinding(scene,null,solid,road)
 function tick(dt){for(let b of traffic)if(b.free||b.route)updateBody(b,dt)}
 function update(car,s,u){
  signsUpdate(car,s)
  for(let item of props){
   const d=(item.x-car.x)**2+(item.z-car.z)**2
   const m=item.mesh
   m.visible=d<(u.drawRange.value+14+item.radius)**2
   if(m.visible&&item.far)blend(item,Math.sqrt(d),item.lod*[.92,1.13,1.44][s.quality],s.day?24:16)
  }
  let closest=1e8,other=null
  for(let b of traffic){
   let d=(b.x-car.x)**2+(b.z-car.z)**2
   b.mesh.visible=d<(u.drawRange.value+17)**2
   if(b.mesh.visible)blend(b,b.damage>.001?0:Math.sqrt(d),[31,44,55][s.quality],18)
   if(b.route&&d<closest){closest=d;other=b}
  }
  let n=0
  for(const door of entries){
    const d=(door.x-car.x)**2+(door.z-car.z)**2
    if(d>13*13)continue
    u.approaches.value[n++].set(door.x,door.z,door.ax,door.az)
    if(n===4)break
  }
  while(n<4)u.approaches.value[n++].set(999,999,1,0)
  const nearest=traffic.slice().sort((a,b)=>(a.x-car.x)**2+(a.z-car.z)**2-(b.x-car.x)**2-(b.z-car.z)**2)
  nearest.slice(0,6).forEach((b,i)=>u.contactCars.value[i].set(b.x,b.z,Math.cos(b.yaw),Math.sin(b.yaw)))
  if(other)u.rush.value.set(other.x,other.z,Math.sin(other.yaw),-Math.cos(other.yaw))
  s.city=car.x> -145&&car.x<206&&car.z> -118&&car.z<163
  s.traffic=clamp(1-Math.sqrt(closest)/48)
  if(other&&s.traffic>.08)s.passSide=clamp(((other.x-car.x)*Math.cos(car.yaw)+(other.z-car.z)*Math.sin(car.yaw))/Math.max(3,Math.sqrt(closest)),-.95,.95)
  else s.passSide=undefined
  for(let l of lamps)l.d=((l.x-car.x)**2+(l.z-car.z)**2)*(Math.abs(l.k)<.4?3.3:1)
  lamps.sort((a,b)=>a.d-b.d)
  // Attenuate continuously before an emitter leaves the twelve-slot light list.
  // At a distance tie the outgoing and incoming fixtures both have zero energy.
  const cutoff=Math.max(1,Math.min(86*86,lamps[12].d))
  let intensity=0
  for(let i=0;i<12;i++){
   const l=lamps[i],t=clamp((cutoff-l.d)/(.54*cutoff))
   const strength=s.day?0:l.k*t*t*(3-2*t)
   u.lamps.value[i].set(l.x,l.y,l.z,strength)
   if(i<8){
    const fade=n=>{const t=clamp((lamps[n].d-l.d)/Math.max(5,.32*lamps[n].d));return t*t*(3-2*t)}
    u.ranks.value[i].set(fade(3),fade(6),fade(8))
   }
   const a=clamp(1-Math.sqrt(l.d)/14)**1.55*Math.abs(strength)
   if(a>intensity){intensity=a;s.cold=l.k<0;s.lampX=(l.x-car.x)*Math.cos(car.yaw)+(l.z-car.z)*Math.sin(car.yaw);s.lampZ=(l.z-car.z)*Math.cos(car.yaw)-(l.x-car.x)*Math.sin(car.yaw)}
  }
  s.lamp=intensity
 }
 return {nearby,tick,update,lamps,traffic,allTrees,instances}
}
