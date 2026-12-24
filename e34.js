import vaz from './vaz.js'
import w140 from './w140.js'
import samara from './samara.js'
import m5 from './m5.js'
import w123 from './w123.js'
import gullwing from './gullwing.js'
import niva from './niva.js'
const fleet=[vaz,w140,samara,m5,w123,gullwing,niva]
import {unzlibSync} from 'three/addons/libs/fflate.module.js'
import * as T from 'three'
import {ornaments} from './trim.js'
import {sunlight} from './sun.js'
import {model} from './e34Mesh.js'
import {maps} from './e34Maps.js'
// BMW E34 [stance style], Myedsu / BBS LM, Lexyc16 — CC BY 4.0.
// Geometry, mounts, material response and lighting adapted for Night Five.
// Credits are in the pause menu and Модель BMW.md in both archives.

// Triangles come from the evaluated objects saved in e34.blend. Keep four
// copies of the rolling assembly on one vertex buffer and one index buffer.
function read([count,b64],packed=false){
 const s=atob(b64),bytes=new Uint8Array(s.length)
 for(let i=0;i<bytes.length;i++)bytes[i]=s.charCodeAt(i)
 const a=packed?unzlibSync(bytes).slice():bytes,d=new DataView(a.buffer)
 const p=new Float32Array(count*3),n=new Int8Array(count*3),t=new Uint8Array(count*4),uv=new Uint16Array(count*2)
 for(let i=0,o=0;i<count;i++,o+=17){
  for(let j=0;j<3;j++){p[i*3+j]=d.getInt16(o+2*j,true)*.0001;n[i*3+j]=d.getInt8(o+6+j)}
  for(let j=0;j<4;j++)t[i*4+j]=a[o+9+j]
  if(a[o+9]===179&&a[o+10]===173&&a[o+11]===162&&a[o+12]===0)t[4*i+3]=27
  uv[i*2]=d.getUint16(o+13,true);uv[i*2+1]=d.getUint16(o+15,true)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.BufferAttribute(p,3))
 g.setAttribute('normal',new T.BufferAttribute(n,3,true))
 g.setAttribute('pigment',new T.BufferAttribute(t,4))
 g.setAttribute('uv',new T.BufferAttribute(uv,2,true))
 g.setIndex(new T.BufferAttribute(new (count>65535?Uint32Array:Uint16Array)(a.buffer.slice(count*17)),1))
 return g
}
function decals(number){
 const c=document.createElement('canvas');c.width=1024;c.height=512
 const g=c.getContext('2d')
 g.fillStyle='#eeeedd';g.fillRect(0,0,1024,228)
 g.fillStyle='#0c1012';g.strokeStyle=g.fillStyle
 g.lineWidth=7;g.beginPath();g.roundRect(7,7,1010,214,13);g.stroke()
 g.fillRect(772,7,6,214)
 g.textAlign='center'
 function label(text,x,y,w,h){
  g.save();g.translate(x,y);g.font='bold 100px Arial';g.scale(w/g.measureText(text).width,h/70);g.fillText(text,0,0);g.restore()
 }
 label('К',106,188,86,118)
 for(const [i,t] of [...number].entries())label(t,237+i*116,188,111,155)
 label('Е',570,188,90,118);label('А',683,188,100,118)
 label('82',893,126,150,102);label('RUS',846,191,96,39)
 for(const [i,t] of ['#fffeef','#194287','#d51d1e'].entries()){g.fillStyle=t;g.fillRect(909,148+i*14,71,14)}
 g.lineWidth=2;g.strokeRect(909,148,71,42)
 g.translate(134,375);g.fillStyle='#090c0f';g.fillRect(-134,-134,268,268)
 for(let i=0;i<4;i++){g.beginPath();g.moveTo(0,0);g.arc(0,0,88,i*Math.PI/2,(i+1)*Math.PI/2);g.closePath();g.lineWidth=2;g.strokeStyle='#ddd';g.stroke();g.fillStyle=i%2?'#f5f4ed':'#1481d9';g.fill()}
 g.fillStyle='#fff'
 for(let i=0;i<3;i++){g.save();g.rotate((i-1)*.719);label('BMW'[i],0,-94,32,27);g.restore()}
 const tex=new T.CanvasTexture(c);tex.anisotropy=4;return tex
}
const vertexShader=`
 attribute vec4 pigment;
 uniform vec3 dentL,dentR;
 varying vec3 p,N,local,base;
 varying vec2 tc;
 varying float kind,bruise;
 void main(){
  vec3 q=position;local=q;tc=uv;kind=pigment.a;base=pigment.rgb/255.;
  vec3 n=normal;bruise=0.;
  #ifndef WHEEL
   vec3 damage=mix(dentL,dentR,smoothstep(-.45,.45,q.x));
   float rear=smoothstep(.86,2.4,q.z)*damage.z;
   float front=smoothstep(.86,2.24,-q.z)*damage.x;
   float side=damage.y*(1.-smoothstep(.51,1.32,abs(q.z)))*smoothstep(.35,.8,abs(q.x));
   bruise=(rear+front+side)*(1.-smoothstep(.78,1.26,q.y));
   float fold=sin(q.x*25.+q.y*11.)*sin(q.z*23.+q.x*3.);
   q.z+=.467*(front-rear)+.044*bruise*fold;
   q.x-=q.x*(.288*side+bruise*(.032-.05*fold));
   q.y+=bruise*(.068+fold*.076);
   n+=bruise*vec3(fold,.1-fold,fold*.6);
  #endif
  vec4 w=modelMatrix*vec4(q,1.);
  p=w.xyz;N=mat3(modelMatrix)*n;
  gl_Position=projectionMatrix*viewMatrix*w;
 }`
