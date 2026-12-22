import {canvas,rnd,tex} from './roads.js'
export function atlas(){
 const a=canvas(2048), g=a.getContext('2d')
 function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
 function stroke(x,y,X,Y,w,c){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()}
 for(let v=0;v<4;v++){
  g.save();g.translate(0,v*384)
  rect(0,0,2048,384,['#706b60','#696762','#6d655d','#7a7771'][v])
  for(let j=0;j<5;j++)for(let i=0;i<25;i++){
   let x=i*82,y=10+j*71
   rect(x,y,81,70,'rgba(20,20,24,'+rnd()*.22+')')
   rect(x,y,81,1,'#948777');rect(x,y+1,1,69,'#3a3936')
   let stair=(i%6===3)
   if(stair) {rect(x+20,y,41,71,'#484947');y+=22}
   let w=stair?29:rnd()<.7?39:52,x0=x+(82-w)*.5,y0=y+12
   let lit=rnd()<(stair?.69:.193),bright=.55+rnd()*.45
   rect(x0-4,y0-3,w+8,45,'#292823');rect(x0,y0,w,39,'#89857d')
   let shade=lit?(stair?'#ffb147':['#ffd18d','#ffe3ad','#ff9a47','#fcbe71','#cfdde4'][Math.floor(rnd()*5)]):['#151923','#222733','#2c333c','#161824'][Math.floor(rnd()*4)]
   rect(x0+2,y0+2,w-4,35,shade)
   if(lit){
    let gr=g.createRadialGradient(x0+w/2,y0+14,0,x0+w/2,y0+14,63)
    gr.addColorStop(0,'#ffca723b');gr.addColorStop(.44,'#ffab412b');gr.addColorStop(1,'#ff8a2200')
    rect(x0-36,y0-36,w+72,104,gr)
    rect(x0+2,y0+2,w-4,35,'rgba(70,30,0,'+(1-bright)+')')
   }
   for(let t=0;t<7;t++)rect(x0+2+rnd()*(w-5),y0+2,1+rnd()*4,35,'rgba(25,23,21,'+rnd()*.22+')')
   rect(x0+2,y0+2,w-4,rnd()*9,'#18171c60')
   rect(x0+2,y0+30+rnd()*3,rnd()*(w-4),5,'#1b161591')
   rect(x0+w*.6,y0,2,39,'#554f45');rect(x0+2,y0+9,w*.6,1.8,'#504b45')
   rect(x0-5,y0+40,w+10,4,'#b9b5ab')
   if(i%6===1||i%6===5){
    rect(x+4,y+3,76,65,'#141621b0')
    rect(x+4,y+41,76,23,['#675448','#51595b','#716f6a'][Math.floor(rnd()*3)])
    for(let k=0;k<6;k++)rect(x+4+k*14.8,y+4,2,38,'#988e7d')
    rect(x+3,y+2,78,4,'#b8b6b3');rect(x+4,y+40,76,2,'#cecec3')
   }
  }
  rect(0,361,2048,23,'#454342')
  for(let i=0;i<2048;i+=9)rect(i,0,2,384,'#100c0808')
  rect(0,0,2048,8,'#bebdb6');g.restore()
 }
 // Spruces with layered snow-covered twigs and leafless trees
 for(let i=0;i<6;i++){
  g.save();g.translate(i*340+170,2045)
  g.lineCap='round'
  if(i<4){
   stroke(0,0,0,-490,7,'#372e2a')
   for(let j=0;j<62;j++){
    let t=j/62,yy=-77-t*417,w=(1-t)**.77*150+2
    for(let s of [-1,1]){
     let len=w*(.35+.65*rnd()),slope=.1+rnd()*.55
     let Y=u=>yy+len*(u*slope+.16*Math.sin(u*3))
     stroke(0,yy,s*len,Y(1),4,'#191e1e')
     let light=95+Math.floor(rnd()*80)
     for(let k=0;k<45;k++){
      let u=rnd(),x=s*u*len,y=Y(u),b=(.3+rnd())*(1-u*.6)*(w*.17+6)
      stroke(x,y,x+s*b*.66,y+b,b*.5+2,'#1b2423')
      stroke(x,y+2,x+s*b*.54,y-b*.25,3+rnd()*5,'#384040')
      if(rnd()>.23) stroke(x,y-2,x+s*b*.42,y-4-rnd()*4,1+rnd()*4,'rgb('+light+','+(light+3)+','+(light+7)+')')
     }
    }
   }
  }else{
   function twig(x,y,len,tilt,w,k){
    for(let j=0;j<4;j++){
     let nx=x+Math.sin(tilt)*len*.24,ny=y-Math.cos(tilt)*len*.24
     stroke(x,y,nx,ny,w,'#443e3c');if(w>1.3)stroke(x-1,y-1,nx-1,ny-1,w*.35,'#a69e96')
     x=nx;y=ny;tilt+=rnd()*.39-.195;w*=.94
     if(k>0&&j>0)twig(x,y,len*(.48+rnd()*.24),tilt+(rnd()>.5?1:-1)*(.2+rnd()*.86),w*.5,k-1)
    }
   }
   stroke(0,0,0,-109,10,'#423535');for(let k=-2;k<=2;k++)twig(0,-92,155+rnd()*40,k*.26,6,5)
  }
  g.restore()
 }
 const t=tex(a);t.flipY=false;t.anisotropy=4
 return t
}
export function grain(){
 const c=canvas(512),g=c.getContext('2d'),d=g.createImageData(512,512)
 for(let i=0;i<d.data.length;i+=4){d.data[i]=rnd()*255;d.data[i+1]=rnd()*255;d.data[i+2]=rnd()*255;d.data[i+3]=255}
 g.putImageData(d,0,0);let t=tex(c);t.anisotropy=4;return t
}
