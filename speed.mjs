import {readFileSync} from 'node:fs';
const uri=fn=>'data:text/javascript;base64,'+readFileSync(fn).toString('base64');
const {makeCar}=await import(uri(process.argv[2]||'vehicle.js'))
for(let road of ['packed','wet','loose','ice','slush']){
 let a=makeCar(()=>road);a.reset(0,105,0);a.ignite();let out=[],o={},peak=0,rpm=0,burn=0,ct=0
 for(let i=1;i<=40*120;i++){
  a.step(1/120,{gas:1,keys:true,...(process.argv[3]?{sport:process.argv[3]!=="stock"}:{})});peak=Math.max(peak,a.speed*3.6);rpm=Math.max(rpm,a.rpm);burn+=a.slip;ct++
  if(i%120===0&&i<=1560||i===420||i%600===0)out.push((a.speed*3.6).toFixed(1)+'('+a.gear+')')
  for(let v of [1,30,50,60,80,100,130,170])if(!o[v]&&a.speed*3.6>=v)o[v]=(i/120).toFixed(2)
 }
 console.log(road,out.join(' '),Math.round(peak),Math.round(rpm),Math.round(burn/ct*100)+'%',JSON.stringify(o))
}
