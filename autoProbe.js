import * as T from 'three'
// Capture only the scenery. Render one face at a time in motion, use all
// six on a cut or teleport. Reflective paint samples the prefiltered levels.
export function makeAutoProbe(world,hero){
 const target=new T.WebGLCubeRenderTarget(256,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter})
 const camera=new T.CubeCamera(.32,298,target)
 const order=[0,5,1,4,2,3]
 const {root,uniforms}=hero
 const u=world.u
 const pivot=new T.Vector3(),eye=new T.Vector3()
 const omit=[]
 world.scene.traverse(o=>{if(o.isPoints||o.renderOrder===5)omit.push(o)})
 let mode=-1,region=-1,last=-1,phase=0,count=0
 const samplePos=Array.from({length:6},()=>new T.Vector3())
 uniforms.facePos.value=samplePos
 function update(renderer,c,s,active){
  if(!active||!s.quality){uniforms.live.value=0;region=-1;return}
  pivot.set(c.x,1.08,c.z)
  const t=s.time,moved=pivot.distanceTo(eye)
  const cut=mode!==s.day||region<0||moved>7||Math.abs(last-t)>2
  const head=s.light+(c.brake>.1?10:0)
  const redraw=head!==region
  if(!cut&&!redraw&&t>=last&&t-last<(moved<.022?.32:s.quality===1?.066:.018))return
  if(!count){
   camera.coordinateSystem=renderer.coordinateSystem
   camera.updateCoordinateSystem()
  }
  const rt=renderer.getRenderTarget()
  const keepWet=u.wetActive.value
  root.visible=false
  for(const o of omit){o.userData.oldState=o.visible;o.visible=false}
  u.wetActive.value=0
  camera.position.copy(pivot);camera.updateMatrixWorld(true)
  const total=cut?6:1
  try{
   for(let i=0;i<total;i++){
    const face=order[phase++%6],view=camera.children[face]
    samplePos[face].copy(pivot)
    world.draw(view,true,0)
    target.texture.generateMipmaps=i===total-1
    renderer.setRenderTarget(target,face);renderer.clear()
    renderer.render(world.scene,view)
   }
  }finally{
   renderer.setRenderTarget(rt)
   root.visible=true
   for(const o of omit)o.visible=o.userData.oldState
   u.wetActive.value=keepWet
  }
  uniforms.live.value=1;uniforms.street.value=target.texture
  eye.copy(pivot);mode=s.day;region=head;last=t;count+=total
 }
 return update
}
