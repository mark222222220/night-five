import {spray} from './powder.js'
import {forest,winter} from './winter.js'
import {makeStreetShadows} from './streetlight.js'
import {makeSnowpack} from './snowpack.js'
import * as T from 'three'
import {roads,rnd} from './roads.js'
import {district} from './blocks.js'
import {materials} from './material.js'
function weather(scene,u){
 const attrs=new T.BufferGeometry(),a=[]
 for(let i=0;i<9800;i++)a.push(rnd(),rnd(),rnd())
 attrs.setAttribute('position',new T.Float32BufferAttribute(a,3))
 u.pixels={value:820}
 u.exposureHeight={value:820}
 u.velocity={value:new T.Vector3()}
 const mat=new T.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,vertexShader:`
 uniform float time,exposureHeight,dayMode;uniform vec4 pose,beam,lamps[12];uniform vec3 velocity;
 varying vec3 tint;varying float size,extent;varying vec2 streak;
 void main(){
   float t=time*(.63+.42*position.x);float range=position.y<.255?15.:52.;
   vec3 p=position*vec3(range,14.,range)+vec3(sin(t*.86+position.z*62.)*.44+.5*t,-t*1.65,cos(t+position.y*150.)*.46);
   p=mod(p-vec3(cameraPosition.x,0.,cameraPosition.z),vec3(range,14.,range))-vec3(range*.5,0.,range*.5)+vec3(cameraPosition.x,0.,cameraPosition.z);
   vec4 v=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;
   float d=length(v.xyz);
   if(abs(p.x)<31.&&abs(p.z+5.)<6.35&&p.y<6.15)p.y=-1.;
   if(p.y<0.)gl_Position.w=-1.;
   vec2 q=p.xz-pose.xy;
   float z=dot(q,vec2(pose.w,-pose.z));
   float f=smoothstep(.3,2.,z)*(1.-smoothstep(.01,.3,p.y/max(.1,z)))*(1.-smoothstep(.2,.82,abs(dot(q,pose.zw))/max(.1,z)));
   tint=vec3(.28,.32,.37)+f*.58*(beam.x+beam.y)*vec3(1.,.91,.78);
   for(int i=0;i<8;i++){
    vec4 l=lamps[i];vec3 dist=l.xyz-p;
    tint+=(l.w<0.?vec3(.7,.86,1.):vec3(1.,.74,.45))*abs(l.w)*max(0.,1.-dot(dist,dist)/128.)*.72;
   }
   // Integrate only the flakes over a short exposure. The camera's actual
   // projection makes flakes expand at the sides and stay small at the focus.
   float px=.5*exposureHeight*projectionMatrix[1][1];
   float zEye=max(.6,-v.z);
   vec3 wind=vec3(.3784*cos(t*.86+position.z*62.)+.5,-1.65,-.46*sin(t+position.y*150.))*(.63+.42*position.x);
   vec3 vel=mat3(viewMatrix)*(wind-velocity);
   vec2 ds=(vel.xy+v.xy*vel.z/zEye)*vec2(1.,-1.)*px/zEye;
   vec2 motion=ds*(.0046+.0038*position.x);
   float cap=clamp(.016*exposureHeight,5.,27.);
   streak=motion*min(1.,cap/max(.001,length(motion)));
   float angle=position.z*.035+.008;
   size=clamp(angle*px/max(1.,d),1.16,clamp(.013*exposureHeight,4.,18.));
   extent=size*1.1+max(abs(streak.x),abs(streak.y))+.72;
   float visible=smoothstep(.71,1.39,d)*(1.-smoothstep(range*.38,range*.54,d));
   if(dayMode>.5)tint=vec3(.926,.954,.985);
   tint*=visible;
   gl_PointSize=visible>.001?extent:0.;
   if(visible<=.001)gl_Position.w=-1.;
 }`,fragmentShader:`
 varying vec3 tint;varying float size,extent;varying vec2 streak;
 void main(){
  vec2 local=(gl_PointCoord-.5)*extent;
  float c=clamp(dot(local,streak)/max(.006,dot(streak,streak)),-.5,.5);
  float r=length((local-streak*c)*vec2(2.19,1.97))/size;
  float energy=size/(size+length(streak)*.72);
  float a=(1.-smoothstep(.0,1.,r))*(.97-size*.02)*mix(.56,1.,1.-abs(c)*2.)*sqrt(energy);
  gl_FragColor=vec4(tint,a);
 }
 `})
 let flake=new T.Points(attrs,mat);flake.frustumCulled=false;flake.renderOrder=5;scene.add(flake)
 const dimensions=new T.Vector2()
 flake.onBeforeRender=renderer=>{
  const target=renderer.getRenderTarget()
  u.exposureHeight.value=target?target.height:renderer.getDrawingBufferSize(dimensions).y
 }
 const grains=spray(scene,u)
 return (dt,c,s)=>{
  flake.geometry.setDrawRange(0,s.quality==0?3860:9800)
  const cs=Math.cos(c.yaw),sn=Math.sin(c.yaw)
  u.velocity.value.set(c.lateral*cs+c.speed*sn,0,c.lateral*sn-c.speed*cs)
  grains(dt,c,s)
 }
}
export async function makeWorld(){
 let win=winter()
 const scene=new T.Scene(),road=roads(),mat=await materials(road),u=mat.u
 await win
 let sphere=new T.Mesh(new T.SphereGeometry(274,48,20),mat.sky);sphere.renderOrder=100;scene.add(sphere)
 const pack=makeSnowpack(scene,u,road)
 pack.terrain(mat.ground)
 const glows=[],haze=new T.PlaneGeometry(1,1),glowMats={}
 function glow(x,y,z,k,scale,parent=scene){
  let id=[k,scale].join()
  let mat=glowMats[id]??=new T.ShaderMaterial({uniforms:{k:{value:k},rad:{value:scale},dayMode:u.dayMode},transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:`
    varying vec2 tc;uniform float rad;varying float dist;
    void main(){
      vec4 pos=modelViewMatrix*vec4(0.,0.,0.,1.);dist=length(pos.xyz);
      pos.z+=min(.32,.04*dist);pos.xy+=position.xy*rad*(12.+dist*.079);
      gl_Position=projectionMatrix*pos;tc=uv-.5;
    }`,fragmentShader:`
    varying vec2 tc;varying float dist;uniform float k,rad,dayMode;
    void main(){
     float r=length(tc);
     float w=exp(-r*6.)*.097+exp(-r*22.)*.365+exp(-r*122.)*1.47;
     w+=exp(-abs(tc.y)*380.-abs(tc.x)*8.)*.097;
     w+=exp(-abs(tc.x*.43+tc.y)*290.-abs(tc.x)*27.)*.062;
     float y=max(0.,-tc.y);
     float cone=exp(-pow(abs(tc.x)/(.019+.341*y),2.1))*smoothstep(.0,.072,y);
     float spill=exp(-pow(abs(tc.x)/(.073+.285*y),1.3))*smoothstep(.0,.135,y);
     w=(w+cone*.153+spill*.041)*(1.-smoothstep(.268,.51,r));
     vec3 c=k<0.?vec3(.54,.764,1.):vec3(1.,.613,.252);
     gl_FragColor=vec4(c,w*(1.-dayMode*.93)*(1.-smoothstep(33.,123.,dist))*(rad<.3?.8:1.));
    }`})
  let gl=new T.Mesh(haze,mat);gl.position.set(x,y,z);gl.frustumCulled=false;gl.renderOrder=3;parent.add(gl)
  if(parent===scene)glows.push(gl)
 }
 const town=await district(scene,road,mat.prop,glow),snow=weather(scene,u)
 const pines=forest(scene,town.allTrees||[],mat.trees)
 const shadeCam=new T.PerspectiveCamera(53,2,.38,62)
 const shadowRT=new T.WebGLRenderTarget(1024,512,{depthTexture:new T.DepthTexture(1024,512)})
 const depthMat=new T.MeshDepthMaterial({colorWrite:false,side:T.DoubleSide})
 const needleDepth=new T.ShaderMaterial({uniforms:{branch:u.branch},side:T.DoubleSide,colorWrite:false,
  vertexShader:`attribute float bark;varying vec3 cutout;
  void main(){
   cutout=vec3(uv,bark);
   vec4 localPosition=instanceMatrix*vec4(position,1.);
   gl_Position=projectionMatrix*modelViewMatrix*vec4(localPosition.xyz,1.);
  }`,fragmentShader:`varying vec3 cutout;uniform sampler2D branch;
  void main(){
   if(cutout.z>15.5&&texture2D(branch,cutout.xy).a<.39)discard;
   gl_FragColor=vec4(1.);
  }`})
 scene.traverse(m=>{
   if(m.material===mat.trees)m.layers.enable(3)
   else if(m.material===mat.prop||m.userData.fixture)m.layers.enable(1)
 })
 shadeCam.layers.set(1)
 const lightShadows=makeStreetShadows(scene,u,town,pines,depthMat,needleDepth)
 // Keep the beam's depth buffer when the car, suspension and nearby
 // casters are stationary. Only the depth pass is cached, never the lighting.
 let occlusion=null
 function shadows(renderer,car,s,frame){
   lightShadows(renderer,s,frame)
   u.shadowsOn.value=Number(s.light>0&&s.quality>0)
   if(!u.shadowsOn.value){occlusion=null;return}
   const prior=occlusion
   const still=prior&&Math.hypot(prior.x-car.x,prior.z-car.z)<.008&&Math.abs(prior.yaw-car.yaw)<.00036&&Math.abs(prior.pitch-car.pitch)<.00038
   if(still&&s.time-prior.time<.36&&!town.traffic.some(t=>(t.route||t.free)&&Math.hypot(car.x-t.x,car.z-t.z)<64&&Math.hypot(t.vx,t.vz)>.018))return
   occlusion={x:car.x,z:car.z,yaw:car.yaw,pitch:car.pitch,time:s.time}
   shadeCam.position.set(car.x+Math.sin(car.yaw)*1.68,.662,car.z-Math.cos(car.yaw)*1.68)
   shadeCam.rotation.set(-.086+car.pitch,-car.yaw,0,'YXZ')
   shadeCam.updateMatrixWorld()
   pines.draw(shadeCam,true,0)
   scene.overrideMaterial=depthMat
   u.shadowDepth.value=null
   renderer.setRenderTarget(shadowRT);renderer.clear()
   renderer.render(scene,shadeCam)
   shadeCam.layers.set(3);scene.overrideMaterial=needleDepth
   renderer.render(scene,shadeCam);renderer.setRenderTarget(null)
   shadeCam.layers.set(1)
   scene.overrideMaterial=null
   u.shadowDepth.value=shadowRT.depthTexture
   u.shadowTransform.value.multiplyMatrices(shadeCam.projectionMatrix,shadeCam.matrixWorldInverse)
 }
 function update(dt,c,s){
  u.dayMode.value=s.day?1:0;u.brightness.value=s.brightness??1
  const range=s.day?[176,206,232][s.quality]:118
  u.drawRange.value=range
  town.update(c,s,u);pines.gather(c,range)
  for(let m of glows)m.visible=!s.day&&(m.position.x-c.x)**2+(m.position.z-c.z)**2<11000
  pack.gather(c,s.quality,range)
  sphere.position.set(c.x,0,c.z)
  u.time.value=s.time;u.pixels.value=innerHeight
  u.pose.value.set(c.x,c.z,Math.cos(c.yaw),Math.sin(c.yaw))
  u.beam.value.set(s.light?c.leftLight:0,s.light?c.rightLight:0,s.light===2?1:0,c.pitch)
  u.tail.value.set(c.brake+(s.light?.14:0),c.gear<0?1:0)
  snow(dt,c,s)
 }
 const wetCam=new T.PerspectiveCamera(),wetTarget=new T.WebGLRenderTarget(576,344)
 scene.traverse(m=>{if(m.material===mat.prop||m.material===mat.trees||m.userData.fixture||m.renderOrder===3||m===sphere)m.layers.enable(2)})
 const direction=new T.Vector3(),up=new T.Vector3()
 function reflect(renderer,eye,car,s,frame){
   const forestIce=car.z< -188||car.x>110&&car.z>0
   const nearBridge=Math.abs(car.x)<78&&car.z>-85&&car.z<88
   const nearStreet=car.x>37&&car.x<207&&car.z>-17&&car.z<105
   if(s.quality===0||!(forestIce||nearBridge||nearStreet)){u.wetActive.value=0;return}
   wetCam.copy(eye,false);wetCam.layers.set(2)
   wetCam.position.y=-eye.position.y
   eye.getWorldDirection(direction);direction.y=-direction.y
   up.set(0,1,0).applyQuaternion(eye.quaternion);up.y*=-1
   wetCam.up.copy(up);wetCam.lookAt(direction.add(wetCam.position))
   wetCam.updateMatrixWorld();u.wetProject.value.multiplyMatrices(wetCam.projectionMatrix,wetCam.matrixWorldInverse)
   pines.draw(wetCam,true,0);renderer.setRenderTarget(wetTarget);renderer.clear()
   u.wetActive.value=0;u.wetImage.value=null
   renderer.render(scene,wetCam);renderer.setRenderTarget(null);u.wetImage.value=wetTarget.texture;u.wetActive.value=1
 }
 function draw(camera,mirror,quality){pines.draw(camera,mirror,quality);pack.draw(camera,mirror,quality)}
 return {scene,road,town,update,shadows,reflect,draw,pack,u}
}
