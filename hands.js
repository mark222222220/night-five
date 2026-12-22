import * as T from 'three';
import {unzlibSync} from 'three/addons/libs/fflate.module.js';
import model from './hands-data.js';

// Blender's packed right-hand model is shared by both hands. Dimensions are
// quantized to 1/64 mm, preserving details like needle holes and edge beading.
function bytes(base64){
  const src=atob(base64),blob=new Uint8Array(src.length);
  for(let i=0;i<src.length;i++)blob[i]=src.charCodeAt(i);
  return unzlibSync(blob);
}
function texture(buffer,n){
  const t=new T.DataTexture(buffer,n,n,T.RGBAFormat);
  t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=3;
  t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;
  t.needsUpdate=true;
  return t;
}
function leatherMaps([n,src]){
  const input=bytes(src),color=new Uint8Array(input.length),normal=new Uint8Array(input.length),rough=new Uint8Array(input.length);
  for(let i=0;i<input.length;i+=4){
    color[i]=color[i+1]=color[i+2]=input[i];
    rough[i]=rough[i+1]=rough[i+2]=input[i+1];
    const x=(normal[i]=input[i+2])/127.5-1,y=(normal[i+1]=input[i+3])/127.5-1;
    normal[i+2]=Math.round(127.5*(1+Math.sqrt(Math.max(0,1-x*x-y*y))));
    color[i+3]=normal[i+3]=rough[i+3]=255;
  }
  return {map:texture(color,n),normalMap:texture(normal,n),roughnessMap:texture(rough,n)};
}
function decode({n,data,pose}){
  const q=bytes(data),v=new DataView(q.buffer,q.byteOffset,q.byteLength);
  let offset=0;
  function attr(size,divisor,unsigned=false){
    const f=new Float32Array(n*size);
    for(let i=0;i<f.length;i++){
      if(divisor===127)f[i]=v.getInt8(offset++)/127;
      else {f[i]=(unsigned?v.getUint16(offset,true):v.getInt16(offset,true))/divisor;offset+=2;}
    }
    return new T.BufferAttribute(f,size);
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',attr(3,64000));
  geo.setAttribute('normal',attr(3,127));
  if(pose){
    geo.morphAttributes.position=[];geo.morphAttributes.normal=[];
    for(let k=0;k<pose;k++){
      geo.morphAttributes.position.push(attr(3,64000));geo.morphAttributes.normal.push(attr(3,127));
    }
  }
  geo.setAttribute('uv',attr(2,4000));geo.setAttribute('color',attr(3,1023,true));
  geo.setIndex(new T.BufferAttribute(new Uint16Array(q.buffer.slice(q.byteOffset+offset,q.byteOffset+q.length)),1));
  return geo;
}

export async function makeHands(rack,exposure={value:new T.Vector3()},surface){
  const materials=[
    new T.MeshStandardMaterial({...leatherMaps(model.maps[0]),vertexColors:true,roughness:.93,normalScale:new T.Vector2(.74,.74)}),
    new T.MeshStandardMaterial({...leatherMaps(model.maps[1]),vertexColors:true,roughness:1,normalScale:new T.Vector2(.57,.57)}),
    new T.MeshStandardMaterial({vertexColors:true,roughness:.71}),
    new T.MeshStandardMaterial({vertexColors:true,roughness:.37,metalness:.67})
  ];
  const finish={value:0}
  materials[0].userData.finish=finish
  for(const material of materials){
    const skin=material===materials[0],cuff=material===materials[1];
    material.customProgramCacheKey=()=>skin?'leather-hand':cuff?'weave-sleeve':'glove-trim';
    material.onBeforeCompile=shader=>{
      if(skin||cuff){
       shader.uniforms.fibre={value:skin?surface.pores:surface.weave};
       shader.uniforms.fabric={value:skin?surface.hide:surface.weave};
       const grain=skin?
        'vec2 pore=texture2D(fibre, vNormalMapUv*.49).rg*2.-vec2(.948,.993);mapN.xy=mapN.xy*normalScale*.73+1.62*pore;' :
        'vec2 pore=texture2D(fibre, vNormalMapUv*.69).rg*2.-1.;mapN.xy=mapN.xy*normalScale*.66+1.12*pore;';
       const nm=T.ShaderChunk.normal_fragment_maps.replace('mapN.xy *= normalScale;',grain);
       shader.fragmentShader='uniform sampler2D fibre,fabric;\n'+shader.fragmentShader.replace('#include <normal_fragment_maps>',nm);
       if(skin){
        shader.uniforms.finish=finish
        shader.fragmentShader='uniform float finish;\n'+shader.fragmentShader.replace('#include <map_fragment>',T.ShaderChunk.map_fragment+`
         float patina=clamp(texture2D(fabric,vMapUv*.49).g*3.35-.96,.57,1.28);
         diffuseColor.rgb*=patina;
         if(finish>.5&&finish<1.5){
          vec2 uvHole=vMapUv*vec2(13.,14.);
          float edge=clamp(.65*length(fwidth(uvHole)),.034,.45);
          uvHole.x+=.5*mod(floor(uvHole.y),2.);
          vec2 delta=fract(uvHole)-.5;
          float d=length(delta);
          float holes=1.-smoothstep(.163-edge,.163+edge,d);
          float lip=smoothstep(.153,.215,d)*(1.-smoothstep(.215,.278,d));
          diffuseColor.rgb*=1.-.86*holes+.22*lip*(1.-edge)*delta.y*4.;
         }else if(finish>1.5){
          float fuzz=texture2D(fabric,vMapUv*1.54).r;
          vec3 grain=texture2D(fibre,vMapUv*.31).rgb;
          diffuseColor.rgb*=clamp(.78+.46*fuzz+.38*grain.y,.76,1.41);
         }
        `);
        shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
          if(finish>1.5)outgoingLight+=diffuseColor.rgb*.376*pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.);
          #include <opaque_fragment>`);
       }
      }
      shader.uniforms.portal=exposure;
      shader.vertexShader='varying vec3 vCloth;\n'+shader.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvCloth=(modelMatrix*vec4(transformed,1.)).xyz;');
      shader.fragmentShader='uniform vec3 portal;varying vec3 vCloth;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
        float gap=vCloth.z-(portal.y+1.8)*.12+vCloth.x*portal.x*.071;
        float band=exp(-gap*gap*39.)*smoothstep(-9.,-6.,portal.y);
        float under=1.-smoothstep(-.55,-.18,vCloth.y-.17*abs(vCloth.x-.34));
        float edge=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
        outgoingLight+=vec3(.0024,.0026,.0032)*edge;
        outgoingLight*=mix(1.,.784+band*1.84,portal.z)*(1.-.46*under);
        #include <opaque_fragment>`);
    };
  }
  const geometries=model.meshes.map(decode);
  const ease=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
  const arms=[];
  for(const d of [-1,1]){
    const hand=new T.Group(),sleeve=new T.Group(),moving=[];
    hand.scale.x=sleeve.scale.x=d;rack.add(hand,sleeve);
    model.meshes.forEach(({name,mat,arm,pose},i)=>{
      const part=new T.Mesh(geometries[i],materials[mat]);
      part.name=name;part.castShadow=part.receiveShadow=true;
      (arm?sleeve:hand).add(part);if(pose)moving.push(part);
    });
    const update=(dt,car,s,{release=0,shifting=0,radio=0})=>{
      const reach=d===1?Math.max(shifting,radio):0;
      const press=d===1?ease((radio-.26)/.57):0;
      // The index and middle finger uncurl first. A third, additive corrective
      // pose carries the distal joints around the back of the wheel rim.
      const loose=Math.max(ease(release*1.72)*.812,ease(reach/.142)*(1-ease((reach-.55)/.4))*.93);
      const roll=Math.sin(Math.PI*Math.min(1,Math.pow(loose/.634,.72)));
      for(const m of moving){
        m.morphTargetInfluences[0]=loose*(1-press);
        m.morphTargetInfluences[1]=press;
        m.morphTargetInfluences[2]=roll*(1-press);
      }
    };
    arms.push({hand,sleeve,d,offset:0,grip:0,theta:0,update});
  }
  arms.materials=materials;
  return arms;
}
