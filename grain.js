import * as T from 'three'
// A final monochrome grain pass over the complete view. Its intensity is
// independent of the display resolution, the headlamps and the bloom pass.
export function makeGrain(renderer){
 const camera=new T.Camera(),stage=new T.Scene()
 const strength={value:0},offset={value:new T.Vector2()},scale={value:1}
 let seed=17014
 const rnd=()=>(seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>24
 const pixels=new Uint8Array(256*256*2)
 for(let i=0;i<pixels.length;i++)pixels[i]=rnd()
 const noise=new T.DataTexture(pixels,256,256,T.RGFormat)
 noise.minFilter=noise.magFilter=T.NearestFilter
 noise.wrapS=noise.wrapT=T.RepeatWrapping
 noise.needsUpdate=true
 const material=new T.ShaderMaterial({
  uniforms:{noise:{value:noise},strength,offset,scale},
  transparent:true,depthWrite:false,depthTest:false,
  blending:T.CustomBlending,blendEquation:T.AddEquation,
  blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,
  blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor,
  vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`
    uniform sampler2D noise;
    uniform vec2 offset;
    uniform float strength,scale;
    void main(){
     vec2 p=gl_FragCoord.xy;
     vec2 fine=texture2D(noise,(floor(p)+offset)/256.).rg;
     float coarse=texture2D(noise,(floor(p*.432*scale)+offset.yx)/256.).g;
     float clump=texture2D(noise,(floor(p*.778*scale)+offset.yx+vec2(23.,71.))/256.).r;
     float n=(.85*(fine.x+fine.y-1.)+.96*(coarse-.5)+.78*(clump-.5))*strength;
     // Modulate density and scatter independently, with only a small floor
     // at black. Hardware blending avoids copying the entire framebuffer.
     gl_FragColor=vec4(vec3(.034*max(n,0.)),min(.42,.158*max(-n,0.)));
    }`
 })
 const triangle=new T.BufferGeometry()
 triangle.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0, 3,-1,0, -1,3,0],3))
 const mesh=new T.Mesh(triangle,material);mesh.frustumCulled=false;stage.add(mesh)
 let previous=-1
 return (s,amount)=>{
  if(amount<=0)return
  const frame=Math.floor(s.time*24)
  if(frame!==previous){offset.value.set(rnd(),rnd());previous=frame}
  scale.value=Math.min(1.25,1000/renderer.domElement.height)
  strength.value=amount*(s.day?.32:1.)
  renderer.render(stage,camera)
 }
}
