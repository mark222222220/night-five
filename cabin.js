import {dresser} from './trim.js'
import {sunDirection} from './sun.js'
import * as T from 'three';
import { unzlibSync } from 'three/addons/libs/fflate.module.js';
import model from './cabin-data.js';
import {skins} from './scans3.js';
import {makeHands} from './hands.js';

const {sin,cos,PI,abs,min,max}=Math,D=PI/180,V=(...a)=>new T.Vector3(...a);
function tex(w,h){
 const c=document.createElement('canvas');c.width=w;c.height=h;
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;
 return t;
}
function print(g,s,x,y,size,col='#ff8236',weight='500',font='Arial'){
 g.fillStyle=col;g.font=weight+' '+size+'px '+font;g.textAlign='center';g.textBaseline='middle';g.fillText(s,x,y)
}
// The six engraved keys follow the order of the Blender control strip.
const radioKeys=['BracketLeft','KeyK','BracketRight','KeyL','Minus','Equal'];
function radioPanel(lcd){
 const g=lcd.image.getContext('2d'),mono='Menlo, Courier New, monospace';
 const left=118,width=493;
 let song='',start=0,previous='',textWidth=0,size=0;
 return (s,highlight)=>{
  const aux=!!s.ym,playing=!aux&&s.playing;
  const raw=String(s.track||''),prefix=raw.match(/^(\d+)\s+/);
  const index=Number.isInteger(s.trackIndex)?s.trackIndex+1:Number(prefix?.[1]||1);
  const number=aux?'--':String(index).padStart(2,'0');
  const title=aux?'ЯНДЕКС МУЗЫКА':String(s.trackTitle||raw.slice(prefix?.[0].length||0)||'НОЧНОЙ ЭФИР').trim().toUpperCase();
  const mode=aux?'AUX':(s.radioFx??.67)>0?'FM':'ЧИСТО';
  const status=aux?'ЯНДЕКС':playing?'PLAY':'ПАУЗА';
  const identity=number+' '+title;
  if(song!==identity||s.time<start){
   start=s.time;song=identity;
   g.font='bold 59px '+mono;
   const natural=g.measureText(title).width;
   size=natural<=width*1.17?min(59,Math.floor(59*width/max(1,natural))):57;
   g.font='bold '+size+'px '+mono;
   textWidth=g.measureText(title).width;
  }
  // Keep the number steady. Pause at both ends, then feed the start back in.
  let offset=0;
  const gap=85;
  if(textWidth>width){
   const overflow=textWidth-width,cycle=3.35+(textWidth+gap)/94;
   const phase=(s.time-start)%cycle;
   offset=Math.floor(max(0,min(overflow,(phase-2.05)*94))+max(0,(phase-3.35)*94-overflow));
  }
  const level=Math.round(100*s.volume);
  const step=playing?Math.floor(s.time*9):0;
  const progress=!aux&&s.trackDuration>0?Math.round(width*min(1,max(0,s.trackTime/s.trackDuration||0))):0;
  const stamp=[identity,mode,status,offset,level,highlight,step,progress].join('|');
  if(previous===stamp)return;
  previous=stamp;
  g.fillStyle='#0d0805';g.fillRect(0,0,744,146);
  g.shadowColor='#ff4c0e';g.shadowBlur=5;
  g.save();g.transform(1,0,-.25,1,7,0);print(g,'Pioneer',94,28,34,'#f68b4b','900');g.restore();
  print(g,mode,258,28,32,'#ffb461','bold',mono);
  print(g,status,426,28,31,'#ff8640','bold',mono);
  print(g,aux?'MUSIC':'VOL '+String(level).padStart(2,'0'),632,28,30,highlight?'#ffd090':'#fb8a40','bold',mono);
  g.shadowBlur=0;g.fillStyle='#693618';g.fillRect(20,49,704,2);
  g.fillRect(99,64,2,57);
  g.shadowBlur=6;
  print(g,number,54,93,min(58,126/number.length),'#ffa657','bold',mono);
  g.save();g.beginPath();g.rect(left,53,width,77);g.clip();
  const x=textWidth>width?left+textWidth/2-offset:left+width/2;
  print(g,title,x,93,size,'#ff9b48','bold',mono);
  if(textWidth>width&&offset>textWidth+gap-width)print(g,title,x+textWidth+gap,93,size,'#ff9b48','bold',mono);
  g.restore();g.shadowBlur=0;
  if(!aux){
   g.fillStyle='#492510';g.fillRect(left,130,width,3);
   g.fillStyle='#ed7433';g.fillRect(left,130,progress,3);
  }
  for(let i=0;i<6;i++){
   const height=highlight?level*.42-i*7:playing?2.5+1.6*sin(step*1.19+i)+2.4*abs(sin(i*3.5-step*.79)):1;
   for(let j=0;j<7;j++){
    g.fillStyle=j<height?(j>4?'#ffb757':'#f58030'):'#37200e';
    g.fillRect(634+15*i,124-10*j,12,7);
   }
  }
  lcd.needsUpdate=true;
 };
}
// Physical scans are sampled as linear coefficients. Object colours provide
// the dye. Normal maps remain in their original tangent-space convention.
let upholsteryLoader;
export function primeUpholstery(){return upholstery()}
function upholstery(){
 if(!upholsteryLoader){
  const loader=new T.TextureLoader();
  upholsteryLoader=Promise.all(Object.entries(skins).map(async ([key,url])=>{
   const texture=await loader.loadAsync(url);
   texture.wrapS=texture.wrapT=T.RepeatWrapping;texture.anisotropy=6;
   texture.repeat.setScalar(key==='wood'||key==='veins'?.29:key==='weave'?.69:.39);
   texture.name='Салон · '+key;
   return [key,texture];
  })).then(Object.fromEntries);
 }
 return upholsteryLoader
}
function smoothstep(lo,hi,v){let a=Math.max(0,Math.min(1,(v-lo)/(hi-lo)));return a*a*(3-2*a)}
function cabinMaterial(m,exposure){
 m.onBeforeCompile=shader=>{
  shader.uniforms.portal=exposure;
  shader.vertexShader='varying vec3 vInside;\n'+shader.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvInside=(modelMatrix*vec4(transformed,1.)).xyz;');
  shader.fragmentShader='uniform vec3 portal;varying vec3 vInside;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
    float distanceZ=vInside.z-(portal.y+1.8)*.12+vInside.x*portal.x*.071;
    float wash=exp(-distanceZ*distanceZ*39.)*smoothstep(-9.,-6.,portal.y);
    float shadow=1.-smoothstep(-.59,-.185,vInside.y-.15*abs(vInside.x-.31));
    float rim=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),4.);
    outgoingLight+=vec3(.0011,.0013,.0017)*rim;
    outgoingLight*=mix(1.,.861+wash*1.46,portal.z)*(1.-.59*shadow);
    #include <opaque_fragment>`);
 };
}
async function loadMaterials(mirrors,exposure){
 const coatings=await upholstery(),materials={},loader=new T.TextureLoader();
 const dynamic={mileage:tex(456,120),trip:tex(456,78),lcdMat:tex(744,146),clockMat:tex(420,184),readout:tex(640,54)};
 const readTexture=async url=>{
  const t=await loader.loadAsync('data:image/png;base64,'+url);
  t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;
  return t;
 };
 await Promise.all(Object.entries(model.materials).map(async ([key,d])=>{
  const prop={color:d.color,opacity:d.alpha,transparent:d.alpha<1||key==='Frost'||key==='Sheen',side:d.side};
  if(prop.transparent)prop.depthWrite=false;
  if(d.png)prop.map=await readTexture(d.png);
  if(d.mask){prop.alphaMap=await readTexture(d.mask);prop.alphaTest=.5}
  if(key.startsWith('reflection_'))prop.map=mirrors[key.slice(11)];
  if(dynamic[key])prop.map=dynamic[key];
  if(!d.lit){
   materials[key]=new T.MeshBasicMaterial({...prop,toneMapped:false});return
  }
  prop.roughness=d.rough??.5;prop.metalness=d.metal??0;prop.envMapIntensity=.32;
  const strength={denim:1.55,matte:.62,plastic:.76,leather:1.25,card:.93,saddle:1.15,carpet:2.08,seat:1.62,pad:1.32,rim:1.16,dark:.54}[key];
  const textile=key==='denim'||key==='carpet';
  if(strength){
   prop.normalMap=textile?coatings.weave:coatings.pores;
   prop.normalScale=new T.Vector2(strength*1.15,strength*1.15);
   if(!textile){
    prop.map=coatings.hide;prop.roughnessMap=coatings.rough;
    prop.color=new T.Color(d.color).multiply(new T.Color(1.61,1.63,1.81));
    prop.roughness*=key==='rim'?1.32:key==='leather'?1.34:1.57;
   }
  }
  if(key==='wood'){
   prop.map=coatings.wood;prop.normalMap=coatings.veins;
   prop.color=new T.Color(.108,.047,.022);prop.normalScale=new T.Vector2(.64,.64);
   prop.roughness=.254;prop.envMapIntensity=.58;prop.roughnessMap=coatings.rough;
  }
  if(key==='green'||key==='firEdge'||key==='firInk'){
   prop.normalMap=coatings.weave;prop.normalScale=new T.Vector2(1.79,1.79);
   prop.emissive=key==='green'?0x000601:0x07140b;prop.envMapIntensity=.15;
  }
  if(key==='Enamel'||key==='ShiftPattern'){prop.emissiveMap=prop.map;prop.emissive=0x212121}
  if(key==='rim'||key==='chrome'||key==='edge')prop.envMapIntensity=.46;
  const mat=new T.MeshStandardMaterial(prop);
  if(!prop.transparent)cabinMaterial(mat,exposure);
  if(strength&&!textile){
   const coat=mat.onBeforeCompile;
   mat.customProgramCacheKey=()=> 'grain-pbr';
   mat.onBeforeCompile=shader=>{
    coat(shader);
    const nm=T.ShaderChunk.normal_fragment_maps.replace('mapN.xy *= normalScale;','mapN.xy=(mapN.xy+vec2(.052,.007))*normalScale;');
    shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_maps>',nm)
      .replace('#include <roughnessmap_fragment>',T.ShaderChunk.roughnessmap_fragment.replace('roughnessFactor *= texelRoughness.g;', 'roughnessFactor *= clamp(.617+(texelRoughness.g-.617)*2.4,.39,.85);'))
      .replace('#include <map_fragment>',T.ShaderChunk.map_fragment.replace('diffuseColor *= sampledDiffuseColor;', 'diffuseColor.rgb *= max(vec3(.22),sampledDiffuseColor.rgb*1.61-vec3(.351,.344,.299));'));
   };
  }
  materials[key]=mat;
 }));
 return materials;
}
// Geometry is authored and evaluated by Blender. Only hit volumes are virtual.
function loadRig(scene,materials){
 const raw=atob(model.data),data=new Uint8Array(raw.length);
 for(let i=0;i<raw.length;i++)data[i]=raw.charCodeAt(i);
 const view=unzlibSync(data),buf=view.buffer;let cursor=view.byteOffset;
 function next(Cls,n){
  if(cursor&1)cursor++;
  const a=new Cls(buf,cursor,n);cursor+=a.byteLength;return a
 }
 const nodes={},triggers=[];
 function locate(o,parent,values){
  const tm=new T.Matrix4().fromArray(values);
  tm.decompose(o.position,o.quaternion,o.scale);parent.add(o)
 }
 for(const [key,d] of Object.entries(model.nodes)){
  const part=new T.Group();part.name=key;nodes[key]=part;locate(part,nodes[d.parent]||scene,d.m);
 }
 for(const [part,finish,count,ni,lx,ly,lz,dx,dy,dz] of model.meshes){
  const g=new T.BufferGeometry();
  const positions=next(Uint16Array,count*3),p=new Float32Array(count*3);
  for(let j=0;j<positions.length;j+=3){
   p[j]=positions[j]/65535*dx+lx;p[j+1]=positions[j+1]/65535*dy+ly;p[j+2]=positions[j+2]/65535*dz+lz;
  }
  g.setAttribute('position',new T.BufferAttribute(p,3));
  g.setAttribute('normal',new T.BufferAttribute(next(Int8Array,count*3),3,true));
  const uv=next(Int16Array,count*2),q=new Float32Array(count*2);
  for(let i=0;i<q.length;i++)q[i]=uv[i]/4096;
  g.setAttribute('uv',new T.BufferAttribute(q,2));
  g.setIndex(new T.BufferAttribute(next(Uint16Array,ni),1));
  const m=new T.Mesh(g,materials[finish]);
  if(m.material.isMeshStandardMaterial&&!m.material.transparent){
   m.castShadow=true;m.receiveShadow=true
  }
  m.name=part+' • '+finish;
  nodes[part].add(m);
 }
 for(const t of model.targets){
  const screen=t.node==='consoleFace'&&t.code==='KeyK'&&t.size[0]>.1;
  const button=t.node==='consoleFace'&&radioKeys.includes(t.code)&&t.size[0]<.03;
  // Keep the picking surface flush with the fascia at oblique driver angles.
  const size=screen?[.143,.033,.001]:button?[.0233,.0175,.001]:t.size;
  const o=new T.Mesh(new T.BoxGeometry(...size),materials.black);o.visible=false;
  o.userData.code=screen?'KeyO':t.code;
  locate(o,nodes[t.node],t.m);
  if(button)o.position.z=.021;
  triggers.push(o);
 }
 const fragrance=new T.Mesh(new T.BoxGeometry(.074,.086,.024),materials.black)
 fragrance.userData.code='Digit5';fragrance.position.y=-.102;fragrance.visible=false
 nodes.branch.add(fragrance);triggers.push(fragrance)
 const tmp=[],obstruction=[];
 const stalkSurface=nodes.stalks1.children.filter(o=>o.visible&&o.isMesh);
 function pick(ray){
  tmp.length=0;ray.intersectObjects(triggers,false,tmp);
  const first=tmp[0]?.object;
  if(first===fragrance&&!nodes.branch.visible)return null
  // From the close-up camera the padded washer hit box overlaps the dial.
  // Keep the stalk clickable wherever its actual surface hides the radio.
  if(first?.parent===nodes.stalks1){
   const deck=tmp.find(h=>h.object.parent===nodes.consoleFace&&
     (h.object.userData.code==='KeyO'||radioKeys.includes(h.object.userData.code)));
   if(deck){
    obstruction.length=0;ray.intersectObjects(stalkSurface,false,obstruction);
    if(!obstruction.length||obstruction[0].distance>deck.distance)return deck.object.userData.code;
   }
  }
  return first?.userData.code??null
 }
 return {nodes,pick}
}
export async function makeCabin(scene,mirrors){
 const exposure={value:new T.Vector3()};
 const materials=await loadMaterials(mirrors,exposure);
 const {nodes,pick}=loadRig(scene,materials);
 const {sideGlass,branch,spd,tach,temp,left,right,bright,controls,volume,fogKey,haz,shifter,ignition,rack,wheel}=nodes;
 const {brakeStrip,dial,rimMat,needleMat,amber,defog,hazard}=materials;
 const display=materials.readout.map,lcd=materials.lcdMat.map,clockTex=materials.clockMat.map;
 const drawRadio=radioPanel(lcd);
 const series=(key,n)=>Array.from({length:n},(_,i)=>nodes[key+i]);
 const warn=series('warn',4),win=series('win',4),stalks=series('stalks',2),rockers=series('rockers',2),fans=series('fans',3),littleKeys=series('littleKeys',6);
 const radius=.172;
 const logo=tex(256,256),emblem=new T.Mesh(new T.CircleGeometry(.0218,48),new T.MeshBasicMaterial({map:logo}))
 emblem.position.set(0,-.005,.0355);wheel.add(emblem)
 let brand=-1
 function badge(id){
  if(brand===id)return
  brand=id;emblem.visible=!!id
  const g=logo.image.getContext('2d')
  g.fillStyle='#14171a';g.fillRect(0,0,256,256)
  g.strokeStyle='#cdd4db';g.lineWidth=8
  if(id===2){
   g.beginPath();g.arc(128,128,105,0,Math.PI*2);g.stroke()
   for(let j=0;j<3;j++){
    const a=2*Math.PI*j/3;g.beginPath();g.moveTo(128,128);g.lineTo(128+104*Math.sin(a),128-104*Math.cos(a));g.stroke()
   }
  }else if(id===1){
   g.fillStyle='#741709';g.fillRect(59,38,138,180);g.strokeRect(59,38,138,180)
   g.beginPath();g.moveTo(164,69);g.lineTo(96,105);g.lineTo(164,158);g.lineTo(79,180);g.stroke()
  }
  logo.needsUpdate=true
 }
 const arms=await makeHands(rack,exposure,await upholstery());
 const customize=dresser(materials,arms.materials,branch)
 const light=new T.HemisphereLight(0xbcd6ff,0x583d2b,.5),
 street=new T.DirectionalLight(0xffcc84,1),panel=new T.PointLight(0xff7434,.007,.57,1.45);
 street.position.set(-.38,.56,-.45);panel.position.set(.015,-.257,-.589);scene.add(light,street,panel);
 // Only a cabin-sized shadow frustum is needed. Mirrors and instrument decals
 // are excluded so they never block the direct light at the windshield.
 street.castShadow=true;
 Object.assign(street.shadow.camera,{near:.075,far:28,left:-1.48,right:1.48,top:1.48,bottom:-1.48});
 street.shadow.camera.updateProjectionMatrix();street.shadow.mapSize.set(1024,1024);
 street.shadow.bias=-.000075;street.shadow.normalBias=.00182;
 street.shadow.radius=2.1;
 const amberLight=new T.Color(0xffb976),blueLight=new T.Color(0xc2deff);
 const gravel=new T.Color(0xc4cbe1),reflected=new T.Color(0xe4c4a4);

 street.shadow.autoUpdate=false
 let shadowDay,shadowAt=-10,shadowWheel=-10,shadowLamp=-10
 let odometer=0,lastMileage=0,tripValue=-1,consumption=0;
 let aimedButton=1,lastGear=1,shiftT=0,sx=0,sy=0,dx=0,dy=0,ld='',lclock='',lastVol=null,volT=0,steerV=0;
 const dest=V(),origin=V(),wt=V(),up=V(0,0,1),q=new T.Quaternion(),sq=new T.Quaternion(),rot=new T.Euler();
 const smooth=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
 function update(dt,car,s,options){
  badge([0,1,2,1,0,2,2,1][car.model]||0)
  customize(s,options)
  const time=s.time,lit=!!(car.running||car.starting),power=lit||s.light;
  dt=min(.066,max(0,dt));
  const lamp=max(0,min(1,s.lamp||0));
  const lx=s.lampX??-2.7,lz=s.lampZ??-4.9;
  const active=s.day||lamp>.004;
  const quiet=abs(car.speed)<.12&&abs(car.yawRate)<.012&&abs(shadowWheel-car.steer)<.001&&abs(lamp-shadowLamp)<.02&&shiftT<=0&&s.radioTouch<=0
  street.shadow.needsUpdate=active&&(!quiet||time-shadowAt>.14||time<.15||shadowDay!==s.day)
  shadowDay=s.day
  if(street.shadow.needsUpdate){shadowAt=time;shadowWheel=car.steer;shadowLamp=lamp}
  street.intensity=lamp*(2.482+.75*(1-smooth((lz+4.1)*.4)));
  street.color.lerp(s.cold?blueLight:amberLight,Math.min(1,dt*12));
  street.position.lerp(dest.set(lx,5.2,lz),Math.min(1,dt*21.5));
  exposure.value.set(lx,lz,min(1,lamp*2.18));
  light.color.lerpColors(gravel,reflected,(s.light?.174:0)+.24*lamp*(s.cold?0:1));
  brakeStrip.color.setHex(car.brake>.07?0xb51c0e:0x170404);
  const level=(s.brightness??1)**1.88
  light.intensity=(.778+lamp*.44+(s.light?.06:0))*level
  light.groundColor.setHex(0x7d685e)
  street.intensity*=level
  if(s.day){
   const {x,y,z}=sunDirection,sn=sin(car.yaw),cs=cos(car.yaw)
   street.position.set(cs*x+sn*z,y,cs*z-sn*x).multiplyScalar(5.2)
   street.color.setHex(0xffe6c6)
   street.intensity=2.28*level
   light.color.setHex(0xe4efff)
   light.groundColor.setHex(0xb7c7da)
   light.intensity=2.85*level
  }
  panel.intensity=power?.0098:.00096;
  materials.green.color.setHex(0x255636).multiplyScalar(.47+.56*lamp);
  materials.green.emissive.setHex(0x041206).multiplyScalar(.52+.65*lamp);
  const sh=power?(car.starting?.75:1.14):.46;
  dial.color.setScalar(sh);rimMat.color.setHex(0xffae65).multiplyScalar(sh);needleMat.color.setHex(0xff4f19).multiplyScalar(sh);
  needleMat.color.multiplyScalar(1.03+lamp*.13);
  amber.color.setHex(0xea6927).multiplyScalar(sh);
  spd.rotation.z=-(134+min(1,Math.hypot(car.speed,car.lateral)*3.6/260)*272)*D;
  tach.rotation.z=-(169+min(1,car.rpm/7000)*202)*D;
  const liters=car.running?min(20,(.75+car.rpm*.00019+(car.engineLoad||0)*car.rpm*.0059)*100/max(5,abs(car.speed)*3.6)):0;
  consumption+=(liters-consumption)*(1-Math.exp(-dt*4.3))
  nodes.economy.rotation.z=(-137+94*consumption/20)*D
  odometer+=max(0,(car.distance||0)-max(0,lastMileage));lastMileage=car.distance||0
  materials.mileage.color.setScalar(sh);materials.trip.color.setScalar(sh)
  if(tripValue!==Math.floor(odometer/100)){
   tripValue=Math.floor(odometer/100)
   const count=(key,value,h)=>{
    const tex=materials[key].map,g=tex.image.getContext('2d')
    g.fillStyle='#050403';g.fillRect(0,0,456,120)
    g.shadowColor='#ff5604';g.shadowBlur=6
    print(g,value,228,tex.image.height*.52,h,'#ff883a','bold','Menlo, monospace')
    tex.needsUpdate=true
   }
   count('mileage',String(241586+Math.floor(odometer/1000)),104)
   count('trip',((894+tripValue)/10%1000).toFixed(1).padStart(5,'0'),73)
  }
  temp.rotation.z+=(lit?1.55-temp.rotation.z:2.49-temp.rotation.z)*dt*.077;
  left.visible=!!((s.turn===-1||s.turn===2)&&s.blink||car.starting);
  right.visible=!!((s.turn===1||s.turn===2)&&s.blink||car.starting);
  bright.visible=s.light===2||!!car.starting;
  warn[0].visible=!!car.starting||car.damage>.53;
  warn[1].visible=!!car.starting||car.hand>.1||car.damage>.28;
  warn[2].visible=!!car.starting||!!car.disabled;
  warn[3].visible=!!car.starting||car.damage>.73;
  let gd=car.gear===-1?'R':car.gear===0?'N':String(car.gear);
  let mess=car.disabled?'РЕМОНТ • '+(s.repairKey||'M'):car.damage>.3?'CHECK CONTROL':car.starting?'CHECK':lit?'− 12.5 °C':'';
  let txt=gd+' '+mess+' '+s.clock;
  if(ld!==txt){
   const g=display.image.getContext('2d');g.fillStyle='#080608';g.fillRect(0,0,640,54);g.shadowColor='#ff3f18';g.shadowBlur=6;
   print(g,gd,47,29,39,'#ff8c3a','bold','Menlo, Courier New, monospace');print(g,mess,302,29,31,'#ff7334','bold','Menlo, Courier New, monospace');print(g,s.clock,550,29,37,'#ff8030','bold','Menlo, Courier New, monospace');
   display.needsUpdate=true;ld=txt;
  }
  if(lclock!==s.clock){
   const g=clockTex.image.getContext('2d');g.fillStyle='#0a0808';g.fillRect(0,0,420,184);g.shadowColor='#ff570e';g.shadowBlur=7;
   print(g,s.clock,210,78,99,'#ff762d','bold','Menlo, Courier New, monospace');print(g,'H R   •   M I N',210,149,20,'#e87332');
   clockTex.needsUpdate=true;lclock=s.clock;
  }
  if(lastVol!=null&&lastVol!==s.volume)volT=1.14;
  volT=max(0,volT-dt);
  drawRadio(s,volT>0&&!s.ym);
  lastVol=s.volume;
  const touch=s.radioTouch||0,key=radioKeys.indexOf(s.radioKey);
  if(touch>0&&key>=0)aimedButton=key;
  // Finger contact lasts from .38 to .22 seconds remaining. Compress on
  // contact, hold briefly and return the key as the fingertip lifts.
  const push=smooth(min((.38-touch)/.055,(touch-.22)/.05));
  for(let i=0;i<littleKeys.length;i++){
   const pressed=i===aimedButton?push:0;
   littleKeys[i].position.z=.018-.0032*pressed;
   materials['label_littleKeys'+i].color.setScalar(1+pressed*.86);
  }
  volume.rotation.z=2.5-s.volume*5;
  fans[1].rotation.z=2.14-s.heat*1.395;
  fans[0].rotation.z=fans[2].rotation.z=.87-s.heat*.69;
  defog.color.setHex(s.defrost?0xffcc67:0x8e3e12);fogKey.position.z=s.defrost?.005:.008;
  hazard.color.setHex(s.turn===2&&s.blink?0xff4a16:0x982419);haz.position.z=s.turn===2?.006:.009;
  rockers[0].rotation.x=s.light?-.24:.24;rockers[1].rotation.x=s.light===2?-.25:.25;
  ignition.rotation.z=car.starting?-1.05:car.running?-.58:0;
  stalks[0].rotation.z=abs(s.turn)===1?-s.turn*.12:0;
  stalks[0].rotation.y=s.light===2?-.052:0;
  stalks[1].rotation.z=.035*s.wiper+(s.wipe||0)*.045;
  sideGlass.position.y=-.187-s.window*.446;
  for(let i=0;i<win.length;i++)win[i].rotation.x=(i%2?s.window:s.window-1)*.17;
  // Pendulum integration at ≤ 8.3 ms with gravity, viscous drag and vehicle acceleration.
  const n=max(1,Math.ceil(120*dt)),h=dt/n;
  for(let j=0;j<n;j++){
   dx+=h*((-9.81*sin(sx)-max(-14,min(14,car.ax))*cos(sx))/.126-2.86*dx);
   dy+=h*((-9.81*sin(sy)-max(-14,min(14,car.az))*cos(sy))/.126-3.33*dy);
   sx=min(.9,max(-.9,sx+h*dx));sy=min(.79,max(-.65,sy+h*dy));
  }
  branch.rotation.set(s.studio?0:sy,s.studio?-.345:-.295+sin(time*1.43)*.052+sx*.43,s.studio?0:sx,'ZXY');
  // Use the same fixed-step trajectory for both gloves and the rim.
  rack.position.y=-.288+(car.starting?.00042:car.running?.00008:0)*sin(time*82.4);
  const phi=car.handAngle||0
  wheel.rotation.z=phi
  steerV=abs(car.handRate||0)
  if(car.gear!==lastGear){shiftT=.57;lastGear=car.gear}
  shiftT=max(0,shiftT-dt);
  const shifting=smooth(min(shiftT/.21,(.57-shiftT)/.18)),radio=smooth(min((s.radioTouch||0)/.22,(.6-(s.radioTouch||0))/.22));
  const targetX=car.gear<0?-.24:(Math.ceil(car.gear/2)-2)*.206,targetZ=car.gear<0||car.gear%2?-.17:.17;
  shifter.rotation.z+=(-targetX-shifter.rotation.z)*min(1,dt*13);
  shifter.rotation.x+=(targetZ-shifter.rotation.x)*min(1,dt*13);
  rack.updateMatrix();q.copy(rack.quaternion).invert();
  for(let k=0;k<2;k++){
   const a=arms[k],{hand,sleeve,d}=a;
   const anchor=d*(k?.438:.452);
   // The advancing hand travels farther. Let the returning glove slide
   // along the back of the rim, without snapping it to a new grip.
   const effort=d*phi
   const slide=smooth((effort-.23)/.69)
   const travel=phi*(1.-.36*slide)
   const th=anchor+travel,release=slide*(.092+.125*min(1,steerV*.18))
   hand.position.set(d*(radius+.021*release)*cos(th),d*(radius+.021*release)*sin(th),release*.022);
   hand.rotation.set(0,0,th);
   if(k&&(shifting||radio)){
    const t=smooth((max(shifting,radio)-.13)/.87);
    if(radio>=shifting){
     sq.setFromEuler(rot.set(-.13,-.22,.13));
     const tip=wt.set(.016,.033,-.079).applyQuaternion(sq).applyQuaternion(rack.quaternion);
     dest.copy(littleKeys[aimedButton].position);
     dest.z+=.0048;
     dest.applyQuaternion(controls.quaternion).add(controls.position).sub(tip);
    }else{
     dest.set(0,.151,0).applyQuaternion(shifter.quaternion).add(shifter.position);
     sq.setFromEuler(rot.set(-.44,-.69,.44));
    }
    dest.sub(rack.position).applyQuaternion(q);hand.position.lerp(dest,t);
    hand.position.x+=.067*sin(t*PI);
    hand.position.z+=.089*sin(t*PI);
    hand.quaternion.slerp(sq,t);
   }
   a.update?.(dt,car,s,{release,shifting,radio,th,steerV});
   wt.set(d*.001,-.075,.082).applyQuaternion(hand.quaternion).add(hand.position);
   sleeve.position.copy(wt);
   origin.set(d*.201,-.145,.592).sub(wt);
   sleeve.scale.z=origin.length()/.42;sleeve.quaternion.setFromUnitVectors(up,origin.normalize());
  }
 }
 return {update,pick};
}
