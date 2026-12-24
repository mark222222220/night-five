// Scores are integrated at the same fixed rate as the contact patches.
// A spin in place, a wall scrape and reversing are not qualifying slides.
export function makeScore(reward){
 const d={total:0,best:0,pot:0,mult:1,time:0,left:0,result:0,last:0,coins:0,busted:false,angle:0,
          points:[0,0,0,0],lastPoints:[0,0,0,0],reset,tick}
 function reset(){
   d.time=d.pot=d.left=d.result=d.angle=d.last=d.coins=0
   d.points.fill(0);d.busted=false;d.mult=1
 }
 function finish(lost){
   const score=Math.floor(d.pot)
   for(let i=0;i<4;i++)d.lastPoints[i]=d.points[i]
   reset()
   if(score<2)return
   d.result=2.2;d.last=score;d.busted=lost
   if(!lost){
    d.total+=score;d.best=Math.max(d.best,score)
    d.coins=reward(score)
   }
 }
 function tick(c,h){
   d.result=Math.max(0,d.result-h)
   const speed=Math.hypot(c.speed,c.lateral),angle=Math.abs(c.drift)*180/Math.PI
   if(c.shock>.105||c.disabled||angle>78){
     if(d.pot)finish(true)
     return
   }
   if(speed<4.2||c.speed<2.8||angle<8||Math.abs(c.yawRate)<.075){
     d.left=Math.max(0,d.left-h)
     if(!d.left&&d.pot)finish(false)
     return
   }
   if(!d.pot)d.busted=false
   d.time+=h;d.left=1.5;d.result=0;d.angle=angle
   d.mult=1+Math.min(4,Math.floor(d.time/1.6))
   const quality=Math.min(1,(angle-5)/29)*Math.min(1,(80-angle)/24)
   for(let i=0;i<4;i++){
     const w=c.wheels[i],delta=i<2?c.steer*(1+(i===1?1:-1)*.24):0
     const fwd=c.speed-c.yawRate*w.side,lat=c.lateral+c.yawRate*w.fwd
     const scrub=Math.abs(lat*Math.cos(delta)-fwd*Math.sin(delta))
     const slip=Math.min(1,scrub/6)
     const grip=Math.min(1.35,w.load/3650)*(1-.36*w.damage)
     const add=h*speed*quality*grip*(1.22+slip*7.7+3.1*w.slip)*d.mult
     d.pot+=add;d.points[i]+=add
   }
 }
 return d
}
