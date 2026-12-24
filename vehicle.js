// Local axes in metres: right and forward. Positive yaw and steering turn right.
// Call step at 120 Hz. The steering rack and engine use continuous inputs even
// when the input device only reports 0 and 1.
export function makeCar(surface, nearby=()=>[], impact=()=>{}) {
  const clamp=(x,a,b)=>Math.max(a,Math.min(x,b)), sat=x=>clamp(x,0,1);
  const approach=(a,b,rate,h)=>a+(b-a)*(1-Math.exp(-rate*h));
  const tyres={
    // Peak grip, rolling resistance, road roughness (m), characteristic slip angle
    wet:    [.96,.012,.0024,.085],
    packed: [.66,.019,.0040,.111],
    loose:  [.51,.044,.0090,.147],
    ice:    [.24,.009,.0017,.070],
    slush:  [.435,.057,.0120,.171]
  };
  const vmax=120/3.6
  function limitSpeed(){
    const u=Math.hypot(a.speed,a.lateral)
    if(u>vmax){const k=vmax/u;a.speed*=k;a.lateral*=k}
  }
  let mass=1510, inertia=2450, g=9.81, radius=.317, finalDrive=3.23;
  const ratios=[0,4.23,2.52,1.66,1.22,1.00];
  let wheelbase=2.76, height=.54;
  const wheels=[[-.745,1.346],[.745,1.346],[-.748,-1.414],[.748,-1.414]].map(([side,fwd])=>({side,fwd}));
  let holdTurn=0,turnDir=0,rackRate=0,autoDelay=0,gas,brake,hand,shiftTime,reverseTime,impactCooldown,revCut,startFlare,compression,tip;
  let turnLoad=0,slideLoad=0,handMemory=0;
  const a={wheels,reset,repair,ignite,shift,step,tune,model:0};
  function tune(id){
    a.model=id
    const row=[[1510,2450,.317,3.23,.745,1.346,1.414],[970,1375,.302,3.91,.678,1.212,1.212],[2050,3670,.349,2.93,.8,1.52,1.52],
     [945,1320,.295,3.83,.699,1.23,1.23],[1920,2980,.344,3.15,.814,1.484,1.484],
     [1475,2590,.325,3.46,.72,1.4,1.4],[1310,2050,.343,3.42,.703,1.207,1.207],[1220,1695,.353,4.1,.738,1.10,1.10]][id]
    mass=row[0];inertia=row[1];radius=row[2];finalDrive=row[3];wheelbase=row[5]+row[6]
    wheels.forEach((w,i)=>{
      w.side=(i%2?1:-1)*(row[4]+(!id&&i>=2?.003:0))
      w.fwd=i<2?row[5]:-row[6]
    })
    reset(a.x,a.z,a.yaw)
  }
  function wheelCoords() {
    const c=Math.cos(a.yaw), s=Math.sin(a.yaw);
    for(const w of wheels) {
      w.x=a.x+w.side*c+w.fwd*s; w.z=a.z+w.side*s-w.fwd*c;
      w.surface=surface(w.x,w.z)||'packed';
    }
  }
  function reset(x=0,z=0,yaw=0) {
    Object.assign(a,{x,z,yaw,gear:1,running:false,rpm:0,starting:0,distance:0,throttle:0,brake:0,clutch:0,hand:0});
    repair();
  }
  function repair(){
    Object.assign(a,{lateral:0,speed:0,steer:0,yawRate:0,ax:0,az:0,pitch:0,roll:0,heave:0,slip:0,drift:0,
      damage:0,dent:[0,0,0,0,0,0],leftLight:1,rightLight:1,pull:0,disabled:false,shock:0,shiftTime:0,rumble:0,feedback:0,handAngle:0,handRate:0,bankDrag:0,bankLoad:0});
    turnLoad=slideLoad=handMemory=0;
    holdTurn=turnDir=rackRate=autoDelay=gas=brake=hand=shiftTime=reverseTime=impactCooldown=revCut=startFlare=compression=tip=0;
    for(const w of wheels) Object.assign(w,{load:mass*g/4,travel:0,velocity:0,bed:0,rut:0,spray:0,spin:0,phase:0,bank:0,plume:0,shear:0,slip:0,skid:0,locked:false,damage:0});
    wheelCoords();
  }
  function ignite() {
    if(a.running||a.starting>0){a.running=false; a.starting=0; return}
    if(!a.disabled) a.starting=.56;
  }
  function shift(delta) {
    if(!delta||shiftTime>.18) return;
    const next=clamp(a.gear+Math.sign(delta),-1,5);
    if(next===a.gear || next*a.speed < -2) return;
    a.gear=next;
    shiftTime=.246;autoDelay=.76;
  }
  // Collision impulses are applied at the nearest point on a rounded body box.
  function collide() {
    const c=Math.cos(a.yaw), s=Math.sin(a.yaw);
    for(const ob of nearby(a.x,a.z)) {
      const dx=ob.x-a.x,dz=ob.z-a.z,r=ob.r+.18;
      if(dx*dx+dz*dz>(r+2.63)**2) continue;
      const u=c*dx+s*dz,v=s*dx-c*dz;
      const half=[.70,.625,.765,.635,.752,.699,.687,.707][a.model]
      let x=clamp(u,-half,half),f=clamp(v,-[2.24,2.1,2.51,1.87,2.49,2.39,2.31,1.84][a.model],[2.12,1.68,2.26,1.87,2.15,2.05,1.84,1.58][a.model]);
      let nx=x-u,nf=f-v;
      const dist=Math.sqrt(nx*nx+nf*nf);
      if(dist>=r) continue;
      if(dist>.000001){nx/=dist;nf/=dist}
      else {nx=u>0?-1:1; nf=0}
      const push=(r-dist+.0001);
      a.x+=push*(nx*c+nf*s); a.z+=push*(nx*s-nf*c);
      x-=nx*.18; f-=nf*.18;
      const vx=(ob.vx||0), vz=(ob.vz||0), other=ob.kind==='car';
      const rx=a.lateral+a.yawRate*f-(vx*c+vz*s), rf=a.speed-a.yawRate*x-(vx*s-vz*c);
      const closing=-(nx*rx+nf*rf);
      if(closing<=0) continue;
      const arm=f*nx-x*nf;
      const invM=1/mass+(other?1/1450:0);
      const normal=closing*1.13/(invM+arm*arm/inertia);
      const tangent=clamp((nf*rx-nx*rf)/(invM+(f*nf+x*nx)**2/inertia),-normal*.43,normal*.43);
      const jx=nx*normal-nf*tangent,jf=nf*normal+nx*tangent;
      a.lateral+=jx/mass; a.speed+=jf/mass;
      a.yawRate=clamp(a.yawRate+(f*jx-x*jf)/inertia,-4.7,4.7);
      const side=x<0?-1:1, front=clamp(f/1.68,-1,1);
      const intensity=sat(closing/(other?20:17));
      if(other&&ob.hit) ob.hit(-(jx*c+jf*s)/1450,-(jx*s-jf*c)/1450,intensity);
      if(closing<.62||(impactCooldown>0 && intensity<a.shock*.8)) continue;
      const local=(ob.kind==='pole'?1.24:1)*intensity;
      const region=(f>1?0:f<-.95?4:2)+(x>0?1:0);
      const crush=.12*local+1.15*local**1.8;
      a.dent[region]=sat(a.dent[region]+crush);
      if(Math.abs(x)<.44) a.dent[region^1]=sat(a.dent[region^1]+crush*(1-Math.abs(x)/.44));
      a.damage=sat(a.damage+crush*(f>1?.78:.49));
      const w=wheels[(f<0?2:0)+(x>0?1:0)];
      w.damage=sat(w.damage+crush*(Math.abs(x)>.48?1:.45)*(Math.abs(f)>.6?1:.55));
      w.locked=w.damage>.88;
      a.pull=clamp((wheels[1].damage-wheels[0].damage)*.087+(wheels[3].damage-wheels[2].damage)*.023,-.085,.085);
      a.leftLight=1-sat((a.dent[0]-.10)*3.25);
      a.rightLight=1-sat((a.dent[1]-.10)*3.25);
      if(a.damage>=.94||a.dent[0]+a.dent[1]>1.5) a.disabled=true;
      if(a.disabled||local>.79){a.running=false;a.starting=0}
      impactCooldown=.17; a.shock=intensity;
      compression+=intensity*.15;tip-=intensity*front*.53;
      impact(intensity,side,front,ob.kind);
    }
  }
  function step(h,input={}) {
    autoDelay-=h;impactCooldown-=h; shiftTime=Math.max(0,shiftTime-h); revCut-=h;
    a.shiftTime=shiftTime;
    a.shock*=Math.exp(-6.4*h);
    const v=Math.abs(a.speed), speed=Math.hypot(a.speed,a.lateral);
    let throttle=sat(input.gas||0), pedal=sat(input.brake||0);
    const manual=!!input.manual;
    const arcade=input.arcade===true;
    // The quicker map has more torque and a less restrictive first gear.
    // Keep lateral response and the steering ratio independent of the map.
    const sport=input.sport===false?0:1;
    const launch=sat(1-Math.abs(a.drift)*4.4-Math.abs(a.yawRate)*.38-a.hand*1.3);
    if(!manual) {
      if(a.gear===0 && shiftTime===0) a.gear=1;
      if(a.gear<0){let t=pedal;pedal=throttle;throttle=t}
      if(pedal>.1&&throttle<.1&&v<.55&&shiftTime===0){
        reverseTime+=h;
        if(reverseTime>(a.gear<0?.12:.36)){
          a.gear=a.gear<0?1:-1;reverseTime=0;shiftTime=.21;
          throttle=pedal;pedal=0;
        }
      } else reverseTime=0;
      if(a.gear>0&&shiftTime===0){
        const roadRpm=v*finalDrive*ratios[a.gear]*30/(Math.PI*radius);
        // An assisted shift drops the drive torque. Avoid doing that in
        // the middle of a slide or twice in a row after lifting the pedal.
        const sliding=Math.abs(a.drift)>.124||hand>.145||input.hand>.3
        const allowChange=(!sliding&&autoDelay<=0)||roadRpm<1260||roadRpm>6390
        if(allowChange){
          if(roadRpm>2920+2710*throttle+126*sport&&a.gear<5)shift(1)
          else if(roadRpm<1370+1100*throttle&&a.gear>1)shift(-1)
        }
      }
    }
    gas=approach(gas,throttle,throttle>gas?7+sport*4.5:13,h);
    brake=approach(brake,pedal,14,h);
    hand=approach(hand,sat(input.hand||0),20,h);
    a.throttle=gas; a.brake=brake; a.hand=hand;
    const inputSteer=clamp(input.steer||0,-1,1);
    // Keep parking, reverse and impact impulses on the unassisted tyre model.
    // The short handbrake memory fades as the rear tyres take up drive again.
    const blend=arcade&&!a.disabled?sat((a.speed-2.8)/3.7)*(1-.67*a.damage)*(1-sat(a.shock*3)):0;
    if(arcade){
      turnLoad=approach(turnLoad,inputSteer,inputSteer*turnLoad<0?10:inputSteer?12:7,h);
      const powerSlide=a.running&&a.gear>0?gas*(1-sat(input.clutch||0)):0;
      handMemory=Math.max(hand,handMemory*Math.exp(-h*(powerSlide>.3?.87:1.55)));
      const load=sat((Math.abs(turnLoad)-.28)/.72)*powerSlide;
      slideLoad=approach(slideLoad,load,load>slideLoad?4.7:5.7,h);
    }else turnLoad=slideLoad=handMemory=0;

    // More front authority over the whole speed range. Full mechanical
    // lock remains available at parking speeds and with a wheel. A key tap
    // loads the front tyres immediately, then progressively winds the rack.
    const opposing=inputSteer*a.lateral>0&&a.speed>1
    const counter=opposing?Math.min(.39,Math.abs(a.drift)*.86):0
    const lock=.081+.509/(1+(v/8.03)**2.13)
    const angle=input.wheel?.59:Math.min(.59,lock+counter)
    const desired=inputSteer*angle
    const rate=input.wheel?35:desired*a.steer<0?15:inputSteer===0?11:9
    if(input.keys){
      const sign=Math.sign(inputSteer),opposite=inputSteer*a.steer<-.005
      if(sign!==turnDir)holdTurn=0
      turnDir=sign;holdTurn+=h
      let t=sat(holdTurn/(opposing?.28:.375))
      const gradual=t*t*(3-2*t)
      const wind=arcade?.674+.326*gradual:.313+.687*gradual
      let aim=inputSteer*Math.min(.59,lock*wind+counter*(.69+.31*gradual))
      // A loaded front tyre pulls the rack towards the travel direction.
      if(arcade&&sign&&input.trail!==false){
        const trail=sat((Math.abs(a.drift)-.135)/.34)*blend;
        aim+=trail*(clamp(a.drift+inputSteer*.17,-.55,.55)-aim);
      }
      if(!sign&&input.trail!==false&&a.speed>1){
        const trail=Math.atan2(a.lateral+1.346*a.yawRate,Math.max(3.,a.speed))
        const load=sat((Math.abs(trail)-.016)/.113)
        aim=clamp((trail-.115*Math.tanh(trail/.117)-a.yawRate*.126)*load,-.56,.56)
      }
      const omega=arcade?32:opposite?28:sign===0?21:22
      const acc=(aim-a.steer)*omega*omega-rackRate*2*omega
      rackRate=arcade?clamp(rackRate+h*clamp(acc,-38,38),-3.23,3.23):
        clamp(rackRate+h*clamp(acc,-19,19),-1.97,1.97)
      a.steer=clamp(a.steer+h*rackRate,-.59,.59)
      if(!sign&&Math.abs(a.steer)<.00008){a.steer=0;rackRate=0}
    }else{
      rackRate=holdTurn=turnDir=0
      let aim=desired;
      if(arcade&&!input.wheel&&input.trail!==false){
        const trail=sat((Math.abs(a.drift)-.135)/.34)*blend;
        aim+=trail*(clamp(a.drift+inputSteer*.17,-.55,.55)-aim);
      }
      a.steer+=clamp((aim-a.steer)*(1-Math.exp(-rate*h)),-h*2.24,h*2.24)
    }
    // Short, damped steering animation. The tyre angle still responds to
    // countersteering immediately. Hands remain on their side of the wheel.
    const handAim=-.962*Math.tanh(a.steer*3.48)
    const omega=16.8
    a.handRate+=(omega*omega*(handAim-a.handAngle)-2*omega*a.handRate)*h
    a.handAngle+=a.handRate*h
    const steer=a.steer+a.pull;
    if(a.starting>0) {
      a.starting=Math.max(0,a.starting-h);
      if(a.starting===0){a.running=true;startFlare=1}
    }
    startFlare*=Math.exp(-3*h);
    const ratio=finalDrive*(a.gear===-1?-3.89:ratios[a.gear]);
    const awd=a.model===7,axle=a.model===3?0:2;
    const spin=wheels[axle].spin+wheels[axle+1].spin;
    const driveRpm=Math.max(0,(awd?(spin+wheels[0].spin+wheels[1].spin)*.5:spin)*ratio*15/Math.PI);
    const clutchIn=1-sat(input.clutch||0);
    const engage=a.running&&ratio?clutchIn*sat(1-shiftTime/.212)*(1-hand)*sat((driveRpm-480)/560+gas*1.38):0;
    a.clutch=1-engage;
    const idle=780+startFlare*1220;
    const autoShift=!manual&&shiftTime>0&&ratio!==0;
    const freeRpm=autoShift?Math.max(idle,Math.abs(a.speed*ratio)*30/(Math.PI*radius)):
      (!manual&&ratio&&hand<.12&&clutchIn>.85?780+gas*1570:idle+gas*5640);
    const targetRpm=a.starting>0?225:!a.running?0:
      Math.max(idle,driveRpm*engage+(1-engage)*freeRpm,idle+gas*940*engage);
    a.rpm=approach(a.rpm,Math.min(6770,targetRpm),a.running?13:6,h);
    if(a.rpm>6480)revCut=.087;
    const engineTorque=[1,.49,1.64,.52,2.08,.78,1.19,.61][a.model]*(245-0.0000060*(a.rpm-4220)**2)*(1+sport*(.31+.074*sat(1-v/20)));
    a.firing=a.running&&!a.disabled&&revCut<=0;
    a.engineLoad=a.firing?gas*(autoShift?sat(1-shiftTime/.184):1):0;
    // Taper drive close to the governor, even with a manual gearbox.
    const throttleLimit=.34+.66*sat((vmax-speed)/1.44)
    a.engineLoad*=throttleLimit
    const power=a.engineLoad*engineTorque*(1-.44*a.damage);
    const coast=(1-gas)*Math.min(31,driveRpm*.009);
    const fade=1-sat((a.rpm-5670)/860)*.45;
    const gearLimit=!manual?(a.gear===1?.65+.14*sport:a.gear===-1?.52-.06*sport:a.gear===2?.92+.05*sport:1):1;
    const force=engage*(power*fade*gearLimit-coast)*ratio*.91/radius;
    // Finite preload and speed-sensitive locking at the differential.
    const diff=clamp((wheels[axle+1].spin-wheels[axle].spin)*41,-220-Math.abs(force)*.14,220+Math.abs(force)*.14);
    const vertical=mass*g;
    let grip=0;
    let fx=0,ff=0,moment=0,aligning=0,maxSlip=0,bump=0,roll=0,pitch=0;
    for(let i=0;i<4;i++){
      const w=wheels[i],rear=i>=2,right=i&1;
      const [mu,drag,rough,peak]=tyres[w.surface]||tyres.packed;
      const ground=w.bed+rough*(Math.sin(w.x*2.14-w.z*1.93)+.56*Math.sin(w.x*6.52+w.z*6.72)+.24*Math.sin(w.z*19.8-w.x*14.6));
      const transfer=mass*height*((rear?1:-1)*a.az/(wheelbase*2)+(right?-1:1)*a.ax/2.98);
      const normal=vertical*(rear?.244:.256)+transfer;
      const goal=ground+transfer/40500;
      w.velocity+=((goal-w.travel)*830-w.velocity*35)*h;
      w.travel+=w.velocity*h;
      w.load=Math.max(220,normal+clamp(ground-w.travel+transfer/40500,-.026,.026)*23800);
      bump+=w.travel*.25;roll+=(right?-1:1)*w.travel*.33;pitch+=(rear?1:-1)*w.travel*.181;
      const delta=rear?0:steer*(1+(right?1:-1)*steer*.24);
      const c=Math.cos(delta),s=Math.sin(delta);
      const vx=a.lateral+a.yawRate*w.fwd,vf=a.speed-a.yawRate*w.side;
      const side=vx*c-vf*s,line=vx*s+vf*c;
      const limit=mu*w.load*(mass*g/(4*w.load))**.14*(1-w.damage*.27);
      const stop=clamp((rear?brake*.89+hand*1.7:brake*1.22)+(w.locked||a.disabled?1.6:0),0,1.7);
      const driven=awd||(i&2)===axle;
      let drive=driven?force*.5+(i===axle?diff:-diff):0;
      if(awd){
        const lock=clamp((wheels[i|1].spin-wheels[i&2].spin)*24,-125,125);
        drive=force*.25+(right?-lock:lock);
      }
      // Project inertia along the tread and cap at the friction ellipse.
      const extra=w.spin*radius-line;
      // A full throttle start used to saturate wheel slip until the rev cut,
      // even on straight sections. Ease the torque as excess wheel speed builds.
      const snowGrip=({packed:.355,wet:.12,slush:.365,loose:.31,ice:.11})[w.surface]||0;
      let bite=limit*(1+sport*snowGrip*(.32+.68*launch));
      if(arcade){
        grip+=limit/vertical;
        // Extra low-speed traction still requires a driven contact
        // patch and respects the local friction, gear, clutch and damage.
        if(driven&&a.gear>0&&drive>0)bite*=1+(.236+.157*sport)*launch*sat((21-v)/10);
      }
      if(driven&&!manual && gas>.14&&drive*line>=-.25){
        const spin=Math.abs(extra),control=launch*sat((spin-.45-.062*v)/(.98+.04*v));
        const ceiling=bite*(.98-.16*sat(spin/5));
        drive+=(clamp(drive,-ceiling,ceiling)-drive)*control;
      }
      const brakeForce=stop*(4200+350*sport);
      let push=drive+extra*25/h;
      push-=clamp(push+line*mass/(4*h),-brakeForce,brakeForce);
      const spinning=sat(Math.abs(extra)/(3+Math.abs(line)*.55));
      const angleSlip=Math.atan2(side,Math.max(3.6,Math.abs(line)));
      // Tread deflection takes a short rolling distance to relax. Use a
      // separate relaxation length at each axle instead of instant force.
      const relaxation=rear?.385:.224;
      w.shear=approach(w.shear,angleSlip,Math.max(6.7,Math.abs(line))/relaxation,h)
      const norm=w.shear/peak*(rear?1.135:.924);
      const traction=bite*(1-.16*spinning)*(1-.24*sat(Math.abs(norm)/2));
      const longitudinal=clamp(push,-traction,traction);
      const spinForce=drive-longitudinal;
      const noBrake=w.spin*radius+spinForce*h/25;
      w.spin=clamp(noBrake-clamp(noBrake,-brakeForce*h/25,brakeForce*h/25),-70,83)/radius;
      if(w.locked||a.disabled) w.spin=0;
      w.phase=(w.phase+w.spin*h)%(Math.PI*2)
      const demand=Math.abs(longitudinal/bite)
      const driveSlip=driven?spinning*gas*(1-hand):0
      const available=Math.sqrt(Math.max(.064,1.-(.323+.09*driveSlip)*demand*demand))
      const lateralBudget=available*(1-.047*spinning)*(1-(rear?hand*.695:0))
      const excess=sat((Math.abs(norm)-1.34)/3.48)
      const fadeSide=1-(rear?.07:.307)*excess
      const sideForce=-limit*lateralBudget*Math.tanh(norm*1.54)*fadeSide
      // Contact patch trail decreases as the front tyres wash out.
      if(!rear)aligning-=sideForce*.044/(1+.56*norm*norm);
      const resistance=(drag*(1-.31*w.rut)*w.load+w.damage*140)*Math.tanh(line*1.7);
      const rightForce=sideForce*c+(longitudinal-resistance)*s;
      const forwardForce=(longitudinal-resistance)*c-sideForce*s;
      fx+=rightForce;ff+=forwardForce;
      moment+=w.fwd*rightForce-w.side*forwardForce;
      w.skid=spinning;
      w.slip=Math.max(spinning,sat((Math.abs(angleSlip)-peak*.75)/.43));
      if(rear)maxSlip=Math.max(maxSlip,w.slip);
    }
    fx-=a.lateral*speed*1.65; ff-=a.speed*speed*.44;
    if(blend>0){
      // Resolve forces along and across the actual path. The available
      // cornering acceleration follows all four loaded contact patches.
      const along=a.speed/speed,across=a.lateral/speed;
      let forward=fx*across+ff*along,sideways=fx*along-ff*across;
      const speedLoad=sat((speed-3.9)/4.5);
      const slide=sat(Math.abs(a.drift)/.49);
      const corner=turnLoad*grip*vertical*(1.12+.18*speedLoad)*(1-.24*hand);
      sideways+=(corner-sideways)*blend*(.39+.32*slide);
      // Spend the available engine power on sustaining a slide. Recover
      // only scrub losses, with less assistance above normal drift speeds.
      const drive=a.running&&a.gear>0?gas*clutchIn*(1-hand)*(1-brake)*sat(1-shiftTime/.21):0;
      const reserve=sat((22-speed)/9);
      const roadRpm=v*ratio*30/(Math.PI*radius);
      const headroom=sat((6510-roadRpm)/530);
      const available=engineTorque*gearLimit*ratio*.91/radius*headroom;
      const support=mass*grip*drive*(1-.65*a.damage)*(.17+reserve*2.36);
      forward+=blend*slide*clamp(support-forward,0,Math.max(0,Math.min(available,vertical*grip*.69)))*drive;
      fx=sideways*along+forward*across;
      ff=forward*along-sideways*across;
      // Apply a damped yaw moment relative to the velocity vector. A held
      // turn keeps changing heading even at steady slip. Nothing tracks a
      // world heading, programmed line, or fixed corner radius.
      const powerSlip=.53*slideLoad;
      const kick=handMemory*(.609-.456*slideLoad);
      const demand=turnLoad*speedLoad*(.079+powerSlip+kick)*clamp(1.165-.257*grip,.894,1.061);
      const pathRate=sideways/(speed*mass);
      const correction=(demand+a.drift)*(inputSteer===0?3.17:turnLoad*a.drift>0?3.25:3.85);
      const rate=pathRate+1.52*Math.tanh(correction/1.52);
      const gain=7.6+grip*4.1;
      const yawAssist=inertia*gain*(rate-a.yawRate);
      moment+=blend*.884*(yawAssist-moment);
    }
    // Resistance to breaking a fresh path acts along the actual travel
    // direction. Uneven loading of the tyres gently pulls toward the bank.
    if(speed>.001&&a.bankDrag>0){
      const drag=mass*Math.min(speed/h,a.bankDrag*(.96+.38*speed)*Math.tanh(speed*1.6))
      fx-=drag*a.lateral/speed;ff-=drag*a.speed/speed
      const imbalance=wheels[1].bank+wheels[3].bank-wheels[0].bank-wheels[2].bank
      moment+=clamp(imbalance*drag*.076,-960,960)*Math.tanh(a.speed)
    }
    const ax=fx/mass,az=ff/mass;
    a.ax=approach(a.ax,ax,8,h);a.az=approach(a.az,az,8,h);
    compression+=((bump-a.heave)*98-compression*13)*h;a.heave+=compression*h;
    tip+=((pitch-a.pitch)*122-tip*14)*h;a.pitch+=tip*h;
    a.roll=approach(a.roll,roll,9,h);
    a.feedback=approach(a.feedback,clamp(aligning/154,-1,1),29,h);
    a.rumble=approach(a.rumble,Math.abs(bump-a.heave)*75,8,h);
    a.slip=approach(a.slip,maxSlip,9,h);
    const u=a.lateral+h*ax,vf=a.speed+h*az;
    a.yawRate+=h*moment/inertia;
    const turn=h*a.yawRate, c=Math.cos(turn),s=Math.sin(turn);
    a.lateral=c*u-s*vf; a.speed=c*vf+s*u;
    if(speed<.024&&Math.abs(a.yawRate)<.06&&Math.abs(force)<100) {
      a.lateral=a.speed=a.yawRate=0;for(const w of wheels)w.spin=0;
    }
    limitSpeed()
    a.yaw+=turn;
    a.x+=h*(Math.cos(a.yaw)*a.lateral+Math.sin(a.yaw)*a.speed);
    a.z+=h*(Math.sin(a.yaw)*a.lateral-Math.cos(a.yaw)*a.speed);
    a.distance+=speed*h;
    collide();limitSpeed();wheelCoords();
    a.drift=Math.atan2(a.lateral,Math.max(1.5,Math.abs(a.speed)));
  }
  reset();
  return a;
}
