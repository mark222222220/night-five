import * as T from 'three'
// Night lens response. Capture the exterior in its native display space, blur only
// bright lights, then recompose. The instrument and cabin pass remains full resolution.
export function lens(renderer){
 let size=new T.Vector2(),stage=new T.Scene(),quad=new T.Mesh(new T.PlaneGeometry(2,2)),cam=new T.OrthographicCamera(-1,1,1,-1,0,1)
 quad.frustumCulled=false;stage.add(quad)
 const image=new T.WebGLRenderTarget(2,2,{samples:2,depthBuffer:true,depthTexture:new T.DepthTexture(2,2)})
 let glint=new T.WebGLRenderTarget(2,2,{depthBuffer:false}),temp=glint.clone()
 // Use actual solid interior geometry to reject invisible scenery before
 // running expensive exterior lighting. Only the exterior pass is masked.
 // Transparent glass, mirrors, controls and animated parts never occlude it.
 const depthOnly=new T.Scene()
 let maskedBy=null
 function cover(shell,cockpit){
  shell.updateMatrixWorld(true)
  maskedBy=cockpit
  const vertices=[],triangles=[]
  shell.traverse(mesh=>{
   if(!mesh.isMesh||!mesh.visible||mesh.parent.name!=='shell')return
   if(!/^shell • (matte|dark|plastic|carpet|wood|card|case|metal|black|leather|seat)$/.test(mesh.name))return
   const m=mesh.material,g=mesh.geometry
   if(m.transparent||m.alphaTest||m.side===T.BackSide||!g.index)return
   const key=g.attributes.position,point=new T.Vector3(),offset=vertices.length/3
   for(let i=0;i<key.count;i++){
    point.fromBufferAttribute(key,i).applyMatrix4(mesh.matrixWorld)
    vertices.push(point.x,point.y,point.z)
   }
   for(const i of g.index.array)triangles.push(offset+i)
  })
  if(!triangles.length)return
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  geometry.setIndex(triangles)
  const m=new T.ShaderMaterial({colorWrite:false,depthTest:true,depthWrite:true,
    vertexShader:`void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`void main(){gl_FragDepth=0.;gl_FragColor=vec4(0.);}`})
  const mesh=new T.Mesh(geometry,m)
  mesh.frustumCulled=false;depthOnly.add(mesh)
 }
 const prevPV=new T.Matrix4(),worldPV=new T.Matrix4()
 let hasPrev=false
 let u={dayMode:{value:0},previous:{value:new T.Matrix4()},shutter:{value:0},plate:{value:image.texture},depthMap:{value:image.depthTexture},glow:{value:glint.texture},pixel:{value:new T.Vector2(1,1)},dir:{value:new T.Vector2()},t:{value:0},pass:{value:0}}
 function material(str){
  return new T.ShaderMaterial({depthWrite:false,depthTest:false,uniforms:u,vertexShader:`varying vec2 tc;void main(){gl_Position=vec4(position.xy,0.,1.);tc=uv;}`,fragmentShader:`
  uniform sampler2D plate,depthMap,glow;uniform vec2 pixel,dir;
  uniform float t,pass,shutter,dayMode;uniform mat4 previous;
  varying vec2 tc;
  `+str})
 }
 const bloom=material(`
 vec3 tap(vec2 uv){
  vec3 c=texture2D(plate,uv).rgb;
  float l=max(max(c.r,c.g),c.b);
  float s=smoothstep(.61,.967,l)*.97+.03;
  return c*mix(s,1.,pass);
 }
 void main(){
  vec3 light=tap(tc)*.206;
  light+=(tap(tc-dir*1.42)+tap(tc+dir*1.42))*.241;
  light+=(tap(tc-dir*3.28)+tap(tc+dir*3.28))*.119;
  light+=(tap(tc-dir*5.73)+tap(tc+dir*5.73))*.037;
  gl_FragColor=vec4(light,1.);
 }`)
 const final=material(`
 float distanceAt(vec2 x){return .045/(1.-texture2D(depthMap,x).x*(1.-.045/182.));}
 float contact(vec2 offset,float dist){
   float sampleD=distanceAt(tc+offset*pixel);if(sampleD<.047)return 0.;float dd=sampleD-dist;
   return smoothstep(.012,.087,-dd)*max(0.,1.-abs(dd)*.63);
 }
 void main(){
  vec3 rgb=texture2D(plate,tc).rgb;
  vec3 fog=texture2D(glow,tc).rgb;
  float d=distanceAt(tc);
  vec2 p=tc-.5;
  float ao=0.;
  if(d<.047){gl_FragColor=vec4(0.,0.,0.,1.);return;}
  if(d<41.){
    float sep=clamp(119./max(1.,d),3.,17.);
    vec2 x=vec2(sep,.0),y=x.yx;
    ao=contact(x,d)+contact(-x,d)+contact(y,d)+contact(-y,d);
    ao+=contact((x+y)*.39,d)+contact((-x-y)*.39,d)+contact((x-y)*.39,d)+contact((y-x)*.39,d);
  }
  // A short view-space shutter for passing scenery. Reproject from depth,
  // so that far points move slowly and the vanishing point stays sharp.
  if(shutter>0. && d>.31){
    vec4 q=previous*vec4(p*2.,texture2D(depthMap,tc).x*2.-1.,1.);
    vec2 stepUV=(q.xy/max(.01,q.w)*.5-p)*shutter;
    float spread=length(stepUV/pixel);
    if(spread>.88 && q.w>.01){
      vec2 v=stepUV*min(1.,10./spread);
      vec3 around=texture2D(plate,tc-v*.46).rgb+texture2D(plate,tc+v*.46).rgb;
      around+=texture2D(plate,tc-v*.19).rgb+texture2D(plate,tc+v*.19).rgb;
      rgb=mix(rgb,around*.25,smoothstep(.88,3.4,spread)*.77);
    }
  }
  float vignette=1.-mix(.417,.22,dayMode)*dot(p,p);
  vec3 diff=(rgb-rgb*rgb);
  rgb=rgb*(1.-.036*ao)*(1.+.22*(rgb-.39));
  rgb+=fog*mix(.255,.041,dayMode)*(1.-rgb*.55);
  rgb*=vec3(.995,.998,1.012)*vignette;

  gl_FragColor=vec4(rgb,1.);
 }`)
 function pass(mat,target){
  renderer.setRenderTarget(target);renderer.clear();quad.material=mat;renderer.render(stage,cam)
 }
 const draw=(scene,camera,s,dt=0,blur=0,outside=s.exterior)=>{
  renderer.getDrawingBufferSize(size)
  if(s.quality===0){hasPrev=false;renderer.setRenderTarget(null);renderer.clear();renderer.render(scene,camera);return}
  let x=size.x,y=size.y
  if(image.width!==x||image.height!==y){
   image.setSize(x,y);glint.setSize(Math.ceil(x/4),Math.ceil(y/4));temp.setSize(glint.width,glint.height)
   u.pixel.value.set(1/x,1/y)
  }
  renderer.setRenderTarget(image);renderer.clear()
  if(maskedBy&&!outside)renderer.render(depthOnly,maskedBy)
  renderer.render(scene,camera)
  worldPV.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
  u.shutter.value=hasPrev&&dt>0&&dt<.15&&!s.paused?Math.min(.68,blur*.011/dt):0
  if(u.shutter.value>0)u.previous.value.copy(worldPV).invert().premultiply(prevPV)
  prevPV.copy(worldPV);hasPrev=true
  u.dayMode.value=s.day?1:0;u.t.value=s.time;u.plate.value=image.texture;u.pass.value=0
  u.dir.value.set(2.8/y,0);pass(bloom,temp)
  u.plate.value=temp.texture;u.pass.value=1;u.dir.value.set(0,3.45/y);pass(bloom,glint)
  u.plate.value=image.texture;pass(final,null)
 }
 return Object.assign(draw,{cover,depthOnly,plate:{value:image.texture},bloom:{value:glint.texture},px:u.pixel})
}
