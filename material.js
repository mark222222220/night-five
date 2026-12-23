import {bark} from './birch.js'
import {branch} from './frond.js'
import {sunDirection,sunlight} from './sun.js'
import {streetVisibility} from './streetlight.js'
import {scan} from './scan.js'
import {townTextures,townUniforms,townShade,townReady} from './townShader.js'
import * as T from 'three'
import {grain,atlas} from './atlas.js'
export async function materials(roads){
 const maps={}
 await Promise.all([townReady(),...Object.entries({...scan,...bark,branch}).map(async ([name,url])=>{
  let im=new Image();im.src=url;await im.decode()
  let t=new T.Texture(im);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=6;t.needsUpdate=true;maps[name]={value:t}
 })])
 const u={drawRange:{value:232},lodCoverage:{value:1},solar:{value:sunDirection},dayMode:{value:0},sunMap:{value:0},sunProject:{value:new T.Matrix4()},brightness:{value:1},approaches:{value:Array.from({length:4},()=>new T.Vector4())},contactCars:{value:Array.from({length:6},()=>new T.Vector4())},ranks:{value:Array.from({length:8},()=>new T.Vector3())},...maps,...townTextures(),wetImage:{value:null},wetProject:{value:new T.Matrix4()},wetActive:{value:0},shadowDepth:{value:null},shadowTransform:{value:new T.Matrix4()},shadowsOn:{value:0},road:{value:roads.map},salt:{value:grain()},book:{value:atlas()},lamps:{value:Array.from({length:12},()=>new T.Vector4())},pose:{value:new T.Vector4()},beam:{value:new T.Vector4()},tail:{value:new T.Vector2()},rush:{value:new T.Vector4()},sky:{value:new T.Vector3(.112,.137,.167)},time:{value:0}}
 const common=sunlight+`
 uniform sampler2D road,salt,book;
 uniform float drawRange,lodCoverage;
 uniform vec3 ranks[8];uniform vec4 lamps[12],pose,beam,rush;uniform vec2 tail;
 uniform sampler2D shadowDepth;
 uniform mat4 shadowTransform;
 uniform float shadowsOn;
 uniform vec3 sky;uniform float time;
 vec2 uvAt(vec2 p){return (p+vec2(320.,380.))/640.;}
 vec3 lampColor(float k){return k>0.?vec3(1.,.676,.377):vec3(.642,.817,1.);}
 vec3 night(vec3 ray){
  float v=max(0.,ray.y);
  float city=.24+.76*(1.-smoothstep(135.,202.,length(pose.xy*.92)));
  vec3 dusk=sky*vec3(.89,.98,1.07)*(.69+.31*city);
  vec2 x=ray.xz/(v+.245)+time*vec2(.00049,-.00016);
  float cloud=texture2D(salt,x*.009).b*.54+texture2D(salt,x*.019).g*.27+texture2D(salt,x*.038).r*.13+texture2D(salt,x*.074).r*.06;
  if(dayMode>.5){
   float distSun=max(0.,1.-dot(solar,ray));
   float scatter=exp(-distSun*5.2);
   float mass=smoothstep(.35,.642,cloud);
   float streak=texture2D(salt,vec2(x.x*.118,x.y*.275)).r-.5;
   vec3 zenith=vec3(.168,.389,.681);
   vec3 horizon=mix(vec3(.823,.882,.931),vec3(.908,.872,.815),scatter);
   vec3 blue=mix(horizon,zenith,pow(smoothstep(0.,.8,v),.63));
   vec3 layer=mix(vec3(.62,.694,.776),vec3(.982,.971,.947),.73*scatter+.49*cloud);
   layer+=.065*streak+.12*(cloud-.5);
   vec3 c=mix(blue,layer,mass*.76*smoothstep(.015,.22,v));
   c+=vec3(1.,.817,.566)*(.084*scatter+.226*exp(-distSun*84.)+.47*exp(-distSun*1721.))*(1.-.49*mass);
   return c+vec3(1.,.907,.78)*.48*(1.-smoothstep(.000056,.00019,distSun));
  }
  float rim=(.5+.5*ray.x)*city*max(.0,1.-v*2.8);
  vec3 high=vec3(.015,.024,.045)+vec3(.023,.033,.048)*cloud;
  vec3 low=dusk*(.68+.39*cloud)+rim*vec3(.056,.026,.006);
  return mix(low,high,smoothstep(.0,.69,v))+.042*(cloud-.5)*smoothstep(.0,.31,v);
 }
 vec3 mist(vec3 ray,float distanceRay){
  vec3 fog=vec3(.0);
  for(int i=0;i<3;i++){
   vec4 L=lamps[i];vec3 delta=L.xyz-cameraPosition;
   float proj=clamp(dot(delta,ray),0.,distanceRay);
   vec3 nearPoint=ray*proj-delta;
   float above=1.-smoothstep(.0,2.75,nearPoint.y);
   float halo=exp(-.062*dot(nearPoint,nearPoint))*min(1.,proj*.073)*abs(L.w);
   fog+=lampColor(L.w)*halo*(.069+.079*above)*ranks[i].x;
  }
  return fog;
 }
 vec3 haze(vec3 rgb,vec3 p){
  vec3 rel=p-cameraPosition;
  float d=length(rel);
  vec3 ray=rel/max(d,.001);
  if(dayMode>.5){
   float depth=d/drawRange;
   float mistDay=1.-exp(-d*(.0011+.000012*d));
   vec3 airColor=vec3(.785,.85,.928);
   if(depth>.34)airColor=mix(airColor,night(ray),smoothstep(.34,.95,depth));
   float horizon=mix(mistDay,1.,smoothstep(.62,1.,depth));
   return cameraGrade(mix(rgb,airColor,horizon));
  }
  float air=1.-exp(-d*(.0028+.000096*d));
  air=mix(air,1.,smoothstep(93.,118.,d));
  vec3 fog=sky*vec3(.88,.977,1.058)*(1.-.49*smoothstep(.0,.4,ray.y))*(.77+.23*(1.-smoothstep(135.,202.,length(pose.xy*.92))));
  if(d>55.)fog=mix(fog,night(ray),smoothstep(55.,106.,d));
  return cameraGrade(mix(rgb,fog,air)+mist(ray,d)*smoothstep(3.,22.,d));
 }
 // Twin halogen reflectors. Foreground fill, a dipped hot spot, a short
 // horizontal shield on the left and a rising cut on the right.
 float cone(vec3 delta,float side,float high){
   float z=max(.72,delta.z-1.91);
   float x=(delta.x-.632*side)/z;
   float tangent=(delta.y-.651)/z+.017-beam.w;
   float angle=x-side*.051-.018;
   float kick=.053*smoothstep(.03,.298,x);
   float above=tangent-kick;
   float edge=1.-smoothstep(-.014-.023/z,.006+.036/z,above);
   float bowl=exp(-angle*angle*33.-pow(abs((tangent+.038)/.089),2.));
   float flood=exp(-angle*angle*4.37-pow(abs((tangent+.063)/.176),2.));
   float band=exp(-pow(abs(above+.008)*82.,2.))*exp(-angle*angle*14.);
   float glare=exp(-angle*angle*59.-tangent*tangent*188.);
   float wash=exp(-x*x*1.9-abs(tangent+.28)*4.5)*.124;
   float low=(.655*bowl+.435*flood+.106*band)*(.02+.98*edge)+wash;
   float range=1./(1.+pow(z/26.,2.));
   float reach=high*(glare+.28*flood)/(1.+pow(z/54.,2.));
   return (low*range+reach)*smoothstep(.51,2.48,z);
 }
 float headShadow(vec3 p){
  if(shadowsOn<.5)return 1.;
  vec4 ls=shadowTransform*vec4(p,1.);
  vec3 q=ls.xyz/ls.w*.5+.5;
  if(q.z<=0.||q.z>=1.||min(q.x,q.y)<.002||max(q.x,q.y)>.998)return 1.;
  vec2 px=vec2(.00077,.00153);
  float bias=.00025+.00048*(1.-q.z);
  float b=0.;
  b+=step(q.z-bias,texture2D(shadowDepth,q.xy+px*vec2(-.8,.2)).r);
  b+=step(q.z-bias,texture2D(shadowDepth,q.xy+px*vec2(.4,.8)).r);
  b+=step(q.z-bias,texture2D(shadowDepth,q.xy+px*vec2(.8,-.5)).r);
  b+=step(q.z-bias,texture2D(shadowDepth,q.xy+px*vec2(-.5,-.8)).r);
  float feather=smoothstep(.002,.092,min(min(q.x,q.y),min(1.-q.x,1.-q.y)));
  return mix(1.,.13+.2175*b,feather);
 }
 vec3 head(vec3 p){
  vec2 d=p.xz-pose.xy;
  vec3 delta=vec3(dot(d,pose.zw),p.y,dot(d,vec2(pose.w,-pose.z)));
  vec3 l=vec3(0.);
  if(beam.x+beam.y>.01 && delta.z>1.3){
   vec3 lshift=vec3(beam.y<.3?.15*delta.z:0.,0.,0.);
   vec3 rshift=vec3(beam.x<.3?-.15*delta.z:0.,0.,0.);
   l=vec3(1.,.861,.664)*headShadow(p)*.474*(beam.x*cone(delta+lshift,-1.,beam.z)+beam.y*cone(delta+rshift,1.,beam.z));
  }
  float rear=smoothstep(1.75,3.4,-delta.z)/(1.+dot(d,d)*.10);
  l+=vec3(.9,.073,.024)*rear*tail.x+vec3(.62,.54,.43)*rear*tail.y;
  d=p.xz-rush.xy;
  float f=dot(d,rush.zw);
  if(f>1.)l+=vec3(.9,.86,.68)*smoothstep(.70,1.,f/length(d))/(1.+dot(d,d)*.015);
  return dayMode>.5?l*.124:l;
 }
 `+streetVisibility+`
 vec3 lit(vec3 p, float wet,float disturb,vec3 normalAtPoint){
   if(dayMode>.5)return vec3(0.);
   vec3 q=vec3(0.);
   vec2 view=normalize(p.xz-cameraPosition.xz);
   for(int i=0;i<12;i++){
    vec4 src=lamps[i]; vec3 d=src.xyz-p;
    float r2=dot(d,d),k=abs(src.w);
    if(r2>756.||k<.001)continue;
    float a=clamp(1.-r2*.00133,0.,1.);
    float falloff=max(-.01,d.y*inversesqrt(max(.02,r2)));
    float distribution=.097+.903*smoothstep(-.07,.58,falloff);
    float opening=clamp(dot(normalAtPoint,d)*inversesqrt(max(.02,r2)),0.,1.);
    float softened=src.y<4.?4.9:23.;
    if(src.y<4.){
      distribution=.25+.75*smoothstep(-.28,.39,falloff);
      a*=clamp(1.-r2*.017,0.,1.);
    }
    float power=distribution*a*a*((src.y<4.?31.:57.)/(r2+softened));
    power*=.195+.986*pow(opening,.76);
    #ifdef GROUND
     power=mix(power,power*.85+.11*distribution*a*a,wet);
    #endif
    #ifdef GROUND
     vec2 toLight=src.xz-cameraPosition.xz;
     float offset=abs(view.x*toLight.y-view.y*toLight.x);
     float streak=1./(1.+offset*offset*1.55);
     power+=1.9*wet*max(.0,disturb)*streak*max(.0,dot(view,normalize(toLight)))*max(.0,1.-r2/450.);
    #endif
    if(power>.002&&d.y>.0){
     power*=streetMask(d,normalAtPoint,lampTile[i]);
     #ifdef GROUND
      power*=bodyShade(p,d);
     #endif
    }
    q+=k*lampColor(src.w)*power;
   }
   return q;
 }
 `
 const rolloff=`
 // Interleaved pixel coverage avoids drawing two opaque models on top of each other.
 void transitionMask(float amount){
  if(amount>=1.)return;
  float t=fract(52.982*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))));
  if(amount<0.?t< -amount:t>=amount)discard;
 }
 vec3 film(vec3 rgb){
   rgb=max(rgb,0.);
   return min(rgb,vec3(.59))+.424*(1.-exp(-max(rgb-.59,vec3(0.))*2.30));
 }
 `
 const terrainDeform=`
 uniform sampler2D packedSnow;
 float compression(vec4 s){return s.g*.08-s.r*.19;}
 float weightAt(vec2 pos){return 1.-smoothstep(21.,28.,distance(pos,pose.xy));}
 `
 const ground=new T.ShaderMaterial({uniforms:u,defines:{GROUND:1},vertexShader:common+terrainDeform+`
 uniform sampler2D snow_02_Displacement,bankField;
 varying vec3 p; varying float bank;
 void main(){
  p=(instanceMatrix*vec4(position,1.)).xyz;
  vec2 uv=uvAt(p.xz);
  vec4 m=texture2D(road,uv);
  float a=texture2D(road,uv+vec2(.00045,.00015)).r;
  float b=texture2D(road,uv+vec2(-.00045,-.00015)).r;
  float c=texture2D(road,uv+vec2(-.00015,.00045)).r;
  float d=texture2D(road,uv+vec2(.00015,-.00045)).r;
  float r=(min(.4,m.r)*2.+min(.4,a)+min(.4,b)+min(.4,c)+min(.4,d))*.16667;
  float h=1.-smoothstep(.02,.38,r);
  float disp=texture2D(snow_02_Displacement,p.xz/5.4).r;
  float wind=texture2D(salt,p.xz/1160.).r;
  float detail=texture2D(salt,p.xz/680.).b;
  float rim=1.-smoothstep(.0,.142,abs(r-.115));
  p.y+=h*(.26+.20*wind+.13*detail+.15*disp)+rim*(.13+.33*wind+.13*detail);
  p.y+=.014*disp+.014*detail-.018*m.b;
  float mass=weightAt(p.xz);
  if(mass>0.){
    vec2 channel=texture2D(bankField,p.xz/64.).rg;
    p.y*=1.-.78*channel.x*mass;
    p.y+=mass*(.216*channel.y+compression(texture2D(packedSnow,p.xz/64.))*(1.-.42*channel.x));
    h*=1.-.71*channel.x*mass;
  }
  bank=h;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,fragmentShader:common+rolloff+terrainDeform+`
 varying vec3 p;varying float bank;
 uniform sampler2D snow_02_Diffuse,snow_02_nor_gl,snow_floor_Diffuse,snow_floor_arm,snow_floor_nor_gl;
 uniform sampler2D asphalt_02_Diffuse,asphalt_02_nor_gl,asphalt_02_arm;
 uniform sampler2D wetImage;uniform vec4 contactCars[6],approaches[4];
 float boot(vec2 point){
   point.y+=.039;
   float stepIndex=floor(point.y/.492);
   point.y=mod(point.y,.492)-.23;
   float side=mod(stepIndex,2.)*2.-1.;
   point.x+=side*.122+.061*sin(stepIndex*2.8);
   point.x+=point.y*side*.119;
   float toe=length((point-vec2(0.,.054))*vec2(17.5,10.3));
   float heel=length((point-vec2(0.,-.079))*vec2(21.,15.));
   float tread=sin((point.y+abs(point.x)*.48)*208.);
   return (1.-smoothstep(.71,1.29,min(toe,heel)))*(.84+.16*tread);
 }
 uniform mat4 wetProject;uniform float wetActive;
 void main(){
  vec2 q=p.xz;
  vec3 low=texture2D(salt,q/485.).rgb;
  vec2 uv=q+(.122*low.rg-.061);
  vec4 m=texture2D(road,uvAt(uv));
  vec2 suv=q*.257+low.rg*.069;
  vec3 powder=texture2D(snow_02_Diffuse,suv).rgb;
  vec3 micro=texture2D(snow_floor_Diffuse,q*.576).rgb;
  vec3 rms=texture2D(snow_floor_arm,q*.576).rgb;
  vec3 detail=texture2D(salt,q/4.1).rgb;
  float variation=texture2D(salt,q/65.).r-.5;
  float churn=texture2D(salt,q/42.+.29*low.rg).r-.5;
  float crystals=texture2D(salt,q/14.).b-.5;
  float r=m.r;
  float rut=smoothstep(.05,.62,m.b+variation*.184);
  // Salt, slush and wheel spray break up both ends of the thawed approach.
  vec2 bridge=vec2(q.x,q.y-clamp(q.y,-26.,35.));
  vec2 east=q-vec2(91.,47.);
  east-=vec2(44.,-11.)*clamp(dot(east,vec2(44.,-11.))/2057.,0.,1.);
  float side=min(length(bridge)-5.67,length(east)-4.18);
  float edgeWidth=1.25+3.45*smoothstep(.0,4.,abs(bridge.y))*step(abs(q.x),12.);
  float wash=smoothstep(-edgeWidth,edgeWidth,-side+1.7*(rut-.35)+1.14*variation+.7*churn+.64*(low.r-.5));
  float wet=smoothstep(.08,.92,wash+clamp(variation*.26+churn*.43+crystals*.25,-.22,.22));
  float ice=mix(smoothstep(.44,.68,r+churn*.08),wet,1.-smoothstep(.0,2.5,side));
  wet*=smoothstep(.15,.38,r);
  float crumbles=clamp(rut+(low.r-.6)*.23,0.,1.);
  float noise=(micro.g-.41)*.91+variation*.13+churn*.107+crystals*.135;
  float shoulder=smoothstep(.05,.23,r)*(1.-smoothstep(.22,.42,r));
  float soil=clamp(shoulder*(.25+variation*.45)+.24*crumbles+.13*ice,0.,.76);
  vec3 snow=mix(vec3(.895,.925,.977),vec3(.492,.455,.408),soil);
  snow*=max(.54,1.02+noise*.82+(low.b-.5)*.115-.15*rut+.081*variation);
  snow*=mix(1.,clamp(powder.r*1.48,.59,1.23),.36+.55*bank);
  vec3 normals=texture2D(snow_02_nor_gl,suv).rgb*2.-1.;
  vec2 grains=texture2D(snow_floor_nor_gl,q*.576).rg*2.-1.;
  vec3 N=normalize(cross(dFdx(p),dFdy(p)));
  vec2 N0=normals.xy*(.32+bank*.37)+grains*(.34+.23*shoulder);
  vec3 albedo=snow*(1.-.21*ice);
  float gloss=clamp(.05+rut*.27+ice*.42+wet*.33+.16*(.75-rms.g),0.,1.);
  if(wet>.01){
    vec2 uv2=q/4.2+low.rg*.034;
    vec3 asphalt=texture2D(asphalt_02_Diffuse,uv2).rgb;
    vec3 tar=texture2D(asphalt_02_arm,uv2).rgb;
    vec2 normal=texture2D(asphalt_02_nor_gl,uv2).rg*2.-1.;
    albedo=mix(albedo,asphalt*.72*tar.r,wet);
    gloss=mix(gloss,clamp(1.-tar.g*.41,.2,.97),wet);
    N0=mix(N0,normal*.26,wet);
  }
  if(length(q-pose.xy)<17.){
   for(int i=0;i<4;i++){
    vec4 ap=approaches[i];vec2 delta=q-ap.xy;
    if(dot(delta,delta)>28.)continue;
    vec2 st=vec2(dot(delta,vec2(ap.w,-ap.z)),dot(delta,ap.zw));
    float f=sin(47.*ap.x+23.*ap.y)*.26;
    st.x-=st.y*.575*f*.174+sin(st.y)*f*.22;
    float endPath=(1.-smoothstep(3.19,4.38,st.y))*smoothstep(-.19,.47,st.y);
    float prints=boot(st)*endPath;
    prints+=boot(vec2(st.y-.21-f*.54,st.x+.053))*smoothstep(.17,.71,abs(st.x))*(1.-smoothstep(3.89,5.19,abs(st.x)));
    prints*=1.-smoothstep(8.,14.,length(q-cameraPosition.xz));
    albedo*=1.-.43*prints;
    gloss+=.20*prints;
    N0.x+=prints*.125;
   }
  }
  vec2 qCut=q+.0115*vec2(variation+crystals,noise+churn*.55);
  vec4 imprint=texture2D(packedSnow,qCut/64.)*weightAt(q);
  float press=clamp(imprint.a*1.35,0.,1.);
  float lip=clamp(imprint.g*2.9,0.,1.);
  float tread=smoothstep(.12,.87,imprint.b);
  if(press+lip>.001){
    vec2 tex=q/64.,off=vec2(.00048828125,0.);
    vec2 grad=vec2(compression(texture2D(packedSnow,tex+off))-compression(texture2D(packedSnow,tex-off)),
                   compression(texture2D(packedSnow,tex+off.yx))-compression(texture2D(packedSnow,tex-off.yx)))*16.;
    float w=weightAt(q);
    N=normalize(mix(N,normalize(vec3(-grad.x*w,1.,-grad.y*w)),.76*max(press,lip)));
    albedo*=1.-.38*press-.15*imprint.r+.335*tread+(.30+noise*.56)*lip;
    albedo*=mix(vec3(1.),vec3(.85,.89,.96),press);
    gloss=mix(gloss,.49+.26*rms.r-.22*tread,press);
    N0*=1.-.56*press+.84*lip;
  }
  N=normalize(N+vec3(N0.x,0.,-N0.y));
  vec3 view=normalize(cameraPosition-p);
  vec3 sun=lit(p,gloss,(micro.g+.14+variation*.85+noise)*1.34,N);
  vec3 lamp=head(p);
  float directional=clamp(dot(N,view)*1.71,-.36,.43);
  vec3 rgb=(vec3(.11,.149,.207)+sun*.787+lamp*(.718+directional))*albedo;
  vec3 refl=reflect(-view,N);
  float grazing=pow(1.-clamp(dot(N,view),0.,1.),4.);
  vec3 spec=vec3(.0);
  for(int i=0;i<6;i++){
   vec4 light=lamps[i];
   vec3 delta=light.xyz-p;
   vec3 h=normalize(view+normalize(delta));
   float cosH=max(0.,dot(h,N));
   float s=pow(cosH,45.+gloss*110.)*gloss;
   spec+=lampColor(light.w)*s*abs(light.w)*5.*ranks[i].y/(1.+dot(delta,delta)*.043);
  }
  if(dayMode>.5){
   float visibility=sunVisibility(p,N)*bodyShade(p,solar*35.);
   float direct=visibility*max(0.,dot(N,solar));
   vec3 light=vec3(.542,.649,.79)*(.87+.13*N.y)+vec3(1.,.88,.714)*direct*1.14;
   rgb=albedo*(light+lamp*.645);
   float shine=max(0.,dot(refl,solar));
   rgb+=gloss*vec3(1.,.892,.687)*visibility*(.39*pow(shine,21.)+.78*pow(shine,154.));
   rgb+=max(0.,detail.r-.915)*direct*1.67*(1.-wet);
   rgb+=gloss*grazing*vec3(.082,.097,.119);
  }
  rgb+=mix(.56,1.,grazing)*spec;
  rgb+=gloss*grazing*vec3(.09,.12,.16);
  if(wetActive>.5&&(gloss>.14||wet>.05)){
    vec4 proj=wetProject*vec4(p,1.);
    vec2 plane=proj.xy/proj.w*.5+.5;
    float edge=smoothstep(.03,.19,min(min(plane.x,plane.y),min(1.-plane.x,1.-plane.y)));
    vec2 smear=vec2(N0.x*.019,N0.y*.078+noise*.022);
    vec3 reflection=texture2D(wetImage,plane+smear).rgb;
    reflection+=texture2D(wetImage,plane+smear*.52+vec2(.0,.011)).rgb;
    reflection+=texture2D(wetImage,plane+smear*.35-vec2(.0,.011)).rgb;
    rgb=mix(rgb,reflection*.333,edge*(.28+.46*grazing)*gloss*gloss);
    rgb+=max(reflection*.333-.41,.0)*gloss*edge*.47;
  }
  rgb+=lamp*max(.0,detail.r-.88)*2.7*(1.-wet);
  rgb*=clamp(m.g,.06,1.)*(.79+.21*N.y+.15*N.z+.1*N.x);
  // Attached contact shadows move with traffic and remain after a shunt.
  for(int j=0;j<6;j++){
   vec4 body=contactCars[j];vec2 dr=p.xz-body.xy;
   if(dot(dr,dr)>11.7)continue;
   vec2 loc=abs(vec2(dot(dr,body.zw),dot(dr,vec2(-body.w,body.z))));
   vec2 tread=abs(loc-vec2(.75,1.33));
   float tire=1.-smoothstep(.034,.314,length(tread*vec2(1.31,.83)));
   float occlude=1.-smoothstep(-.31,.35,length(max(loc-vec2(.56,1.82),.0))-.245);
   rgb*=1.-max(.53*occlude,.84*tire);
  }
  gl_FragColor=vec4(haze(film(rgb),p),1.);
 }`})
 const prop=new T.ShaderMaterial({uniforms:u,side:T.DoubleSide,vertexShader:`
 attribute vec3 tint;attribute float mode;
 varying vec3 p,col,worldNormal,local;varying float bodyIndex;varying vec2 tc; varying float kind;
 void main(){
 vec4 v=vec4(position,1.);
 worldNormal=(normalMatrix*normal)*mat3(viewMatrix);
 #ifdef USE_INSTANCING
 v=instanceMatrix*v;
 #endif
 p=(modelMatrix*v).xyz;col=tint;tc=uv;local=position;
 bodyIndex=floor(mode/16.)-1.;kind=mod(mode,16.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:common+rolloff+`
 varying vec3 p,col,worldNormal,local;varying float bodyIndex;varying vec2 tc;varying float kind;
 `+townUniforms+`
 void main(){
  transitionMask(lodCoverage);
  vec3 base=col;vec3 emissive=vec3(0.);
  if(kind>.5&&kind<2.5){vec4 t=texture2D(book,tc);if(t.a<.39)discard;base*=t.rgb;if(kind<1.5)emissive=t.rgb*smoothstep(.58,.865,t.r+.11*(t.r-t.b));}
  if(kind>2.5&&kind<3.5)emissive=col;
  vec3 E=normalize(cameraPosition-p);
  vec3 N=normalize(worldNormal);
  if(dot(N,E)<0.)N=-N;
  `+townShade+`
  if(kind>3.5&&kind<4.5)N=townNormal(N,tc);
  vec2 surfaceUV=vec2(local.x+local.z*.88+local.y*.28,local.y+local.z*.133);
  float r=texture2D(salt,surfaceUV*.064).g;
  float coating=float(bodyIndex>-.5);
  float deposit=texture2D(salt,surfaceUV*.014).b;
  if(coating>.5){
    float veil=1.-smoothstep(.13,.705+(deposit-.5)*.31,local.y);
    if(abs(kind-11.)<.4){
      float fleck=texture2D(salt,surfaceUV*.48).g;
      float runoff=texture2D(salt,surfaceUV*vec2(.21,.025)).r;
      base=mix(base,vec3(.402,.361,.323),(.08+.31*veil)*clamp(.39+fleck*.27+.37*deposit+.11*runoff,.17,1.));
      r=.405+.137*r+.085*fleck;
    }
    if(abs(kind-6.)<.45){
      float grain=texture2D(salt,surfaceUV*.312).b;
      float freeze=1.-smoothstep(.043,.177+.087*r,min(min(tc.x,1.-tc.x),min(tc.y,1.-tc.y)));
      base=mix(base*.5,vec3(.439,.492,.536),.58*freeze*deposit*(.28+grain));
      r=mix(.5,r,.3+freeze*.54);
    }
  }
  float ao=smoothstep(-.28,1.05,p.y);
  float metal=float(abs(kind-11.)<.5)+.48*float(abs(kind-5.)<.42);
  float pane=float(abs(kind-6.)<.4||abs(kind-8.5)<.89);
  float glossy=clamp(metal+pane,0.,1.);
  vec3 H=head(p),sun=lit(p,0.,0.,N),spec=vec3(0.);
  vec3 refl=reflect(-E,N);
  if(glossy>.01){
   for(int i=0;i<8;i++){
    vec4 l=lamps[i];vec3 d=l.xyz-p;
    float a=max(0.,dot(normalize(d),refl));
    spec+=lampColor(l.w)*abs(l.w)*ranks[i].z*(pow(a,71.)+.32*pow(a,11.))/(1.+.011*dot(d,d));
   }
   spec+=vec3(.155,.196,.247)*smoothstep(-.04,.12,refl.y)*(.53+.38*r);
   spec*=.27+.72*pow(1.-max(0.,dot(E,N)),2.);
   spec+=H*.28*pow(max(0.,dot(N,E)),26.);
  }
  if(dayMode<.5&&coating>.5&&glossy>.4&&probeActive>.5){
    float facing=clamp(dot(N,E),.0,1.);
    float viewGloss=.32+.68*pow(1.-facing,3.);
    vec3 reflected=normalize(refl+vec3(local.x,local.y-1.,local.z)*.084);
    vec3 photo=streetscape(reflected,floor(bodyIndex+.5),pane>.0?1.02:2.1);
    float dry=smoothstep(.16,.79,local.y);
    spec=spec*(.199+.491*dry)+photo*(.44+.56*dry)*(.26+.29*pane+viewGloss*.57);
    spec+=pow(max(vec3(0.),photo-.21),vec3(1.5))*.49;
    if(pane>.0)base*=.57;
  }
  float facets=.816+.236*N.y+.114*N.x+.063*N.z;
  vec3 ill=vec3(.123,.165,.225)*facets+sun*.786+H*(.21+.914*max(0.,dot(E,N)));
  if(dayMode>.5){
   float vis=sunVisibility(p,N);
   float side=max(0.,dot(N,solar))*vis;
   float bounce=.80+.17*N.y+.05*N.z-.04*N.x;
   ill=vec3(.741,.828,.952)*bounce+vec3(1.,.875,.71)*.773*side+H*.55;
   float fres=pow(1.-clamp(dot(E,N),0.,1.),3.);
   float amt=smoothstep(-.19,.255,refl.y+(.5-r)*.083);
   spec=mix(vec3(.469,.535,.579),vec3(.58,.725,.871),amt)*(.113+.411*fres);
   spec+=vec3(.88,.77,.58)*vis*pow(max(0.,dot(refl,solar)),72.)*.82;
   if(pane>.5){
    float above=smoothstep(-.035,.13,refl.y-.145+(.5-deposit)*.125);
    float litRoom=kind<8.5?.22:.39;
    base=mix(base,vec3(.094,.151,.208),.42);
    spec*=.73;
    spec+=vec3(.403,.533,.677)*above*(.365+.347*fres)*(.91+.16*r);
    emissive*=litRoom;
   }else emissive*=coating>.5?.56:.083;
  }
  vec3 rgb=base*ill*(.58+.42*ao)*(.91+.19*r)+emissive+spec*glossy;
  if(kind>6.5&&kind<7.5)rgb+=vec3(.033,.049,.073)*(.7+.49*r);
  if(kind>13.5&&kind<14.5)rgb+=base*H*.426;
  gl_FragColor=vec4(haze(film(rgb),p),1.);
 }`})
 const trees=new T.ShaderMaterial({uniforms:u,side:T.DoubleSide,vertexShader:`
 attribute float bark;varying float lodWeight;varying vec2 leaf;varying vec3 p,col,N;varying float type;
 attribute vec3 color;
 void main(){
  vec4 m=instanceMatrix*vec4(position,1.);
  lodWeight=instanceMatrix[0].w;m.w=1.;
  p=m.xyz;col=color;type=bark;leaf=uv;
  N=normalize(mat3(instanceMatrix)*normal);
  gl_Position=projectionMatrix*viewMatrix*m;
 }`,fragmentShader:common+rolloff+`
 varying float lodWeight;varying vec3 p,col,N;varying float type;
 varying vec2 leaf;uniform sampler2D branch;uniform sampler2D pine_bark_Diffuse,pine_bark_nor_gl,snow_02_Diffuse,birch,birch_nor;
 void main(){
  vec3 E=normalize(cameraPosition-p);
  transitionMask(lodWeight);
  vec3 norm=normalize(N);norm*=sign(dot(norm,E));
  vec3 base=sqrt(col);
  vec2 uv=vec2(p.x*.45+p.z*.49,p.y*.5);
  float noise=texture2D(salt,uv*.162).r;
  if(type>15.5){
    vec4 twig=texture2D(branch,leaf);
    if(twig.a<.39)discard;
    base=mix(twig.rgb,vec3(.03,.06,.053),.13)*(.76+.24*leaf.y);
  }else if(abs(type-4.)<.4){
    vec2 a=p.xy*vec2(.93,1.063)+p.z*vec2(.073,.013);
    vec2 b=p.zy*vec2(.93,1.063)+p.x*vec2(.073,.013);
    float f=smoothstep(.35,.76,abs(norm.x));
    vec3 paper=mix(texture2D(birch,a).rgb,texture2D(birch,b).rgb,f);
    vec2 n1=texture2D(birch_nor,mix(a,b,step(.5,f))).rg*2.-1.;
    float cleft=texture2D(pine_bark_Diffuse,uv*.79).g;
    float baseDark=smoothstep(.18,2.57,p.y+noise*.43+cleft*.43);
    base=paper*(.45+.39*baseDark)*(.79+.83*cleft);
    base*=.87+.135*noise;
    norm=normalize(norm+vec3(n1.x,n1.y,n1.x)*.44);
  }else if(type<.4||abs(type-5.)<.4){
    vec3 bark=texture2D(pine_bark_Diffuse,uv).rgb;
    vec2 gra=texture2D(pine_bark_nor_gl,uv).rg*2.-1.;
    norm=normalize(norm+.405*vec3(gra,gra.x));
    base*=bark*2.48;
  }else{
    float sp=texture2D(salt,uv*.053).b;
    base*=.62+.50*noise+.17*sp;
    if(abs(type-1.)<.4||abs(type-2.)<.4)base*=.71+.37*sp;
    if(abs(type-3.)<.4||abs(type-6.)<.4)base*=texture2D(snow_02_Diffuse,p.xz*.46).rgb*1.27;
  }
  float occ=clamp(.84+.16*norm.y+.14*norm.z+.13*norm.x,.46,1.);
  vec3 rgb=base*occ*(vec3(.077,.113,.163)+lit(p,0.,0.,norm)*.73+head(p)*(.51+.47*dot(E,norm)));
  if(dayMode>.5){
   float light=sunVisibility(p,norm)*max(0.,dot(norm,solar));
   rgb=base*(vec3(.644,.746,.872)*occ+vec3(.798,.704,.565)*light+head(p)*.49);
  }
  gl_FragColor=vec4(haze(film(rgb),p),1.);
 }`})
 const sky=new T.ShaderMaterial({uniforms:u,side:T.BackSide,depthWrite:false,vertexShader:`varying vec3 d;
 void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:common+`
 varying vec3 d;void main(){
 vec3 ray=normalize(d);
 gl_FragColor=vec4(cameraGrade(night(ray)+mist(ray,176.)),1.);
 }`})
 return {u,ground,prop,trees,sky}
}
