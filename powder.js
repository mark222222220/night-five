import * as T from 'three'
import {wake} from './wake.js'
import {clamp} from './roads.js'

// Each tyre throws a mix of grains and slow powder. The initial trajectory
// follows the contact slip, then drag and gravity put it down on the road.
export function spray(scene,u){
 const gusts=wake(scene,u)
 const capacity=2070,g=new T.BufferGeometry()
 const p=new Float32Array(capacity*3),attr=new Float32Array(capacity*4)
 const point=new T.BufferAttribute(p,3).setUsage(T.DynamicDrawUsage)
 const size=new T.BufferAttribute(attr,4).setUsage(T.DynamicDrawUsage)
 g.setAttribute('position',point);g.setAttribute('particle',size)
 const material=new T.ShaderMaterial({uniforms:u,depthWrite:false,transparent:true,
 vertexShader:`
  attribute vec4 particle;
  uniform vec4 lamps[12],pose;uniform vec2 tail;uniform float pixels,dayMode;
  varying vec3 tint;varying vec4 cloud;
  void main(){
    vec3 p=position;
    vec4 eye=viewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*eye;
    float range=length(eye.xyz);
    float rad=particle.x*pixels*min(1.7,.61*projectionMatrix[1][1])/max(.3,-eye.z);
    gl_PointSize=clamp(rad,1.,151.);
    vec2 rel=p.xz-pose.xy;
    float fx=dot(rel,pose.zw),fy=dot(rel,vec2(-pose.w,pose.z));
    float close=smoothstep(.84,1.87,range)*(1.-smoothstep(13.,26.,range));
    vec3 color=vec3(.176,.247,.344);
    for(int j=0;j<5;j++){
     vec4 s=lamps[j];vec3 d=s.xyz-p;
     color+=(s.w>0.?vec3(1.,.623,.322):vec3(.58,.76,1.))*abs(s.w)*max(0.,1.-dot(d,d)/218.)*.634;
    }
    float rear=exp(-abs(fy-2.35)*.61-abs(abs(fx)-.59)*.91);
    color+=rear*(tail.x*vec3(.96,.082,.024)+tail.y*vec3(.63,.55,.43));
    float alpha=particle.y*close;
    color=mix(color,vec3(.804,.87,.945)+.21*color,dayMode);
    tint=color*vec3(.921,.961,1.);
    cloud=vec4(alpha,particle.z,particle.w,rad);
  }
 `,
 fragmentShader:`
  uniform sampler2D salt;uniform float time;varying vec3 tint;varying vec4 cloud;
  void main(){
   vec2 xy=gl_PointCoord-.5;
   float r=dot(xy,xy)*4.;
   if(r>1.)discard;
   float a=cloud.x*(1.-smoothstep(.045,1.,r));
   if(cloud.y>.5){
    vec2 q=xy*vec2(.013,.011)+vec2(cloud.z,.11*time*.007);
    float v=texture2D(salt,q).g*.61+texture2D(salt,q*2.7+.16).r*.27+texture2D(salt,q*6.9).b*.12;
    a*=clamp(.5+1.6*(v-.5),.0,1.)*(1.-r);
   }else a*=min(1.,cloud.w*.74);
   gl_FragColor=vec4(tint,a);
  }
 `})
 const snow=new T.Points(g,material);snow.name="Выброс из-под колёс";scene.add(snow);snow.frustumCulled=false;snow.renderOrder=4
 const dims=new T.Vector2()
 snow.onBeforeRender=renderer=>{
  const r=renderer.getRenderTarget()
  u.pixels.value=r?r.height:renderer.getDrawingBufferSize(dims).y
 }
 let store=Array.from({length:capacity},()=>({})),carry=[0,0,0,0],lastX,lastZ
 let n=0,seed=202702
 const rnd=()=>(seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296
 return (dt,c,s)=>{
  const reset=Math.hypot(lastX-c.x,lastZ-c.z)>Math.max(4.7,dt*Math.hypot(c.speed,c.lateral)*1.42)
  gusts(dt,c,s,reset)
  if(reset)n=0
  lastX=c.x;lastZ=c.z
  let a=Math.cos(c.yaw),b=Math.sin(c.yaw),speed=Math.hypot(c.speed,c.lateral)
  const amount=clamp((speed-1.65)/13)
  if(amount>.001)for(let j=0;j<4;j++){
    let wheel=c.wheels[j],side=j%2?1:-1
    const plume=wheel.plume||0
    let cut=clamp(wheel.spray+plume),slip=clamp(wheel.slip+Math.abs(c.drift)*.83)
    if(wheel.surface==='wet'||wheel.surface==='ice'||cut<.018)continue
    const flank=wheel.surface==='slush'||wheel.surface==='loose'
    const drive=clamp((.25+.72*cut+.5*slip)*(j>=2?1.12:.69))
    carry[j]+=dt*amount*drive*(296+slip*485+plume*860)*(s.quality===0?.38:1)
    const count=Math.floor(carry[j]);carry[j]-=count
    for(let k=0;k<count&&n<capacity;k++){
      const d=store[n++],puff=rnd()<.067
      const forward=wheel.spin*.318,r= (rnd()-.5)
      let along=-Math.sign(c.speed)*(rnd()*2.81+.64)+c.speed*(puff?.07:.21)-.39*clamp(forward-c.speed,-21,21)
      let out=side*(.52+1.5*rnd()+.79*drive)+.62*(c.lateral+c.yawRate*wheel.fwd)+.74*r
      let delay=rnd()*dt
      d.x=wheel.x+(rnd()-.5)*.215-(b*c.speed+a*c.lateral)*delay
      d.z=wheel.z+(rnd()-.5)*.215+(a*c.speed-b*c.lateral)*delay
      const burst=plume>.04&&rnd()<.74
      if(burst){
        const ahead=j<2?.74:-.78
        d.x+=a*side*.17+b*ahead;d.z+=b*side*.17-a*ahead
        out+=side*plume*(1.6+3*rnd());along+=c.speed*.22
      }
      d.y=(burst?.31+plume*.22:flank?.14:.057)+rnd()*.043
      d.vx=a*out+b*along;d.vz=b*out-a*along
      d.vy=(puff?.56+rnd()*.91:.46+rnd()*2.73)*(.62+drive*.71+slip*.79)
      d.age=0;d.duration=puff?.58+rnd()*.83:.42+rnd()*.46
      d.radius=(puff?.22+.34*rnd():.005+rnd()**2*.058)*(burst?1+plume*.93:1)
      d.alpha=puff?.17+.27*drive:.48+.44*rnd()
      d.flake=+puff;d.random=rnd();d.stuck=false
    }
  }
  for(let i=0;i<n;){
    let d=store[i];d.age+=dt
    if(d.age>=d.duration||d.y<-.015||d.stuck){
      store[i]=store[--n];store[n]=d;continue
    }
    let puff=d.flake,fade=1.-d.age/d.duration
    const drag=1/(1+dt*(puff?2.86:.86))
    d.vx*=drag;d.vz*=drag
    d.x+=dt*(d.vx+(puff?.47:0));d.z+=dt*d.vz
    d.vy=(d.vy-(puff?.58:9.81)*dt)*drag;d.y+=d.vy*dt
    if(d.y<.013&&d.vy<0.){
     if(d.age<.45&&!puff&&d.vy<-1.1){d.vy*=-.24;d.y=.014;d.vx*=.51;d.vz*=.51}
     else d.stuck=true
    }
    point.setXYZ(i,d.x,d.y,d.z)
    size.setXYZW(i,d.radius+(puff?1.94*d.age:0),d.alpha*fade*(puff?fade:1.),puff,d.random);i++
  }
  g.setDrawRange(0,n)
  snow.visible=n>0
  if(n){
    point.clearUpdateRanges();point.addUpdateRange(0,n*3);point.needsUpdate=true
    size.clearUpdateRanges();size.addUpdateRange(0,n*4);size.needsUpdate=true
  }
 }
}
