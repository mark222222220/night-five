import {model} from './winter.js'
import * as T from 'three'
import {clamp} from './roads.js'
export function bodywork(scene){
 const panels=[],dents=[0,0,0,0,0,0]
 for(let i=0;i<6;i+=2){
  const hood=i===0,side=i===2,geo=model('Panel'+(i/2)).clone()
  const paint=new T.MeshPhongMaterial({color:0x2c3944,specular:0x9fabad,shininess:34,side:T.DoubleSide,vertexColors:true,emissive:0x060a0d})
  let data=geo.attributes.position,base=data.array.slice(),color=new T.BufferAttribute(new Float32Array(data.count*3),3)
  geo.setAttribute('color',color)
  let mesh=new T.Mesh(geo,paint);mesh.frustumCulled=false;scene.add(mesh)
  panels.push((car,force,s)=>{
   paint.color.set(s?.enamel||'#596373').multiplyScalar(.64)
   if(hood)paint.color.lerp(new T.Color(0xc7d5e0),.48*(s?.powder||0))
   if(!force&&dents[i]===car.dent[i]&&dents[i+1]===car.dent[i+1])return
   dents[i]=car.dent[i];dents[i+1]=car.dent[i+1]
   for(let j=0;j<data.count;j++){
    let x=base[3*j]-.335,t=side?(1.82-base[3*j+2])/3.7:hood?(-base[3*j+2]-1.014)/1.38:(base[3*j+2]-1.555)/1.38
    let f=0,br=1,h=0
    if(!side){
     for(let k of [-1,1]){
      let a=dents[i+(k===1?1:0)],d=x-k*.608
      let g=Math.exp(-d*d*8.4),fold=Math.exp(-((t-.75-.23*d)**2)*26)
      f+=a*(.364*g+.065)*t*t*t
      let crease=1-Math.abs(Math.sin(44*t-15*d+Math.cos(x*17)*.65))
      h+=a*(g+.21)*fold*(.218+.046*crease-.043*Math.sin(d*12))
      if(a>.01&&Math.abs(t-.845+.058*Math.cos(x*8))<.012&&g>.7)br=4.1
     }
     data.setXYZ(j,base[3*j],base[3*j+1]+h,base[3*j+2]+(hood?f:-f))
    }else{
     // lower body beneath the door sills
     let a=x<0?dents[2]:dents[3],fold=Math.exp(-((t-.53)**2)*34)
     data.setXYZ(j,.335+x*(1-a*fold*.24),-.91+Math.abs(x)*.19+.036*fold*a,1.82-t*3.7)
    }
    color.setXYZ(j,br,br,br)
   }
   data.needsUpdate=color.needsUpdate=true;geo.computeVertexNormals()
  })
 }
 let first=true
 return (car,s)=>{for(let panel of panels)panel(car,first,s);first=false}
}