const fragmentShader=sunlight+`
 uniform sampler2D livery,surfaceMap,salt,probeMap,marks,prisms,badge,airFreshener,headNormal,rimLabel;
 uniform vec4 lamps[12],signals,run;
 uniform vec3 enamelColor;uniform float powderLevel,roadSnow;
 uniform vec3 beamPower;
 uniform float pane,country,live,aroma,seriesId;
 uniform samplerCube street;
 uniform vec3 facePos[6];
 varying vec3 p,N,local,base;
 varying vec2 tc;
 varying float kind,bruise;
 float sat(float a){return clamp(a,0.,1.);}
 vec3 surroundings(vec3 r,float gloss){
  if(live>.5){
   vec3 mag=abs(r);
   int f=mag.x>max(mag.y,mag.z)?(r.x>0.?0:1):mag.y>mag.z?(r.y>0.?2:3):(r.z>0.?4:5);
   vec3 shift=p-facePos[f];
   float dist=clamp(13.+r.y*8.,6.,22.);
   if(r.y<-.073)dist=min(dist,max(.34,-p.y/r.y));
   // Fade box projection close to cube seams. This prevents a jump
   // between captures taken at slightly different positions.
   float major=max(mag.x,max(mag.y,mag.z));
   float second=min(max(mag.x,mag.y),min(max(mag.x,mag.z),max(mag.y,mag.z)));
   float weight=smoothstep(.0,.26,major-second);
   vec3 ray=normalize(r*dist+shift*weight*min(1.,3.2/max(.1,length(shift))));
   vec3 real=textureLod(street,ray,gloss).rgb;
   vec3 env=max(real-.012,0.);
   float l=max(env.r,env.b);
   if(dayMode>.5)return real*.905;
   return env*(.95+.58*smoothstep(.48,.99,l))/(1.+.26*l*l);
  }
  vec2 uv=clamp(vec2(atan(r.x,r.z)*.15915494,asin(clamp(r.y,-.999,.999))*.31830989)+.5,.008,.992);
  vec3 city=textureLod(probeMap,(vec2(2.,3.)+uv)*.25,gloss).rgb;
  vec3 trees=textureLod(probeMap,(vec2(1.,1.)+uv)*.25,gloss).rgb;
  vec3 field=mix(city,trees,country);
  float distanceToEdge=min(uv.x,1.-uv.x);
  if(distanceToEdge<.03){
   vec2 rev=vec2(1.-uv.x,uv.y);
   vec3 other=mix(textureLod(probeMap,(vec2(2.,3.)+rev)*.25,gloss).rgb,
       textureLod(probeMap,(vec2(1.,1.)+rev)*.25,gloss).rgb,country);
   field=mix(field,other,.5*(1.-smoothstep(.008,.03,distanceToEdge)));
  }
  if(dayMode>.5){
    float up=smoothstep(-.04,.04,r.y);
    vec3 fill=mix(vec3(.712,.773,.854),mix(vec3(.83,.886,.934),vec3(.356,.578,.805),smoothstep(.03,.9,r.y)),up);
    return mix(field*1.47,fill,smoothstep(.04,.31,abs(r.y))*.81+.18);
  }
  return field;
 }
 void main(){
  int m=int(kind+.5);
  if((m==26&&aroma>.5)||(m==27&&aroma>4.5))discard;
  if(m==27)m=0;
  vec3 V=normalize(cameraPosition-p);
  vec3 n=normalize(N);if(dot(n,V)<0.)n=-n;
  vec2 mapUV=local.xz+local.y*vec2(.31,1.08);
  vec3 a=texture2D(salt,mapUV*.82).rgb;
  vec3 b=texture2D(salt,mapUV*.16).rgb;
  vec3 fine=texture2D(salt,mapUV*2.7).rgb;
  bool glass=m==3||m==13;
  if(m==4||m==5){
    vec2 groove=texture2D(headNormal,tc).xy*2.-1.;
    n=normalize(n+vec3(groove.x,groove.y,.0)*.112);
  }
  bool lens=(m>=4&&m<=10)||m==18||m==20;
  bool metal=m==2||m==19;
  bool body=m==1||m==28;
  float crystals=0.;
  // The Niva has hand-painted wear maps, tangent normals and roughness.
  // Recover the tangent frame from the actual UV chart, even on mirrored parts.
  bool mapped=seriesId==7. && m!=11 && m!=15;
  vec3 tint=vec3(1.);
  float rough=.35;
  if(mapped){
   tint=texture2D(livery,tc).rgb;
   vec3 surf=texture2D(surfaceMap,tc).rgb;
   rough=surf.b;
   vec3 s=cross(dFdy(p),n),t=cross(n,dFdx(p));
   vec2 dx=dFdx(tc),dy=dFdy(tc);
   vec3 u=s*dx.x+t*dy.x,v=s*dx.y+t*dy.y;
   float inv=inversesqrt(max(1.e-12,max(dot(u,u),dot(v,v))));
   n=normalize(n+(u*(2.*surf.x-1.)+v*(2.*surf.y-1.))*inv*.85);
  }
  if(body||glass){
    float wide=1.-smoothstep(.57,.74,abs(local.x));
    float flatness=smoothstep(.8,.997,n.y);
    float accumulation=.29*b.g+.41*a.r+.3*fine.b;
    float top=smoothstep(1.307,1.384,local.y);
    float rear=smoothstep(1.65,1.81,local.z);
    float hood=smoothstep(.723,.8,local.y)*(1.-smoothstep(-1.5,-.88,local.z));
    float lip=(1.-smoothstep(.016,.09,abs(abs(local.z-.415)-1.29)));
    float frame=1.-smoothstep(.013,.109,abs(abs(local.x)-.629));
    float frost=flatness*(.58*top+.39*rear+.157*hood)+.27*lip+.12*frame;
    if(glass){
     if(m==13&&local.y>1.342-pane*.49)discard;
     frost=.35*(1.-smoothstep(.83,.963,local.y))+.14*frame+.13*top;
    }
    crystals=smoothstep(.715,1.247,accumulation+frost*.638)*(.69+.19*fine.g)*smoothstep(.69,.78,local.y);
    // Disturb only the clear coat. The broader lobe still follows the metal underneath.
    n=normalize(n+(a-.5)*(.006+.182*crystals));
    // Cohesive wind-scoured powder on the roof, broken crust at the seals.
    float coatMask=smoothstep(.03,.34,powderLevel);
    float patches=.49*a.r+.31*b.b+.2*fine.g;
    float ledges=flatness*smoothstep(.65,.91,local.y);
    float glaze=smoothstep(.81,1.08,patches+powderLevel*.57+frost*.38);
    crystals=coatMask*max(crystals*powderLevel,glaze*(glass?.53:ledges)*.95);
    if(body){
      float arch=length(vec2(abs(local.z)-1.37,local.y-.32));
      float crust=1.-smoothstep(.335,.47,arch);
      float side=1.-smoothstep(.21,.62,local.y);
      float runnel=texture2D(salt,vec2(local.x*1.52+local.z*1.8,local.y*.38)).r;
      float packedSnow=smoothstep(.74,1.13,patches+.16*runnel+roadSnow*(.95*crust+.69*side));
      crystals=max(crystals,packedSnow*smoothstep(.04,.31,roadSnow));
    }
    n=normalize(n+(vec3(fine.x,fine.z,fine.y)-.5)*.24*crystals);
  } else if(m==14)crystals=.86*powderLevel;
  float wet=metal?.91:(glass||body||lens||m==17||m==12)?.86:.128;
  wet*=1.-crystals;
  float grazing=pow(1.-sat(dot(n,V)),3.);
  vec3 refl=reflect(-V,n);
  vec3 shine=surroundings(refl,m==2?.72:glass?.53:body?1.13:2.31);
  float fresnel=.048+.952*pow(1.-sat(dot(n,V)),4.8);
  float facing=sat(dot(n,V));
  vec3 lights=vec3(.246,.293,.375)*(.86+.24*n.y);
  vec3 spec=vec3(0.),coat=vec3(0.);
  vec3 flakeTint=mix(enamelColor,vec3(1.),.24);
  for(int i=0;i<8;i++){
   vec4 lamp=lamps[i];
   vec3 toLamp=lamp.xyz-p;
   float d=max(.4,dot(toLamp,toLamp));
   vec3 dir=toLamp*inversesqrt(d);
   float lum=abs(lamp.w)*pow(sat(1.-d/760.),2.)*65./(28.+d);
   vec3 hue=lamp.w<0.?vec3(.64,.82,1.):vec3(1.,.693,.396);
   float cosine=sat(dot(n,dir));
   lights+=hue*lum*(.14+.873*cosine);
   float g=max(.0,dot(refl,dir));
   // The long sodium tubes produce a streak and a concentrated hot core.
   vec3 tangent=normalize(vec3(dir.z,.0002,-dir.x));
   vec3 delta=refl-dir;
   float spread=1.-g-.411*pow(abs(dot(delta,tangent)),2.);
   float glint=1./(1.+max(.0,spread)*1720.);
   float point=1./(1.+(1.-g)*(body?490.:230.));
   coat+=sqrt(lum)*hue*(3.52*glint*glint+.574*pow(g,183.)+.097*pow(g,16.))*(.21+.79*sqrt(cosine));
   spec+=hue*sqrt(lum)*(.165*pow(g,14.)+2.6*point*point+.56*pow(g,72.))*(.2+.8*sqrt(cosine));
  }
  if(dayMode>.5){
   float vis=sunVisibility(p,n);
   float diff=max(0.,dot(n,solar));
   vec3 warmth=vec3(1.,.858,.706);
   lights=vec3(.749,.826,.945)*(.931+.128*n.y)+warmth*diff*vis*.752;
   float sharp=max(0.,dot(solar,refl));
   coat=warmth*vis*(1.67*pow(sharp,788.)+.237*pow(sharp,49.));
   spec=warmth*vis*(.675*pow(sharp,141.)+.23*pow(sharp,12.));
  }
  float grit=(fine.b-.5)*.084+(a.r-.5)*.032;
  vec3 paint=body?enamelColor:base;
  if(body)paint*=.64+grit*.74;
  if(mapped&&!lens&&!glass&&!body)paint=tint;
  if(m==11)paint=texture2D(marks,vec2(tc.x,.555+tc.y*.444)).rgb;
  if(m==12)paint=texture2D(badge,tc).rgb;
  if(m==23)paint=texture2D(rimLabel,tc).rgb;
  if(m==26)paint=texture2D(airFreshener,tc).rgb;
  if(m==6||m==10){
   vec3 facets=texture2D(prisms,tc).rgb;
   paint=mix(paint,m==10?vec3(dot(facets,vec3(.31,.49,.20))):facets,.42);
  }
  if(m==24)wet=.36;
  if(m==25){
    float radius=length(local.yz);
    paint*=.56+.075*sin(radius*1653.);
    wet=.386;
  }
  if(m==16){
    float ang=atan(local.y,local.z);
    float radius=length(local.yz);
    float ridge=1.-smoothstep(.078,.112,abs(local.x));
    float mould=sin(radius*1276.)*.07+.06*cos(ang*219.)*smoothstep(.265,.302,radius);
    float frost=smoothstep(.57,.823,.63*fine.r+.37*a.r);
    paint=paint*(.64+mould)+vec3(.441,.493,.564)*frost*(.15+.81*ridge);
    wet=.048+ridge*.039;
  }
  #ifndef WHEEL
   float saltSpray=(1.-smoothstep(.184,.526,local.y))*(.2+.48*a.r+.48*b.r+.13*grit);
   if(m==0||body)paint+=vec3(.13,.129,.124)*saltSpray;
  #endif
  paint=mix(paint,vec3(.831,.89,.953)+grit,crystals);
  float exposed=1.;
  #ifndef WHEEL
   exposed=.51+.49*smoothstep(.048,.631,local.y);
  #endif
  vec3 col=paint*lights*exposed;
  col+=wet*(spec+shine*(.4+1.23*grazing));
  if(body){
    // Metallic base, broad flake response and a sharper dielectric coat.
    float dirty=(1.-smoothstep(.19,.62,local.y))*(.29+.48*b.r+.22*fine.g);
    vec3 pigmentCoat=mix(enamelColor*.57,enamelColor*enamelColor,.56);
    if(m==28)pigmentCoat=mix(pigmentCoat,vec3(.14,.145,.16),.52);
    vec3 primer=lights*pigmentCoat*(.99+grit*.84)*exposed;
    vec3 fleck=spec*flakeTint*(.21+.09*fine.g);
    vec3 clear=shine*(.208+.67*sqrt(fresnel))*mix(vec3(.71,.81,1.),vec3(1.),fresnel)+coat*(.47+fresnel);
    vec3 enamel=primer+fleck+clear;
    vec3 splash=(lights*vec3(.226,.23,.234)+.09*shine)*exposed;
    enamel=mix(enamel,splash,dirty*.57);
    if(mapped){
      float clean=smoothstep(.01,.20,tint.g-tint.b);
      vec3 weathered=lights*tint*.72+shine*.07;
      enamel=mix(weathered,enamel*(.68+.46*tint.g),.48+.52*clean);
      enamel*=1.-.19*rough;
    }
    // Reduce blue sky fill along the sill and in the wheel arch recess.
    float falloff=smoothstep(.11,.88,local.y);
    col=mix(enamel*(.74+.26*falloff),col,crystals);
  }
  if(metal){
    float brushed=m==19?.55:.15;
    vec3 alloy=lights*paint*(.1+brushed*.58);
    col=alloy+shine*(1.19-brushed)+coat*.88+.21*spec;
    #ifdef WHEEL
     // A turned rim picks up strips of sky and dark contact shadows.
     float band=.5+.5*refl.y;
     col*=.70+.30*band;
     col+=vec3(.086,.098,.107)*pow(band,5.);
     col*=.76+.24*smoothstep(.12,.48,p.y);
    #endif
    if(mapped)col=mix(col,lights*tint,.68*rough);
    #ifdef WHEEL
     float recessed=smoothstep(.027,.109,abs(local.x));
     col*=mix(.48,1.,recessed)*smoothstep(.0,.13,p.y);
    #endif
  }
  #ifdef WHEEL
   if(m==2||m==19)col=col/(.95+.42*max(col,vec3(0.)));
  #endif
  if(m==25)col*=.72;
  if(m==16)col*=mix(.58,1.,smoothstep(.0,.123,p.y));
  if(m==17)col=shine+spec;
  if(m==15)col*=.49;
  if(m==21)col+=vec3(.66,.219,.05)*run.w;
  float alpha=1.;
  if(glass){
    float rear=step(1.055,local.z);
    float wire=1.-smoothstep(.0008,.0016+.55*fwidth(local.y),abs(fract(local.y*28.)-.5)/28.);
    wire*=rear*(1.-smoothstep(.55,.65,abs(local.x)))*.21;
    float rim=1.-smoothstep(.001,.036,abs(abs(local.x)-.623));
    float dew=smoothstep(.635,.87,.4*a.g+.6*fine.r)*(.06+.13*rim);
    col=vec3(.014,.028,.032)+shine*(.49+.87*sqrt(fresnel))+coat*.54;
    col=mix(col,paint*lights,crystals)+wire*vec3(.247,.147,.089)+dew*lights;
    alpha=sat(.54+.42*sqrt(fresnel)+.38*length(coat)+crystals+dew);
  }
  if(m==29){
   vec2 emblem=(tc-.5)*2.;
   float r=length(emblem);
   if(r>1.02)discard;
   vec2 uv=vec2(134.+emblem.x*132.,137.+emblem.y*132.)/vec2(1024.,512.);
   vec3 roundel=texture2D(marks,uv).rgb;
   col=mix(roundel*(.36+.72*lights)+shine*.12,shine+.34,smoothstep(.86,.95,r));
  }
  if(m>=30&&m<=32)col=base*(lights+.36)+shine*.13;
  if(m==11&&local.z>0.)col+=paint*vec3(.57,.46,.32)*run.x*smoothstep(.61,.74,local.y);
  if(m==12||m==11||m==23)col+=paint*.237;
  if(m==24)col+=coat*.41;
  if(m==22){
    // Separate the upper white optic, amber bulbs, reflector and twin
    // red cells on each side of the boot. Retain the source atlas UVs.
    float x=abs(local.x),y=local.y;
    float outer=smoothstep(.601,.617,x);
    float upper=smoothstep(.739,.745,y);
    float edge=upper*smoothstep(.799,.81,y)*outer;
    float white=(1.-outer)*upper*(1.-smoothstep(.457,.471,x));
    float red=(1.-edge)*(1.-white);
    float turn=local.x<0.?signals.x:signals.y;
    vec3 grooves=texture2D(prisms,tc).rgb;
    float row=mix(.704,.774,upper);
    float beamX=mix(.531,.675,outer);
    float spot=exp(-pow(abs(y-row)*24.,2.)-pow(abs(x-beamX)*11.,2.));
    float diffr=.71+.27*grooves.r+.046*sin(y*631.)+.048*cos(x*429.);
    vec3 backing=grooves*mix(vec3(.89,.165,.118),vec3(.75,.82,.87),max(edge,white));
    backing=mix(backing,vec3(.52,.555,.585)*(.55+.4*grooves.r+.05*sin(y*958.)),white);
    col=backing*(lights*.56+.12)+shine*.29+.27*spec;
    float tail=run.x*(.171+.18*outer)*(1.-.81*upper*outer);
    col+=.048*vec3(1.,.51,.49)*pow(max(0.,1.-abs(y-.746)*118.),2.);
    float stop=run.y*outer*(.68+1.24*spot);
    col+=red*(vec3(1.,.04,.008)*(tail*(.53+1.22*spot)+stop)+vec3(.53,.19,.04)*spot*stop)*diffr;
    col+=diffr*(edge*turn*vec3(1.,.41,.006)*1.58+white*vec3(1.,.91,.73)*run.z);
  }
  if(lens){
   vec2 l=tc-.5;
   float filaments=.86+.077*cos(l.y*90.)+.05*sin(l.x*195.)+.09*cos(l.x*157.)*sin(l.y*74.);
   float hot=exp(-dot(l,l)*12.);
   float beam=local.x<0.?beamPower.x:beamPower.y;
   float turn=local.x<0.?signals.x:signals.y;
   vec3 radiant=vec3(0.);
   if(m==6||(m==10&&local.z<0.)){
     float q=local.x+local.z;
     filaments+=.17*cos(local.y*553.)+.19*cos(q*917.)+.11*sin(local.y*1398.+q*145.);
     col+=paint*(.118+.213*abs(n.y));
   }
   if(m==4||m==5){
    l=vec2((abs(local.x)-(m==5?.407:.582))/.142,(local.y-.597)/.141);
    float radial=length(l);
    hot=exp(-dot(l,l)*13.);
    filaments+=.17*cos(radial*42.)+.10*cos(l.x*86.);
    float on=beam*(m==5?beamPower.z:1.);
    float peripheral=smoothstep(.34,.48,radial);
    float core=exp(-dot(l,l)*39.);
    float glassRings=.24*pow(.5+.5*cos(radial*62.),2.)+.07*sin(l.x*198.);
    col*=.52+.22*l.y+glassRings;
    col+=.076*pow(abs(sin(atan(l.x,l.y)*12.)),5.)+.13*smoothstep(.29,.32,radial);
    radiant=vec3(1.,.846,.594)*on*(.81+1.72*hot+.81*core+glassRings)*(1.-.67*peripheral);
    if(beam<.5&&run.x>.2)col*=.29;
   } else if(m==10&&local.z<0.){
    radiant=vec3(1.,.876,.674)*beam*(.71+1.39*hot+.083*sin(local.x*177.));
   } else if(m==6||m==7){
    radiant=vec3(1.,.392,.026)*turn*(.98+1.4*hot);
   } else if(m==10&&local.z>0.)radiant=vec3(1.,.873,.665)*run.z*(.81+1.2*hot);
   else if(m==8||m==9||m==18||m==20){
    float tail=run.x*(m==18?.213:m==20?0.:.462);
    float stop=run.y*(m==9||m==20?1.:m==8?.33:.08);
    radiant=vec3(1.,.052,.008)*(tail+stop)*(.68+.97*hot);
    radiant+=vec3(1.,.336,.058)*stop*hot;
   }
   if(local.z>0.){
    vec2 grid=vec2(local.x*272.,local.y*426.);
    float grooves=sin(grid.y)*.083+.132*sin(grid.x)*cos(grid.y*1.74);
    float facets=.79+.23*hot+grooves+.046*cos(grid.y*.42);
    float gasket=smoothstep(0.,.079,.5-max(abs(l.x),abs(l.y)));
    float rim=1.-gasket;
    col=col*(.66-.18*rim)+shine*(.27+.11*rim);
    radiant*=facets*(1.-.42*rim);
    radiant+=hot*hot*radiant*vec3(.44,.62,.34);
    col+=vec3(.93,.65,.49)*pow(max(0.,1.-abs(l.y-.387)*15.),3.)*.085;
   }
   if(m==10&&local.z<0.){
    float x=abs(local.x),y=local.y;
    if(seriesId==4.){
     float d=min(length(vec2((x-.531)*.93,y-.696)),length(vec2((x-.669)*.83,y-.704)));
     float ring=1.-smoothstep(.002,.011,abs(d-.047));
     float eyebrow=1.-smoothstep(.002,.011,abs(y-.751-.019*(x-.54)));
     float lensEdge=1.-smoothstep(.046,.068,d);
     col=col*(.098+.107*lensEdge)+vec3(.775,.827,.898)*(ring*.86+eyebrow*.77)+shine*.145;
     radiant=vec3(.89,.94,1.)*beam*(.06+.31*lensEdge+ring*1.74+eyebrow+.66*exp(-d*d*2800.));
    }else if(seriesId>0.){
     float x0=seriesId==7.?.586:seriesId==2.?.596:seriesId==3.?.52:.608;
     float y0=seriesId==7.?.772:seriesId==2.?.69:seriesId==3.?.574:.669;
     float d=distance(vec2(x,y),vec2(x0,y0));
     float reflectors=.69+.13*cos(d*147.)+.094*sin(x*573.);
     col=col*reflectors*.81+shine*.091;
     radiant*=.64+exp(-d*d*122.);
    }
   }
   if(seriesId==4.&&local.z>0.&&m==18){radiant*=.21;col*=.44;}
   if(seriesId==4.&&local.z>0.&&(m==8||m==9)){
    float band=fract((local.y-abs(local.x)*.04)*23.);
    float led=1.-smoothstep(.08,.27,abs(band-.5));
    col=col*vec3(.88,.45,.45)+vec3(.24,.014,.003)*led;
    radiant*=.43+.96*led;
   }
   col=(col*.82+radiant)*filaments;
  }
  if(bruise>.023){
   float scratch=smoothstep(.51,.89,a.r*.68+.41*b.g+grit);
   col=mix(col,lights*vec3(.6,.525,.477),sat(bruise*4.)*scratch);
  }
  gl_FragColor=vec4(cameraGrade(col),alpha);
 }`
