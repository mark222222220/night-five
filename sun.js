import * as T from 'three'

// One low winter sun, shared by the sky, the receiving materials and the driver.
export const sunDirection=new T.Vector3(-.395,.496,-.865).normalize()
export const sunlight=`
 uniform float dayMode,brightness,sunMap;
 uniform vec3 solar;
 uniform mat4 sunProject;
 uniform highp sampler2DShadow lampDepth;
 float sunVisibility(vec3 point,vec3 norm){
   if(sunMap<.5)return 1.;
   vec3 q=(sunProject*vec4(point+.037*norm,1.)).xyz*.5+.5;
   vec2 edge=min(q.xy,1.-q.xy);
   float fade=smoothstep(.01,.17,min(edge.x,edge.y));
   if(fade<.001)return 1.;
   q.z-=.00016+.00038*(1.-max(0.,dot(norm,solar)));
   vec2 k=vec2(1./2304.,1./1536.)*1.35;
   float t=texture(lampDepth,q);
   t+=texture(lampDepth,q+vec3(k*vec2(.31, .87),0.));
   t+=texture(lampDepth,q+vec3(k*vec2(.87,-.31),0.));
   t+=texture(lampDepth,q+vec3(k*vec2(-.31,-.87),0.));
   t+=texture(lampDepth,q+vec3(k*vec2(-.87,.31),0.));
   return mix(.76,.2*t,fade);
 }
 vec3 cameraGrade(vec3 c){
   c=clamp(c,0.,1.);
   // Lift shadow detail while retaining highlight contrast on snow.
   float gain=brightness*(dayMode>.5?1.:1.38);
   return c*gain/(1.+c*(gain-1.));
 }
`

// Use the existing street shadow texture in daylight. Refit in integral texel
// increments to prevent projected tree shadows from shimmering on the road.
export function directional(scene,u,pines,depthMat,needleDepth,atlas){
 const cam=new T.OrthographicCamera(-66,66,44,-44,.5,232)
 const target=new T.Vector3(),eye=new T.Vector3(),prior=new T.Vector3()
 const right=new T.Vector3(),up=new T.Vector3(),offset=new T.Vector3()
 right.crossVectors(new T.Vector3(0,1,0),sunDirection).normalize()
 up.crossVectors(sunDirection,right)
 const step=132/atlas.width
 let last=-10
 return (renderer,s,reset)=>{
  const pos=u.pose.value
  target.set(pos.x,3,pos.y)
  const moved=target.distanceToSquared(prior)>16
  const gap=s.quality===0?.19:s.quality===1?.11:.075
  if(!reset&&!moved&&s.time-last<gap)return
  prior.copy(target);last=s.time
  for(const axis of [right,up]){
   const coord=target.dot(axis)
   target.addScaledVector(axis,Math.round(coord/step)*step-coord)
  }
  eye.copy(target).addScaledVector(sunDirection,115)
  cam.position.copy(eye);cam.lookAt(target);cam.updateMatrixWorld(true)
  u.sunProject.value.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse)
  atlas.viewport.set(0,0,atlas.width,atlas.height);atlas.scissor.copy(atlas.viewport)
  const prev=renderer.getRenderTarget()
  try{
   renderer.setRenderTarget(atlas);renderer.clear()
   cam.layers.set(1);scene.overrideMaterial=depthMat
   renderer.render(scene,cam)
   pines.draw(cam,true,0,target)
   cam.layers.set(3);scene.overrideMaterial=needleDepth
   renderer.render(scene,cam)
  }finally{scene.overrideMaterial=null;renderer.setRenderTarget(prev)}
 }
}

