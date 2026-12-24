import * as T from 'three'
import {Font} from 'three/addons/loaders/FontLoader.js'
import figures from './figures.js'

const {clamp,smoothstep}=T.MathUtils
// Reuse the eleven bevelled meshes. Changing the score never triangulates text.
function type() {
 const font=new Font(figures),glyphs={}
 for(const ch of '+0123456789'){
  const mesh=new T.ExtrudeGeometry(font.generateShapes(ch,1),{
   depth:.29,curveSegments:5,bevelThickness:.024,bevelSize:.018,bevelSegments:2
  })
  mesh.center()
  mesh.applyMatrix4(new T.Matrix4().makeShear(0,0,.115,0,0,0))
  glyphs[ch]=mesh
 }
 return glyphs
}
function finish(opacity,accent) {
 return new T.ShaderMaterial({
  transparent:true,uniforms:{opacity,accent:{value:accent}},
  vertexShader:`varying vec3 N; varying vec3 local;
   void main(){
    local=position;N=normal;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,
  fragmentShader:`varying vec3 N; varying vec3 local;
   uniform float opacity,accent;
   void main(){
    vec3 n=normalize(N);
    float face=smoothstep(.72,.999,n.z);
    float bevel=smoothstep(.01,.65,n.z)*(1.-face);
    vec3 front=mix(vec3(.94,.975,1.),vec3(1.,.686,.32),accent);
    vec3 metal=mix(vec3(.126,.219,.329),vec3(.31,.145,.048),accent);
    vec3 side=metal*(1.12+.6*n.y+.3*n.x);
    side+=bevel*(.36+.44*n.y+.15*n.x);
    gl_FragColor=vec4(mix(side,front*(.948+.12*local.y),face),opacity);
   }`
 })
}

export function driftFigures(renderer,wheels){
 // Render against the same perspective camera, separately from motion blur,
 // paint probes, shadows and the mirrors. The local origin travels with a hub.
 const stage=new T.Scene(),anchor=new T.Group(),caption=new T.Group()
 stage.add(anchor);anchor.add(caption)
 const opacity={value:0},frost=finish(opacity,0),gold=finish(opacity,1)
 const glyphs=type(),slots=[]
 const aura=new T.Mesh(new T.PlaneGeometry(1,1),new T.ShaderMaterial({
  transparent:true,depthWrite:false,uniforms:{opacity},
  vertexShader:`varying vec2 q;
   void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 q;uniform float opacity;
   void main(){gl_FragColor=vec4(.02,.045,.086,(1.-smoothstep(.0,1.,length(q)))*opacity*.68);}`
 }))
 aura.renderOrder=-2;caption.add(aura)
 const ink=new T.MeshBasicMaterial({transparent:true,depthWrite:false,color:0xffc588})
 const pin=new T.Mesh(new T.RingGeometry(.084,.137,20),ink)
 const stem=new T.Mesh(new T.PlaneGeometry(1,.039),ink)
 anchor.add(pin,stem)
 const left=new T.Vector3(),right=new T.Vector3(),view=new T.Vector3(),axle=new T.Vector3()
 let selected=-1,blend=0,text=''
 function arrange(next){
  if(text===next)return
  text=next
  while(slots.length<text.length){
   const digit=new T.Mesh(glyphs[0],slots.length?frost:gold)
   slots.push(digit);caption.add(digit)
  }
  slots.forEach((obj,i)=>{
   obj.visible=i<text.length
   if(!obj.visible)return
   obj.geometry=glyphs[text[i]]
   obj.position.set((i-(text.length-1)*.5)*.8,0,0)
   obj.scale.setScalar(i?1:.75)
  })
  aura.scale.set(text.length*.88+2,2.52,1);aura.position.set(0,-.08,-.21)
 }
 function draw(cam,score,dt,visible,cut){
  const active=score.pot>0
  const alpha=active?smoothstep(score.time,0,.22):smoothstep(score.result,1.1,1.92)
  anchor.visible=visible&&alpha>0
  if(!anchor.visible){selected=-1;blend=0;return}
  left.setFromMatrixPosition(wheels[2].matrixWorld)
  right.setFromMatrixPosition(wheels[3].matrixWorld)
  const diff=left.distanceTo(cam.position)-right.distanceTo(cam.position)
  const nearest=diff>0?3:2
  // At near-equal distances keep the previous side. Cross through zero
  // opacity instead of sliding a counter across the boot or drawing two.
  if(selected<0||cut){selected=nearest;blend=1}
  else if(nearest!==selected&&Math.abs(diff)>.055){
   blend=Math.max(0,blend-dt*12)
   if(!blend)selected=nearest
  }else blend=Math.min(1,blend+dt*9)
  anchor.position.copy(selected===2?left:right)
  view.copy(anchor.position).applyMatrix4(cam.matrixWorldInverse)
  if(view.z>-.3){anchor.visible=false;return}
  const px=-2*view.z/(innerHeight*cam.projectionMatrix.elements[5])
  const scale=clamp(.171,Math.min(18,innerWidth/26)*px,34*px)
  const side=selected===2?-1:1
  axle.subVectors(right,left).normalize().transformDirection(cam.matrixWorldInverse)
  const direction=side*(axle.x>=0?1:-1)
  anchor.quaternion.copy(cam.quaternion)
  anchor.scale.setScalar(scale)
  opacity.value=alpha*smoothstep(blend,0,1)
  ink.opacity=opacity.value*.86
  arrange('+'+Math.floor(active?score.pot:score.last))
  // Above the wheel in a side view, outboard beside the wing when viewed
  // from behind. Tilt and parallax follow the car, not the spinning tyre.
  const dx=direction*(1.10+.47*Math.abs(axle.x)),dy=-.89+.44*(1-alpha)
  const len=Math.hypot(dx,dy)
  stem.scale.x=len-.22;stem.rotation.z=Math.atan2(dy,dx)
  stem.position.set(dx*.53,dy*.53,0)
  caption.position.set(dx+direction*(.28+text.length*.396),dy-.12,.06)
  caption.rotation.set(-.29,direction*.34+.11*axle.z,-.042*direction,'YXZ')
  renderer.clearDepth()
  renderer.render(stage,cam)
 }
 return {draw,anchor,caption,get hub(){return selected},get text(){return text},get alpha(){return opacity.value}}
}