export function makeE34(scene,worldU){
 const root=new T.Group(),suspension=new T.Group()
 root.name='BMW • 525i';root.visible=false;scene.add(root);root.add(suspension)
 let u=worldU
 if(!u)scene.traverse(o=>{if(o.material?.uniforms?.probeMap)u=o.material.uniforms})
 const pending=[]
 const plates=[decals("525"),decals("001"),decals("500"),decals("009"),decals("005"),decals("123"),decals("300"),decals("212")]
 const uniforms={
  ...Object.fromEntries(['dayMode','solar','brightness','sunMap','sunProject','lampDepth'].map(k=>[k,u[k]])),
  ...Object.fromEntries(['prisms','badge','airFreshener','headNormal','rimLabel'].map((name,i)=>{
    const tex=new T.Texture()
    const img=new Image();img.src=maps[i]
    pending.push(img.decode().then(()=>{tex.image=img;tex.needsUpdate=true}))
    tex.anisotropy=4
    return [name,{value:tex}]
  })),
  enamelColor:{value:new T.Color()},powderLevel:{value:0},roadSnow:{value:0},
  seriesId:{value:0},livery:{value:null},surfaceMap:{value:null},aroma:{value:0},street:{value:null},live:{value:0},facePos:{value:Array.from({length:6},()=>new T.Vector3())},
  salt:u?.salt??{value:null},probeMap:u?.probeMap??{value:null},
  lamps:u?.lamps??{value:Array.from({length:12},()=>new T.Vector4())},
  beamPower:{value:new T.Vector3()},signals:{value:new T.Vector4()},run:{value:new T.Vector4()},
  drivetrain:{value:new T.Vector4()},marks:{value:plates[0]},pane:{value:0},country:{value:0},dentL:{value:new T.Vector3()},dentR:{value:new T.Vector3()}
 }
 const glow=new T.Group();suspension.add(glow)
 optics(glow,uniforms)
 const geometry=model.map(part=>read(part)),bodies=[],shapes=[geometry]
 const sizes=[[.745,1.346,1.414,.32,1,1],[.678,1.212,1.212,.302,.96,.926],[.8,1.52,1.52,.349,1.043,1.13],
 [.699,1.23,1.23,.295,.927,.877],[.814,1.484,1.484,.344,1.062,1.052],
 [.72,1.4,1.4,.325,1,1.015],[.703,1.207,1.207,.343,.906,.963],[.738,1.1,1.1,.353,.94,.81]]
 let loaded=-1
 const wheels=[],brakes=[]
 for(let i=0;i<4;i++){
  const mat=new T.ShaderMaterial({vertexShader,fragmentShader,uniforms,defines:i>=2?{WHEEL:1}:{},
   side:T.DoubleSide,transparent:i===1,depthWrite:i!==1,forceSinglePass:true})
  for(let j=0;j<(i>=2?4:1);j++){
   const m=new T.Mesh(geometry[i],mat);m.layers.enable(2)
   if(i>=2){root.add(m);(i===2?wheels:brakes).push(m);m.scale.x=j%2?1:-1}
   else {bodies.push(m);suspension.add(m)}
  }
 }
 const shade=new T.Mesh(new T.PlaneGeometry(3.2,6.1),new T.ShaderMaterial({
  transparent:true,depthWrite:false,vertexShader:`varying vec2 q;
   void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 q;
   void main(){
    vec2 d=abs(q);
    float t=1.-smoothstep(.067,.321,length((d-vec2(.748,1.38))*vec2(1.235,.89)));
    float a=1.-smoothstep(.01,.71,length(max(vec2(.0),d-vec2(.49,1.799))));
    gl_FragColor=vec4(.008,.012,.02,max(a*.83,t*.939));
   }`}))
 shade.position.set(0,.038,.044);shade.rotation.x=-Math.PI*.5;shade.renderOrder=-2;root.add(shade)
 const pendant=new T.Group()
 pendant.position.set(0,1.281,-.211)
 suspension.add(pendant)
 const scent=ornaments(pendant,true)
 function update(dt,car,s,visible,options){
  root.visible=!!visible
  if(!visible)return
  const id=s.carView||0
  const [track,front,rear,radius,width,length]=sizes[id]
  if(loaded!==id){
    const assets=shapes[id]??=fleet[id-1].map(part=>read(part,true))
    bodies.forEach((m,i)=>m.geometry=assets[i])
    wheels.forEach(m=>m.geometry=assets[2])
    brakes.forEach(m=>m.visible=id===0)
    glow.scale.set(width,[1,.93,1,.928,1.05,.993,.86,1.08][id],length)
    glow.position.z=[0,.121,-.045,0,.135,.115,.235,.026][id]
    shade.scale.set(width,length,1)
    uniforms.seriesId.value=id;uniforms.marks.value=plates[id];loaded=id
  }
  uniforms.enamelColor.value.set(s.enamel||'#596373').convertLinearToSRGB()
  uniforms.powderLevel.value=s.powder??.55
  uniforms.roadSnow.value=s.roadSnow??.1
  uniforms.aroma.value=options?.fresh||0
  scent(uniforms.aroma.value,s.day)
  root.position.set(car.x,.002,car.z);root.rotation.y=-car.yaw
  suspension.position.y=car.heave??0
  suspension.rotation.set(car.pitch,0,-car.roll,'ZXY')
  for(let i=0;i<wheels.length;i++){
   let wheel=wheels[i],w=car.wheels[i]
   wheel.position.set((i%2?1:-1)*(track+(!id&&i>=2?.003:0)),radius+(w.travel||0)*.43,i>=2?rear:-front)
   const steer=i<2?-car.steer:0,camber=(.026+(w.damage||0)*.17)*(i%2?1:-1)
   wheel.rotation.set(-(w.phase||0),steer,camber,'YZX')
   brakes[i].position.copy(wheel.position)
   brakes[i].rotation.set(0,steer,camber,'YZX')
  }
  uniforms.drivetrain.value.set(s.time||0,car.speed,car.lateral,car.rpm)
  const d=car.dent
  uniforms.dentL.value.set(d[0],d[2],d[4]);uniforms.dentR.value.set(d[1],d[3],d[5])
  uniforms.run.value.set(s.light?1:0,car.brake,car.gear<0?1:0,car.running?1:0)
  uniforms.signals.value.set(s.blink&&(s.turn<0||s.turn===2)?1:0,s.blink&&(s.turn>0||s.turn===2)?1:0,0,0)
  uniforms.beamPower.value.set(s.light?car.leftLight:0,s.light?car.rightLight:0,s.light===2?1:0)
  uniforms.pane.value=s.window||0
  uniforms.country.value=Math.min(1,Math.max(0,(Math.hypot(car.x,car.z)-124)/62))
 }
 // Decode texture atlases before switching the visible car, also on reload.
 let readyAtlas
 function prepare(id){
  const job=globalThis.__garageModel?.(id)
  if(id!==7)return job
  if(!readyAtlas)readyAtlas=Promise.resolve(job).then(async()=>{
   await Promise.all(['livery','surfaceMap'].map(async(key,i)=>{
    const image=new Image()
    image.src=niva[0][i+2]
    await image.decode()
    const texture=new T.Texture(image)
    texture.anisotropy=4;texture.needsUpdate=true
    uniforms[key].value=texture
   }))
  }).catch(err=>{readyAtlas=null;throw err})
  return readyAtlas
 }
 return {root,update,prepare,uniforms,wheels,brakes,ready:Promise.all(pending)}
}

