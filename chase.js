// The chase rig follows the travel vector on a slide. Off-axis damping is
// independent of steering input, so it never imparts a force to the car.
const limit=(n,min,max)=>Math.min(max,Math.max(min,n))
const wrap=r=>Math.atan2(Math.sin(r),Math.cos(r))
const D=Math.PI/180
export function makeChase(nearby){
 let direction=null,angular=0,boom=0,raised=0,previousSide=0,back=false
 function reset(){direction=null;boom=angular=raised=0;back=false;previousSide=0}
 function tick(h,c){
   const fwd=limit(c.speed*.24,0,1)
   const target=c.yaw+limit(c.drift,-1,1)*.52*fwd
   if(direction==null)direction=target
   const response=10.4
   angular+=h*(wrap(target-direction)*response**2-angular*(response*1.76))
   direction+=h*angular
   direction=c.yaw+limit(wrap(direction-c.yaw),-1.08,1.08)
 }
 function update(camera,c,opt,h,dt,aim,tilt,behind,jolt,t){
   if(direction===null)direction=c.yaw
   const speed=Math.hypot(c.speed,c.lateral)
   const flow=limit(speed/27,0,1),moving=limit(speed/5,0,1)
   const relative=aim+(behind?Math.PI:0)
   const view=direction+relative
   const dx=-Math.sin(view),dz=Math.cos(view)
   const distance=opt.chaseDist+.48*flow+.21*Math.min(.84,Math.abs(c.drift))
   const slope=limit(Math.atan2(opt.chaseLift-.88,distance)+tilt,-.036,1.05)
   let arm=Math.min(distance,distance*Math.cos(slope)*1.045)
   let maxArm=arm
   // Sweep a sphere between the roof and the desired camera, retract
   // immediately at a wall, recover gradually after clearing it.
   let ob=nearby(c.x,c.z)
   for(let b of ob){
     const x=b.x-c.x,z=b.z-c.z,proj=dx*x+dz*z
     const radius=b.r+(b.kind==='tree'?.51:.32)
     const perp=Math.abs(dx*z-dz*x)
     if(proj<=0||proj>arm+radius||perp>=radius)continue
     const contact=proj-Math.sqrt(radius*radius-perp*perp)
     if(b.kind==='car'&&contact>1.45&&1.46+Math.tan(slope)*contact>1.87)continue
     maxArm=Math.min(maxArm,Math.max(.36,contact))
   }
   const snap=behind!==back||!boom||!dt
   const k=snap?1:1-Math.exp(-dt*5.4)
   boom=boom>=maxArm?maxArm:boom+(maxArm-boom)*k
   const rise=limit((3.93-boom)/2.16,0,1)
   raised=rise>=raised?rise:raised+(rise-raised)*k
   const bridge=Math.abs(c.x+dx*boom)<32&&Math.abs(c.z+dz*boom+5)<7.8
   const yMax=bridge?5.33:9.55
   const y=limit(.88+Math.tan(slope)*boom+raised*2.88+.34*c.heave+.088*flow+.11*jolt*Math.sin(t*46),.83,yMax)
   const sweep=limit(Math.abs(wrap(relative)),0,Math.PI)
   const horizon=1.22+.24*flow+.095*moving+raised*.05-.21*Math.sin(sweep)
   const field=48.5+(opt.fov-66)*.6+6.6*flow+raised*12+Math.max(0,1.44-camera.aspect)*14
   const frameBody=2*Math.atan((1.66+1.47*Math.sin(sweep))/(Math.hypot(boom,y-1)*camera.aspect))/D
   const fov=limit(Math.max(field,frameBody),40,102)
   camera.fov=fov
   camera.position.set(c.x+dx*boom,y,c.z+dz*boom)
   camera.rotation.set(-Math.atan2(y-horizon,boom+.67)-.012*opt.motion*limit(c.az*.15,-1,1),-view,
     h.bank*D*opt.bank*.42*Math.cos(relative)+jolt*.019*Math.sin(t*60),'YXZ')
   camera.updateProjectionMatrix();camera.updateMatrixWorld()
   const cut=behind!==back||Math.abs(wrap(view-previousSide))>.47
   previousSide=view;back=behind
   return cut
 }
 return {tick,update,reset}
}
