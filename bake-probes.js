// Render local environment maps from the actual street. Only included in QA.
import * as T from 'three'
export function bake(q){
 const r=q.renderer,{world:w}=q
 q.pause(true)
 const cube=new T.WebGLCubeRenderTarget(384,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter})
 const cam=new T.CubeCamera(.07,167,cube)
 const u={capture:{value:cube.texture}}
 const stage=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,0,1)
 const resolve=new T.ShaderMaterial({uniforms:u,vertexShader:`varying vec2 tc;
 void main(){tc=uv;gl_Position=vec4(position.xy,0.,1.);}`,
 fragmentShader:`uniform samplerCube capture;varying vec2 tc;
 void main(){
  vec2 ab=(tc-.5)*vec2(6.2831853,3.14159265);
  vec3 v=vec3(sin(ab.x)*cos(ab.y),sin(ab.y),cos(ab.x)*cos(ab.y));
  gl_FragColor=vec4(textureCube(capture,v).rgb,1.);
 }`})
 stage.add(new T.Mesh(new T.PlaneGeometry(2,2),resolve))
 r.setPixelRatio(1);r.setSize(4096,2048,false);r.clear()
 q.s.light=0;q.s.time=0
 let frame=0
 for(let [i,b] of w.town.traffic.entries()){
  const {x,z}=b
  q.car.reset(x,z,0)
  w.update(0,q.car,q.s);w.pack.upload(r,q.car)
  for(let f=0;f<6;f++)w.shadows(r,q.car,q.s,frame++)
  for(let car of w.town.traffic)if(car===b||car.route)car.mesh.visible=false
  const processed=new Set()
  w.scene.traverse(o=>{
    if(o.isPoints)o.visible=false
    if(o.material?.uniforms?.probeActive&&!processed.has(o.material.uniforms)){
     processed.add(o.material.uniforms)
     o.material.uniforms.probeActive.value=0
     for(let a of o.material.uniforms.contactCars.value)a.set(999,999,1,0)
     const u=o.material.uniforms
     u.pose.value.x=x+(x<0?-9:9)
    }
    if(o.material?.uniforms?.wetActive)o.material.uniforms.wetActive.value=0
  })
  cam.position.set(x,1.06,z);cam.updateMatrixWorld()
  // Update each view's independent culled batches immediately before its draw.
  const render=r.render
  r.render=function(scene,eye){
   if(scene===w.scene){r.clear(true,true,true);w.draw(eye,false,2)}
   render.call(r,scene,eye)
  }
  cube.clear(r,true,true,true);cam.update(r,w.scene)
  r.render=render
  r.setRenderTarget(null);r.setViewport((i&3)*1024,(3-(i>>2))*512,1024,512);r.render(stage,camera)
 }
 return r.domElement.toDataURL('image/jpeg',.975).split(',')[1]
}
