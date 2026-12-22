// QA only. Trace the bypass by supplying ordinary analog controls. No writes to car.
export function pilot(bypass) {
 const {at}=bypass
 const clamp=(x,l=0,h=1)=>Math.min(h,Math.max(l,x))
 let progress=0
 function drive(car){
  const v=car.speed
  // Project onto the route near the last known point without snapping the car.
  for(let j=0;j<2;j++){
   const p=at(progress)
   progress+=clamp((car.x-p.x)*Math.sin(p.yaw)-(car.z-p.z)*Math.cos(p.yaw),-3,3)
  }
  const here=at(progress)
  drive.error=Math.hypot(car.x-here.x,car.z-here.z)
  drive.progress=progress
  const look=5+v*.46,p=at(progress+look)
  const angle=Math.atan2(p.x-car.x,car.z-p.z)-car.yaw
  const maxAngle=.025+.565/(1+(Math.abs(v)/7.7)**2.5)
  let steer=clamp((progress>719&&progress<744?.70:1)*Math.atan(5.52*Math.sin(angle)/look)*1.15/maxAngle,-1,1)
  // Ease into opposite lock at the apex and feed power in on the exit.
  if(progress>718&&progress<743){
   const beta=car.drift, r=car.yawRate
   const desired=.24*clamp((747-progress)/12)
   const delta=beta+1.35*r/Math.max(1,v)-.050+.12*(-.33-r)+.18*(beta-desired)
   const maxOpposite=Math.min(.59,maxAngle+Math.max(0,Math.min(.38,beta*.89)))
   const mix=clamp((progress-718)/3)*clamp((743-progress)/7)
   steer+=mix*(clamp(delta/maxOpposite,-1,1)-steer)
  }
  const target=progress<140?18:progress<330?14:progress<560?8.1:progress>665&&progress<756?17:14
  const gas=clamp(.08+(target-v)*.57)
  const brake=clamp((v-target-.6)*.15)
  const hand=progress>=711&&progress<717?1:0
  return {gas,brake,steer,hand,manual:false,clutch:0}
 }
 return drive
}
