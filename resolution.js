// Keep material maps, shadows, geometry LOD and physics settings independent
// of the render buffer. Measure sustained frame time, never a single stall.
export function pacing(scale){
 const budget=[1152,1600,2240],limits=[2240,1888,1584,1360,1200]
 let cap=2240,native=2240,current=0,enabled=false,quality=2
 let data=[],time=0,fast=0,hold=0
 function choose(){
  const resolution=Math.min(cap,native)
  if(resolution!==current){current=resolution;scale(current)}
 }
 function configure(maxEdge,opt){
  const next=!!opt.adaptive&&opt.quality!==0
  const width=Math.min(maxEdge,budget[opt.quality])
  if(native!==width||enabled!==next||quality!==opt.quality){
   native=width;enabled=next;quality=opt.quality
   cap=2240;hold=.5;fast=0;data=[];time=0
  }
  // Window dimensions can change without changing the resolution ceiling.
  current=0;choose()
 }
 function count(dt){
  if(!enabled||!(dt>0))return
  if(hold>0){hold-=dt;return}
  time+=dt
  data.push(Math.min(.15,dt))
  if(time<.84||data.length<9)return
  data.sort((a,b)=>a-b)
  let median=data[Math.floor(.50*data.length)]
  let slow=data[Math.floor(.75*data.length)]
  const elapsed=time
  time=0;data.length=0
  if(median>.0368||median>.031&&slow>.045){
   const threshold=current*(median>.062?.69:median>.048?.82:.94)
   const next=limits.find(n=>n<threshold)??1200
   if(next<current){
    cap=next;hold=.48;choose()
   }
   fast=0
  }else if(slow<.025&&current<native){
   fast+=elapsed
   if(fast>3.7){
    cap=limits.filter(n=>n>current*1.055).at(-1)??2240
    hold=.57;fast=0;choose()
   }
  }else fast=0
 }
 return {configure,count,value:()=>current}
}
