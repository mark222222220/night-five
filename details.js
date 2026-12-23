import {model} from './winter.js'
import * as T from 'three'
import {canvas} from './roads.js'
export function wayfinding(scene,block,solid,road,uniforms){
 const signs=[],markers=[]
 let fixtureMaterial=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,color:0x434a56})
 function fixture(type,x,z,yaw){
  let m=new T.Mesh(model(type),fixtureMaterial);m.position.set(x,0,z);m.rotation.y=-yaw;m.userData.fixture=true
  scene.add(m);markers.push(m);return m
 }
 function board(x,z,yaw,line1,line2){
  let c=canvas(512,234),g=c.getContext('2d')
  g.fillStyle='#184387';g.fillRect(0,0,512,234)
  g.lineWidth=7;g.strokeStyle='#dfebed';g.strokeRect(8,8,496,218)
  g.fillStyle='#f6f4ea';g.textAlign='left';g.textBaseline='middle'
  for(let [i,t] of [line1,line2].entries()){
   g.font='bold 68px Arial';g.fillText(t[0],35,56+i*110)
   g.font='bold 49px Arial';g.fillText(t.slice(1),118,64+i*108,358)
  }
  g.lineWidth=3;g.beginPath();g.moveTo(15,116);g.lineTo(496,116);g.stroke()
  let tex=new T.CanvasTexture(c);tex.colorSpace=T.NoColorSpace;tex.anisotropy=4
  let panel=new T.Mesh(new T.PlaneGeometry(3.15,1.44),new T.MeshBasicMaterial({map:tex}))
  panel.rotation.y=-yaw;panel.position.set(x-Math.sin(yaw)*.159,2.69,z+Math.cos(yaw)*.159);scene.add(panel)
  fixture('Wayfinding',x,z,yaw);solid(x,z,.091,'pole')
  signs.push(panel)
 }
 board(7.85,61,0,'↑ОБЪЕЗДНАЯ','→ПАРКОВКА')
 board(7.64,-33,0,'↑ЛЕС','→СЕВЕРНЫЙ')
 board(16.7,56,Math.PI/2,'↑СЕВЕРНЫЙ','←ПАРКОВКА')
 board(-17,155,1.08,'↑ЖИЛОЙ РАЙОН','←ГАРАЖИ')
 for(let d=229;d<1206;d+=21){
  for(let k of [-1,1]){
   let {x,z,yaw}=road.bypass.at(d,6.36*k)
   if(road.read(x,z)>78)continue
   fixture('Marker',x,z,yaw)
  }
 }
 return (car,s)=>{
  for(let m of markers){
   m.visible=(m.position.x-car.x)**2+(m.position.z-car.z)**2<(s.day?160:99)**2
  }
  fixtureMaterial.color.setScalar((s.day?.873:s.light?.34:.15)*(s.brightness??1))
  for(let m of signs){
   let dx=m.position.x-car.x,dz=m.position.z-car.z,d=Math.hypot(dx,dz)
   m.visible=d<(s.day?160:88)
   let facing=(dx*Math.sin(car.yaw)-dz*Math.cos(car.yaw))/d
   m.material.color.setScalar((s.day?.89:.211+.633*(s.light?1:0)*T.MathUtils.smoothstep(facing,.74,.98))*(s.brightness??1))
   m.material.transparent=true;m.material.opacity=1-T.MathUtils.smoothstep(d,s.day?102:57,s.day?160:88)
  }
 }
}
