import {model as winterModel} from './winter.js'
import * as T from 'three';

// Dimensions in metres on the inclined plane of the windscreen, measured from
// the bottom left corner. Blade geometry and the cleared sweep share one pivot.
export function makeGlass(cabinScene,lens){
  const W=1.5,H=Math.hypot(.37,.39),scale=1104,rand=Math.random;
  const {sin,cos,PI}=Math;
  const mount=new T.Group();
  mount.position.set(-.4,-.16,-.89);mount.rotation.x=Math.atan2(.39,.37);cabinScene.add(mount);

  function paper(w,h){
    const c=document.createElement('canvas');c.width=w;c.height=h;
    return c.getContext('2d');
  }
  // R = frozen crystals, G = water highlights, B = refractive dark rims.
  const g=paper(W*scale,Math.round(H*scale)), tex=new T.CanvasTexture(g.canvas);
  g.translate(0,g.canvas.height);g.scale(scale,-scale);
  tex.generateMipmaps=false;tex.minFilter=T.LinearFilter;
  // The film stores crystal density (R), water thickness (G) and dark rims
  // (B). Each crystalline cluster has a separate branching habit.
  const size=48,atlas=paper(size*24,size*2);
  for(let i=0;i<24;i++){
    atlas.save();atlas.translate(size*(i+.5),size*.5);
    const n=3+Math.floor(rand()*5);
    atlas.save();
    atlas.rotate(rand()*2*PI);
    for(let branch=0;branch<n;branch++){
      const length=11+rand()*11;
      const path=(x,y,x1,y1,w,a)=>{
        atlas.lineCap='round';
        atlas.strokeStyle='rgba(255,66,5,'+a+')';
        atlas.lineWidth=w;atlas.beginPath();atlas.moveTo(x,y);atlas.lineTo(x1,y1);atlas.stroke();
      };
      path(0,0,0,length,.75+rand()*1.93,.37+rand()*.57);
      for(let j=1;j<7;j++){
        let y=length*j/7;
        for(let side of [-1,1]){
          let l=(1-j/8)*(.47+.48*rand())*length*.55;
          path(0,y,side*l,y+l*.8,.54+rand()*1.6,.31+rand()*.59);
          if(j<4)path(side*l*.61,y+l*.48,side*l*.65,y+l*.91,.71,.51);
        }
      }
      atlas.rotate(2*PI/n);
    }
    atlas.restore();
    for(let k=0;k<39;k++){
      const a=rand()*PI*2,r=rand()**1.65*18;
      atlas.fillStyle='rgba(255,'+Math.floor(rand()*65)+',9,'+(.16+.53*rand())+')';
      atlas.beginPath();atlas.ellipse(r*cos(a),r*sin(a),.42+rand()*2.84,.56+rand()*3.21,a,0,2*PI);atlas.fill();
    }
    atlas.translate(0,size);atlas.rotate(rand()*.93-.5);atlas.scale(.71+rand()*.288,1);
    let drop=atlas.createRadialGradient(0,1,0,0,0,size*.46);
    drop.addColorStop(0,'#01ff03ff');drop.addColorStop(.35,'#02ec0dfd');
    drop.addColorStop(.65,'#009b28fb');drop.addColorStop(.78,'#00557aea');
    drop.addColorStop(.845,'#001adad0');drop.addColorStop(1,'#00003d00');
    atlas.fillStyle=drop;atlas.fillRect(-23,-23,46,46);
    atlas.restore();
  }
  function dot(x,y,r,alpha,wet=false){
    g.globalAlpha=alpha;
    g.drawImage(atlas.canvas,size*Math.floor(rand()*24),wet?size:0,size,size,x-r,y-r,r*2,r*2);
  }
  function fall(n,defrost=0){
    for(let i=0;i<n;i++){
      const x=rand()*W,y=rand()*H,k=rand(),wet=rand()<.52+.41*defrost;
      dot(x,y,.00065+(k**3)*(wet?.00319:.0046),.18+rand()*.75,wet);
    }
  }
  function frost(n){
    for(let i=0;i<n;i++){
      const a=rand(),b=rand(),d=rand()**2.21,k=.00089+rand()**1.81*.0079;
      let x=W*b;
      const reach=.023+.0075*sin(11*x+2)+.0115*sin(16*x-.2)+.0063*sin(47*x)+.005*sin(91*x)+.0065*rand();
      let y=H-(.014+reach+.108*Math.abs(b-.5)**2.6)*d;
      if(a<.44)y=(.019+.667*reach)*d;
      if(a>.78){y=b*H;x=.042*b+(.045+.017*sin(18*b))*d;if(a>.89)x=W-x;}
      dot(x,y,k,.23+rand()*.734,rand()<.267);
    }
  }
  function iceFeathers(n){
    g.lineCap='round';
    g.strokeStyle='rgb(255,52,2)';
    for(let i=0;i<n;i++){
      let x=rand()*W,y=rand()<.55?0:H;
      const up=y===0?1:-1,a=(rand()-.5)*1.81;
      const length=.013+rand()**2*(up===1?.02:.041);
      g.save();g.translate(x,y);g.rotate(a);
      for(let j=0;j<21;j++){
        const t=j/21;g.globalAlpha=(.075+.36*rand())*(1.13-t);
        let l=length*(.026+rand()*.32)*(1.-t);
        g.lineWidth=.00037+rand()*.00076;
        g.beginPath();g.moveTo(0,up*length*t);
        g.lineTo((j%2?1:-1)*l,up*(length*t+l*.86));g.stroke();
      }
      g.restore();
    }
  }

  const uniforms={dayMode:{value:0},behind:lens.plate,bloom:lens.bloom,px:lens.px,canBend:{value:1},
   lantern:{value:new T.Vector2(.38,1.12)},glassPixel:{value:new T.Vector2(1/g.canvas.width,1/g.canvas.height)},film:{value:tex},smear:{value:0},lamp:{value:0},beam:{value:0},cold:{value:0},traffic:{value:0},mist:{value:0}};
  const mat=new T.ShaderMaterial({
    transparent:true,depthWrite:false,toneMapped:false,uniforms,
    vertexShader:`
      varying vec2 pos;
      void main(){pos=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
    `,
    fragmentShader:`
      varying vec2 pos;
      uniform sampler2D film,behind,bloom;
      uniform vec2 px,glassPixel,lantern;
      uniform float dayMode,lamp,beam,cold,traffic,mist,canBend,smear;
      float moisture(vec2 q){vec4 f=texture2D(film,q);return f.a*(f.g+f.r*.23);}
      void main(){
        vec2 p=pos;
        float border=min(min(p.x,1.-p.x)-p.y*.02666,min(p.y,1.-p.y)*.36);
        if(border<0.)discard;
        vec4 m=texture2D(film,p);
        vec3 f=m.rgb*m.a*smoothstep(.025,.107,m.a);
        vec2 q=(p-vec2(.255,.4))*vec2(2.1,1.);
        vec2 sunVec=(p-lantern)*vec2(2.2,1.);
        float flux=1./(1.+dot(sunVec,sunVec)*7.);
        float lit=lamp*(.176+.63*smoothstep(.18,1.,p.y)+.71*flux);
        float glint=traffic/(1.+dot(q,q)*8.);
        vec3 street=mix(vec3(1.,.703,.389),vec3(.654,.826,1.),cold);
        vec3 incident=street*lit+vec3(1.,.861,.667)*glint+dayMode*vec3(.49,.54,.597);
        float edge=1.-smoothstep(-.006,.041,border);
        float haze=mist*(.037+.83*edge);
        float crystal=f.r*(.58+.115*beam+.26*lit);
        float opacity=crystal+haze;
        vec3 glow=vec3(.298,.383,.49)+.132*beam+.407*incident+dayMode*vec3(.217,.193,.165);
        vec3 c=glow*crystal+haze*(vec3(.19,.203,.228)+incident*.29);
        if(m.a>.042){
          vec2 slope=vec2(moisture(p+glassPixel.xy*vec2(1,0))-moisture(p-glassPixel.xy*vec2(1,0)),
                          moisture(p+glassPixel.xy*vec2(0,1))-moisture(p-glassPixel.xy*vec2(0,1)));
          vec2 at=gl_FragCoord.xy*px;
          vec2 offset=vec2(-.026,-.043)*slope;
          vec3 refractColor=vec3(.08,.094,.111);
          vec3 highlight=incident*.56;
          if(canBend>.5){
            refractColor=texture2D(behind,clamp(at+offset,.0,1.)).rgb;
            highlight+=texture2D(bloom,clamp(at-offset*2.4,.0,1.)).rgb*1.64;
          }
          // Residual wiping marks catch diffuse light for a few seconds.
          float track=(1.-smoothstep(.043,.16,m.r))*smoothstep(.79,.96,m.b)
            *smoothstep(.43,.64,m.g)*(1.-smoothstep(.82,.93,m.g));
          float stripe=smear*track*min(.262,m.a)*.82;
          vec3 shine=vec3(.236,.326,.438)+incident*.37+highlight*.6;
          c+=stripe*shine;
          opacity+=stripe*.78;
          float wet=clamp(f.g+f.b,0.,1.);
          float rim=clamp(f.b*(1.-.64*f.r),.0,1.);
          vec3 normal=normalize(vec3(-slope*3.18,1.));
          vec3 halfVec=normalize(vec3(-.44-sunVec.x*.51,.68-sunVec.y*.2,1.));
          float s=pow(max(.0,dot(normal,halfVec)),22.);
          float glimmer=pow(max(0.,dot(normal,normalize(vec3(.74,-.84,1.)))),31.);
          vec3 reflected=(vec3(.165,.196,.269)+highlight*2.66+incident*.67)*s;
          reflected+=glimmer*vec3(.47,.539,.665)*(.64+.36*beam);
          c+=wet*(refractColor*.645+reflected+.102*incident)+rim*vec3(.013,.021,.032);
          opacity+=wet*.703+rim*.27;
          c+=max(0.,-slope.x*.39-slope.y)*crystal*(incident+.081);
        }
        gl_FragColor=vec4(c/max(.001,opacity),min(.92,opacity));
      }
    `
  });
  const screen=winterModel('Glass'),attr=screen.attributes.position
  let uv=new Float32Array(attr.count*2)
  for(let i=0;i<attr.count;i++){uv[2*i]=.5+attr.getX(i)/W;uv[2*i+1]=.5+attr.getY(i)/H}
  screen.setAttribute('uv',new T.BufferAttribute(uv,2))
  const glass=new T.Mesh(screen,mat);
  glass.position.set(W/2,H/2,0);mount.add(glass);

  // Live drops have their own surface normals, attached to the inclined glass.
  // One instanced draw keeps their movement independent from film uploads.
  const flakes=new T.CanvasTexture(atlas.canvas);
  flakes.minFilter=T.LinearFilter;flakes.generateMipmaps=false;
  const capacity=2180,quads=new T.InstancedBufferGeometry();
  const water=new T.InstancedBufferAttribute(new Float32Array(capacity*4),4).setUsage(T.DynamicDrawUsage);
  const freezing=new T.InstancedBufferAttribute(new Float32Array(capacity*4),4).setUsage(T.DynamicDrawUsage);
  quads.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));
  quads.setIndex([0,1,2,0,2,3]);quads.instanceCount=0;
  quads.setAttribute('water',water);quads.setAttribute('freeze',freezing);
  const lenses=new T.Mesh(quads,new T.ShaderMaterial({
    transparent:true,depthWrite:false,toneMapped:false,
    uniforms:{...uniforms,flakes:{value:flakes}},
    vertexShader:`
      attribute vec4 water,freeze;
      varying vec2 uvDrop,glassUV;
      varying vec4 state;
      varying float rad;
      void main(){
        state=freeze;uvDrop=position.xy;rad=water.z;
        vec2 stretch=vec2(.92+.055*sin(90.*freeze.y),1.+water.w);
        vec2 xy=uvDrop*stretch;
        xy.x+=freeze.w*xy.y;
        vec2 loc=water.xy+xy*rad;
        glassUV=loc/vec2(1.5,.53759);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(loc,.0006,1.);
      }
    `,
    fragmentShader:`
      varying vec2 uvDrop,glassUV;
      varying vec4 state;
      varying float rad;
      uniform sampler2D behind,bloom,flakes;
      uniform float dayMode,lamp,beam,cold,traffic,canBend;
      uniform vec2 px,lantern;
      void main(){
        vec2 p=uvDrop;
        float ice=state.x,seed=state.y;
        float inset=min(glassUV.x,1.-glassUV.x)-.02666*glassUV.y;
        if(inset<0.||glassUV.y<.0||glassUV.y>1.) discard;
        vec2 at=gl_FragCoord.xy*px;
        vec2 d=(glassUV-lantern)*vec2(2.5,1.);
        vec3 ambient=vec3(.39,.5,.68);
        vec3 street=mix(vec3(1.,.693,.37),vec3(.695,.868,1.),cold);
        float flux=lamp*(.19+.57/(.43+dot(d,d)));
        vec3 light=street*flux+vec3(1.,.82,.62)*traffic*.59+vec3(.485,.542,.586)*dayMode;
        // Wetting first narrows the branches into a ragged transparent lens.
        float snow=0.;
        if(ice>.001){
          vec2 tc=p*(.435+.197*(1.-ice))+.5;
          float noise=texture2D(flakes,vec2((floor(seed*24.)+clamp(tc.x,0.,1.))/24.,.5+.5*clamp(tc.y,0.,1.))).a;
          snow=ice*smoothstep(.02,.91,noise+.12*ice)*(1.-smoothstep(.72,1.,length(p)));
        }
        // The small lateral meander is fixed per bead. The lower edge bulges
        // under gravity while the contact line at the top remains pinned.
        p.x+=.052*sin(seed*76.+p.y*4.)+.061*p.y*p.x;
        p.y+=.043*cos(seed*87.+p.x*5.);
        float r=length(p);
        float aa=clamp(fwidth(r)*.52,.04,.32);
        float wet=(1.-smoothstep(.829-aa,.839+aa,r))*(1.-.84*ice);
        float alpha=wet+snow*(1.-wet);
        if(alpha<.022)discard;
        vec2 v=p*1.135;
        vec3 n=vec3(v,sqrt(max(.036,1.-dot(v,v))));
        // The exterior plate is already in display space. Inversion along
        // the water normal bends brighter road lights through the meniscus.
        vec2 bend=v*vec2(.042,.067)*(.5+min(1.3,rad*92.));
        vec3 lensColor=mix(vec3(.104,.129,.15),ambient*.47,(1.-smoothstep(-.65,.13,v.y)));
        vec3 hot=vec3(0.);
        if(canBend>.5){
          lensColor=texture2D(behind,clamp(at-bend,.002,.998)).rgb;
          hot=texture2D(bloom,clamp(at+bend*1.62,.002,.998)).rgb;
        }
        vec3 h=normalize(vec3(-.395-d.x*.52,.625-d.y*.52,1.));
        float sun=pow(max(0.,dot(n,h)),21.);
        float sky=pow(max(0.,dot(n,vec3(.476,-.667,.573))),18.);
        float inner=smoothstep(.51,.834,r);
        float caustic=smoothstep(.14,.81,-v.y)*smoothstep(.18,.76,r);
        vec3 rim=ambient*(.059+.424*caustic);
        vec3 liquid=lensColor*mix(.864,.108,inner)+rim;
        liquid+=(vec3(.71,.79,.87)+light*.97+hot*2.35)*sun;
        liquid+=(vec3(.57,.68,.76)+light*.44)*sky*(.52+.42*beam);
        liquid+=hot*(.7+inner*.48)+light*(.032+.21*caustic);
        vec3 crystal=vec3(.53,.622,.75)+.085*beam+light*.37;
        vec3 c=mix(liquid,crystal,snow/alpha);
        gl_FragColor=vec4(c,state.z*min(.965,alpha));
      }
    `
  }));
  lenses.name='Snow • melting on windscreen';lenses.frustumCulled=false;
  lenses.renderOrder=1;mount.add(lenses);
  const bladeMat=new T.MeshBasicMaterial({vertexColors:true,toneMapped:false});
  function wiper(x,lo,hi,start,end){
    const extra=.027,y=-.018;
    const geom=winterModel(x<.5?'Blade0':'Blade1');
    const model=new T.Mesh(geom,bladeMat);
    model.position.set(x,y,0);model.rotation.z=start;mount.add(model);
    const marks=[];
    for(let i=0;i<15;i++){
      const r=lo+rand()*(hi-lo);
      marks.push([r,.00088+.0016*rand(),.127+.18*rand()]);
      marks.push([r+.0025+rand()*.001,.00084,.09+.107*rand()]);
      if(i%3===0)marks.push([r-.003,.004+rand()*.006,.06]);
    }
    return {x,y,lo,hi,extra,start,end,model,marks};
  }
  const blades=[wiper(.136,.061,.551,.054,1.644),wiper(.716,.072,.546,.051,1.967)];
  function sweep(b,from,to){
    const a=b.start+(b.end-b.start)*from,z=b.start+(b.end-b.start)*to;
    const dir=z>a?1:-1;
    const {x,y,lo,hi,extra}=b;
    // Tip and heel follow different radii and angular offsets on a bent arm.
    const alpha=Math.atan2(extra,lo),beta=Math.atan2(extra,hi);
    const outer=Math.hypot(hi,extra),inner=Math.hypot(lo,extra);
    g.save();g.translate(x,y);
    g.globalCompositeOperation='destination-out';g.globalAlpha=.976;
    g.beginPath();g.arc(0,0,outer,a+beta-.009*dir,z+beta+.009*dir,dir<0);
    g.arc(0,0,inner,z+alpha+.009*dir,a+alpha-.009*dir,dir>0);
    g.closePath();g.fill();
    g.globalCompositeOperation='source-over';g.strokeStyle='#00b5ff';
    for(const [r,width,amount] of b.marks){
      const offset=Math.atan2(extra,r);
      g.globalAlpha=amount*(.68+.32*rand());g.lineWidth=width;
      g.beginPath();g.arc(0,0,Math.hypot(r,extra),a+offset-.009*dir,z+offset+.009*dir,dir<0);g.stroke();
    }
    for(let i=0;i<Math.ceil(Math.abs(a-z)*121);i++){
      const angle=a+beta+rand()*(z-a),r=outer+rand()*.007;
      dot(r*cos(angle),r*sin(angle),.001+rand()*.004,rand()*.55);
    }
    // Leave pushed slush at the two extremes of the arc.
    if((to>.976&&dir>0)||(to<.025&&dir<0)){
      g.rotate(z);
      for(let i=0;i<92;i++)dot(lo+rand()*(hi-lo),extra+dir*rand()*.009,.001+rand()*.004,.1+rand()*.46);
    }
    g.restore();
  }
  // Surface tension pins small drops. Larger ones gather water and slip;
  // the exposed edge of each flake softens before the core melts.
  let melt=0,elapsed=0,prev=0,prevWash=0,washLife=0,fog=.085,rate=0,lastAmount=-1;
  const drops=[],grid=new Int16Array(150*54);
  function seed(x,y,heat,initial=false,wash=false){
    if(drops.length>=capacity)return;
    const t=rand(),frozen=!wash&&rand()<.415-.217*heat;
    const r=wash?.0016+.007*rand():.00181+.00593*t*t;
    const snowLife=frozen?.48+4.25*rand():0;
    const lifespan=wash?.27+rand()*1.7:2.22+rand()*4.83;
    const age=initial?rand()*(snowLife+lifespan):0;
    const slip=wash||rand()<(r-.0015)*58;
    drops.push({x,y,ox:x,oy:y,r,
      snowLife,life:snowLife+lifespan,age,slip,wash,
      seed:rand(),phase:rand()*PI*2,alpha:.64+.33*rand(),drag:.19+rand()*.84,
      dx:0,dy:0});
  }
  function hitByBlade(b,from,to){
    const a=b.start+(b.end-b.start)*Math.min(from,to);
    const z=b.start+(b.end-b.start)*Math.max(from,to);
    const ax=cos(a),ay=sin(a),bx=cos(z),by=sin(z);
    for(let i=0;i<drops.length;i++){
      const d=drops[i],x=d.x-b.x,y=d.y-b.y;
      const r2=x*x+y*y,eps=d.r+.003;
      if(r2<(b.lo-eps)**2||r2>(b.hi+eps)**2)continue;
      if(y*ax-x*ay>b.extra-eps&&y*bx-x*by<b.extra+eps)d.life=0;
    }
  }
  function updateDrops(dt,heat,speed,amount,car,wet,filmDue,a){
    const activity=amount/1.65;
    rate+=dt*(77+101*speed)*(1+heat*.36)*activity;
    for(;rate>=1;rate--)seed(rand()*W,rand()*H,heat);
    if(wet>1.08||wet>prevWash){
      for(const x of [.32,.94]){
        for(let i=0;i<Math.ceil(242*dt);i++){
          const p=Math.sqrt(rand());
          seed(x+p*(rand()-.5)*.51,.06+p*(.11+.244*rand()),0,false,true);
        }
      }
    }
    if(prev!==a)for(const b of blades)hitByBlade(b,prev,a);
    let count=0;
    const sideWind=Math.min(1,Math.max(-1,-(car.ax||0)*.05));
    grid.fill(-1);
    for(let i=0;i<drops.length;i++){
      const d=drops[i];
      d.age+=dt*(1+.31*speed+heat*(d.age<d.snowLife?3.7:1.04));
      const remaining=d.life-d.age;
      if(remaining<=0||d.y<0||d.y>H||d.x<0||d.x>W)continue;
      const ice=d.snowLife>0?Math.min(1,Math.max(0,1.31-1.31*d.age/d.snowLife)):0;
      const radius=d.r*(1+ice*.978)+ice*.0019;
      const alpha=d.alpha*Math.min(1,remaining*1.48)*Math.min(1,.53+d.age*8.5);
      if(ice<.23&&d.slip){
        const stick=.53+.47*sin(d.age*4.53+d.phase);
        const speedY=((.017+6.84*d.r)*d.drag*(.1+stick*1.36)+heat*.016)*(d.wash?2.36:1);
        d.dy+=(-speedY+.024*speed-d.dy)*Math.min(1,dt*11);
        const speedX=(.48*sideWind+.26*sin(d.phase+d.age*8.4))*speedY;
        d.dx+=(speedX-d.dx)*Math.min(1,dt*7);
        d.y+=d.dy*dt;d.x+=d.dx*dt;
        if(filmDue){
          g.strokeStyle='#00db8a';g.globalAlpha=.22;g.lineCap='round';
          g.lineWidth=d.r*.515;g.beginPath();g.moveTo(d.ox,d.oy);g.lineTo(d.x,d.y);g.stroke();
          if(rand()<.24)dot(d.ox,d.oy,d.r*.455,.55,true);
          d.ox=d.x;d.oy=d.y;
        }
      }
      // Approximate coalescence in 10 mm bins: bounded O(N) even in a storm.
      const id=Math.floor(d.y*100)*150+Math.floor(d.x*100);
      if(ice<.25&&id>=0&&id<grid.length){
        const old=grid[id],other=old<0?null:drops[old];
        if(other&&(other.x-d.x)**2+(other.y-d.y)**2 < .42*(other.r+d.r)**2){
          other.r=Math.min(.0084,Math.hypot(d.r,other.r));
          other.slip=other.r>.0055;
          continue;
        }
        grid[id]=count;
      }
      drops[count]=d;
      const stretch=Math.min(.61,Math.abs(d.dy)*7);
      water.setXYZW(count,d.x,d.y,radius,stretch);
      freezing.setXYZW(count,ice,d.seed,alpha,-d.dx*5);
      count++;
    }
    drops.length=count;quads.instanceCount=count;
    water.needsUpdate=freezing.needsUpdate=true;
  }
  return function updateGlass(dt,s,car,precip=1.65){
    const amount=Number.isFinite(precip)?Math.max(0,Math.min(2.5,precip)):1.65,ratio=amount/1.65;
    const a=s.wipe||0,light=s.light||0,lamp=s.lamp||0,wet=s.wash||0;
    const heat=s.defrost?1:(s.heat||0)*.066;
    uniforms.dayMode.value=s.day?1:0;uniforms.canBend.value=Number(s.quality>0);
    uniforms.lantern.value.set(.294+.063*(s.lampX||0),.924+.052*(s.lampZ||0));
    uniforms.lamp.value=lamp;uniforms.cold.value=s.cold?1:0;
    uniforms.traffic.value=s.traffic||0;uniforms.beam.value=light===2?1:light*.66;
    bladeMat.color.setScalar(.39+.91*lamp+.18*light);
    fog+=((.12-.108*heat)-fog)*(1-Math.exp(-dt*(.058+.63*heat)));
    uniforms.mist.value=fog*Math.min(1,ratio);
    if(a!==prev)for(const blade of blades)blade.model.rotation.z=blade.start+(blade.end-blade.start)*a;
    washLife=wet>0?3.8:Math.max(0,washLife-dt);
    // Dry glass needs no full-screen fragment pass, even with running wipers.
    if(!amount&&!washLife){
      if(glass.visible){
        glass.visible=lenses.visible=false;drops.length=quads.instanceCount=0;
        g.clearRect(-.01,-.01,W+.02,H+.02);
        uniforms.smear.value=rate=elapsed=melt=0;
      }
      lastAmount=0;prev=a;prevWash=wet;return;
    }
    glass.visible=lenses.visible=true;
    // Seed on first exposure, and scale coverage immediately with the slider.
    const changed=amount!==lastAmount;
    if(changed){
      const extra=(amount-Math.max(0,lastAmount))/1.65;
      if(extra<0){
        g.globalCompositeOperation='destination-out';g.globalAlpha=Math.min(1,1-amount/lastAmount);
        g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over';
        for(const d of drops)if(!d.wash&&rand()*lastAmount>amount)d.life=0;
      }else if(extra>0){
        fall(1920*extra,heat);frost(11440*extra);iceFeathers(216*extra);
        for(let i=0;i<Math.ceil(482*extra);i++)seed(rand()*W,rand()*H,heat,true);
      }
      lastAmount=amount;
    }
    if(dt<=0&&!changed)return;
    elapsed+=dt;melt+=dt;
    const moving=a!==prev,speed=Math.min(1,Math.abs(car.speed||0)/24);
    uniforms.smear.value=moving?Math.min(1,ratio+wet):uniforms.smear.value*Math.exp(-dt*(.87+.96*heat));
    const filmDue=elapsed>=.097;
    if(filmDue){
      if(melt>.8-.46*heat){
        g.globalCompositeOperation='destination-out';
        g.globalAlpha=1-Math.exp(-melt*(.049+.081*speed+heat*.24));
        g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over';melt=0;
      }
      fall(Math.floor((82+193*speed)*ratio*elapsed),heat);
      frost(Math.floor((204+171*speed)*ratio*elapsed));
      if(rand()<.49*ratio&&!heat)iceFeathers(1);
      elapsed=0;
    }
    updateDrops(dt,heat,speed,amount,car,wet,filmDue,a);
    if(!changed&&!filmDue&&!moving&&wet===0){prevWash=wet;return;}
    if(wet>0&&(wet>prevWash||wet>1.08)){
      for(const x of [.32,.94]){
        for(let i=0;i<Math.ceil(720*dt);i++){
          const p=Math.sqrt(rand());
          dot(x+p*(rand()-.5)*.53,.033+p*(.115+.24*rand()),rand()*.009+.001,.63,true);
        }
      }
    }
    if(moving)for(const blade of blades)sweep(blade,prev,a);
    prev=a;prevWash=wet;tex.needsUpdate=true;
  };
}
