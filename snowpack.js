import * as T from 'three'
import {model} from './winter.js'
import {clamp} from './roads.js'
// Sparse 4 m snow plots. World coordinates, not a scrolling tyre decal.
// R: depth to 19 cm, G: displaced lip to 8 cm, B: tread, A: settled density.
const RES=32, N=128, SIDE=16, SIZE=N*SIDE, PAGE=N*N*4
const index=(tx,tz)=>tx+tz*2048
const levels={packed:.069,loose:.166,slush:.114,wet:0,ice:0}
const smooth=x=>x<=0?0:x>=1?1:x*x*(3-2*x)
export function makeSnowpack(scene,u){
 const pages=new Map(),active=new Array(SIDE*SIDE).fill(null)
 const atlas=new T.DataTexture(new Uint8Array(SIZE*SIZE*4),SIZE,SIZE)
 atlas.wrapS=atlas.wrapT=T.RepeatWrapping
 atlas.magFilter=atlas.minFilter=T.LinearFilter
 atlas.generateMipmaps=false;atlas.needsUpdate=true
 u.packedSnow={value:atlas}
 const empty=new Uint8Array(PAGE),copy=new T.DataTexture(empty,N,N),dest=new T.Vector2()
 let startX=Infinity,startZ=Infinity,changed=true
 const wheels=[],groups=[],roadTiles=[]
 let total=0
 function tile(x,z){
  const k=index(x,z)
  let p=pages.get(k)
  if(!p){
   if(pages.size>=1730){
    const first=pages.keys().next().value
    pages.delete(first)
   }
   p={key:k,x,z,pixels:new Uint8Array(PAGE),dirty:true}
   pages.set(k,p);changed=true
  }
  if(!p.dirty){pages.delete(k);pages.set(k,p);p.dirty=true}
  return p
 }
 function depth(x,z,channel=0){
  const tx=Math.floor(x*.25),tz=Math.floor(z*.25),p=pages.get(index(tx,tz))
  if(!p)return 0
  const ax=Math.floor(x*RES)&127,az=Math.floor(z*RES)&127
  return p.pixels[(az*N+ax)*4+channel]/255
 }
 function height(x,z){return depth(x,z,1)*.08-depth(x,z)*.19}
 // A rounded footprint, two grooves and V-shaped sipes in tyre coordinates.
 // Repeated passes can pack down existing snow but never dig through the road.
 function stamp(x,z,c,s,range,load,drift,step,phase,liquid){
  const advance=Math.min(1,step*6.88)
  let removed=0
  const xx=x*RES-.5,zz=z*RES-.5,ii=Math.floor(xx),jj=Math.floor(zz)
  const width=.112+.012*load+.021*drift
  let prev=Infinity,d
  const scale=range*255/.19
  for(let b=jj-8;b<=jj+8;b++){
   const dz=(b-zz)/RES
   for(let a=ii-8;a<=ii+8;a++){
    const dx=(a-xx)/RES,along=s*dx-c*dz
    if(Math.abs(along)>.127)continue
    const local=c*dx+s*dz,ax=Math.abs(local)
    if(ax>width+.119)continue
    const id=index(a>>7,b>>7)
    if(id!==prev){prev=id;d=tile(a>>7,b>>7).pixels}
    const i=((a&127)+N*(b&127))*4
    const noise=(((a*1597334677)^(b*3812015801))>>>23)/512
    const pile=((((a>>1)*374761393)^((b>>1)*668265263))>>>23)/512
    const margin=width+.017*(pile-.47)+.008*noise
    const end=smooth((.123-Math.abs(along))*14.87)
    const pressure=end*smooth((margin-ax)*26.4)
    const before=d[i]
    if(pressure>.001){
     const ridge=(phase+along-.84*ax+.022*Math.sign(local))*7.93
     const sipe=1-smooth((Math.abs(ridge-Math.round(ridge))-.061)/.205)
     const groove=(1-smooth(Math.abs(ax-.052)*53))*.76
     const relief=Math.max(groove*.91,sipe)*(.95-.82*drift)
     const crush=pressure*(.88+.083*load+.054*noise)*(.98-.156*relief)
     const goal=scale*crush
     const current=Math.max(before,Math.max(goal*.34, before+(goal-before)*.609*advance))
     const delta=Math.max(0,Math.round(current)-before)
     if(delta>0){
       d[i]=current+.5
       d[i+1]*=(1-.95*pressure)
       d[i+2]=clamp(pressure*(.05+.94*relief)+.03*noise)*255
       d[i+3]=Math.max(d[i+3],Math.min(255,Math.round(251*current/scale)))
       removed+=delta
     }
    }
    const away=ax-margin-.009-.047*noise-.018*pile
    if(Math.abs(away)<.106&&pressure<.5){
      const outer=1-smooth(Math.abs(away)*10.43)
      const side=outer*end*(.21+.69*noise+.22*pile)*(.56+.42*drift+.26*load)
      const lip=Math.min(250,range*(liquid?992:1430)*side)
      d[i+1]=Math.max(d[i+1],lip*(1-smooth(before/scale*1.52)))
    }
   }
  }
  return removed/255
 }
 function tick(car,dt){
  for(let j=0;j<4;j++){
    const w=car.wheels[j],state=wheels[j]??={x:w.x,z:w.z,dir:car.yaw,phase:0}
    const angle=car.yaw+(j<2?car.steer:0)
    const dx=w.x-state.x,dz=w.z-state.z,len=Math.sqrt(dx*dx+dz*dz)
    const range=levels[w.surface]||0
    const c=Math.cos(angle),s=Math.sin(angle)
    const sink=Math.max(-.17,Math.min(.055,height(w.x,w.z)))
    const sign=car.speed<-.08?-1:1
    const previous=depth(w.x+sign*s*.124,w.z-sign*c*.124,3)
    w.rut=(w.rut||0)+((range?previous:0)-(w.rut||0))*Math.min(1,dt*26)
    w.bed=(w.bed||0)+((range?sink*.49:0)-(w.bed||0))*Math.min(1,dt*16)
    w.spray=(w.spray||0)*Math.exp(-dt*11)
    if(len<.019)continue
    if(len<1.8&&range){
     const n=Math.ceil(len/.044),step=len/n,shift=(dx*s-dz*c)/n
     const load=clamp(w.load/3690,.37,1.91),drift=clamp(w.slip+Math.abs(car.drift)*.57+(w.locked?.5:0))
     let displaced=0
     for(let i=1;i<=n;i++){
       state.phase+=shift
       displaced+=stamp(state.x+dx*i/n,state.z+dz*i/n,c,s,range,load,drift,step,state.phase,w.surface==='slush')
     }
     total+=displaced
     w.spray=Math.min(1.6,w.spray+displaced*.018+.012*drift)
    }
    state.x=w.x;state.z=w.z
  }
 }
 // Traffic can mark and re-compress the same field. Empty road does not
 // acquire tracks while a distant vehicle is outside the local simulation.
 const axes=new WeakMap()
 function convoy(c,traffic,surface){
  for(let other of traffic){
   if(!(other.route||other.free))continue
   const distance=(other.x-c.x)**2+(other.z-c.z)**2
   if(distance>48*48){axes.delete(other);continue}
   let axle=axes.get(other)
   if(!axle)axes.set(other,axle=[])
   const cw=Math.cos(other.yaw),sw=Math.sin(other.yaw)
   for(let j=0;j<4;j++){
    const side=j%2?.756:-.756,front=j<2?1.317:-1.343
    const x=other.x+side*cw+front*sw,z=other.z+side*sw-front*cw
    const t=axle[j]??={x,z,phase:0}
    const dx=x-t.x,dz=z-t.z,travel=Math.hypot(dx,dz)
    if(travel<.032)continue
    const road=surface(x,z),amount=levels[road]||0
    if(amount&&travel<1.75){
     const count=Math.ceil(travel/.062),step=travel/count
     for(let k=1;k<=count;k++){
      t.phase+=(dx*sw-dz*cw)/count
      total+=stamp(t.x+dx*k/count,t.z+dz*k/count,cw,sw,amount,.91,other.free?.49:0,step,t.phase,road==='slush')
     }
    }
    t.x=x;t.z=z
   }
  }
 }
 // Keep a toroidal 64 m window on the GPU. Only the touched plots cross
 // the CPU/GPU boundary. Older impressions remain in the world map.
 function upload(renderer,c){
  const x=Math.round(c.x/4)-8,z=Math.round(c.z/4)-8
  if(startX!==x||startZ!==z||changed){
    startX=x;startZ=z;changed=false
    for(let j=z;j<z+SIDE;j++)for(let i=x;i<x+SIDE;i++){
      const slot=(i&15)+16*(j&15),p=pages.get(index(i,j))||null
      if(active[slot]!==p){
        if(!p)active[slot]=false
        else{active[slot]=p;p.dirty=true}
      }
    }
  }
  for(let id=0;id<active.length;id++){
    const p=active[id]
    if(p===null||p&&!p.dirty)continue
    copy.image.data=p?p.pixels:empty
    dest.set((id&15)*N,(id>>4)*N)
    renderer.copyTextureToTexture(copy,atlas,null,dest)
    if(p)p.dirty=false
    else active[id]=null
  }
 }
 const tmp=new T.Matrix4(),view=new T.Vector3()
 function terrain(mat){
  for(let [key,limit] of [['Road1',300],['Road0',90],['Drift0',600],['Drift1',240],['Drift2',96]]){
    const mesh=new T.InstancedMesh(model(key),mat,limit)
    mesh.frustumCulled=false;mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
    mesh.count=0;scene.add(mesh);groups.push(mesh)
  }
 }
 function gather(car,quality){
   roadTiles.length=0
   const cx=Math.floor(car.x/20),cz=Math.floor(car.z/20)
   for(let j=cz-7;j<=cz+7;j++)for(let i=cx-7;i<=cx+7;i++){
     if(i< -16||i>=16||j< -19||j>=13)continue
     const x=i*20+10,z=j*20+10,r=Math.hypot(x-car.x,z-car.z)
     if(r>138)continue
     if(r>41){roadTiles.push({x,z,group:r<65?1:0,s:15});continue}
     for(let b=j*5;b<j*5+5;b++)for(let a=i*5;a<i*5+5;a++){
       const px=a*4+2,pz=b*4+2,d=Math.hypot(px-car.x,pz-car.z)
       const marked=pages.has(index(a,b))
       const level=marked&&d<30?(d<(quality===2?13:8)&&quality?4:3):2
       roadTiles.push({x:px,z:pz,group:level,s:3})
     }
   }
 }
 function draw(camera,mirror,quality){
   camera.getWorldDirection(view)
   const x=camera.matrixWorld.elements[12],z=camera.matrixWorld.elements[14]
   const cos=Math.cos(Math.min(2.62,Math.atan(Math.tan(Math.abs(camera.fov)*Math.PI/360)*camera.aspect)+Math.abs(Math.asin(clamp(view.y,-1,1)))+.08))
   for(const mesh of groups)mesh.count=0
   for(let i=0;i<roadTiles.length;i++){
    const p=roadTiles[i],dx=p.x-x,dz=p.z-z,d=Math.sqrt(dx*dx+dz*dz)
    if(d>p.s*1.9&&dx*view.x+dz*view.z<d*cos-p.s*1.54)continue
    if(d>(mirror?94:130)+p.s)continue
    const mesh=groups[p.group]
    if(mesh.count<mesh.instanceMatrix.count)mesh.setMatrixAt(mesh.count++,tmp.makeTranslation(p.x,0,p.z))
   }
   for(let m of groups){
    m.visible=m.count>0
    if(m.visible){
      m.instanceMatrix.clearUpdateRanges();m.instanceMatrix.addUpdateRange(0,16*m.count)
      m.instanceMatrix.needsUpdate=true
    }
   }
 }
 return {tick,convoy,upload,terrain,gather,draw,height,depth,stats:()=>[pages.size,total,groups.map(m=>m.count)]}
}
