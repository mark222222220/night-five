// Source lofts for the three body families, tyres and glazing. Blender adds
// the final bodywork, chrome, glass, snow and mechanical detail.
import fs from 'node:fs';
function batch(){
 let v=[],ix=[]
 function quad(a,b,c,d,color,mode=0,uv=[0,0,0,0]){
  let i=v.length/9
  const r=(color>>16)/255,g=((color>>8)&255)/255,bl=(color&255)/255,[l,t,h,k]=uv
  v.push(...a,r,g,bl,l,k,mode,...b,r,g,bl,h,k,mode,...c,r,g,bl,h,t,mode,...d,r,g,bl,l,t,mode)
  ix.push(i,i+1,i+2,i,i+2,i+3)
 }
 function gradient(a,b,c,d,ca,cb,cc,cd,mode=0){
  let i=v.length/9
  const push=(p,k)=>v.push(...p,(k>>16)/255,((k>>8)&255)/255,(k&255)/255,0,0,mode)
  push(a,ca);push(b,cb);push(c,cc);push(d,cd)
  ix.push(i,i+1,i+2,i,i+2,i+3)
 }
 function box(x,y,z,w,h,d,col,mode=0,yaw=0){
  const s=Math.sin(yaw),c=Math.cos(yaw)
  function point(i,j,k){return [x+(c*w*i-s*d*k)*.5,y+j*h*.5,z+(s*w*i+c*d*k)*.5]}
  let a=point(-1,-1,1),b=point(1,-1,1),cc=point(1,1,1),dd=point(-1,1,1),e=point(-1,-1,-1),f=point(1,-1,-1),gg=point(1,1,-1),hh=point(-1,1,-1)
  quad(a,b,cc,dd,col,mode);quad(f,e,hh,gg,col,mode)
  quad(a,e,hh,dd,col,mode);quad(b,f,gg,cc,col,mode)
  quad(dd,cc,gg,hh,col,mode);if(y>1)quad(e,f,b,a,col,mode)
 }
 return {box,quad,gradient,result:()=>v}
}
 function auto(x,z,yaw,route,d=0,speed=0){
  // A single mesh per vehicle, including all the glass, lamps, wheels and snow.
  const b=batch(),{box,quad,gradient}=b,moving=!!route,id=route?13+x:x
  const wagon=id%4===3||id%4===0, hatch=id%4===1
  const paint=[0x692d28,0x294152,0x7e8784,0x405f5d,0x2f373f,0xada99d][[1,3,4,2,0,1,5,4,3,1,0,2,4,5,4,1][id]]
  const mix=(a,c,t)=>{
   const ch=i=>Math.min(255,Math.max(0,Math.round(((a>>i)&255)*(1-t)+((c>>i)&255)*t)))
   return ch(16)*65536+ch(8)*256+ch(0)
  }
  const dark=mix(paint,0x060a10,.54),glint=mix(paint,0xd7deed,.27),rubber=0x12161b,chrome=0x959a9b
  const snow=0xd5dbe0, blue=0x828f9b, ice=0xadb8c1
  const roofStart=hatch?-.53:-.436, roofEnd=wagon?1.698:hatch?.99:1.025
  const tail=wagon?2.04:hatch?1.74:1.62
  const height=wagon?1.427:hatch?1.401:1.357
  const drift=.047+.009*(id%4)

  box(0,.174,0,1.278,.059,3.312,0x090c10)
  // The waist, bumpers and side moulding follow tapered, rounded corners.
  const seam=(w,y,front,back,drop=0)=>{
   const fl=-front,rr=back,s=[]
   for(const sign of [1,-1]){
    let p=[[w-.197,y-drop,fl],[w-.067,y-drop*.95,fl+.045],[w-.011,y-drop*.85,fl+.153],[w,y, -1.05],[w,y+.01,.83],[w-.018,y+.014,rr-.17],[w-.075,y+.008,rr-.045],[w-.196,y+.005,rr]]
    for(const [i,j,k] of sign>0?p:p.reverse())s.push([sign*i,j,k])
   }
   return s
  }
  let prev
  function ring(r,base,top=base){
   if(prev)for(let i=0;i<r.length;i++){
    let j=(i+1)%r.length
    gradient(prev[i],prev[j],r[j],r[i],base,base,top,top)
   }
   prev=r
  }
  ring(seam(.79,.185,2.087,2.116),dark)
  ring(seam(.857,.273,2.17,2.183),dark,paint)
  ring(seam(.87,.383,2.212,2.219),paint,dark)
  ring(seam(.884,.409,2.228,2.234),rubber,0x262c31)
  ring(seam(.879,.478,2.22,2.226),0x191c20,0x31363c)
  ring(seam(.872,.497,2.173,2.179),chrome,dark)
  ring(seam(.882,.713,2.157,2.167),dark,paint)
  ring(seam(.869,.793,2.146,2.14,.018),paint,glint)
  ring(seam(.834,.879,2.066,2.074,.076),glint,paint)
  // Tire rings and recessed winter steel wheels, cut into dark arch liners.
  for(let side of [-1,1]){
   for(let zz of [-1.317,1.343]){
    const circle=(s,r,a)=>[s*side,.309+r*Math.cos(a),zz+r*Math.sin(a)]
    for(let k=0;k<20;k++){
     const a=k*Math.PI*.1,c=a+Math.PI*.1
     const arc=(s,r,t,u,col,light=col)=>gradient(circle(s,r,a),circle(s,r,c),circle(t,u,c),circle(t,u,a),col,col,light,light)
     if(Math.cos(a+.156)>-.35){
      arc(.885,.368,.885,.318,0x080a0c)
      arc(.888,.365,.888,.384,dark,Math.cos(a)>.22&&!moving?ice:glint)
     }
     arc(.698,.31,.884,.31,0x0d1013,0x1e2024)
     arc(.884,.31,.907,.286,0x12171b,0x242729)
     arc(.907,.286,.903,.197,0x20242a,0x111318)
     arc(.903,.197,.907,.181,0x494b4b,0x949797)
     arc(.907,.181,.893,.142,0x71767a,0x242a31)
     arc(.893,.142,.903,.073,k%2?0x11151a:0x787c7c)
     arc(.903,.073,.926,0,0x4c5154,0xa6a9ad)
    }
   }
   for(const z0 of [-.902,.224,1.033]){
    const fx=side*.887
    quad([fx,.249,z0+.013],[fx,.249,z0],[fx,.788,z0-.045],[fx,.788,z0-.032],0x12161a)
   }
   for(const z0 of [.017,.812]){
    box(.886*side,.746,z0,.013,.058,.184,rubber)
    box(.898*side,.75,z0,.027,.029,.163,glint)
   }
   box(side*.858,.953,-.732,.129,.048,.074,rubber)
   box(side*.977,.985,-.76,.193,.104,.145,dark)
   box(side*.978,.985,-.682,.157,.071,.011,0x566576)
   if(!moving)box(side*.97,1.046,-.761,.182,.027,.136,ice)
  }
  // Inclined, glazed greenhouse. Defroster bars, pillars and seals are laid
  // directly on the corresponding glass plane to keep them aligned.
  const interp=(a,c,t)=>a.map((n,i)=>n+(c[i]-n)*t)
  for(const s of [-1,1]){
   const pane=(a,c,d,e,n)=>{
    const p=(u,t,off)=>interp(interp(a,c,u),interp(e,d,u),t).map((v,i)=>v+n[i]*off)
    const fill=(l,t,r,k,col,offset=.003,upper=col)=>gradient(p(l,t,offset),p(r,t,offset),p(r,k,offset),p(l,k,offset),col,col,upper,upper)
    return {p,fill}
   }
   const sy=.886,ty=.9
   let {fill,p}=pane([s*.833,sy,-1.055],[s*.833,ty,tail],[s*.659,height,roofEnd],[s*.659,height,roofStart],[s,0,0])
   fill(0,0,1,1,paint,0,glint)
   fill(.021,.031,.931,.953,rubber,.004)
   fill(.042,.084,.901,.89,0x0c151e,.008,0x3a4b59)
   fill(.041,.782,.9,.892,0x31414c,.011,0x647583)
   fill(.034,.005,.957,.025,chrome,.009)
   for(let u of [wagon?.381:.458,wagon?.716:.824]){
    const f=.016
    fill(u-f,.039,u+f,.941,rubber,.013,0x293138)
    fill(u-f,.077,u-f+.003,.894,chrome,.015)
   }
   if(!moving){
    fill(.036,.014,.935,.065,0x75818a,.016,ice)
    for(let j=0;j<11;j++){
     const u=.051+j*.077,g=.04+.12*((Math.sin(j*12+id)+1)/2)
     gradient(p(u,.063,.016),p(u+.077,.063,.016),p(u+.077,g*.55,.016),p(u+.021,g,.016),ice,ice,0x737f86,0x485359)
    }
   }
   const worldZ=s<0?-1.055:tail
   const r=pane([-.833,s<0?sy:ty,worldZ],[.833,s<0?sy:ty,worldZ],[.659,height,s<0?roofStart:roofEnd],[-.659,height,s<0?roofStart:roofEnd],[0,.3,s])
   r.fill(0,0,1,1,paint,0,glint)
   r.fill(.035,.029,.965,.955,rubber,.004)
   r.fill(.052,.084,.948,.914,0x18222d,.01,0x536474)
   r.fill(.058,.74,.94,.914,0x3c505d,.013,0x637580)
   if(s>0)for(let j=.16;j<.81;j+=.102)r.fill(.058,j,.942,j+.006,0x292a2e,.016)
   if(!moving){
    r.fill(.034,0,.966,.146,ice,.026,snow)
    r.fill(.034,.88,.966,.98,0x667786,.026,ice)
    for(let j=0;j<17;j++){
     let u=.04+j*.054
     const g=j=>.155+.024*Math.cos(j*1.566+id)+.385*(Math.abs(.04+j*.054-.5)**2)
     gradient(r.p(u,.115,.028),r.p(u+.054,.115,.028),r.p(u+.054,g(j+1),.029),r.p(u,g(j),.029),snow,snow,blue,0x62707b)
    }
   }
   if(s<0)for(let j of [.11,.48])quad(r.p(j,.167,.036),r.p(j+.36,.25,.036),r.p(j+.36,.279,.036),r.p(j,.196,.036),rubber)
  }
  // Slightly crowned metal surfaces with rounded, irregular snow caps.
  function cover(z0,z1,y0,y1,w,high){
   let prev
   for(const v of [0,.052,.24,.5,.76,.948,1]){
    let strip=[]
    for(const u of [-1,-.955,-.77,-.44,0,.44,.77,.955,1]){
     const edge=Math.max(Math.abs(u),Math.abs(2*v-1))
     const thickness=moving?0:(drift+.009*Math.sin(u*14+v*5+id))*(1-.61*edge**12)
     const yy=y0+(y1-y0)*v+high*(1-.72*u*u-.28*(v*2-1)**2)+thickness
     const ww=w*(1-.066*(2*v-1)**8)
     const p=[u*ww,yy,z0+(z1-z0)*v]
     const col=moving?mix(glint,paint,edge):mix(snow,blue,.5*edge**5+.055*Math.sin(u*8+v*6))
     strip.push({p,col})
    }
    if(prev){
     for(let i=0;i+1<strip.length;i++){
      const a=prev[i],c=prev[i+1],d=strip[i+1],e=strip[i]
      gradient(a.p,c.p,d.p,e.p,a.col,c.col,d.col,e.col)
     }
    }
    const skirt=(a,c)=>{
     const lower=([x,y,z])=>[x*.99,y-(moving?.04:.067),z]
     gradient(lower(a.p),lower(c.p),c.p,a.p,moving?paint:blue,moving?paint:blue,c.col,a.col)
    }
    if(prev)for(const i of [0,strip.length-1])skirt(prev[i],strip[i])
    if(v===0||v===1)for(let i=0;i+1<strip.length;i++)skirt(strip[i],strip[i+1])
    prev=strip
   }
  }
  cover(-2.112,-1.037,.793,.888,.839,.031)
  cover(roofStart-.028,roofEnd+.028,height,height,.674,.042)
  cover(tail-.024,2.11,.91,.877,.832,.034)
  // Lens facets, chrome reflectors, indicators and inset number plates.
  box(0,.645,-2.174,.718,.192,.035,rubber)
  for(let j=0;j<4;j++)box(0,.577+j*.044,-2.2,.711,.012,.022,0x535863)
  box(0,.635,-2.22,.097,.075,.027,chrome)
  box(0,.639,-2.239,.049,.049,.013,0x263544)
  box(0,.709,2.18,.077,.063,.024,chrome)
  box(0,.31,-2.175,1.046,.088,.03,rubber)
  for(const s of [-1,1]){
   box(0,.517,s*2.241,.553,.146,.018,0x131719)
   box(0,.517,s*2.253,.521,.117,.016,0xb5b8b4)
   // Stamped plate, generated individually, with a separate district field.
   function mark(u,y,w,h){
    const p=(a,b)=>[s*a,b,s*2.264]
    quad(p(u,y),p(u+w,y),p(u+w,y+h),p(u,y+h),0x29292e)
   }
   const digits=[119,36,93,109,46,107,123,37,127,111,63,91,58,83,31]
   const code=[10+id%5,2+id%7,(4+id*3)%10,(7+id*5)%10,13,10+(id*2)%4,8,2]
   mark(.122,.462,.007,.108)
   for(let j=0;j<8;j++){
    let x0=j<6?-.228+.056*j:.147+.046*(j-6),h=j>=6?.054:j>0&&j<4?.084:.062,w=j>=6?.035:.039
    const y=j<6?.477:.511,n=digits[code[j]]
    for(let k=0;k<3;k++)if(n&(1<<3*k))mark(x0,y+(h-.009)*(1-k/2),w,.009)
    for(let k=0;k<2;k++)for(let t=0;t<2;t++)if(n&(1<<(1+3*k+t)))mark(x0+(w-.009)*t,y+h*(1-k)*.5,.009,h*.5)
   }
   mark(.155,.478,.059,.012)

   const lens=(l,r,y,h,z,a,c,glow=0)=>gradient([l*s,y,z],[r*s,y,z+.047],[r*s,y+h,z+.047],[l*s,y+h,z],a,a,c,c,glow)
   lens(.356,.81,.574,.183,-2.213,0x23272c,rubber)
   lens(.368,.721,.589,.154,-2.222,moving?0xffdd9d:0x615e51,moving?0xfff6d9:0xbaafa0,moving?3:0)
   lens(.728,.816,.59,.152,-2.215,0x82401a,0xf8b342)
   lens(.374,.716,.654,.009,-2.23,0xccc4ad,0xe5ce9c)
   box(s*.691,.316,-2.171,.217,.069,.033,0x98968c)
   box(s*.55,.679,2.16,.506,.196,.044,rubber)
   box(s*.566,.651,2.194,.441,.091,.028,moving?0xd3200d:0x862621,moving?3:0)
   box(s*.635,.728,2.194,.293,.042,.029,0xb95b2d)
   box(s*.419,.728,2.194,.111,.042,.029,0x837f74)
   if(!moving)box(s*.541,.788,2.156,.477,.038,.095,ice)
   for(let i=0;i<4;i++)box(s*(.392+i*.104),.649,2.211,.006,.083,.008,0x611c12)
  }
  return b.result()
 }
fs.writeFileSync("townCars.json",JSON.stringify(Array.from({length:16},(_,i)=>auto(i%13,0,0,i>12))))
