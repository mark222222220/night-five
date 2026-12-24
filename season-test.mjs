// Run with node season-test.mjs, no network or game save required.
import assert from 'node:assert/strict'
import {makeCar} from './vehicle.js'
import {garage} from './garage.js'
import {makeScore} from './scoring.js'
const h=1/120
const c=makeCar(()=>'packed')
c.reset()
const noop=()=>{}
let snapshot=''
const opts={},s={}
const shop=garage(s,c,opts,()=>snapshot=JSON.stringify(opts),noop,noop)
const act=dataset=>shop.click({dataset})
const score=makeScore(shop.reward)
act({select:'1'});act({equip:''});act({pass:''})
assert.equal(c.model,0);assert.equal(shop.state.until,0)
const go=(frames,steer=0,hand=0,gas=1)=>{
 for(let i=0;i<frames;i++){
  c.step(h,{gas,steer,hand,keys:true,arcade:true,sport:true})
  score.tick(c,h)
  assert(Math.hypot(c.speed,c.lateral)*3.6<=120.000001)
 }
}
for(let id=0;id<8;id++){
 c.tune(id);c.ignite();go(120*30)
 assert(Math.hypot(c.speed,c.lateral)*3.6>119)
 c.reset();score.reset();c.ignite()
 for(let n=0;n<800&&c.speed<13.9;n++)go(1)
 go(52,-1,1);go(100,-1)
 assert.equal(score.points.length,4)
 assert(score.points.every(x=>x>0))
 const before=shop.state.coins
 go(310,0,0,0)
 assert(shop.state.coins>before)
 assert(score.lastPoints.every(n=>n>0))
 assert(score.points.every(n=>n===0))
 assert.equal(score.last,Math.floor(score.lastPoints.reduce((a,b)=>a+b,0)))
 console.log('Car',id,'points',score.last,'coins',shop.state.coins-before)
}
while(shop.state.coins<650)shop.reward(250)
const balance=shop.state.coins
act({select:'1'});act({equip:''});act({equip:''})
act({select:'2'});act({equip:''});act({color:'#2266aa'})
act({pass:''});act({pass:''})
assert.equal(shop.state.coins,balance-650)
assert.equal(shop.reward(100),6)
const reboot=garage(s,c,JSON.parse(snapshot),noop,noop,noop)
assert.equal(c.model,2);assert.equal(s.enamel,'#2266aa')
assert.deepEqual(reboot.state.owned,[true,true,true,false,false,false,false,false])
reboot.state.until=Date.now()-1
assert.equal(reboot.reward(100),4)
console.log('PASS · speed limit, drift, purchases, persistence, expiry')
