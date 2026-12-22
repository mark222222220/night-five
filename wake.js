import * as T from 'three'
import {clamp} from './roads.js'
// Snow billows are separate from the heavier grains. Each wisp remembers
// where its tyre met the road, including during a sideways slide.
export function wake(scene,u){
 const count=224
 const g=new T.InstancedBufferGeometry()
 const centers=new T.InstancedBufferAttribute(new Float32Array(count*4),4).setUsage(T.DynamicDrawUsage)
 const haze=new T.InstancedBufferAttribute(new Float32Array(count*4),4).setUsage(T.DynamicDrawUsage)
 g.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0, 1,-1,0, -1,1,0, 1,1,0],3))
 g.setIndex([0,1,2,1,3,2])
 g.setAttribute('centerSize',centers);g.setAttribute('phase',haze);g.instanceCount=0
 const material=new T.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,
  vertexShader:`
  attribute vec4 centerSize,phase;
  uniform float dayMode;uniform vec4 lamps[12],pose,beam;uniform vec2 tail;
  varying vec2 q;varying vec4 air;varying vec4 life;
  void main(){
    vec3 p=centerSize.xyz;
    vec3 offset=p-cameraPosition;
    float distanceEye=length(offset);
    vec4 center=viewMatrix*vec4(p,1.);
    vec2 size=vec2(1.26+.27*phase.w,.77+.22*phase.w)*centerSize.w;
    q=position.xy;
    vec2 uv=q*size;
    uv.x+=q.y*.123*centerSize.w*sin(phase.z*70.);
    gl_Position=projectionMatrix*(center+vec4(uv,0.,0.));
    vec2 rel=p.xz-pose.xy;
    float side=dot(rel,pose.zw),back=dot(rel,vec2(-pose.w,pose.z));
    float brake=exp(-.51*abs(back-2.78)-.64*abs(abs(side)-.78));
    float head=(1.-smoothstep(2.,6.,abs(side)))*smoothstep(1.04,3.5,-back);
    vec3 rgb=vec3(.257,.318,.423);
    for(int i=0;i<6;i++){
     vec4 lamp=lamps[i];vec3 d=lamp.xyz-p;
     vec3 color=lamp.w>0.?vec3(1.,.684,.395):vec3(.64,.82,1.);
     rgb+=color*abs(lamp.w)*max(0.,1.-dot(d,d)/299.)*.565;
    }
    rgb=mix(rgb,vec3(.871,.904,.961),dayMode);
    rgb+=brake*(tail.x*vec3(.96,.071,.022)+tail.y*vec3(.67,.61,.49));
    rgb+=head*(beam.x+beam.y)*vec3(.397,.336,.24);
    rgb*=.814+.15*q.y;
    // Do not let overlapping sheets next to the rear glass fill
    // the whole mirror. A wider cloud has a lower optical density.
    float close=smoothstep(.68,2.23,distanceEye);
    float inWake=smoothstep(1.25,5.25,distanceEye);
    float nearEye=close*mix(.39,.91,inWake)*(1.-smoothstep(17.,37.,distanceEye));
    nearEye*=1.-.33*smoothstep(.62,1.38,centerSize.w);
    float ground=p.y+uv.y;
    life=vec4(phase.x,phase.z,ground,phase.w);
    air=vec4(rgb,phase.y*nearEye);
  }`,fragmentShader:`
   varying vec4 life,air;varying vec2 q;uniform sampler2D salt;
   void main(){
    float r2=dot(q,q);
    if(r2>.996||life.z<-.018)discard;
    float a=life.x,k=life.y,b=life.w;
    float theta=6.28*k+a*(k-.5)*1.36;
    vec2 p=mat2(cos(theta),sin(theta),-sin(theta),cos(theta))*q;
    vec2 o=vec2(k,fract(k*111.751));
    vec3 f=texture2D(salt,o+p*.0087+vec2(.0,a*.004)).rgb;
    float fb=texture2D(salt,o.yx+p*.022+(f.xy-.5)*.006+vec2(a*.002,-a*.008)).g;
    float top=texture2D(salt,o+p*.069+(f.zy-.5)*.013).r;
    float eddy=clamp((f.r*.48+f.g*.15+fb*.26+top*.11-.5)*2.28+.52,.04,.97);
    float feather=1.-smoothstep(.02,1.,r2+(1.-eddy)*.35);
    float density=(.17+eddy*1.20)*feather*smoothstep(-.018,.119,life.z);
    vec3 color=air.rgb*(.87+.21*eddy+.057*life.z);
    gl_FragColor=vec4(min(color,vec3(1.)),min(.72,air.a*density));
   }`
 })
 const clouds=new T.Mesh(g,material)
 clouds.name='Снежная взвесь';clouds.frustumCulled=false;clouds.renderOrder=3.7
 scene.add(clouds)
 const units=Array.from({length:count},()=>({})),carry=[0,0,0,0]
 let used=0,seed=75441
 const random=()=>(seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296
 function tick(dt,c,s,clear){
  if(clear){used=0;carry.fill(0)}
  const sn=Math.sin(c.yaw),cs=Math.cos(c.yaw),speed=Math.hypot(c.speed,c.lateral)
  for(let i=0;i<4;i++){
   const w=c.wheels[i],sign=w.side>0?1:-1,rear=i>=2
   const surface=w.surface
   if(surface==='wet'||surface==='ice'||w.spray<.005)continue
   const loose=surface==='loose'||surface==='slush'
   const lateral=c.lateral+w.fwd*c.yawRate,delta=w.spin*.317-c.speed
   const slide=clamp(Math.abs(lateral)*.158+w.slip*.36)
   const kicked=clamp((Math.abs(delta)*.092+slide*.81)*(rear?1:.57))
   const run=clamp((speed-.92)/9.65+.32*kicked)
   const fresh=clamp(w.spray*1.05+.15*(1-w.rut))
   if(run<.025)continue
   const heavy=clamp((.18+fresh*.34+kicked*.61+.16*slide+(loose?.18:0))*(rear?1.14:.77))
   const quality=s.quality===0?.55:1
   carry[i]+=dt*run*(rear?22:11)*(1+.51*heavy)*quality
   const emitted=Math.floor(carry[i]);carry[i]-=emitted
   for(let j=0;j<emitted&&used<count;j++){
    const q=units[used++],delay=dt*(j+random())/emitted
    const swirl=random(),flick=random()
    const along=-Math.sign(c.speed)*(.77+1.46*random())-.181*clamp(delta,-18,18)+.058*c.speed
    const flank=sign*(.61+1.54*random()+heavy*.44)+.75*lateral
    q.vx=cs*flank+sn*along;q.vz=sn*flank-cs*along
    q.x=w.x-(cs*lateral+sn*c.speed)*delay+sign*.095*cs
    q.z=w.z-(sn*lateral-cs*c.speed)*delay+sign*.095*sn
    q.y=.057+random()*.105
    q.vy=(.72+1.78*flick+2.27*kicked)*(rear?1:.82)
    q.time=0;q.life=(.89+random()*.61+.79*heavy)*(rear?1:.82)
    q.radius=.124+.16*swirl
    q.alpha=run*(.167+.305*heavy)*(.89+.39*random())*(rear?1:.81)/Math.sqrt(quality)
    q.angle=random();q.power=heavy
   }
  }
  for(let k=0;k<used;){
   const p=units[k];p.time+=dt
   const age=p.time/p.life
   if(age>=1){units[k]=units[--used];units[used]=p;continue}
   const drag=Math.exp(-2.61*dt)
   p.vx*=drag;p.vz*=drag
   p.x+=dt*(p.vx+.42*age);p.z+=dt*p.vz
   p.vy=p.vy*drag-.74*dt;p.y+=p.vy*dt
   const radius=p.radius+(.87+.79*p.power)*(1-Math.exp(-1.41*p.time))
   centers.setXYZW(k,p.x,p.y,p.z,radius)
   haze.setXYZW(k,age,p.alpha*(1-age)**1.58*clamp(.23+p.time*13),p.angle,p.power);k++
  }
  g.instanceCount=used;clouds.visible=used>0
  if(used){centers.needsUpdate=true;haze.needsUpdate=true}
 }
 return tick
}
