const session=require('./mini-driver.cjs')
session(async p=>{
 let res=await p.evaluate(()=>{
  const q=qa,c=q.car,w=q.world
  const spots=[]
  for(let x=7;x<69;x++)for(let z=12;z<54;z++)for(let o of w.town.nearby(x,z)){
   if(Math.hypot(o.x-x,o.z-z)<.72&&!spots.includes(o))spots.push(o)
  }
  q.action('Enter');q.action('KeyF')
  for(let k=0;k<174;k++)q.physics(1/120,{})
  let drive=q.pilot(w.road.bypass),mx=0,err=0,start=q.s.time,dd=[]
  while(drive.progress<1342.8 && !c.damage&&q.s.time-start<140 && drive.error<6||!drive.progress&&q.s.time-start<3){
   q.physics(1/120,drive(c))
   mx=Math.max(Math.abs(c.drift)*57.296,mx)
   err=Math.max(err,drive.error)
   if(drive.progress>706&&drive.progress<765&&Math.floor(q.s.time*120)%36===0)dd.push([drive.progress,c.drift*57.296,drive.error].map(x=>+x.toFixed(2)))
   if(q.s.time-start>145)break
  }
  return {spots:spots.map(o=>[o.kind,~~o.x,~~o.z]),d:drive.progress,mx,err,damage:c.damage,time:q.s.time-start,dd}
 })
 console.log(JSON.stringify(res).slice(-900))
})
