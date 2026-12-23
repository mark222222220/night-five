import * as T from 'three'
export const clamp=(x,l=0,h=1)=>Math.min(h,Math.max(l,x))
export let seed=31794
export function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
export const span=640, cz=-60
export function canvas(w,h=w){let c=document.createElement('canvas');c.width=w;c.height=h;return c}
export function tex(c){let t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;return t}
export function roads(){
 const paths=[]
 function path(pts,w=11,loop=false,kind='street'){
  let curve=new T.CatmullRomCurve3(pts.map(([x,z])=>new T.Vector3(x,0,z)),loop)
  curve.arcLengthDivisions=1200
  let len=curve.getLength()
  function at(d,side=0){
   let u=loop?(d/len%1+1)%1:clamp(d/len),p=curve.getPointAt(u),v=curve.getTangentAt(u)
   return {x:p.x-v.z*side,z:p.z+v.x*side,yaw:Math.atan2(v.x,-v.z)}
  }
  let a=Array.from({length:Math.ceil(len/2)+1},(_,i)=>at(i*2))
  paths.push({a,at,len,w,loop,kind});return paths.at(-1)
 }
 // starting lane at x0,z105. Straight to the bypass.
 const bypass=path([[0,105],[0,60],[0,-15],[0,-79],[-7,-135],[11,-204],[2,-263],[-60,-303],[-126,-287],[-172,-229],[-222,-206],[-259,-145],[-236,-81],[-173,-47],[-154,16],[-202,98],[-190,155],[-133,194],[-61,188],[-11,157],[0,132]],11.8,true,'forest')
 let ring=path([[0,48],[0,1],[0,-46],[17,-91],[76,-102],[144,-85],[177,-40],[179,42],[160,110],[95,139],[31,141],[0,128],[0,97]],13.5,true)
 // yard section overrides width below
 path([[-112,50],[-58,50],[0,50],[69,50],[114,43],[180,25]],11)
 path([[-112,50],[-137,16],[-137,-28],[-109,-77],[-60,-87],[0,-79],[46,-60],[77,-18],[80,50],[91,139]],11)
 path([[-66,50],[-69,8],[-64,-55],[-56,-86]],8)
 path([[-80,50],[-84,88],[-70,128],[-25,143],[-2,134]],9)
 path([[80,0],[131,-10],[178,-16]],9)
 path([[0,1],[37,1],[80,0]],9)
 path([[80,87],[121,87],[163,96]],9)
 const n=globalThis.__compact?1536:3200,c=canvas(n),g=c.getContext('2d',{willReadFrequently:true})
 g.fillStyle='rgb(0,255,0)';g.fillRect(0,0,n,n)
 g.setTransform(n/span,0,0,n/span,n/2,n*(.5-cz/span));g.lineJoin=g.lineCap='round'
 function line(a,w,color,offset=0,shake=0){
  g.beginPath()
  for(let {x,z,yaw} of a){
   let o=offset+(shake?(rnd()-.5)*shake:0)
   g.lineTo(x+o*Math.cos(yaw),z+o*Math.sin(yaw))
  }
  g.strokeStyle=color;g.lineWidth=w;g.stroke()
 }
 for(let [expand,val] of [[6,15],[3.2,34],[1.3,48],[0,105]]){
  for(let {a,w} of paths)line(a,w+expand,'rgb('+val+',255,0)',0,expand?.55:.28)
  g.fillStyle='rgb('+val+',255,0)';g.fillRect(22-expand/2,12-expand/2,45+expand,43+expand)
 }
 // concrete under the viaduct, ice in the long curve, isolated patches
 for(let [a,b,w,val] of [[[[0,35],[0,-26]],0,12,239],[[[91,47],[122,40],[135,36]],0,9,230],[[[-67,11],[-65,-30]],0,6,176]]){
  line(a.map(([x,z])=>({x,z,yaw:0})),w,'rgb('+val+',255,0)',0,.65)
 }
 for(let p of [bypass,ring]){
  let a=p.a.filter(({x,z})=>p===bypass?(z< -237&&x<0&&x> -150):(z>27&&z<105&&x>152))
  line(a,p.w-.7,'rgb(173,255,0)',0,.42)
 }
 const data=g.getImageData(0,0,n,n).data
 for(let {a,w} of paths){
  for(let side of [-1,1]) for(let q of [-1,1]){
   let off=side*w*.185+q*.756
   for(let i=0;i<4;i++)line(a,[.87,.46,.29,.16][i],'rgba(115,255,240,.19)',off,[.46,.21,.06,.04][i])
  }
 }

 function read(x,z){let i=Math.floor((.5+x/span)*n),j=Math.floor((.5+(z-cz)/span)*n);return (i<0||i>=n||j<0||j>=n)?0:data[(i+j*n)*4]}
 const pathsCleared=[]
 // A narrow corridor shoveled along the building and from each entrance.
 // Road red is snowbank height, blue is the existing compacted trace.
 function clearWalk(x,z,axisX,axisZ,half){
   pathsCleared.push({x,z,axisX,axisZ,half})
   g.save();g.translate(x,z);g.rotate(Math.atan2(-axisX,axisZ));g.globalCompositeOperation='lighten'
   let f=Math.sin(47*x+23*z)*.26
   function pass(ax,az,bx,bz,w){
    for(const [inset,red] of [[.88,36],[.47,58],[.22,87],[0,102]]){
     g.lineWidth=w+inset;g.strokeStyle='rgb('+red+',0,'+Math.floor(red*.86)+')'
     g.beginPath();g.moveTo(ax,az);g.quadraticCurveTo(.5*(ax+bx)+f,.5*(az+bz)+f*.56,bx,bz);g.stroke()
    }
   }
   pass(-half,.04,half,.04,1.85);pass(0,-.8,2.26*f,4.18,1.64)
   g.restore()
 }
 function surface(x,z){let r=read(x,z)
  if(r<77&&x> -166&&x<252&&z> -159)for(let a of pathsCleared){
   let dx=x-a.x,dz=z-a.z
   if(dx*dx+dz*dz>64)continue
   let u=dx*a.axisZ-dz*a.axisX,v=dx*a.axisX+dz*a.axisZ
   if((Math.abs(u)<.87&&v<4.4&&v>-.85)||(Math.abs(v)<.92&&Math.abs(u)<a.half))return 'packed'
  }
  if(r<18)return 'loose'
  if(r<77)return 'slush'
  if(r>123){
   if((Math.abs(x)<8&&z<44&&z> -34)||(x>80&&x<144&&z>26&&z<56))return r>164?'wet':'packed'
   return 'ice'
  }
  return 'packed'
 }
 function ao(x,z,rx,rz=rx,a=.7,yaw=0){
  g.save();g.translate(x,z);g.rotate(yaw);g.scale(rx,rz)
  let gr=g.createRadialGradient(0,0,0,0,0,1)
  gr.addColorStop(0,'rgba(255,0,255,'+a+')');gr.addColorStop(.45,'rgba(255,0,255,'+a*.75+')');gr.addColorStop(1,'rgba(255,0,255,0)')
  g.globalCompositeOperation='multiply';g.fillStyle=gr;g.fillRect(-1,-1,2,2);g.restore()
 }
 let map=tex(c);map.flipY=false;map.anisotropy=4
 return {paths,ring,bypass,read,surface,ao,map,clearWalk}
}
