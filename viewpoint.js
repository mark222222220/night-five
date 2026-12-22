// Driver head and upper body in metres in the cockpit, integrated at 120 Hz.
// Each degree of freedom has a different natural frequency and damping ratio.
export function makeDriver(){
 const channels=Array.from({length:8},()=>({x:0,v:0}))
 const pose={side:0,lift:0,surge:0,nod:0,bank:0,look:0,focus:0,breath:0}
 const clamp=(a,l=-1,h=1)=>Math.min(h,Math.max(l,a))
 function reset(){
  for(const spring of channels)spring.x=spring.v=0
  for(const k of Object.keys(pose))pose[k]=0
 }
 function spring(i,goal,w,z,dt){
  const k=channels[i]
  k.v+=((goal-k.x)*w*w-2*z*w*k.v)*dt
  k.x+=k.v*dt
  return k.x
 }
 function tick(dt,c,s){
  const speed=Math.hypot(c.speed,c.lateral)
  const moving=clamp((speed-.25)/5,0,1)
  const forward=clamp(c.speed*.28,0,1)
  const lat=clamp(c.ax*.154),long=clamp(c.az*.146)
  const rate=clamp(c.yawRate*1.61)
  const sideslip=clamp(c.drift,-.89,.89)*forward
  const wheelLook=Math.tanh(c.steer*6.25)*forward
  const curve=(lat*.87+rate*.41)*moving
  const bodyTilt=Math.tanh(curve*1.17)
  // A quick change of steering first moves the head, then the shoulders.
  pose.side=spring(0,-.062*bodyTilt+.012*wheelLook,10.5,.76,dt)
  pose.surge=spring(1,.069*long-.009*bodyTilt*bodyTilt,11.7,.77,dt)
  pose.lift=spring(2,-.012*bodyTilt*bodyTilt-.008*long*long-c.heave*.535,13,.73,dt)
  pose.nod=spring(3,-.054*long-.37*c.pitch-.008*Math.abs(curve),11.2,.79,dt)
  pose.bank=spring(4,bodyTilt,10.8,.716,dt)
  // Look ahead of the turn, then into the direction of travel on a slide.
  const direction=clamp((.174*c.yawRate+.036*wheelLook)*forward+.745*sideslip,-.572,.572)
  pose.look=spring(5,direction,12.8,.865,dt)
  pose.focus=spring(6,clamp((speed-3.4)/22,0,1)*4.64+Math.min(1.36,Math.abs(sideslip)*2.4),6.4,.91,dt)
  const phase=s.time
  const idle=c.running?.00023*Math.sin(phase*75):0
  pose.breath=idle+.00143*Math.sin(phase*1.43)+.00042*Math.sin(phase*2.87)
 }
 return {pose,tick,reset}
}
