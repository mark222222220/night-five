import * as T from 'three'
// Reproject broad cabin shapes and light sources onto rough, glossy surfaces.
export function makeEnv(renderer,shell){
 const c=document.createElement('canvas');c.width=1024;c.height=512
 const g=c.getContext('2d')
 g.fillStyle='#101218';g.fillRect(0,0,1024,512)
 function rect(x,y,w,h,a,blur=15){
  g.fillStyle=a;g.shadowColor=a;g.shadowBlur=blur
  g.fillRect(x,y,w,h)
 }
 rect(-20,159,198,123,'#253242')
 rect(245,192,162,96,'#273346')
 rect(452,192,130,91,'#1e2736')
 rect(658,159,209,123,'#2b3946')
 rect(892,159,172,123,'#293544')
 rect(616,248,239,22,'#536372',23)
 rect(259,242,125,20,'#626267',27)
 for(let i of [2,299,542,731,894,961]){
  rect(i,203,41,3,i===299?'#99b6cd':'#dab284',45)
  rect(i+13,206,5,72,'#79624765',28)
 }
 rect(346,302,70,2,'#d15216',17)
 rect(648,292,162,3,'#f07323',18)
 g.shadowBlur=0;g.fillStyle='#11141a';for(let x of [84,288,473,802]){g.save();g.translate(x,180);g.rotate(.3);g.fillRect(0,-20,24,130);g.restore()}
 const t=new T.CanvasTexture(c);t.mapping=T.EquirectangularReflectionMapping;t.colorSpace=T.SRGBColorSpace
 const pm=new T.PMREMGenerator(renderer)
 const rt=pm.fromEquirectangular(t);shell.environment=rt.texture
 pm.dispose();t.dispose()
 return s=>{shell.environmentIntensity=(s.day?6.85:1.04+(s.lamp||0)*1.82+(s.traffic||0)*.34)*(s.brightness??1)**1.8;shell.environmentRotation.y=.39*Math.sin((s.lampZ||0)*.15)}
}
