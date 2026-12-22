import {strict as assert} from 'node:assert'
import {readFileSync} from 'node:fs'
const {pacing}=await import('data:text/javascript;base64,'+readFileSync('resolution.js').toString('base64'))
for(let edge of [998,1280,1440,1536,1900,2880]){
 let opt={adaptive:true,quality:2},hist=[]
 let p=pacing(x=>hist.push(x))
 p.configure(edge,opt)
 const start=p.value()
 const tick=(frames,ms)=>{for(let n=0;n<frames;n++)p.count(ms/1000)}
 tick(60,16.7);tick(1,116);tick(240,16.7)
 assert.equal(p.value(),start)
 tick(180,60)
 assert.equal(p.value(),Math.min(1200,edge))
 tick(330,33.333)
 assert.equal(p.value(),Math.min(1200,edge))
 tick(2000,16.7)
 assert.equal(p.value(),start)
 p.configure(edge,{...opt,adaptive:false})
 tick(100,69)
 assert.equal(p.value(),start)
 console.log('edge',edge,hist.join(' → '))
}
