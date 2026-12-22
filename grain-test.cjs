const session=require('./mini-driver.cjs'),assert=require('node:assert/strict')
session(async (p,save)=>{
 const values=await p.evaluate(()=>{
  const q=qa,gl=q.renderer.getContext(),w=gl.drawingBufferWidth,h=gl.drawingBufferHeight
  q.action('KeyF')
  function shot(grain){
    const pixels=new Uint8Array(w*h*4);q.opt.grain=grain
    q.render(0);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,pixels)
    return pixels
  }
  function compare(a,b){
    let m=[0,0,0],n=[0,0,0],delta=[0,0,0],counts=[0,0,0]
    for(let i=0;i<a.length;i+=4){
     let j=Math.floor(i*3/a.length)
     let d=a[i+1]-b[i+1]
     m[j]+=Math.abs(d);n[j]+=Number(d!==0);delta[j]+=d;counts[j]++
    }
    const ratio=x=>x.map((v,i)=>+(v/counts[i]).toFixed(4))
    return {brightness:ratio(delta),mean:ratio(m),fraction:ratio(n)}
  }
  shot(0);shot(0);shot(0);const a=shot(0),b=shot(0),c=shot(1.55),d=shot(2.8)
  q.opt.grain=1.55
  return {w,h,base:compare(a,b),normal:compare(c,b),max:compare(d,b)}
 })
 console.log('RGB8 grain, bottom to top',values)
 assert(values.normal.mean.every((v,i)=>v>values.base.mean[i]+.08&&values.max.mean[i]>v&&v<8))
})