// Screen-facing haze is separate from the model. The forward vector is
// reconstructed from the car transform, so the lens halos fade side-on.
function optics(parent,uniforms){
 const dots=[]
 for(const s of [-1,1]){
  dots.push([s*.582,.597,-2.041,0],[s*.407,.597,-2.077,1],[s*.699,.597,-2.012,2])
  dots.push([s*.67,.728,2.413,3],[s*.696,.843,2.399,4],[s*.411,.774,2.422,5])
 }
 dots.push([0,1.04,1.65,6])
 for(let i=0;i<32;i++)dots.push([i%2?-.546:-.628,.31,2.435,7+i])
 const g=new T.BufferGeometry(),vertices=[],types=[],uv=[]
 for(const [x,y,z,m] of dots){
  for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){
   vertices.push(x,y,z);uv.push(a,b);types.push(m)
  }
 }
 g.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setAttribute('variant',new T.Float32BufferAttribute(types,1))
 const material=new T.ShaderMaterial({transparent:true,blending:T.AdditiveBlending,depthWrite:false,uniforms,
 vertexShader:`
  uniform vec4 run,signals,drivetrain;
  uniform vec3 beamPower,dentL,dentR;
  attribute float variant;
  varying vec2 tc;
  varying vec3 color;
  varying float diffuse;
  void main(){
   vec3 q=position;
   tc=uv;
   int t=int(variant+.5);
   vec2 radius=vec2(.72);
   vec3 damage=q.x<0.?dentL:dentR;
   vec3 toEye=normalize(cameraPosition-(modelMatrix*vec4(q,1.)).xyz);
   float cosine=dot(toEye,modelMatrix[2].xyz)*sign(q.z);
   float visibility=smoothstep(.02,.58,cosine);
   float turn=q.x<0.?signals.x:signals.y;
   float on=q.x<0.?beamPower.x:beamPower.y;
   diffuse=0.;
   if(t<7){
    if(t<2){
     color=vec3(1.,.809,.532)*on*(t==1?beamPower.z:1.)*(.29+1.47*pow(max(0.,cosine),6.));
     radius=vec2(1.48,.962);
    }else if(t==2||t==4)color=vec3(1.,.406,.066)*turn;
    else if(t==5)color=vec3(1.,.831,.58)*run.z;
    else if(t==6){color=vec3(1.,.067,.01)*run.y*.52;radius=vec2(.424,.27);}
    else{color=vec3(1.,.058,.01)*(.49*run.x+1.16*run.y);radius=vec2(.94,.752);}
    color*=visibility;
    q.z+=(t<3?.467*damage.x:-.467*damage.z);
   }else{
    diffuse=1.;
    float seed=(variant-7.)/32.;
    float time=drivetrain.x;
    float age=fract(seed+time*.549);
    float phase=seed*536.21+time*2.7;
    float load=clamp(drivetrain.w*.00029,.22,1.);
    float sweep=min(1.,abs(drivetrain.y)*.109);
    q.z+=age*(1.15+1.25*load+3.89*sweep)+.041*sin(phase)*age-.46*damage.z;
    q.y+=age*(.118+.81*age+.19*cos(phase))*(1.-.771*sweep);
    q.x+=age*(.204*sin(phase*1.72)-.168)-age*age*clamp(drivetrain.z,-8.,8.)*.68;
    radius=vec2(.091+age*.711+age*load*.52)*(.9+.15*sin(phase));
    color=vec3(.624,.677,.748)*(.867+.166*load)*run.w;diffuse=1.+(1.-age)*smoothstep(.0,.146,age)*(1.-sweep*.55);
    color+=vec3(.13,.009,.002)*(run.x*.36+run.y)*run.w*age*(1.-age);
   }
   vec4 v=modelViewMatrix*vec4(q,1.);
   if(t<7)v.z+=.079;
   v.xy+=uv*radius;
   gl_Position=projectionMatrix*v;
   if(dot(color,color)<.00001)gl_Position=vec4(3.,3.,3.,1.);
  }`,
 fragmentShader:`
  varying vec2 tc;
  varying vec3 color;
  varying float diffuse;
  uniform float dayMode;
  void main(){
   float d=length(tc);
   float edge=1.-smoothstep(.63,1.,d);
   float blur;
   if(diffuse>.5){
    blur=exp(-d*d*5.)*(.688+.158*cos(tc.x*11.+sin(tc.y*6.))+.082*cos(tc.y*13.+sin(tc.x*11.)));
   }else{
    blur=exp(-d*4.85)*.211+exp(-d*14.)*.623;
    blur+=.12*exp(-abs(tc.y)*109.-abs(tc.x)*3.1);
   }
   gl_FragColor=vec4(color,edge*blur*(diffuse>.5?1.:1.-.84*dayMode)*(diffuse>.5?.116*(diffuse-1.):1.));
  }`})
 const vapor=new T.ShaderMaterial({vertexShader:material.vertexShader,fragmentShader:material.fragmentShader,uniforms,transparent:true,depthWrite:false})
 g.addGroup(0,13*6,0)
 g.addGroup(13*6,32*6,1)
 const glow=new T.Mesh(g,[material,vapor]);glow.frustumCulled=false;glow.renderOrder=2;glow.layers.enable(2);parent.add(glow)
}
