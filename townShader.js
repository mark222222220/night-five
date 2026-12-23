// Photographic substrate. Poly Haven Concrete Wall 006, CC0.
// Charlotte Baglioni and Dario Barresi, https://polyhaven.com/a/concrete_wall_006
import * as T from 'three'
import {images} from './townTextures.js'
import labels,{plates} from './townLabels.js'
import {rooms} from './scans3.js'
import reflections from './reflections.js'
const maps=[...images,labels,rooms,plates,reflections].map(url=>{
 const image=new Image(),t=new T.Texture(image)
 t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4
 image.onload=()=>{t.needsUpdate=true}
 image.src=url
 return t
})
export async function townReady(){await Promise.all(maps.map(m=>m.image.decode()))}
export const townTextures=()=>({townRock:{value:maps[0]},townBump:{value:maps[1]},townLabels:{value:maps[2]},roomsMap:{value:maps[3]},plateMap:{value:maps[4]},probeMap:{value:maps[5]},probeActive:{value:1}})
export const townUniforms=`
 uniform sampler2D townRock,townBump,townLabels,roomsMap,plateMap,probeMap;
 uniform sampler2D snow_02_Diffuse,snow_floor_nor_gl;
 uniform float probeActive;
 vec3 streetscape(vec3 dir,float id,float gloss){
  vec2 tile=vec2(mod(id,4.),3.-floor(id/4.));
  vec2 spherical=vec2(atan(dir.x,dir.z)*.15915494,asin(clamp(dir.y,-.999,.999))*.31830989)+.5;
  vec2 F=clamp(spherical,.007,.993);
  vec3 probe=textureLod(probeMap,(tile+F)*.25,gloss).rgb;
  return probe;
 }
 vec3 townNormal(vec3 n,vec2 st){
  vec3 bump=texture2D(townBump,st).rgb*2.-1.;
  vec3 tangent=abs(n.x)>.65?vec3(0,0,1):vec3(1,0,0);
  vec3 bitangent=abs(n.y)>.65?vec3(0,0,1):vec3(0,1,0);
  return normalize(n+.76*(bump.x*tangent+bump.y*bitangent));
 }
`
export const townShade=`
 if(kind>3.5&&kind<4.5){
   vec3 sub=texture2D(townRock,tc).rgb/vec3(.356,.316,.271);
   vec3 bump=texture2D(townBump,tc).rgb-.5;
   float leak=texture2D(salt,vec2((p.x+p.z)*.068,p.y*.006)).r;
   // Meltwater streaks below seams, granular salt where the wall meets the street.
   vec2 vertical=vec2(p.x+p.z,p.y);
   float trail=texture2D(salt,vertical*vec2(.31,.027)).g;
   float stain=smoothstep(.51,.81,trail*.71+leak*.29);
   float brine=(1.-smoothstep(.06,.68,p.y+.29*leak))*(.15+.48*sub.b);
   base=mix(base*(1.-.19*stain),vec3(.525,.542,.558),.43*brine);
   base*=clamp(mix(vec3(dot(sub,vec3(.26,.58,.16))),sub,.27),.48,1.58)*(.88+.23*leak+.41*bump.y-.12*bump.x);
 } else if(kind>4.5&&kind<5.5){
   float rust=texture2D(townRock,tc).g;
   base=mix(base,vec3(.292,.137,.065),smoothstep(.39,.54,rust)*.48)*(.78+.68*rust);
 } else if(kind>7.5&&kind<9.5){
   vec2 unit=fract(tc*4.);
   vec2 edge=min(unit,1.-unit);
   float seal=smoothstep(.039,.118,min(edge.x,edge.y));
   vec2 view=vec2(E.x*N.z-E.z*N.x,E.y);
   vec2 pane=clamp(unit+.052*view,.035,.965);
   vec2 sampleAt=(floor(tc*4.)+pane)*.25;
   vec3 room=textureGrad(roomsMap,sampleAt,dFdx(tc),dFdy(tc)).rgb;
   float lit=float(kind<8.5);
   float dirt=texture2D(salt,p.xy*.078+p.zy*vec2(.075,0.)).b;
   float sill=(1.-smoothstep(.038,.112+.079*dirt,unit.y))*(1.-.51*seal);
   float clarity=(.66+.34*seal)*(.88+.20*dirt)*(.61+.39*max(.0,dot(N,E)));
   vec3 gain=mix(vec3(.76,.75,.73),col*1.39,.55);
   emissive=lit*room*clarity*gain*1.55;
   emissive+=mix(vec3(.032,.045,.063),vec3(.165,.103,.051),lit)*clarity;
   base=mix(col*(.44+.54*room.g),vec3(.052,.073,.095),lit);
   float rime=pow(1.-seal,2.)*smoothstep(.31,.78,dirt+.14*room.g);
   base+=vec3(.39,.424,.41)*sill+vec3(.155,.184,.21)*rime;
   emissive+=room*vec3(.026,.036,.052)*(1.-lit);
 } else if(kind>13.5&&kind<14.5){
   base*=texture2D(plateMap,tc).rgb;
   emissive=.056*base;
 } else if(kind>11.5&&kind<12.5){
   base*=texture2D(townLabels,tc).rgb;
   emissive=.035*base;
 } else if(kind>6.5&&kind<7.5){
   vec2 snowAt=local.xz*.68+local.yy*vec2(.294,.329);
   float frost=texture2D(snow_02_Diffuse,snowAt).r;
   vec2 micro=texture2D(snow_floor_nor_gl,snowAt*1.2).rg-.5;
   N=normalize(N+vec3(micro.x,.02,micro.y)*.493);
   base*=clamp(.58+.737*frost+micro.x*.15,.713,1.16);
 }
`
