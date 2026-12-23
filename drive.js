function Gc(i,e,t){let n=document.createElement("section");n.id="touch",n.setAttribute("aria-label","\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435"),document.getElementById("game").after(n);let r=new Map,s=(o,c)=>{let l=document.createElement("div");l.className=o,n.append(l);for(let[u,h,f]of c){let p=document.createElement("button");p.dataset.drive=u,p.innerText=h,p.setAttribute("aria-label",f||h),l.append(p),p.onpointerdown=g=>{if(g.preventDefault(),!i.paused){if(p.hasPointerCapture?.(g.pointerId)===!1)try{p.setPointerCapture(g.pointerId)}catch{}t(),o!=="tools"&&(r.set(g.pointerId,u),p.classList.add("pressed")),e(u)}},p.onlostpointercapture=p.onpointercancel=p.onpointerup=g=>{r.delete(g.pointerId),p.classList.remove("pressed")},p.oncontextmenu=g=>g.preventDefault()}};s("tools",[["Escape","\u2161","\u041F\u0430\u0443\u0437\u0430"],["Digit6","\u0413\u0430\u0440\u0430\u0436"],["Digit3","\u041A\u0430\u043C\u0435\u0440\u0430"],["KeyO","\u266B","\u041C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u0430"],["KeyM","\u21BB","\u0420\u0435\u043C\u043E\u043D\u0442"]]),s("steer",[["KeyA","\u2039","\u0412\u043B\u0435\u0432\u043E"],["KeyD","\u203A","\u0412\u043F\u0440\u0430\u0432\u043E"]]),s("pedals",[["Space","\u0420\u0443\u0447\u043D\u0438\u043A"],["KeyS","\u0422\u043E\u0440\u043C\u043E\u0437","\u0422\u043E\u0440\u043C\u043E\u0437 \u0438 \u0437\u0430\u0434\u043D\u0438\u0439 \u0445\u043E\u0434"],["KeyW","\u0413\u0430\u0437"]]);function a(){r.clear(),n.querySelectorAll(".pressed").forEach(o=>o.classList.remove("pressed"))}return addEventListener("blur",a),{down:o=>{for(let c of r.values())if(c===o)return!0;return!1},update:()=>{n.hidden=i.paused||i.deck,n.hidden&&r.size&&a()},release:a}}function Wc(i){let e={total:0,best:0,pot:0,mult:1,time:0,left:0,result:0,last:0,coins:0,busted:!1,angle:0,points:[0,0,0,0],reset:t,tick:r};function t(){e.time=e.pot=e.left=e.result=e.angle=e.last=e.coins=0,e.points.fill(0),e.busted=!1,e.mult=1}function n(s){let a=Math.floor(e.pot);t(),!(a<2)&&(e.result=2.2,e.last=a,e.busted=s,s||(e.total+=a,e.best=Math.max(e.best,a),e.coins=i(a)))}function r(s,a){e.result=Math.max(0,e.result-a);let o=Math.hypot(s.speed,s.lateral),c=Math.abs(s.drift)*180/Math.PI;if(s.shock>.105||s.disabled||c>78){e.pot&&n(!0);return}if(o<4.2||s.speed<2.8||c<8||Math.abs(s.yawRate)<.075){e.left=Math.max(0,e.left-a),!e.left&&e.pot&&n(!1);return}e.time+=a,e.left=1.5,e.result=0,e.angle=c,e.mult=1+Math.min(4,Math.floor(e.time/1.6));let l=Math.min(1,(c-5)/29)*Math.min(1,(80-c)/24);for(let u=0;u<4;u++){let h=s.wheels[u],f=u<2?s.steer*(1+(u===1?1:-1)*.24):0,p=s.speed-s.yawRate*h.side,g=s.lateral+s.yawRate*h.fwd,v=Math.abs(g*Math.cos(f)-p*Math.sin(f)),m=Math.min(1,v/6),d=Math.min(1.35,h.load/3650)*(1-.36*h.damage),x=a*o*l*d*(1.22+m*7.7+3.1*h.slip)*e.mult;e.pot+=x,e.points[u]+=x}}return e}var oo=[["\u0413\u0440\u0430\u0444\u0438\u0442","#596373"],["\u0427\u0451\u0440\u043D\u044B\u0439 \u043E\u043D\u0438\u043A\u0441","#11141b"],["\u0410\u043B\u044C\u043F\u0438\u0439\u0441\u043A\u0438\u0439 \u0431\u0435\u043B\u044B\u0439","#f0f1ee"],["\u0422\u0438\u0442\u0430\u043D","#a0a9b5"],["\u041A\u0440\u0430\u0441\u043D\u044B\u0439 \u043B\u0430\u043A","#ca172f"],["\u0412\u0438\u0448\u043D\u044F","#690c26"],["\u041C\u0430\u043D\u0434\u0430\u0440\u0438\u043D","#ff6021"],["\u042F\u043D\u0442\u0430\u0440\u044C","#fcb72a"],["\u041C\u0430\u043B\u0430\u0445\u0438\u0442","#126349"],["\u041B\u0430\u0433\u0443\u043D\u0430","#06a6a6"],["\u041A\u043E\u0431\u0430\u043B\u044C\u0442","#1644c9"],["\u0422\u0435\u0445\u043D\u043E-\u0444\u0438\u043E\u043B\u0435\u0442\u043E\u0432\u044B\u0439","#59188d"]];function qc(i){/^#[0-9a-f]{6}$/i.test(i.paint)||(i.paint=oo[0][1]),(!Number.isFinite(i.coating)||i.coating<0||i.coating>100)&&(i.coating=70)}function Xc(i,e,t,n){let r=Math.hypot(i.lateral,i.speed),s=t.coating*.01,a=Math.min(1,r*.033),o=Math.max(i.bankLoad,...i.wheels.map(c=>c.plume));e.powder+=(s*(1-.59*a)-e.powder)*(1-Math.exp(-n*(.014+.043*a))),e.roadSnow+=(s*Math.min(1,.11+.27*i.slip+.87*o)-e.roadSnow)*(1-Math.exp(-n*(.017+.78*o+.07*i.slip)))}function Yc(i,e,t,n,r,s,a){let o=n.width>r*.92,c=o?0:n.width,l=o?n.height:0,u=Math.max(.24,(r-c)/(s-l)),h=e.yaw+t,f=Math.max(5.25,5.25/u+1.88)*(a===2?1.09:1);i.position.set(e.x-Math.sin(h)*f,1.53+f*.155,e.z+Math.cos(h)*f),i.fov=Math.min(104,2*Math.atan(Math.max(.36,.45/u)*s/(s-l))*180/Math.PI),i.lookAt(e.x,.73+e.heave,e.z),i.setViewOffset(r,s,c*.5,l*.5,r,s),i.updateProjectionMatrix(),i.updateMatrixWorld()}function Kc(i,e,t){let n=oo.find(r=>r[1]===e.paint)?.[0]||e.paint.toUpperCase();return'<div class="inspect bodyShots">'+[["\u0421\u043F\u0435\u0440\u0435\u0434\u0438",2.43],["\u0421\u0431\u043E\u043A\u0443",1.57],["\u0421\u0437\u0430\u0434\u0438",.67]].map(([r,s])=>`<button data-rotate="${s}" class="${i.angle===s?"active":""}">${r}</button>`).join("")+`</div>
  <div class="title"><strong>\u0426\u0432\u0435\u0442 \u043A\u0443\u0437\u043E\u0432\u0430</strong><span id="paintName">${n}</span></div>
  <div class="lacquers">`+oo.map(([r,s])=>`<button aria-label="${r}" title="${r}" style="--enamel:${s}" data-color="${s}" aria-pressed="${s===e.paint}"></button>`).join("")+`</div><label class="line">\u0421\u0432\u043E\u0439 \u043E\u0442\u0442\u0435\u043D\u043E\u043A<input type="color" id="customPaint" value="${e.paint}"></label>
  `+t("coating","\u0421\u043D\u0435\u0433 \u043D\u0430 \u043A\u0443\u0437\u043E\u0432\u0435",0,100,5,"%")+`<div class="pair"><button data-cover="0">\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u044C</button><button data-cover="100">\u0417\u0430\u0441\u044B\u043F\u0430\u0442\u044C \u0441\u043D\u0435\u0433\u043E\u043C</button></div>
  <p>\u041D\u0430 \u0445\u043E\u0434\u0443 \u0440\u044B\u0445\u043B\u044B\u0439 \u0441\u043D\u0435\u0433 \u0441\u043B\u0435\u0442\u0430\u0435\u0442 \u0441 \u043A\u0440\u044B\u0448\u0438. \u0412 \u0441\u0443\u0433\u0440\u043E\u0431\u0430\u0445 \u043E\u043D \u043D\u0430\u0431\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u0432 \u0430\u0440\u043A\u0438 \u0438 \u043E\u0441\u0435\u0434\u0430\u0435\u0442 \u043D\u0430 \u043F\u043E\u0440\u043E\u0433\u0430\u0445.</p>`}var lr=[["BMW 525i E34","2.5 \xB7 \u0420\u044F\u0434\u043D\u0430\u044F \u0448\u0435\u0441\u0442\u0451\u0440\u043A\u0430",0,"#596373"],["\u0412\u0410\u0417-2101","1.2 \xB7 \u041B\u0451\u0433\u043A\u0438\u0439 \u043A\u0443\u0437\u043E\u0432",120,"#bf4822"],["Mercedes-Benz S 500 W140","5.0 \xB7 V8",480,"#191a22"]],lo=50,Yf=10080*60*1e3;function Zc(i,e,t,n,r,s){qc(t);let a=t.garage??={};(!Number.isSafeInteger(a.coins)||a.coins<0)&&(a.coins=0),a.owned=lr.map((d,x)=>!x||a.owned?.[x]===!0),(!Number.isInteger(a.chosen)||!a.owned[a.chosen])&&(a.chosen=0),Number.isSafeInteger(a.until)||(a.until=0),a.colors=lr.map((d,x)=>/^#[0-9a-f]{6}$/i.test(a.colors?.[x])?a.colors[x]:x?d[3]:t.paint);let o=()=>a.until>Date.now(),c=a.chosen,l=()=>lr[a.chosen][0];function u(d){c=d,i.carView=d,i.enamel=a.colors[d]}function h(d){i.powder=d*.01,i.roadSnow=d*.003,t.coating=d}h(t.coating),u(c),e.tune(c);function f(d){!!i.garage!==d&&(i.garage=d,i.angle=2.43,u(a.chosen),r())}function p(d){let x=Math.max(1,Math.floor(d*(o()?1.5:1)/25));return a.coins+=x,n(),x}function g(d){/^#[0-9a-f]{6}$/i.test(d)&&(a.colors[c]=i.enamel=d,n(),r())}function v(d){let x=d.dataset;if(x.select!=null)u(+x.select);else if(x.rotate)i.angle=+x.rotate;else if(x.color)g(x.color);else if(x.cover!=null)h(+x.cover);else if(x.pass!=null)!o()&&a.coins>=lo&&(a.coins-=lo,a.until=Date.now()+Yf);else if(x.equip!=null){let _=a.owned[c]?0:lr[c][2];c!==a.chosen&&_<=a.coins&&(a.coins-=_,a.owned[c]=!0,a.chosen=c,e.tune(c),s())}else return!1;return n(),r(),!0}function m(d){let[x,_,y]=lr[c],L=a.owned[c],C=c===a.chosen,E=y-a.coins,D=new Date(a.until).toLocaleString("ru-RU",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"});return'<div class="wallet"><strong>\u0413\u0430\u0440\u0430\u0436</strong><span>'+a.coins+' \u20B5</span></div><div class="modelList">'+lr.map(([w,S,U],N)=>'<button data-select="'+N+'" aria-pressed="'+(N===c)+'"><i style="background:'+a.colors[N]+'"></i><strong>'+w+"</strong><em>"+(a.chosen===N?"\u041D\u0430 \u0434\u043E\u0440\u043E\u0433\u0435":a.owned[N]?"\u041A\u0443\u043F\u043B\u0435\u043D\u043E":U+" \u20B5")+"</em></button>").join("")+'</div><div class="line"><span>'+_+'</span><button class="equip" data-equip '+(C||!L&&E>0?"disabled":"")+">"+(C?"\u0412\u044B\u0431\u0440\u0430\u043D\u043E":L?"\u0412\u044B\u0431\u0440\u0430\u0442\u044C":E>0?"\u041D\u0443\u0436\u043D\u043E \u0435\u0449\u0451 "+E+" \u20B5":"\u041A\u0443\u043F\u0438\u0442\u044C \u0437\u0430 "+y+" \u20B5")+'</button></div><div class="club"><strong>\u041F\u043E\u0434\u043F\u0438\u0441\u043A\u0430 \xAB\u041A\u043B\u0443\u0431\xBB</strong><span>+50% \u043C\u043E\u043D\u0435\u0442 \u0437\u0430 \u0434\u0440\u0438\u0444\u0442</span><button data-pass '+(o()||a.coins<lo?"disabled":"")+">"+(o()?"\u0414\u043E "+D:"7 \u0434\u043D\u0435\u0439 \xB7 50 \u20B5")+"</button></div><p>\u0417\u0430\u0432\u0435\u0440\u0448\u0438 \u0437\u0430\u043D\u043E\u0441 \u0431\u0435\u0437 \u0443\u0434\u0430\u0440\u0430. \u041A\u0430\u0436\u0434\u044B\u0435 25 \u043E\u0447\u043A\u043E\u0432 \u043F\u0440\u0438\u043D\u043E\u0441\u044F\u0442 \u043C\u043E\u043D\u0435\u0442\u0443. \u041F\u043E\u0434\u043F\u0438\u0441\u043A\u0430 \u0431\u0435\u0437 \u0430\u0432\u0442\u043E\u043F\u0440\u043E\u0434\u043B\u0435\u043D\u0438\u044F. \u041F\u0440\u043E\u0433\u0440\u0435\u0441\u0441 \u0445\u0440\u0430\u043D\u0438\u0442\u0441\u044F \u0432 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435.</p>"+Kc(i,{...t,paint:i.enamel},d)}return{state:a,enter:f,reward:p,html:m,click:v,cover:h,paint:g,name:l}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Kf=0,$c=1,Zf=2;var su=1,nc=2,oi=3,Pi=0,en=1,Vt=2,Ri=0,Tr=1,Rr=2,Jc=3,jc=4,ic=5,ci=100,$f=101,Jf=102,jf=103,Qf=104,rc=200,Oa=201,ed=202,td=203,Go=204,us=205,nd=206,id=207,rd=208,sd=209,ad=210,od=211,ld=212,cd=213,hd=214,Wo=0,qo=1,Xo=2,Ir=3,Yo=4,Ko=5,Zo=6,$o=7,sc=0,ud=1,fd=2,Ii=0,dd=1,pd=2,md=3,gd=4,vd=5,xd=6,yd=7;var au=300,Pr=301,Dr=302,fs=303,Jo=304,Ba=306,Xt=1e3,Zi=1001,jo=1002,mn=1003,_d=1004;var Hs=1005;var Wt=1006,co=1007;var Nn=1008;var di=1009,ou=1010,lu=1011,ds=1012,ac=1013,pi=1014,Xn=1015,Ss=1016,oc=1017,lc=1018,Lr=1020,cu=35902,hu=1021,uu=1022,bn=1023,fu=1024,du=1025,Ar=1026,Ur=1027,cc=1028,hc=1029,Hr=1030,uc=1031;var fc=1033,pa=33776,ma=33777,ga=33778,va=33779,Qo=35840,el=35841,tl=35842,nl=35843,il=36196,rl=37492,sl=37496,al=37808,ol=37809,ll=37810,cl=37811,hl=37812,ul=37813,fl=37814,dl=37815,pl=37816,ml=37817,gl=37818,vl=37819,xl=37820,yl=37821,xa=36492,_l=36494,Ml=36495,pu=36283,bl=36284,wl=36285,Sl=36286;var ya=2300,Tl=2301,ho=2302,Qc=2400,eh=2401,th=2402;var Md=3200,bd=3201;var dc=0,wd=1,qn="",nn="srgb",Gr="srgb-linear",Va="linear",Ut="srgb";var cr=7680;var nh=519,Sd=512,Td=513,Ad=514,Ha=515,Ed=516,Cd=517,Rd=518,Id=519,Al=35044,Sn=35048;var ih="300 es",hi=2e3,_a=2001,Di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],rh=1234567,ls=Math.PI/180,ps=180/Math.PI;function ui(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[t&63|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function rn(i,e,t){return Math.max(e,Math.min(t,i))}function pc(i,e){return(i%e+e)%e}function Pd(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Dd(i,e,t){return i!==e?(t-i)/(e-i):0}function cs(i,e,t){return(1-t)*i+t*e}function Ld(i,e,t,n){return cs(i,e,1-Math.exp(-t*n))}function Ud(i,e=1){return e-Math.abs(pc(i,e*2)-e)}function Nd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function zd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Fd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function kd(i,e){return i+Math.random()*(e-i)}function Od(i){return i*(.5-Math.random())}function Bd(i){i!==void 0&&(rh=i);let e=rh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Vd(i){return i*ls}function Hd(i){return i*ps}function Gd(i){return(i&i-1)===0&&i!==0}function Wd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function qd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Xd(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+n)/2),u=a((e+n)/2),h=s((e-n)/2),f=a((e-n)/2),p=s((n-e)/2),g=a((n-e)/2);switch(r){case"XYX":i.set(o*u,c*h,c*f,o*l);break;case"YZY":i.set(c*f,o*u,c*h,o*l);break;case"ZXZ":i.set(c*h,c*f,o*u,o*l);break;case"XZX":i.set(o*u,c*g,c*p,o*l);break;case"YXY":i.set(c*p,o*u,c*g,o*l);break;case"ZYZ":i.set(c*g,c*p,o*u,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Un(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Dt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ts={DEG2RAD:ls,RAD2DEG:ps,generateUUID:ui,clamp:rn,euclideanModulo:pc,mapLinear:Pd,inverseLerp:Dd,lerp:cs,damp:Ld,pingpong:Ud,smoothstep:Nd,smootherstep:zd,randInt:Fd,randFloat:kd,randFloatSpread:Od,seededRandom:Bd,degToRad:Vd,radToDeg:Hd,isPowerOfTwo:Gd,ceilPowerOfTwo:Wd,floorPowerOfTwo:qd,setQuaternionFromProperEuler:Xd,normalize:Dt,denormalize:Un},tt=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xt=class i{constructor(e,t,n,r,s,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l)}set(e,t,n,r,s,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],p=n[5],g=n[8],v=r[0],m=r[3],d=r[6],x=r[1],_=r[4],y=r[7],L=r[2],C=r[5],E=r[8];return s[0]=a*v+o*x+c*L,s[3]=a*m+o*_+c*C,s[6]=a*d+o*y+c*E,s[1]=l*v+u*x+h*L,s[4]=l*m+u*_+h*C,s[7]=l*d+u*y+h*E,s[2]=f*v+p*x+g*L,s[5]=f*m+p*_+g*C,s[8]=f*d+p*y+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*s*u+n*o*c+r*s*l-r*a*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,f=o*c-u*s,p=l*s-a*c,g=t*h+n*f+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=h*v,e[1]=(r*l-u*n)*v,e[2]=(o*n-r*a)*v,e[3]=f*v,e[4]=(u*t-r*c)*v,e[5]=(r*s-o*t)*v,e[6]=p*v,e[7]=(n*c-l*t)*v,e[8]=(a*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(uo.makeScale(e,t)),this}rotate(e){return this.premultiply(uo.makeRotation(-e)),this}translate(e,t){return this.premultiply(uo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},uo=new xt;function mu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ms(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yd(){let i=ms("canvas");return i.style.display="block",i}var sh={};function as(i){i in sh||(sh[i]=!0,console.warn(i))}function Kd(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Zd(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function $d(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var At={enabled:!0,workingColorSpace:Gr,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Ut&&(i.r=fi(i.r),i.g=fi(i.g),i.b=fi(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Ut&&(i.r=Er(i.r),i.g=Er(i.g),i.b=Er(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===qn?Va:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Er(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ah=[.64,.33,.3,.6,.15,.06],oh=[.2126,.7152,.0722],lh=[.3127,.329],ch=new xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hh=new xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);At.define({[Gr]:{primaries:ah,whitePoint:lh,transfer:Va,toXYZ:ch,fromXYZ:hh,luminanceCoefficients:oh,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:ah,whitePoint:lh,transfer:Ut,toXYZ:ch,fromXYZ:hh,luminanceCoefficients:oh,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}});var hr,El=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{hr===void 0&&(hr=ms("canvas")),hr.width=e.width,hr.height=e.height;let n=hr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=hr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ms("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=fi(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(fi(t[n]/255)*255):t[n]=fi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Jd=0,Ma=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=ui(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(fo(r[a].image)):s.push(fo(r[a]))}else s=fo(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function fo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?El.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var jd=0,Kt=class i extends Di{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Zi,r=Zi,s=Wt,a=Nn,o=bn,c=di,l=i.DEFAULT_ANISOTROPY,u=qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=ui(),this.name="",this.source=new Ma(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==au)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xt:e.x=e.x-Math.floor(e.x);break;case Zi:e.x=e.x<0?0:1;break;case jo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xt:e.y=e.y-Math.floor(e.y);break;case Zi:e.y=e.y<0?0:1;break;case jo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=au;Kt.DEFAULT_ANISOTROPY=1;var _t=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],p=c[5],g=c[9],v=c[2],m=c[6],d=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,y=(p+1)/2,L=(d+1)/2,C=(u+f)/4,E=(h+v)/4,D=(g+m)/4;return _>y&&_>L?_<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(_),r=C/n,s=E/n):y>L?y<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),n=C/r,s=D/r):L<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(L),n=E/s,r=D/s),this.set(n,r,s,t),this}let x=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(h-v)/x,this.z=(f-u)/x,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cl=class extends Di{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Kt(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ma(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zt=class extends Cl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ba=class extends Kt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=mn,this.minFilter=mn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rl=class extends Kt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=mn,this.minFilter=mn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let c=n[r+0],l=n[r+1],u=n[r+2],h=n[r+3],f=s[a+0],p=s[a+1],g=s[a+2],v=s[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=v;return}if(h!==v||c!==f||l!==p||u!==g){let m=1-o,d=c*f+l*p+u*g+h*v,x=d>=0?1:-1,_=1-d*d;if(_>Number.EPSILON){let L=Math.sqrt(_),C=Math.atan2(L,d*x);m=Math.sin(m*C)/L,o=Math.sin(o*C)/L}let y=o*x;if(c=c*m+f*y,l=l*m+p*y,u=u*m+g*y,h=h*m+v*y,m===1-o){let L=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=L,l*=L,u*=L,h*=L}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],c=n[r+1],l=n[r+2],u=n[r+3],h=s[a],f=s[a+1],p=s[a+2],g=s[a+3];return e[t]=o*g+u*h+c*p-l*f,e[t+1]=c*g+u*f+l*h-o*p,e[t+2]=l*g+u*p+o*f-c*h,e[t+3]=u*g-o*h-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(r/2),h=o(s/2),f=c(n/2),p=c(r/2),g=c(s/2);switch(a){case"XYZ":this._x=f*u*h+l*p*g,this._y=l*p*h-f*u*g,this._z=l*u*g+f*p*h,this._w=l*u*h-f*p*g;break;case"YXZ":this._x=f*u*h+l*p*g,this._y=l*p*h-f*u*g,this._z=l*u*g-f*p*h,this._w=l*u*h+f*p*g;break;case"ZXY":this._x=f*u*h-l*p*g,this._y=l*p*h+f*u*g,this._z=l*u*g+f*p*h,this._w=l*u*h-f*p*g;break;case"ZYX":this._x=f*u*h-l*p*g,this._y=l*p*h+f*u*g,this._z=l*u*g-f*p*h,this._w=l*u*h+f*p*g;break;case"YZX":this._x=f*u*h+l*p*g,this._y=l*p*h+f*u*g,this._z=l*u*g-f*p*h,this._w=l*u*h-f*p*g;break;case"XZY":this._x=f*u*h-l*p*g,this._y=l*p*h-f*u*g,this._z=l*u*g+f*p*h,this._w=l*u*h+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+o+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-c)*p,this._y=(s-l)*p,this._z=(a-r)*p}else if(n>o&&n>h){let p=2*Math.sqrt(1+n-o-h);this._w=(u-c)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+l)/p}else if(o>h){let p=2*Math.sqrt(1+o-n-h);this._w=(s-l)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+h-n-o);this._w=(a-r)/p,this._x=(s+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+r*l-s*c,this._y=r*u+a*c+s*o-n*l,this._z=s*u+a*l+n*c-r*o,this._w=a*u-n*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,o),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=a*h+this._w*f,this._x=n*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(uh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(uh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*n),u=2*(o*t-s*r),h=2*(s*n-a*t);return this.x=t+c*l+a*h-o*u,this.y=n+c*u+o*l-s*h,this.z=r+c*h+s*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-n*c,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return po.copy(this).projectOnVector(e),this.sub(po)}reflect(e){return this.sub(po.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},po=new $,uh=new zn,mi=class{constructor(e=new $(1/0,1/0,1/0),t=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Pn):Pn.fromBufferAttribute(s,a),Pn.applyMatrix4(e.matrixWorld),this.expandByPoint(Pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Gs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gs.copy(n.boundingBox)),Gs.applyMatrix4(e.matrixWorld),this.union(Gs)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pn),Pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qr),Ws.subVectors(this.max,Qr),ur.subVectors(e.a,Qr),fr.subVectors(e.b,Qr),dr.subVectors(e.c,Qr),wi.subVectors(fr,ur),Si.subVectors(dr,fr),Bi.subVectors(ur,dr);let t=[0,-wi.z,wi.y,0,-Si.z,Si.y,0,-Bi.z,Bi.y,wi.z,0,-wi.x,Si.z,0,-Si.x,Bi.z,0,-Bi.x,-wi.y,wi.x,0,-Si.y,Si.x,0,-Bi.y,Bi.x,0];return!mo(t,ur,fr,dr,Ws)||(t=[1,0,0,0,1,0,0,0,1],!mo(t,ur,fr,dr,Ws))?!1:(qs.crossVectors(wi,Si),t=[qs.x,qs.y,qs.z],mo(t,ur,fr,dr,Ws))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ni=[new $,new $,new $,new $,new $,new $,new $,new $],Pn=new $,Gs=new mi,ur=new $,fr=new $,dr=new $,wi=new $,Si=new $,Bi=new $,Qr=new $,Ws=new $,qs=new $,Vi=new $;function mo(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Vi.fromArray(i,s);let o=r.x*Math.abs(Vi.x)+r.y*Math.abs(Vi.y)+r.z*Math.abs(Vi.z),c=e.dot(Vi),l=t.dot(Vi),u=n.dot(Vi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var Qd=new mi,es=new $,go=new $,Li=class{constructor(e=new $,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Qd.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;es.subVectors(e,this.center);let t=es.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(es,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(go.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(es.copy(e.center).add(go)),this.expandByPoint(es.copy(e.center).sub(go))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ii=new $,vo=new $,Xs=new $,Ti=new $,xo=new $,Ys=new $,yo=new $,gs=class{constructor(e=new $,t=new $(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ii.copy(this.origin).addScaledVector(this.direction,t),ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){vo.copy(e).add(t).multiplyScalar(.5),Xs.copy(t).sub(e).normalize(),Ti.copy(this.origin).sub(vo);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Xs),o=Ti.dot(this.direction),c=-Ti.dot(Xs),l=Ti.lengthSq(),u=Math.abs(1-a*a),h,f,p,g;if(u>0)if(h=a*c-o,f=a*o-c,g=s*u,h>=0)if(f>=-g)if(f<=g){let v=1/u;h*=v,f*=v,p=h*(h+a*f+2*o)+f*(a*h+f+2*c)+l}else f=s,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+l;else f=-s,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-a*s+o)),f=h>0?-s:Math.min(Math.max(-s,-c),s),p=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-s,-c),s),p=f*(f+2*c)+l):(h=Math.max(0,-(a*s+o)),f=h>0?s:Math.min(Math.max(-s,-c),s),p=-h*h+f*(f+2*c)+l);else f=a>0?-s:s,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(vo).addScaledVector(Xs,f),p}intersectSphere(e,t){ii.subVectors(e.center,this.origin);let n=ii.dot(this.direction),r=ii.dot(ii)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),u>=0?(s=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||o>r)||((o>n||n!==n)&&(n=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ii)!==null}intersectTriangle(e,t,n,r,s){xo.subVectors(t,e),Ys.subVectors(n,e),yo.crossVectors(xo,Ys);let a=this.direction.dot(yo),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ti.subVectors(this.origin,e);let c=o*this.direction.dot(Ys.crossVectors(Ti,Ys));if(c<0)return null;let l=o*this.direction.dot(xo.cross(Ti));if(l<0||c+l>a)return null;let u=-o*Ti.dot(yo);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mt=class i{constructor(e,t,n,r,s,a,o,c,l,u,h,f,p,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l,u,h,f,p,g,v,m)}set(e,t,n,r,s,a,o,c,l,u,h,f,p,g,v,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=r,d[1]=s,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=u,d[10]=h,d[14]=f,d[3]=p,d[7]=g,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/pr.setFromMatrixColumn(e,0).length(),s=1/pr.setFromMatrixColumn(e,1).length(),a=1/pr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=a*u,p=a*h,g=o*u,v=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=p+g*l,t[5]=f-v*l,t[9]=-o*c,t[2]=v-f*l,t[6]=g+p*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*u,p=c*h,g=l*u,v=l*h;t[0]=f+v*o,t[4]=g*o-p,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=p*o-g,t[6]=v+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*u,p=c*h,g=l*u,v=l*h;t[0]=f-v*o,t[4]=-a*h,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*u,t[9]=v-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*u,p=a*h,g=o*u,v=o*h;t[0]=c*u,t[4]=g*l-p,t[8]=f*l+v,t[1]=c*h,t[5]=v*l+f,t[9]=p*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,p=a*l,g=o*c,v=o*l;t[0]=c*u,t[4]=v-f*h,t[8]=g*h+p,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=p*h+g,t[10]=f-v*h}else if(e.order==="XZY"){let f=a*c,p=a*l,g=o*c,v=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+v,t[5]=a*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=o*u,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ep,e,tp)}lookAt(e,t,n){let r=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Ai.crossVectors(n,_n),Ai.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Ai.crossVectors(n,_n)),Ai.normalize(),Ks.crossVectors(_n,Ai),r[0]=Ai.x,r[4]=Ks.x,r[8]=_n.x,r[1]=Ai.y,r[5]=Ks.y,r[9]=_n.y,r[2]=Ai.z,r[6]=Ks.z,r[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],p=n[13],g=n[2],v=n[6],m=n[10],d=n[14],x=n[3],_=n[7],y=n[11],L=n[15],C=r[0],E=r[4],D=r[8],w=r[12],S=r[1],U=r[5],N=r[9],P=r[13],T=r[2],k=r[6],O=r[10],G=r[14],B=r[3],b=r[7],oe=r[11],le=r[15];return s[0]=a*C+o*S+c*T+l*B,s[4]=a*E+o*U+c*k+l*b,s[8]=a*D+o*N+c*O+l*oe,s[12]=a*w+o*P+c*G+l*le,s[1]=u*C+h*S+f*T+p*B,s[5]=u*E+h*U+f*k+p*b,s[9]=u*D+h*N+f*O+p*oe,s[13]=u*w+h*P+f*G+p*le,s[2]=g*C+v*S+m*T+d*B,s[6]=g*E+v*U+m*k+d*b,s[10]=g*D+v*N+m*O+d*oe,s[14]=g*w+v*P+m*G+d*le,s[3]=x*C+_*S+y*T+L*B,s[7]=x*E+_*U+y*k+L*b,s[11]=x*D+_*N+y*O+L*oe,s[15]=x*w+_*P+y*G+L*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],p=e[14],g=e[3],v=e[7],m=e[11],d=e[15];return g*(+s*c*h-r*l*h-s*o*f+n*l*f+r*o*p-n*c*p)+v*(+t*c*p-t*l*f+s*a*f-r*a*p+r*l*u-s*c*u)+m*(+t*l*h-t*o*p-s*a*h+n*a*p+s*o*u-n*l*u)+d*(-r*o*u-t*c*h+t*o*f+r*a*h-n*a*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],p=e[11],g=e[12],v=e[13],m=e[14],d=e[15],x=h*m*l-v*f*l+v*c*p-o*m*p-h*c*d+o*f*d,_=g*f*l-u*m*l-g*c*p+a*m*p+u*c*d-a*f*d,y=u*v*l-g*h*l+g*o*p-a*v*p-u*o*d+a*h*d,L=g*h*c-u*v*c-g*o*f+a*v*f+u*o*m-a*h*m,C=t*x+n*_+r*y+s*L;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/C;return e[0]=x*E,e[1]=(v*f*s-h*m*s-v*r*p+n*m*p+h*r*d-n*f*d)*E,e[2]=(o*m*s-v*c*s+v*r*l-n*m*l-o*r*d+n*c*d)*E,e[3]=(h*c*s-o*f*s-h*r*l+n*f*l+o*r*p-n*c*p)*E,e[4]=_*E,e[5]=(u*m*s-g*f*s+g*r*p-t*m*p-u*r*d+t*f*d)*E,e[6]=(g*c*s-a*m*s-g*r*l+t*m*l+a*r*d-t*c*d)*E,e[7]=(a*f*s-u*c*s+u*r*l-t*f*l-a*r*p+t*c*p)*E,e[8]=y*E,e[9]=(g*h*s-u*v*s-g*n*p+t*v*p+u*n*d-t*h*d)*E,e[10]=(a*v*s-g*o*s+g*n*l-t*v*l-a*n*d+t*o*d)*E,e[11]=(u*o*s-a*h*s-u*n*l+t*h*l+a*n*p-t*o*p)*E,e[12]=L*E,e[13]=(u*v*r-g*h*r+g*n*f-t*v*f-u*n*m+t*h*m)*E,e[14]=(g*o*r-a*v*r-g*n*c+t*v*c+a*n*m-t*o*m)*E,e[15]=(a*h*r-u*o*r+u*n*c-t*h*c-a*n*f+t*o*f)*E,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,u=s*o;return this.set(l*a+n,l*o-r*c,l*c+r*o,0,l*o+r*c,u*o+n,u*c-r*a,0,l*c-r*o,u*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,u=a+a,h=o+o,f=s*l,p=s*u,g=s*h,v=a*u,m=a*h,d=o*h,x=c*l,_=c*u,y=c*h,L=n.x,C=n.y,E=n.z;return r[0]=(1-(v+d))*L,r[1]=(p+y)*L,r[2]=(g-_)*L,r[3]=0,r[4]=(p-y)*C,r[5]=(1-(f+d))*C,r[6]=(m+x)*C,r[7]=0,r[8]=(g+_)*E,r[9]=(m-x)*E,r[10]=(1-(f+v))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=pr.set(r[0],r[1],r[2]).length(),a=pr.set(r[4],r[5],r[6]).length(),o=pr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Dn.copy(this);let l=1/s,u=1/a,h=1/o;return Dn.elements[0]*=l,Dn.elements[1]*=l,Dn.elements[2]*=l,Dn.elements[4]*=u,Dn.elements[5]*=u,Dn.elements[6]*=u,Dn.elements[8]*=h,Dn.elements[9]*=h,Dn.elements[10]*=h,t.setFromRotationMatrix(Dn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=hi){let c=this.elements,l=2*s/(t-e),u=2*s/(n-r),h=(t+e)/(t-e),f=(n+r)/(n-r),p,g;if(o===hi)p=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===_a)p=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=hi){let c=this.elements,l=1/(t-e),u=1/(n-r),h=1/(a-s),f=(t+e)*l,p=(n+r)*u,g,v;if(o===hi)g=(a+s)*h,v=-2*h;else if(o===_a)g=s*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},pr=new $,Dn=new Mt,ep=new $(0,0,0),tp=new $(1,1,1),Ai=new $,Ks=new $,_n=new $,fh=new Mt,dh=new zn,wn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],u=r[9],h=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(rn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-rn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(rn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-rn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(rn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-rn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dh.setFromEuler(this),this.setFromQuaternion(dh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";var vs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},np=0,ph=new $,mr=new zn,ri=new Mt,Zs=new $,ts=new $,ip=new $,rp=new zn,mh=new $(1,0,0),gh=new $(0,1,0),vh=new $(0,0,1),xh={type:"added"},sp={type:"removed"},gr={type:"childadded",child:null},_o={type:"childremoved",child:null},tn=class i extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new $,t=new wn,n=new zn,r=new $(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Mt},normalMatrix:{value:new xt}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.multiply(mr),this}rotateOnWorldAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.premultiply(mr),this}rotateX(e){return this.rotateOnAxis(mh,e)}rotateY(e){return this.rotateOnAxis(gh,e)}rotateZ(e){return this.rotateOnAxis(vh,e)}translateOnAxis(e,t){return ph.copy(e).applyQuaternion(this.quaternion),this.position.add(ph.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mh,e)}translateY(e){return this.translateOnAxis(gh,e)}translateZ(e){return this.translateOnAxis(vh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Zs.copy(e):Zs.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(ts,Zs,this.up):ri.lookAt(Zs,ts,this.up),this.quaternion.setFromRotationMatrix(ri),r&&(ri.extractRotation(r.matrixWorld),mr.setFromRotationMatrix(ri),this.quaternion.premultiply(mr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xh),gr.child=e,this.dispatchEvent(gr),gr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sp),_o.child=e,this.dispatchEvent(_o),_o.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xh),gr.child=e,this.dispatchEvent(gr),gr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ts,e,ip),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ts,rp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};tn.DEFAULT_UP=new $(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ln=new $,si=new $,Mo=new $,ai=new $,vr=new $,xr=new $,yh=new $,bo=new $,wo=new $,So=new $,To=new _t,Ao=new _t,Eo=new _t,Yi=class i{constructor(e=new $,t=new $,n=new $){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ln.subVectors(e,t),r.cross(Ln);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Ln.subVectors(r,t),si.subVectors(n,t),Mo.subVectors(e,t);let a=Ln.dot(Ln),o=Ln.dot(si),c=Ln.dot(Mo),l=si.dot(si),u=si.dot(Mo),h=a*l-o*o;if(h===0)return s.set(0,0,0),null;let f=1/h,p=(l*c-o*u)*f,g=(a*u-o*c)*f;return s.set(1-p-g,g,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(e,t,n,r,s,a,o,c){return this.getBarycoord(e,t,n,r,ai)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,ai.x),c.addScaledVector(a,ai.y),c.addScaledVector(o,ai.z),c)}static getInterpolatedAttribute(e,t,n,r,s,a){return To.setScalar(0),Ao.setScalar(0),Eo.setScalar(0),To.fromBufferAttribute(e,t),Ao.fromBufferAttribute(e,n),Eo.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(To,s.x),a.addScaledVector(Ao,s.y),a.addScaledVector(Eo,s.z),a}static isFrontFacing(e,t,n,r){return Ln.subVectors(n,t),si.subVectors(e,t),Ln.cross(si).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ln.subVectors(this.c,this.b),si.subVectors(this.a,this.b),Ln.cross(si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;vr.subVectors(r,n),xr.subVectors(s,n),bo.subVectors(e,n);let c=vr.dot(bo),l=xr.dot(bo);if(c<=0&&l<=0)return t.copy(n);wo.subVectors(e,r);let u=vr.dot(wo),h=xr.dot(wo);if(u>=0&&h<=u)return t.copy(r);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(n).addScaledVector(vr,a);So.subVectors(e,s);let p=vr.dot(So),g=xr.dot(So);if(g>=0&&p<=g)return t.copy(s);let v=p*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(xr,o);let m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return yh.subVectors(s,r),o=(h-u)/(h-u+(p-g)),t.copy(r).addScaledVector(yh,o);let d=1/(m+v+f);return a=v*d,o=f*d,t.copy(n).addScaledVector(vr,a).addScaledVector(xr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},$s={h:0,s:0,l:0};function Co(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var st=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=At.workingColorSpace){return this.r=e,this.g=t,this.b=n,At.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=At.workingColorSpace){if(e=pc(e,1),t=rn(t,0,1),n=rn(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Co(a,s,e+1/3),this.g=Co(a,s,e),this.b=Co(a,s,e-1/3)}return At.toWorkingColorSpace(this,r),this}setStyle(e,t=nn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nn){let n=gu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fi(e.r),this.g=fi(e.g),this.b=fi(e.b),this}copyLinearToSRGB(e){return this.r=Er(e.r),this.g=Er(e.g),this.b=Er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nn){return At.fromWorkingColorSpace(hn.copy(this),e),Math.round(rn(hn.r*255,0,255))*65536+Math.round(rn(hn.g*255,0,255))*256+Math.round(rn(hn.b*255,0,255))}getHexString(e=nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.fromWorkingColorSpace(hn.copy(this),t);let n=hn.r,r=hn.g,s=hn.b,a=Math.max(n,r,s),o=Math.min(n,r,s),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case n:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-n)/h+2;break;case s:c=(n-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=At.workingColorSpace){return At.fromWorkingColorSpace(hn.copy(this),t),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=nn){At.fromWorkingColorSpace(hn.copy(this),e);let t=hn.r,n=hn.g,r=hn.b;return e!==nn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Ei),this.setHSL(Ei.h+e,Ei.s+t,Ei.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ei),e.getHSL($s);let n=cs(Ei.h,$s.h,t),r=cs(Ei.s,$s.s,t),s=cs(Ei.l,$s.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new st;st.NAMES=gu;var ap=0,gi=class extends Di{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=ui(),this.name="",this.blending=Tr,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Go,this.blendDst=us,this.blendEquation=ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=Ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cr,this.stencilZFail=cr,this.stencilZPass=cr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Tr&&(n.blending=this.blending),this.side!==Pi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Go&&(n.blendSrc=this.blendSrc),this.blendDst!==us&&(n.blendDst=this.blendDst),this.blendEquation!==ci&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ir&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==cr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==cr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==cr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},yn=class extends gi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Gt=new $,Js=new tt,ft=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Al,this.updateRanges=[],this.gpuType=Xn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Js.fromBufferAttribute(this,t),Js.applyMatrix3(e),this.setXY(t,Js.x,Js.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Un(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Un(t,this.array)),t}setX(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Un(t,this.array)),t}setY(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Un(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Un(t,this.array)),t}setW(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),r=Dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),r=Dt(r,this.array),s=Dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Al&&(e.usage=this.usage),e}};var wa=class extends ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Sa=class extends ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Lt=class extends ft{constructor(e,t,n){super(new Float32Array(e),t,n)}},op=0,Rn=new Mt,Ro=new tn,yr=new $,Mn=new mi,ns=new mi,Qt=new $,Et=class i extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mu(e)?Sa:wa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new xt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Rn.makeRotationFromQuaternion(e),this.applyMatrix4(Rn),this}rotateX(e){return Rn.makeRotationX(e),this.applyMatrix4(Rn),this}rotateY(e){return Rn.makeRotationY(e),this.applyMatrix4(Rn),this}rotateZ(e){return Rn.makeRotationZ(e),this.applyMatrix4(Rn),this}translate(e,t,n){return Rn.makeTranslation(e,t,n),this.applyMatrix4(Rn),this}scale(e,t,n){return Rn.makeScale(e,t,n),this.applyMatrix4(Rn),this}lookAt(e){return Ro.lookAt(e),Ro.updateMatrix(),this.applyMatrix4(Ro.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yr).negate(),this.translate(yr.x,yr.y,yr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Lt(n,3))}else{for(let n=0,r=t.count;n<r;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Mn.setFromBufferAttribute(s),this.morphTargetsRelative?(Qt.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(Qt),Qt.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Qt)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(e){let n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];ns.setFromBufferAttribute(o),this.morphTargetsRelative?(Qt.addVectors(Mn.min,ns.min),Mn.expandByPoint(Qt),Qt.addVectors(Mn.max,ns.max),Mn.expandByPoint(Qt)):(Mn.expandByPoint(ns.min),Mn.expandByPoint(ns.max))}Mn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Qt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Qt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Qt.fromBufferAttribute(o,l),c&&(yr.fromBufferAttribute(e,l),Qt.add(yr)),r=Math.max(r,n.distanceToSquared(Qt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ft(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let D=0;D<n.count;D++)o[D]=new $,c[D]=new $;let l=new $,u=new $,h=new $,f=new tt,p=new tt,g=new tt,v=new $,m=new $;function d(D,w,S){l.fromBufferAttribute(n,D),u.fromBufferAttribute(n,w),h.fromBufferAttribute(n,S),f.fromBufferAttribute(s,D),p.fromBufferAttribute(s,w),g.fromBufferAttribute(s,S),u.sub(l),h.sub(l),p.sub(f),g.sub(f);let U=1/(p.x*g.y-g.x*p.y);isFinite(U)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(U),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(U),o[D].add(v),o[w].add(v),o[S].add(v),c[D].add(m),c[w].add(m),c[S].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let D=0,w=x.length;D<w;++D){let S=x[D],U=S.start,N=S.count;for(let P=U,T=U+N;P<T;P+=3)d(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let _=new $,y=new $,L=new $,C=new $;function E(D){L.fromBufferAttribute(r,D),C.copy(L);let w=o[D];_.copy(w),_.sub(L.multiplyScalar(L.dot(w))).normalize(),y.crossVectors(C,w);let U=y.dot(c[D])<0?-1:1;a.setXYZW(D,_.x,_.y,_.z,U)}for(let D=0,w=x.length;D<w;++D){let S=x[D],U=S.start,N=S.count;for(let P=U,T=U+N;P<T;P+=3)E(e.getX(P+0)),E(e.getX(P+1)),E(e.getX(P+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let r=new $,s=new $,a=new $,o=new $,c=new $,l=new $,u=new $,h=new $;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),o.add(u),c.add(u),l.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Qt.fromBufferAttribute(e,t),Qt.normalize(),e.setXYZ(t,Qt.x,Qt.y,Qt.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,h=o.normalized,f=new l.constructor(c.length*u),p=0,g=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?p=c[v]*o.data.stride+o.offset:p=c[v]*u;for(let d=0;d<u;d++)f[g++]=l[p++]}return new ft(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let c=r[o],l=e(c,n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let u=0,h=l.length;u<h;u++){let f=l[u],p=e(f,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let p=l[h];u.push(p.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],h=s[l];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},_h=new Mt,Hi=new gs,js=new Li,Mh=new $,Qs=new $,ea=new $,ta=new $,Io=new $,na=new $,bh=new $,ia=new $,ut=class extends tn{constructor(e=new Et,t=new yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){na.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=o[c],h=s[c];u!==0&&(Io.fromBufferAttribute(h,e),a?na.addScaledVector(Io,u):na.addScaledVector(Io.sub(t),u))}t.add(na)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),js.copy(n.boundingSphere),js.applyMatrix4(s),Hi.copy(e.ray).recast(e.near),!(js.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(js,Mh)===null||Hi.origin.distanceToSquared(Mh)>(e.far-e.near)**2))&&(_h.copy(s).invert(),Hi.copy(e.ray).applyMatrix4(_h),!(n.boundingBox!==null&&Hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Hi)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],d=a[m.materialIndex],x=Math.max(m.start,p.start),_=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=x,L=_;y<L;y+=3){let C=o.getX(y),E=o.getX(y+1),D=o.getX(y+2);r=ra(this,d,e,n,l,u,h,C,E,D),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){let x=o.getX(m),_=o.getX(m+1),y=o.getX(m+2);r=ra(this,a,e,n,l,u,h,x,_,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],d=a[m.materialIndex],x=Math.max(m.start,p.start),_=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let y=x,L=_;y<L;y+=3){let C=y,E=y+1,D=y+2;r=ra(this,d,e,n,l,u,h,C,E,D),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){let x=m,_=m+1,y=m+2;r=ra(this,a,e,n,l,u,h,x,_,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function lp(i,e,t,n,r,s,a,o){let c;if(e.side===en?c=n.intersectTriangle(a,s,r,!0,o):c=n.intersectTriangle(r,s,a,e.side===Pi,o),c===null)return null;ia.copy(o),ia.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ia);return l<t.near||l>t.far?null:{distance:l,point:ia.clone(),object:i}}function ra(i,e,t,n,r,s,a,o,c,l){i.getVertexPosition(o,Qs),i.getVertexPosition(c,ea),i.getVertexPosition(l,ta);let u=lp(i,e,t,n,Qs,ea,ta,bh);if(u){let h=new $;Yi.getBarycoord(bh,Qs,ea,ta,h),r&&(u.uv=Yi.getInterpolatedAttribute(r,o,c,l,h,new tt)),s&&(u.uv1=Yi.getInterpolatedAttribute(s,o,c,l,h,new tt)),a&&(u.normal=Yi.getInterpolatedAttribute(a,o,c,l,h,new $),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new $,materialIndex:0};Yi.getNormal(Qs,ea,ta,f.normal),u.face=f,u.barycoord=h}return u}var Ui=class i extends Et{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],u=[],h=[],f=0,p=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Lt(l,3)),this.setAttribute("normal",new Lt(u,3)),this.setAttribute("uv",new Lt(h,2));function g(v,m,d,x,_,y,L,C,E,D,w){let S=y/E,U=L/D,N=y/2,P=L/2,T=C/2,k=E+1,O=D+1,G=0,B=0,b=new $;for(let oe=0;oe<O;oe++){let le=oe*U-P;for(let ee=0;ee<k;ee++){let Z=ee*S-N;b[v]=Z*x,b[m]=le*_,b[d]=T,l.push(b.x,b.y,b.z),b[v]=0,b[m]=0,b[d]=C>0?1:-1,u.push(b.x,b.y,b.z),h.push(ee/E),h.push(1-oe/D),G+=1}}for(let oe=0;oe<D;oe++)for(let le=0;le<E;le++){let ee=f+le+k*oe,Z=f+le+k*(oe+1),I=f+(le+1)+k*(oe+1),Y=f+(le+1)+k*oe;c.push(ee,Z,Y),c.push(Z,I,Y),B+=6}o.addGroup(p,B,w),p+=B,f+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Nr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function pn(i){let e={};for(let t=0;t<i.length;t++){let n=Nr(i[t]);for(let r in n)e[r]=n[r]}return e}function cp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function vu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}var hp={clone:Nr,merge:pn},up=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,St=class extends gi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=up,this.fragmentShader=fp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Nr(e.uniforms),this.uniformsGroups=cp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},zr=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=hi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ci=new $,wh=new tt,Sh=new tt,Bt=class extends zr{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ps*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ls*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ps*2*Math.atan(Math.tan(ls*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z)}getViewSize(e,t){return this.getViewBounds(e,wh,Sh),t.subVectors(Sh,wh)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ls*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*n/l,r*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_r=-90,Mr=1,xs=class extends tn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Bt(_r,Mr,e,t);r.layers=this.layers,this.add(r);let s=new Bt(_r,Mr,e,t);s.layers=this.layers,this.add(s);let a=new Bt(_r,Mr,e,t);a.layers=this.layers,this.add(a);let o=new Bt(_r,Mr,e,t);o.layers=this.layers,this.add(o);let c=new Bt(_r,Mr,e,t);c.layers=this.layers,this.add(c);let l=new Bt(_r,Mr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===hi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===_a)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ta=class extends Kt{constructor(e,t,n,r,s,a,o,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:Pr,super(e,t,n,r,s,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ys=class extends Zt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ta(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Wt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Ui(5,5,5),s=new St({name:"CubemapFromEquirect",uniforms:Nr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Ri});s.uniforms.tEquirect.value=t;let a=new ut(r,s),o=t.minFilter;return t.minFilter===Nn&&(t.minFilter=Wt),new xs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},Po=new $,dp=new $,pp=new xt,li=class{constructor(e=new $(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Po.subVectors(n,t).cross(dp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Po),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||pp.getNormalMatrix(e),r=this.coplanarPoint(Po).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gi=new Li,sa=new $,_s=class{constructor(e=new li,t=new li,n=new li,r=new li,s=new li,a=new li){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=hi){let n=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],c=r[3],l=r[4],u=r[5],h=r[6],f=r[7],p=r[8],g=r[9],v=r[10],m=r[11],d=r[12],x=r[13],_=r[14],y=r[15];if(n[0].setComponents(c-s,f-l,m-p,y-d).normalize(),n[1].setComponents(c+s,f+l,m+p,y+d).normalize(),n[2].setComponents(c+a,f+u,m+g,y+x).normalize(),n[3].setComponents(c-a,f-u,m-g,y-x).normalize(),n[4].setComponents(c-o,f-h,m-v,y-_).normalize(),t===hi)n[5].setComponents(c+o,f+h,m+v,y+_).normalize();else if(t===_a)n[5].setComponents(o,h,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(e){return Gi.center.set(0,0,0),Gi.radius=.7071067811865476,Gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(sa.x=r.normal.x>0?e.max.x:e.min.x,sa.y=r.normal.y>0?e.max.y:e.min.y,sa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(sa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function xu(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function mp(i){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,o),h.length===0)i.bufferSubData(l,0,u);else{h.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<h.length;p++){let g=h[f],v=h[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,h[f]=v)}h.length=f+1;for(let p=0,g=h.length;p<g;p++){let v=h[p];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var In=class i extends Et{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(r),l=o+1,u=c+1,h=e/o,f=t/c,p=[],g=[],v=[],m=[];for(let d=0;d<u;d++){let x=d*f-a;for(let _=0;_<l;_++){let y=_*h-s;g.push(y,-x,0),v.push(0,0,1),m.push(_/o),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let x=0;x<o;x++){let _=x+l*d,y=x+l*(d+1),L=x+1+l*(d+1),C=x+1+l*d;p.push(_,y,C),p.push(y,L,C)}this.setIndex(p),this.setAttribute("position",new Lt(g,3)),this.setAttribute("normal",new Lt(v,3)),this.setAttribute("uv",new Lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},gp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,xp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_p=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,wp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Tp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ap=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ep=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Rp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Ip=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Np=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,kp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Op=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Bp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Vp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Hp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Zp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$p=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Jp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Qp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,em=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,im=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,rm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,am=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,om=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,lm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,cm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,um=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,pm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,mm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,gm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,vm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ym=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_m=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Tm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Am=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Em=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Im=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Dm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Um=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,km=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Om=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,qm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ym=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Km=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$m=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,jm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Qm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,e0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,t0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,n0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,i0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,s0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,a0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,o0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,l0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,c0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,h0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,u0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,f0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,d0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,p0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,m0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,g0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,b0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,w0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,S0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,A0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,C0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,R0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,I0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,P0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,D0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,L0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,U0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,N0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,z0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,F0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,k0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,O0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,B0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,V0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,H0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,G0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,W0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,q0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,X0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Y0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,K0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,dt={alphahash_fragment:gp,alphahash_pars_fragment:vp,alphamap_fragment:xp,alphamap_pars_fragment:yp,alphatest_fragment:_p,alphatest_pars_fragment:Mp,aomap_fragment:bp,aomap_pars_fragment:wp,batching_pars_vertex:Sp,batching_vertex:Tp,begin_vertex:Ap,beginnormal_vertex:Ep,bsdfs:Cp,iridescence_fragment:Rp,bumpmap_pars_fragment:Ip,clipping_planes_fragment:Pp,clipping_planes_pars_fragment:Dp,clipping_planes_pars_vertex:Lp,clipping_planes_vertex:Up,color_fragment:Np,color_pars_fragment:zp,color_pars_vertex:Fp,color_vertex:kp,common:Op,cube_uv_reflection_fragment:Bp,defaultnormal_vertex:Vp,displacementmap_pars_vertex:Hp,displacementmap_vertex:Gp,emissivemap_fragment:Wp,emissivemap_pars_fragment:qp,colorspace_fragment:Xp,colorspace_pars_fragment:Yp,envmap_fragment:Kp,envmap_common_pars_fragment:Zp,envmap_pars_fragment:$p,envmap_pars_vertex:Jp,envmap_physical_pars_fragment:lm,envmap_vertex:jp,fog_vertex:Qp,fog_pars_vertex:em,fog_fragment:tm,fog_pars_fragment:nm,gradientmap_pars_fragment:im,lightmap_pars_fragment:rm,lights_lambert_fragment:sm,lights_lambert_pars_fragment:am,lights_pars_begin:om,lights_toon_fragment:cm,lights_toon_pars_fragment:hm,lights_phong_fragment:um,lights_phong_pars_fragment:fm,lights_physical_fragment:dm,lights_physical_pars_fragment:pm,lights_fragment_begin:mm,lights_fragment_maps:gm,lights_fragment_end:vm,logdepthbuf_fragment:xm,logdepthbuf_pars_fragment:ym,logdepthbuf_pars_vertex:_m,logdepthbuf_vertex:Mm,map_fragment:bm,map_pars_fragment:wm,map_particle_fragment:Sm,map_particle_pars_fragment:Tm,metalnessmap_fragment:Am,metalnessmap_pars_fragment:Em,morphinstance_vertex:Cm,morphcolor_vertex:Rm,morphnormal_vertex:Im,morphtarget_pars_vertex:Pm,morphtarget_vertex:Dm,normal_fragment_begin:Lm,normal_fragment_maps:Um,normal_pars_fragment:Nm,normal_pars_vertex:zm,normal_vertex:Fm,normalmap_pars_fragment:km,clearcoat_normal_fragment_begin:Om,clearcoat_normal_fragment_maps:Bm,clearcoat_pars_fragment:Vm,iridescence_pars_fragment:Hm,opaque_fragment:Gm,packing:Wm,premultiplied_alpha_fragment:qm,project_vertex:Xm,dithering_fragment:Ym,dithering_pars_fragment:Km,roughnessmap_fragment:Zm,roughnessmap_pars_fragment:$m,shadowmap_pars_fragment:Jm,shadowmap_pars_vertex:jm,shadowmap_vertex:Qm,shadowmask_pars_fragment:e0,skinbase_vertex:t0,skinning_pars_vertex:n0,skinning_vertex:i0,skinnormal_vertex:r0,specularmap_fragment:s0,specularmap_pars_fragment:a0,tonemapping_fragment:o0,tonemapping_pars_fragment:l0,transmission_fragment:c0,transmission_pars_fragment:h0,uv_pars_fragment:u0,uv_pars_vertex:f0,uv_vertex:d0,worldpos_vertex:p0,background_vert:m0,background_frag:g0,backgroundCube_vert:v0,backgroundCube_frag:x0,cube_vert:y0,cube_frag:_0,depth_vert:M0,depth_frag:b0,distanceRGBA_vert:w0,distanceRGBA_frag:S0,equirect_vert:T0,equirect_frag:A0,linedashed_vert:E0,linedashed_frag:C0,meshbasic_vert:R0,meshbasic_frag:I0,meshlambert_vert:P0,meshlambert_frag:D0,meshmatcap_vert:L0,meshmatcap_frag:U0,meshnormal_vert:N0,meshnormal_frag:z0,meshphong_vert:F0,meshphong_frag:k0,meshphysical_vert:O0,meshphysical_frag:B0,meshtoon_vert:V0,meshtoon_frag:H0,points_vert:G0,points_frag:W0,shadow_vert:q0,shadow_frag:X0,sprite_vert:Y0,sprite_frag:K0},We={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xt}},envmap:{envMap:{value:null},envMapRotation:{value:new xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xt},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0},uvTransform:{value:new xt}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}}},Wn={basic:{uniforms:pn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:pn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new st(0)}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:pn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:pn([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:pn([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new st(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:pn([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:pn([We.points,We.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:pn([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:pn([We.common,We.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:pn([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:pn([We.sprite,We.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xt}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distanceRGBA:{uniforms:pn([We.common,We.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distanceRGBA_vert,fragmentShader:dt.distanceRGBA_frag},shadow:{uniforms:pn([We.lights,We.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};Wn.physical={uniforms:pn([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xt},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xt},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xt},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xt},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xt},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xt}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var aa={r:0,b:0,g:0},Wi=new wn,Z0=new Mt;function $0(i,e,t,n,r,s,a){let o=new st(0),c=s===!0?0:1,l,u,h=null,f=0,p=null;function g(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?t:e).get(_)),_}function v(x){let _=!1,y=g(x);y===null?d(o,c):y&&y.isColor&&(d(y,1),_=!0);let L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,a):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,_){let y=g(_);y&&(y.isCubeTexture||y.mapping===Ba)?(u===void 0&&(u=new ut(new Ui(1,1,1),new St({name:"BackgroundCubeMaterial",uniforms:Nr(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(L,C,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Wi.copy(_.backgroundRotation),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Z0.makeRotationFromEuler(Wi)),u.material.toneMapped=At.getTransfer(y.colorSpace)!==Ut,(h!==y||f!==y.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,h=y,f=y.version,p=i.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ut(new In(2,2),new St({name:"BackgroundMaterial",uniforms:Nr(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=At.getTransfer(y.colorSpace)!==Ut,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,f=y.version,p=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function d(x,_){x.getRGB(aa,vu(i)),n.buffers.color.setClear(aa.r,aa.g,aa.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(x,_=1){o.set(x),c=_,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,d(o,c)},render:v,addToRenderList:m}}function J0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,a=!1;function o(S,U,N,P,T){let k=!1,O=h(P,N,U);s!==O&&(s=O,l(s.object)),k=p(S,P,N,T),k&&g(S,P,N,T),T!==null&&e.update(T,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,y(S,U,N,P),T!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(T).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function h(S,U,N){let P=N.wireframe===!0,T=n[S.id];T===void 0&&(T={},n[S.id]=T);let k=T[U.id];k===void 0&&(k={},T[U.id]=k);let O=k[P];return O===void 0&&(O=f(c()),k[P]=O),O}function f(S){let U=[],N=[],P=[];for(let T=0;T<t;T++)U[T]=0,N[T]=0,P[T]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:N,attributeDivisors:P,object:S,attributes:{},index:null}}function p(S,U,N,P){let T=s.attributes,k=U.attributes,O=0,G=N.getAttributes();for(let B in G)if(G[B].location>=0){let oe=T[B],le=k[B];if(le===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(le=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(le=S.instanceColor)),oe===void 0||oe.attribute!==le||le&&oe.data!==le.data)return!0;O++}return s.attributesNum!==O||s.index!==P}function g(S,U,N,P){let T={},k=U.attributes,O=0,G=N.getAttributes();for(let B in G)if(G[B].location>=0){let oe=k[B];oe===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(oe=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(oe=S.instanceColor));let le={};le.attribute=oe,oe&&oe.data&&(le.data=oe.data),T[B]=le,O++}s.attributes=T,s.attributesNum=O,s.index=P}function v(){let S=s.newAttributes;for(let U=0,N=S.length;U<N;U++)S[U]=0}function m(S){d(S,0)}function d(S,U){let N=s.newAttributes,P=s.enabledAttributes,T=s.attributeDivisors;N[S]=1,P[S]===0&&(i.enableVertexAttribArray(S),P[S]=1),T[S]!==U&&(i.vertexAttribDivisor(S,U),T[S]=U)}function x(){let S=s.newAttributes,U=s.enabledAttributes;for(let N=0,P=U.length;N<P;N++)U[N]!==S[N]&&(i.disableVertexAttribArray(N),U[N]=0)}function _(S,U,N,P,T,k,O){O===!0?i.vertexAttribIPointer(S,U,N,T,k):i.vertexAttribPointer(S,U,N,P,T,k)}function y(S,U,N,P){v();let T=P.attributes,k=N.getAttributes(),O=U.defaultAttributeValues;for(let G in k){let B=k[G];if(B.location>=0){let b=T[G];if(b===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(b=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(b=S.instanceColor)),b!==void 0){let oe=b.normalized,le=b.itemSize,ee=e.get(b);if(ee===void 0)continue;let Z=ee.buffer,I=ee.type,Y=ee.bytesPerElement,J=I===i.INT||I===i.UNSIGNED_INT||b.gpuType===ac;if(b.isInterleavedBufferAttribute){let F=b.data,z=F.stride,X=b.offset;if(F.isInstancedInterleavedBuffer){for(let re=0;re<B.locationSize;re++)d(B.location+re,F.meshPerAttribute);S.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let re=0;re<B.locationSize;re++)m(B.location+re);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let re=0;re<B.locationSize;re++)_(B.location+re,le/B.locationSize,I,oe,z*Y,(X+le/B.locationSize*re)*Y,J)}else{if(b.isInstancedBufferAttribute){for(let F=0;F<B.locationSize;F++)d(B.location+F,b.meshPerAttribute);S.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=b.meshPerAttribute*b.count)}else for(let F=0;F<B.locationSize;F++)m(B.location+F);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let F=0;F<B.locationSize;F++)_(B.location+F,le/B.locationSize,I,oe,le*Y,le/B.locationSize*F*Y,J)}}else if(O!==void 0){let oe=O[G];if(oe!==void 0)switch(oe.length){case 2:i.vertexAttrib2fv(B.location,oe);break;case 3:i.vertexAttrib3fv(B.location,oe);break;case 4:i.vertexAttrib4fv(B.location,oe);break;default:i.vertexAttrib1fv(B.location,oe)}}}}x()}function L(){D();for(let S in n){let U=n[S];for(let N in U){let P=U[N];for(let T in P)u(P[T].object),delete P[T];delete U[N]}delete n[S]}}function C(S){if(n[S.id]===void 0)return;let U=n[S.id];for(let N in U){let P=U[N];for(let T in P)u(P[T].object),delete P[T];delete U[N]}delete n[S.id]}function E(S){for(let U in n){let N=n[U];if(N[S.id]===void 0)continue;let P=N[S.id];for(let T in P)u(P[T].object),delete P[T];delete N[S.id]}}function D(){w(),a=!0,s!==r&&(s=r,l(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:D,resetDefaultState:w,dispose:L,releaseStatesOfGeometry:C,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function j0(i,e,t){let n;function r(l){n=l}function s(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function a(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function o(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=u[g];t.update(p,n,1)}function c(l,u,h,f){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],u[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*f[v];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Q0(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(E){return!(E!==bn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let D=E===Ss&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==di&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Xn&&!D)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:L,maxSamples:C}}function eg(i){let e=this,t=null,n=0,r=!1,s=!1,a=new li,o=new xt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||n!==0||r;return r=f,n=h.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){let g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,d=i.get(h);if(!r||g===null||g.length===0||s&&!m)s?u(null):l();else{let x=s?0:n,_=x*4,y=d.clippingState||null;c.value=y,y=u(g,f,_,p);for(let L=0;L!==_;++L)y[L]=t[L];d.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,p,g){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let d=p+v*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<d)&&(m=new Float32Array(d));for(let _=0,y=p;_!==v;++_,y+=4)a.copy(h[_]).applyMatrix4(x,o),a.normal.toArray(m,y),m[y+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function tg(i){let e=new WeakMap;function t(a,o){return o===fs?a.mapping=Pr:o===Jo&&(a.mapping=Dr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===fs||o===Jo)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new ys(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",r),t(l.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Ni=class extends zr{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Sr=4,Th=[.125,.215,.35,.446,.526,.582],Ki=20,Do=new Ni,Ah=new st,Lo=null,Uo=0,No=0,zo=!1,Xi=(1+Math.sqrt(5))/2,br=1/Xi,Eh=[new $(-Xi,br,0),new $(Xi,br,0),new $(-br,0,Xi),new $(br,0,Xi),new $(0,Xi,-br),new $(0,Xi,br),new $(-1,1,-1),new $(1,1,-1),new $(-1,1,1),new $(1,1,1)],Fr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Lo=this._renderer.getRenderTarget(),Uo=this._renderer.getActiveCubeFace(),No=this._renderer.getActiveMipmapLevel(),zo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ih(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Lo,Uo,No),this._renderer.xr.enabled=zo,e.scissorTest=!1,oa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Pr||e.mapping===Dr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Lo=this._renderer.getRenderTarget(),Uo=this._renderer.getActiveCubeFace(),No=this._renderer.getActiveMipmapLevel(),zo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Wt,minFilter:Wt,generateMipmaps:!1,type:Ss,format:bn,colorSpace:Gr,depthBuffer:!1},r=Ch(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ch(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ng(s)),this._blurMaterial=ig(s,e,t)}return r}_compileMaterial(e){let t=new ut(this._lodPlanes[0],e);this._renderer.compile(t,Do)}_sceneToCubeUV(e,t,n,r){let o=new Bt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(Ah),u.toneMapping=Ii,u.autoClear=!1;let p=new yn({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),g=new ut(new Ui,p),v=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,v=!0):(p.color.copy(Ah),v=!0);for(let d=0;d<6;d++){let x=d%3;x===0?(o.up.set(0,c[d],0),o.lookAt(l[d],0,0)):x===1?(o.up.set(0,0,c[d]),o.lookAt(0,l[d],0)):(o.up.set(0,c[d],0),o.lookAt(0,0,l[d]));let _=this._cubeSize;oa(r,x*_,d>2?_:0,_,_),u.setRenderTarget(r),v&&u.render(g,o),u.render(e,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Pr||e.mapping===Dr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ih()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rh());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new ut(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let c=this._cubeSize;oa(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Do)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Eh[(r-s-1)%Eh.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new ut(this._lodPlanes[r],l),f=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Ki-1),v=s/g,m=isFinite(s)?1+Math.floor(u*v):Ki;m>Ki&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ki}`);let d=[],x=0;for(let E=0;E<Ki;++E){let D=E/v,w=Math.exp(-D*D/2);d.push(w),E===0?x+=w:E<m&&(x+=2*w)}for(let E=0;E<d.length;E++)d[E]=d[E]/x;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;let y=this._sizeLods[r],L=3*y*(r>_-Sr?r-_+Sr:0),C=4*(this._cubeSize-y);oa(t,L,C,3*y,2*y),c.setRenderTarget(t),c.render(h,Do)}};function ng(i){let e=[],t=[],n=[],r=i,s=i-Sr+1+Th.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let c=1/o;a>i-Sr?c=Th[a-i+Sr-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,v=3,m=2,d=1,x=new Float32Array(v*g*p),_=new Float32Array(m*g*p),y=new Float32Array(d*g*p);for(let C=0;C<p;C++){let E=C%3*2/3-1,D=C>2?0:-1,w=[E,D,0,E+2/3,D,0,E+2/3,D+1,0,E,D,0,E+2/3,D+1,0,E,D+1,0];x.set(w,v*g*C),_.set(f,m*g*C);let S=[C,C,C,C,C,C];y.set(S,d*g*C)}let L=new Et;L.setAttribute("position",new ft(x,v)),L.setAttribute("uv",new ft(_,m)),L.setAttribute("faceIndex",new ft(y,d)),e.push(L),r>Sr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ch(i,e,t){let n=new Zt(i,e,t);return n.texture.mapping=Ba,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function oa(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function ig(i,e,t){let n=new Float32Array(Ki),r=new $(0,1,0);return new St({name:"SphericalGaussianBlur",defines:{n:Ki,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:mc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function Rh(){return new St({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function Ih(){return new St({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function mc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function rg(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===fs||c===Jo,u=c===Pr||c===Dr;if(l||u){let h=e.get(o),f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Fr(i)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let p=o.image;return l&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new Fr(i)),h=l?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function r(o){let c=0,l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function s(o){let c=o.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function sg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&as("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function ag(i,e,t,n){let r={},s=new WeakMap;function a(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let v=f.morphAttributes[g];for(let m=0,d=v.length;m<d;m++)e.remove(v[m])}f.removeEventListener("dispose",a),delete r[f.id];let p=s.get(f);p&&(e.remove(p),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(h,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let p=h.morphAttributes;for(let g in p){let v=p[g];for(let m=0,d=v.length;m<d;m++)e.update(v[m],i.ARRAY_BUFFER)}}function l(h){let f=[],p=h.index,g=h.attributes.position,v=0;if(p!==null){let x=p.array;v=p.version;for(let _=0,y=x.length;_<y;_+=3){let L=x[_+0],C=x[_+1],E=x[_+2];f.push(L,C,C,E,E,L)}}else if(g!==void 0){let x=g.array;v=g.version;for(let _=0,y=x.length/3-1;_<y;_+=3){let L=_+0,C=_+1,E=_+2;f.push(L,C,C,E,E,L)}}else return;let m=new(mu(f)?Sa:wa)(f,1);m.version=v;let d=s.get(h);d&&e.remove(d),s.set(h,m)}function u(h){let f=s.get(h);if(f){let p=h.index;p!==null&&f.version<p.version&&l(h)}else l(h);return s.get(h)}return{get:o,update:c,getWireframeAttribute:u}}function og(i,e,t){let n;function r(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function c(f,p){i.drawElements(n,p,s,f*a),t.update(p,n,1)}function l(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,s,f*a,g),t.update(p,n,g))}function u(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,n,1)}function h(f,p,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)l(f[d]/a,p[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,f,0,v,0,g);let d=0;for(let x=0;x<g;x++)d+=p[x]*v[x];t.update(d,n,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function lg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function cg(i,e,t){let n=new WeakMap,r=new _t;function s(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==h){let w=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],_=0;p===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let y=o.attributes.position.count*_,L=1;y>e.maxTextureSize&&(L=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let C=new Float32Array(y*L*4*h),E=new ba(C,y,L,h);E.type=Xn,E.needsUpdate=!0;let D=_*4;for(let S=0;S<h;S++){let U=m[S],N=d[S],P=x[S],T=y*L*4*S;for(let k=0;k<U.count;k++){let O=k*D;p===!0&&(r.fromBufferAttribute(U,k),C[T+O+0]=r.x,C[T+O+1]=r.y,C[T+O+2]=r.z,C[T+O+3]=0),g===!0&&(r.fromBufferAttribute(N,k),C[T+O+4]=r.x,C[T+O+5]=r.y,C[T+O+6]=r.z,C[T+O+7]=0),v===!0&&(r.fromBufferAttribute(P,k),C[T+O+8]=r.x,C[T+O+9]=r.y,C[T+O+10]=r.z,C[T+O+11]=P.itemSize===4?r.w:1)}}f={count:h,texture:E,size:new tt(y,L)},n.set(o,f),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function hg(i,e,t,n){let r=new WeakMap;function s(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return h}function a(){r=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:a}}var Yn=class extends Kt{constructor(e,t,n,r,s,a,o,c,l,u=Ar){if(u!==Ar&&u!==Ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Ar&&(n=pi),n===void 0&&u===Ur&&(n=Lr),super(null,r,s,a,o,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:mn,this.minFilter=c!==void 0?c:mn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},yu=new Kt,Ph=new Yn(1,1),_u=new ba,Mu=new Rl,bu=new Ta,Dh=[],Lh=[],Uh=new Float32Array(16),Nh=new Float32Array(9),zh=new Float32Array(4);function Wr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Dh[r];if(s===void 0&&(s=new Float32Array(r),Dh[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function $t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ga(i,e){let t=Lh[e];t===void 0&&(t=new Int32Array(e),Lh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ug(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function fg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2fv(this.addr,e),Jt(t,e)}}function dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;i.uniform3fv(this.addr,e),Jt(t,e)}}function pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4fv(this.addr,e),Jt(t,e)}}function mg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if($t(t,n))return;zh.set(n),i.uniformMatrix2fv(this.addr,!1,zh),Jt(t,n)}}function gg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if($t(t,n))return;Nh.set(n),i.uniformMatrix3fv(this.addr,!1,Nh),Jt(t,n)}}function vg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if($t(t,n))return;Uh.set(n),i.uniformMatrix4fv(this.addr,!1,Uh),Jt(t,n)}}function xg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2iv(this.addr,e),Jt(t,e)}}function _g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3iv(this.addr,e),Jt(t,e)}}function Mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4iv(this.addr,e),Jt(t,e)}}function bg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function wg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2uiv(this.addr,e),Jt(t,e)}}function Sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3uiv(this.addr,e),Jt(t,e)}}function Tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4uiv(this.addr,e),Jt(t,e)}}function Ag(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Ph.compareFunction=Ha,s=Ph):s=yu,t.setTexture2D(e||s,r)}function Eg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Mu,r)}function Cg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||bu,r)}function Rg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||_u,r)}function Ig(i){switch(i){case 5126:return ug;case 35664:return fg;case 35665:return dg;case 35666:return pg;case 35674:return mg;case 35675:return gg;case 35676:return vg;case 5124:case 35670:return xg;case 35667:case 35671:return yg;case 35668:case 35672:return _g;case 35669:case 35673:return Mg;case 5125:return bg;case 36294:return wg;case 36295:return Sg;case 36296:return Tg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ag;case 35679:case 36299:case 36307:return Eg;case 35680:case 36300:case 36308:case 36293:return Cg;case 36289:case 36303:case 36311:case 36292:return Rg}}function Pg(i,e){i.uniform1fv(this.addr,e)}function Dg(i,e){let t=Wr(e,this.size,2);i.uniform2fv(this.addr,t)}function Lg(i,e){let t=Wr(e,this.size,3);i.uniform3fv(this.addr,t)}function Ug(i,e){let t=Wr(e,this.size,4);i.uniform4fv(this.addr,t)}function Ng(i,e){let t=Wr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function zg(i,e){let t=Wr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Fg(i,e){let t=Wr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function kg(i,e){i.uniform1iv(this.addr,e)}function Og(i,e){i.uniform2iv(this.addr,e)}function Bg(i,e){i.uniform3iv(this.addr,e)}function Vg(i,e){i.uniform4iv(this.addr,e)}function Hg(i,e){i.uniform1uiv(this.addr,e)}function Gg(i,e){i.uniform2uiv(this.addr,e)}function Wg(i,e){i.uniform3uiv(this.addr,e)}function qg(i,e){i.uniform4uiv(this.addr,e)}function Xg(i,e,t){let n=this.cache,r=e.length,s=Ga(t,r);$t(n,s)||(i.uniform1iv(this.addr,s),Jt(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||yu,s[a])}function Yg(i,e,t){let n=this.cache,r=e.length,s=Ga(t,r);$t(n,s)||(i.uniform1iv(this.addr,s),Jt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Mu,s[a])}function Kg(i,e,t){let n=this.cache,r=e.length,s=Ga(t,r);$t(n,s)||(i.uniform1iv(this.addr,s),Jt(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||bu,s[a])}function Zg(i,e,t){let n=this.cache,r=e.length,s=Ga(t,r);$t(n,s)||(i.uniform1iv(this.addr,s),Jt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||_u,s[a])}function $g(i){switch(i){case 5126:return Pg;case 35664:return Dg;case 35665:return Lg;case 35666:return Ug;case 35674:return Ng;case 35675:return zg;case 35676:return Fg;case 5124:case 35670:return kg;case 35667:case 35671:return Og;case 35668:case 35672:return Bg;case 35669:case 35673:return Vg;case 5125:return Hg;case 36294:return Gg;case 36295:return Wg;case 36296:return qg;case 35678:case 36198:case 36298:case 36306:case 35682:return Xg;case 35679:case 36299:case 36307:return Yg;case 35680:case 36300:case 36308:case 36293:return Kg;case 36289:case 36303:case 36311:case 36292:return Zg}}var Il=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ig(t.type)}},Pl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$g(t.type)}},Dl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},Fo=/(\w+)(\])?(\[|\.)?/g;function Fh(i,e){i.seq.push(e),i.map[e.id]=e}function Jg(i,e,t){let n=i.name,r=n.length;for(Fo.lastIndex=0;;){let s=Fo.exec(n),a=Fo.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){Fh(t,l===void 0?new Il(o,i,e):new Pl(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new Dl(o),Fh(t,h)),t=h}}}var Cr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);Jg(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function kh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var jg=37297,Qg=0;function ev(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Oh=new xt;function tv(i){At._getMatrix(Oh,At.workingColorSpace,i);let e=`mat3( ${Oh.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(i)){case Va:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Bh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+ev(i.getShaderSource(e),a)}else return r}function nv(i,e){let t=tv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function iv(i,e){let t;switch(e){case dd:t="Linear";break;case pd:t="Reinhard";break;case md:t="Cineon";break;case gd:t="ACESFilmic";break;case xd:t="AgX";break;case yd:t="Neutral";break;case vd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var la=new $;function rv(){At.getLuminanceCoefficients(la);let i=la.x.toFixed(4),e=la.y.toFixed(4),t=la.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(os).join(`
`)}function av(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ov(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function os(i){return i!==""}function Vh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Hh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var lv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ll(i){return i.replace(lv,hv)}var cv=new Map;function hv(i,e){let t=dt[e];if(t===void 0){let n=cv.get(e);if(n!==void 0)t=dt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ll(t)}var uv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gh(i){return i.replace(uv,fv)}function fv(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Wh(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function dv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===su?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===nc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===oi&&(e="SHADOWMAP_TYPE_VSM"),e}function pv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Pr:case Dr:e="ENVMAP_TYPE_CUBE";break;case Ba:e="ENVMAP_TYPE_CUBE_UV";break}return e}function mv(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Dr:e="ENVMAP_MODE_REFRACTION";break}return e}function gv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case sc:e="ENVMAP_BLENDING_MULTIPLY";break;case ud:e="ENVMAP_BLENDING_MIX";break;case fd:e="ENVMAP_BLENDING_ADD";break}return e}function vv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function xv(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=dv(t),l=pv(t),u=mv(t),h=gv(t),f=vv(t),p=sv(t),g=av(s),v=r.createProgram(),m,d,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(os).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(os).join(`
`),d.length>0&&(d+=`
`)):(m=[Wh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(os).join(`
`),d=[Wh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ii?"#define TONE_MAPPING":"",t.toneMapping!==Ii?dt.tonemapping_pars_fragment:"",t.toneMapping!==Ii?iv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,nv("linearToOutputTexel",t.outputColorSpace),rv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(os).join(`
`)),a=Ll(a),a=Vh(a,t),a=Hh(a,t),o=Ll(o),o=Vh(o,t),o=Hh(o,t),a=Gh(a),o=Gh(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let _=x+m+a,y=x+d+o,L=kh(r,r.VERTEX_SHADER,_),C=kh(r,r.FRAGMENT_SHADER,y);r.attachShader(v,L),r.attachShader(v,C),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function E(U){if(i.debug.checkShaderErrors){let N=r.getProgramInfoLog(v).trim(),P=r.getShaderInfoLog(L).trim(),T=r.getShaderInfoLog(C).trim(),k=!0,O=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,L,C);else{let G=Bh(r,L,"vertex"),B=Bh(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+N+`
`+G+`
`+B)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(P===""||T==="")&&(O=!1);O&&(U.diagnostics={runnable:k,programLog:N,vertexShader:{log:P,prefix:m},fragmentShader:{log:T,prefix:d}})}r.deleteShader(L),r.deleteShader(C),D=new Cr(r,v),w=ov(r,v)}let D;this.getUniforms=function(){return D===void 0&&E(this),D};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(v,jg)),S},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Qg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=L,this.fragmentShader=C,this}var yv=0,Ul=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Nl(e),t.set(e,n)),n}},Nl=class{constructor(e){this.id=yv++,this.code=e,this.usedTimes=0}};function _v(i,e,t,n,r,s,a){let o=new vs,c=new Ul,l=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures,p=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,S,U,N,P){let T=N.fog,k=P.geometry,O=w.isMeshStandardMaterial?N.environment:null,G=(w.isMeshStandardMaterial?t:e).get(w.envMap||O),B=G&&G.mapping===Ba?G.image.height:null,b=g[w.type];w.precision!==null&&(p=r.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));let oe=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,le=oe!==void 0?oe.length:0,ee=0;k.morphAttributes.position!==void 0&&(ee=1),k.morphAttributes.normal!==void 0&&(ee=2),k.morphAttributes.color!==void 0&&(ee=3);let Z,I,Y,J;if(b){let xe=Wn[b];Z=xe.vertexShader,I=xe.fragmentShader}else Z=w.vertexShader,I=w.fragmentShader,c.update(w),Y=c.getVertexShaderID(w),J=c.getFragmentShaderID(w);let F=i.getRenderTarget(),z=i.state.buffers.depth.getReversed(),X=P.isInstancedMesh===!0,re=P.isBatchedMesh===!0,Se=!!w.map,ie=!!w.matcap,we=!!G,V=!!w.aoMap,Ce=!!w.lightMap,Me=!!w.bumpMap,ve=!!w.normalMap,de=!!w.displacementMap,_e=!!w.emissiveMap,fe=!!w.metalnessMap,R=!!w.roughnessMap,M=w.anisotropy>0,W=w.clearcoat>0,K=w.dispersion>0,ue=w.iridescence>0,se=w.sheen>0,Le=w.transmission>0,ye=M&&!!w.anisotropyMap,Re=W&&!!w.clearcoatMap,Ge=W&&!!w.clearcoatNormalMap,Ae=W&&!!w.clearcoatRoughnessMap,Pe=ue&&!!w.iridescenceMap,Ve=ue&&!!w.iridescenceThicknessMap,qe=se&&!!w.sheenColorMap,ke=se&&!!w.sheenRoughnessMap,at=!!w.specularMap,Ke=!!w.specularColorMap,nt=!!w.specularIntensityMap,Q=Le&&!!w.transmissionMap,Ie=Le&&!!w.thicknessMap,ce=!!w.gradientMap,be=!!w.alphaMap,De=w.alphaTest>0,Oe=!!w.alphaHash,$e=!!w.extensions,gt=Ii;w.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(gt=i.toneMapping);let Qe={shaderID:b,shaderType:w.type,shaderName:w.name,vertexShader:Z,fragmentShader:I,defines:w.defines,customVertexShaderID:Y,customFragmentShaderID:J,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:re,batchingColor:re&&P._colorsTexture!==null,instancing:X,instancingColor:X&&P.instanceColor!==null,instancingMorph:X&&P.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:F===null?i.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Gr,alphaToCoverage:!!w.alphaToCoverage,map:Se,matcap:ie,envMap:we,envMapMode:we&&G.mapping,envMapCubeUVHeight:B,aoMap:V,lightMap:Ce,bumpMap:Me,normalMap:ve,displacementMap:f&&de,emissiveMap:_e,normalMapObjectSpace:ve&&w.normalMapType===wd,normalMapTangentSpace:ve&&w.normalMapType===dc,metalnessMap:fe,roughnessMap:R,anisotropy:M,anisotropyMap:ye,clearcoat:W,clearcoatMap:Re,clearcoatNormalMap:Ge,clearcoatRoughnessMap:Ae,dispersion:K,iridescence:ue,iridescenceMap:Pe,iridescenceThicknessMap:Ve,sheen:se,sheenColorMap:qe,sheenRoughnessMap:ke,specularMap:at,specularColorMap:Ke,specularIntensityMap:nt,transmission:Le,transmissionMap:Q,thicknessMap:Ie,gradientMap:ce,opaque:w.transparent===!1&&w.blending===Tr&&w.alphaToCoverage===!1,alphaMap:be,alphaTest:De,alphaHash:Oe,combine:w.combine,mapUv:Se&&v(w.map.channel),aoMapUv:V&&v(w.aoMap.channel),lightMapUv:Ce&&v(w.lightMap.channel),bumpMapUv:Me&&v(w.bumpMap.channel),normalMapUv:ve&&v(w.normalMap.channel),displacementMapUv:de&&v(w.displacementMap.channel),emissiveMapUv:_e&&v(w.emissiveMap.channel),metalnessMapUv:fe&&v(w.metalnessMap.channel),roughnessMapUv:R&&v(w.roughnessMap.channel),anisotropyMapUv:ye&&v(w.anisotropyMap.channel),clearcoatMapUv:Re&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:Ge&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ve&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:qe&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:ke&&v(w.sheenRoughnessMap.channel),specularMapUv:at&&v(w.specularMap.channel),specularColorMapUv:Ke&&v(w.specularColorMap.channel),specularIntensityMapUv:nt&&v(w.specularIntensityMap.channel),transmissionMapUv:Q&&v(w.transmissionMap.channel),thicknessMapUv:Ie&&v(w.thicknessMap.channel),alphaMapUv:be&&v(w.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ve||M),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!k.attributes.uv&&(Se||be),fog:!!T,useFog:w.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:z,skinning:P.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:ee,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:gt,decodeVideoTexture:Se&&w.map.isVideoTexture===!0&&At.getTransfer(w.map.colorSpace)===Ut,decodeVideoTextureEmissive:_e&&w.emissiveMap.isVideoTexture===!0&&At.getTransfer(w.emissiveMap.colorSpace)===Ut,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Vt,flipSided:w.side===en,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:$e&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&w.extensions.multiDraw===!0||re)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Qe.vertexUv1s=l.has(1),Qe.vertexUv2s=l.has(2),Qe.vertexUv3s=l.has(3),l.clear(),Qe}function d(w){let S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(let U in w.defines)S.push(U),S.push(w.defines[U]);return w.isRawShaderMaterial===!1&&(x(S,w),_(S,w),S.push(i.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function x(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function _(w,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),w.push(o.mask)}function y(w){let S=g[w.type],U;if(S){let N=Wn[S];U=hp.clone(N.uniforms)}else U=w.uniforms;return U}function L(w,S){let U;for(let N=0,P=u.length;N<P;N++){let T=u[N];if(T.cacheKey===S){U=T,++U.usedTimes;break}}return U===void 0&&(U=new xv(i,S,w,s),u.push(U)),U}function C(w){if(--w.usedTimes===0){let S=u.indexOf(w);u[S]=u[u.length-1],u.pop(),w.destroy()}}function E(w){c.remove(w)}function D(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:y,acquireProgram:L,releaseProgram:C,releaseShaderCache:E,programs:u,dispose:D}}function Mv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,c){i.get(a)[o]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function bv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function qh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Xh(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(h,f,p,g,v,m){let d=i[e];return d===void 0?(d={id:h.id,object:h,geometry:f,material:p,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},i[e]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=v,d.group=m),e++,d}function o(h,f,p,g,v,m){let d=a(h,f,p,g,v,m);p.transmission>0?n.push(d):p.transparent===!0?r.push(d):t.push(d)}function c(h,f,p,g,v,m){let d=a(h,f,p,g,v,m);p.transmission>0?n.unshift(d):p.transparent===!0?r.unshift(d):t.unshift(d)}function l(h,f){t.length>1&&t.sort(h||bv),n.length>1&&n.sort(f||qh),r.length>1&&r.sort(f||qh)}function u(){for(let h=e,f=i.length;h<f;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:c,finish:u,sort:l}}function wv(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new Xh,i.set(n,[a])):r>=s.length?(a=new Xh,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Sv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new $,color:new st};break;case"SpotLight":t={position:new $,direction:new $,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new $,color:new st,distance:0,decay:0};break;case"HemisphereLight":t={direction:new $,skyColor:new st,groundColor:new st};break;case"RectAreaLight":t={color:new st,position:new $,halfWidth:new $,halfHeight:new $};break}return i[e.id]=t,t}}}function Tv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Av=0;function Ev(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Cv(i){let e=new Sv,t=Tv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new $);let r=new $,s=new Mt,a=new Mt;function o(l){let u=0,h=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let p=0,g=0,v=0,m=0,d=0,x=0,_=0,y=0,L=0,C=0,E=0;l.sort(Ev);for(let w=0,S=l.length;w<S;w++){let U=l[w],N=U.color,P=U.intensity,T=U.distance,k=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)u+=N.r*P,h+=N.g*P,f+=N.b*P;else if(U.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(U.sh.coefficients[O],P);E++}else if(U.isDirectionalLight){let O=e.get(U);if(O.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let G=U.shadow,B=t.get(U);B.shadowIntensity=G.intensity,B.shadowBias=G.bias,B.shadowNormalBias=G.normalBias,B.shadowRadius=G.radius,B.shadowMapSize=G.mapSize,n.directionalShadow[p]=B,n.directionalShadowMap[p]=k,n.directionalShadowMatrix[p]=U.shadow.matrix,x++}n.directional[p]=O,p++}else if(U.isSpotLight){let O=e.get(U);O.position.setFromMatrixPosition(U.matrixWorld),O.color.copy(N).multiplyScalar(P),O.distance=T,O.coneCos=Math.cos(U.angle),O.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),O.decay=U.decay,n.spot[v]=O;let G=U.shadow;if(U.map&&(n.spotLightMap[L]=U.map,L++,G.updateMatrices(U),U.castShadow&&C++),n.spotLightMatrix[v]=G.matrix,U.castShadow){let B=t.get(U);B.shadowIntensity=G.intensity,B.shadowBias=G.bias,B.shadowNormalBias=G.normalBias,B.shadowRadius=G.radius,B.shadowMapSize=G.mapSize,n.spotShadow[v]=B,n.spotShadowMap[v]=k,y++}v++}else if(U.isRectAreaLight){let O=e.get(U);O.color.copy(N).multiplyScalar(P),O.halfWidth.set(U.width*.5,0,0),O.halfHeight.set(0,U.height*.5,0),n.rectArea[m]=O,m++}else if(U.isPointLight){let O=e.get(U);if(O.color.copy(U.color).multiplyScalar(U.intensity),O.distance=U.distance,O.decay=U.decay,U.castShadow){let G=U.shadow,B=t.get(U);B.shadowIntensity=G.intensity,B.shadowBias=G.bias,B.shadowNormalBias=G.normalBias,B.shadowRadius=G.radius,B.shadowMapSize=G.mapSize,B.shadowCameraNear=G.camera.near,B.shadowCameraFar=G.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=U.shadow.matrix,_++}n.point[g]=O,g++}else if(U.isHemisphereLight){let O=e.get(U);O.skyColor.copy(U.color).multiplyScalar(P),O.groundColor.copy(U.groundColor).multiplyScalar(P),n.hemi[d]=O,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=We.LTC_FLOAT_1,n.rectAreaLTC2=We.LTC_FLOAT_2):(n.rectAreaLTC1=We.LTC_HALF_1,n.rectAreaLTC2=We.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let D=n.hash;(D.directionalLength!==p||D.pointLength!==g||D.spotLength!==v||D.rectAreaLength!==m||D.hemiLength!==d||D.numDirectionalShadows!==x||D.numPointShadows!==_||D.numSpotShadows!==y||D.numSpotMaps!==L||D.numLightProbes!==E)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+L-C,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=E,D.directionalLength=p,D.pointLength=g,D.spotLength=v,D.rectAreaLength=m,D.hemiLength=d,D.numDirectionalShadows=x,D.numPointShadows=_,D.numSpotShadows=y,D.numSpotMaps=L,D.numLightProbes=E,n.version=Av++)}function c(l,u){let h=0,f=0,p=0,g=0,v=0,m=u.matrixWorldInverse;for(let d=0,x=l.length;d<x;d++){let _=l[d];if(_.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),h++}else if(_.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),a.identity(),s.copy(_.matrixWorld),s.premultiply(m),a.extractRotation(s),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:o,setupView:c,state:n}}function Yh(i){let e=new Cv(i),t=[],n=[];function r(u){l.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function Rv(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new Yh(i),e.set(r,[o])):s>=a.length?(o=new Yh(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ms=class extends gi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Md,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},zl=class extends gi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Iv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Pv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Dv(i,e,t){let n=new _s,r=new tt,s=new tt,a=new _t,o=new Ms({depthPacking:bd}),c=new zl,l={},u=t.maxTextureSize,h={[Pi]:en,[en]:Pi,[Vt]:Vt},f=new St({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:Iv,fragmentShader:Pv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new Et;g.setAttribute("position",new ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ut(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=su;let d=this.type;this.render=function(C,E,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let w=i.getRenderTarget(),S=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Ri),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let P=d!==oi&&this.type===oi,T=d===oi&&this.type!==oi;for(let k=0,O=C.length;k<O;k++){let G=C[k],B=G.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);let b=B.getFrameExtents();if(r.multiply(b),s.copy(B.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/b.x),r.x=s.x*b.x,B.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/b.y),r.y=s.y*b.y,B.mapSize.y=s.y)),B.map===null||P===!0||T===!0){let le=this.type!==oi?{minFilter:mn,magFilter:mn}:{};B.map!==null&&B.map.dispose(),B.map=new Zt(r.x,r.y,le),B.map.texture.name=G.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let oe=B.getViewportCount();for(let le=0;le<oe;le++){let ee=B.getViewport(le);a.set(s.x*ee.x,s.y*ee.y,s.x*ee.z,s.y*ee.w),N.viewport(a),B.updateMatrices(G,le),n=B.getFrustum(),y(E,D,B.camera,G,this.type)}B.isPointLightShadow!==!0&&this.type===oi&&x(B,D),B.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(w,S,U)};function x(C,E){let D=e.update(v);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Zt(r.x,r.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(E,null,D,f,v,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(E,null,D,p,v,null)}function _(C,E,D,w){let S=null,U=D.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(U!==void 0)S=U;else if(S=D.isPointLight===!0?c:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let N=S.uuid,P=E.uuid,T=l[N];T===void 0&&(T={},l[N]=T);let k=T[P];k===void 0&&(k=S.clone(),T[P]=k,E.addEventListener("dispose",L)),S=k}if(S.visible=E.visible,S.wireframe=E.wireframe,w===oi?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:h[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,D.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let N=i.properties.get(S);N.light=D}return S}function y(C,E,D,w,S){if(C.visible===!1)return;if(C.layers.test(E.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&S===oi)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,C.matrixWorld);let P=e.update(C),T=C.material;if(Array.isArray(T)){let k=P.groups;for(let O=0,G=k.length;O<G;O++){let B=k[O],b=T[B.materialIndex];if(b&&b.visible){let oe=_(C,b,w,S);C.onBeforeShadow(i,C,E,D,P,oe,B),i.renderBufferDirect(D,null,P,oe,C,B),C.onAfterShadow(i,C,E,D,P,oe,B)}}}else if(T.visible){let k=_(C,T,w,S);C.onBeforeShadow(i,C,E,D,P,k,null),i.renderBufferDirect(D,null,P,k,C,null),C.onAfterShadow(i,C,E,D,P,k,null)}}let N=C.children;for(let P=0,T=N.length;P<T;P++)y(N[P],E,D,w,S)}function L(C){C.target.removeEventListener("dispose",L);for(let D in l){let w=l[D],S=C.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}var Lv={[Wo]:qo,[Xo]:Zo,[Yo]:$o,[Ir]:Ko,[qo]:Wo,[Zo]:Xo,[$o]:Yo,[Ko]:Ir};function Uv(i,e){function t(){let Q=!1,Ie=new _t,ce=null,be=new _t(0,0,0,0);return{setMask:function(De){ce!==De&&!Q&&(i.colorMask(De,De,De,De),ce=De)},setLocked:function(De){Q=De},setClear:function(De,Oe,$e,gt,Qe){Qe===!0&&(De*=gt,Oe*=gt,$e*=gt),Ie.set(De,Oe,$e,gt),be.equals(Ie)===!1&&(i.clearColor(De,Oe,$e,gt),be.copy(Ie))},reset:function(){Q=!1,ce=null,be.set(-1,0,0,0)}}}function n(){let Q=!1,Ie=!1,ce=null,be=null,De=null;return{setReversed:function(Oe){if(Ie!==Oe){let $e=e.get("EXT_clip_control");Ie?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT);let gt=De;De=null,this.setClear(gt)}Ie=Oe},getReversed:function(){return Ie},setTest:function(Oe){Oe?F(i.DEPTH_TEST):z(i.DEPTH_TEST)},setMask:function(Oe){ce!==Oe&&!Q&&(i.depthMask(Oe),ce=Oe)},setFunc:function(Oe){if(Ie&&(Oe=Lv[Oe]),be!==Oe){switch(Oe){case Wo:i.depthFunc(i.NEVER);break;case qo:i.depthFunc(i.ALWAYS);break;case Xo:i.depthFunc(i.LESS);break;case Ir:i.depthFunc(i.LEQUAL);break;case Yo:i.depthFunc(i.EQUAL);break;case Ko:i.depthFunc(i.GEQUAL);break;case Zo:i.depthFunc(i.GREATER);break;case $o:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=Oe}},setLocked:function(Oe){Q=Oe},setClear:function(Oe){De!==Oe&&(Ie&&(Oe=1-Oe),i.clearDepth(Oe),De=Oe)},reset:function(){Q=!1,ce=null,be=null,De=null,Ie=!1}}}function r(){let Q=!1,Ie=null,ce=null,be=null,De=null,Oe=null,$e=null,gt=null,Qe=null;return{setTest:function(xe){Q||(xe?F(i.STENCIL_TEST):z(i.STENCIL_TEST))},setMask:function(xe){Ie!==xe&&!Q&&(i.stencilMask(xe),Ie=xe)},setFunc:function(xe,Te,ot){(ce!==xe||be!==Te||De!==ot)&&(i.stencilFunc(xe,Te,ot),ce=xe,be=Te,De=ot)},setOp:function(xe,Te,ot){(Oe!==xe||$e!==Te||gt!==ot)&&(i.stencilOp(xe,Te,ot),Oe=xe,$e=Te,gt=ot)},setLocked:function(xe){Q=xe},setClear:function(xe){Qe!==xe&&(i.clearStencil(xe),Qe=xe)},reset:function(){Q=!1,Ie=null,ce=null,be=null,De=null,Oe=null,$e=null,gt=null,Qe=null}}}let s=new t,a=new n,o=new r,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,p=[],g=null,v=!1,m=null,d=null,x=null,_=null,y=null,L=null,C=null,E=new st(0,0,0),D=0,w=!1,S=null,U=null,N=null,P=null,T=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,G=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(B)[1]),O=G>=1):B.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),O=G>=2);let b=null,oe={},le=i.getParameter(i.SCISSOR_BOX),ee=i.getParameter(i.VIEWPORT),Z=new _t().fromArray(le),I=new _t().fromArray(ee);function Y(Q,Ie,ce,be){let De=new Uint8Array(4),Oe=i.createTexture();i.bindTexture(Q,Oe),i.texParameteri(Q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $e=0;$e<ce;$e++)Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?i.texImage3D(Ie,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,De):i.texImage2D(Ie+$e,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,De);return Oe}let J={};J[i.TEXTURE_2D]=Y(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=Y(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=Y(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=Y(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),F(i.DEPTH_TEST),a.setFunc(Ir),Me(!1),ve($c),F(i.CULL_FACE),V(Ri);function F(Q){u[Q]!==!0&&(i.enable(Q),u[Q]=!0)}function z(Q){u[Q]!==!1&&(i.disable(Q),u[Q]=!1)}function X(Q,Ie){return h[Q]!==Ie?(i.bindFramebuffer(Q,Ie),h[Q]=Ie,Q===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Ie),Q===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Ie),!0):!1}function re(Q,Ie){let ce=p,be=!1;if(Q){ce=f.get(Ie),ce===void 0&&(ce=[],f.set(Ie,ce));let De=Q.textures;if(ce.length!==De.length||ce[0]!==i.COLOR_ATTACHMENT0){for(let Oe=0,$e=De.length;Oe<$e;Oe++)ce[Oe]=i.COLOR_ATTACHMENT0+Oe;ce.length=De.length,be=!0}}else ce[0]!==i.BACK&&(ce[0]=i.BACK,be=!0);be&&i.drawBuffers(ce)}function Se(Q){return g!==Q?(i.useProgram(Q),g=Q,!0):!1}let ie={[ci]:i.FUNC_ADD,[$f]:i.FUNC_SUBTRACT,[Jf]:i.FUNC_REVERSE_SUBTRACT};ie[jf]=i.MIN,ie[Qf]=i.MAX;let we={[rc]:i.ZERO,[Oa]:i.ONE,[ed]:i.SRC_COLOR,[Go]:i.SRC_ALPHA,[ad]:i.SRC_ALPHA_SATURATE,[rd]:i.DST_COLOR,[nd]:i.DST_ALPHA,[td]:i.ONE_MINUS_SRC_COLOR,[us]:i.ONE_MINUS_SRC_ALPHA,[sd]:i.ONE_MINUS_DST_COLOR,[id]:i.ONE_MINUS_DST_ALPHA,[od]:i.CONSTANT_COLOR,[ld]:i.ONE_MINUS_CONSTANT_COLOR,[cd]:i.CONSTANT_ALPHA,[hd]:i.ONE_MINUS_CONSTANT_ALPHA};function V(Q,Ie,ce,be,De,Oe,$e,gt,Qe,xe){if(Q===Ri){v===!0&&(z(i.BLEND),v=!1);return}if(v===!1&&(F(i.BLEND),v=!0),Q!==ic){if(Q!==m||xe!==w){if((d!==ci||y!==ci)&&(i.blendEquation(i.FUNC_ADD),d=ci,y=ci),xe)switch(Q){case Tr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rr:i.blendFunc(i.ONE,i.ONE);break;case Jc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}else switch(Q){case Tr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Jc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}x=null,_=null,L=null,C=null,E.set(0,0,0),D=0,m=Q,w=xe}return}De=De||Ie,Oe=Oe||ce,$e=$e||be,(Ie!==d||De!==y)&&(i.blendEquationSeparate(ie[Ie],ie[De]),d=Ie,y=De),(ce!==x||be!==_||Oe!==L||$e!==C)&&(i.blendFuncSeparate(we[ce],we[be],we[Oe],we[$e]),x=ce,_=be,L=Oe,C=$e),(gt.equals(E)===!1||Qe!==D)&&(i.blendColor(gt.r,gt.g,gt.b,Qe),E.copy(gt),D=Qe),m=Q,w=!1}function Ce(Q,Ie){Q.side===Vt?z(i.CULL_FACE):F(i.CULL_FACE);let ce=Q.side===en;Ie&&(ce=!ce),Me(ce),Q.blending===Tr&&Q.transparent===!1?V(Ri):V(Q.blending,Q.blendEquation,Q.blendSrc,Q.blendDst,Q.blendEquationAlpha,Q.blendSrcAlpha,Q.blendDstAlpha,Q.blendColor,Q.blendAlpha,Q.premultipliedAlpha),a.setFunc(Q.depthFunc),a.setTest(Q.depthTest),a.setMask(Q.depthWrite),s.setMask(Q.colorWrite);let be=Q.stencilWrite;o.setTest(be),be&&(o.setMask(Q.stencilWriteMask),o.setFunc(Q.stencilFunc,Q.stencilRef,Q.stencilFuncMask),o.setOp(Q.stencilFail,Q.stencilZFail,Q.stencilZPass)),_e(Q.polygonOffset,Q.polygonOffsetFactor,Q.polygonOffsetUnits),Q.alphaToCoverage===!0?F(i.SAMPLE_ALPHA_TO_COVERAGE):z(i.SAMPLE_ALPHA_TO_COVERAGE)}function Me(Q){S!==Q&&(Q?i.frontFace(i.CW):i.frontFace(i.CCW),S=Q)}function ve(Q){Q!==Kf?(F(i.CULL_FACE),Q!==U&&(Q===$c?i.cullFace(i.BACK):Q===Zf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):z(i.CULL_FACE),U=Q}function de(Q){Q!==N&&(O&&i.lineWidth(Q),N=Q)}function _e(Q,Ie,ce){Q?(F(i.POLYGON_OFFSET_FILL),(P!==Ie||T!==ce)&&(i.polygonOffset(Ie,ce),P=Ie,T=ce)):z(i.POLYGON_OFFSET_FILL)}function fe(Q){Q?F(i.SCISSOR_TEST):z(i.SCISSOR_TEST)}function R(Q){Q===void 0&&(Q=i.TEXTURE0+k-1),b!==Q&&(i.activeTexture(Q),b=Q)}function M(Q,Ie,ce){ce===void 0&&(b===null?ce=i.TEXTURE0+k-1:ce=b);let be=oe[ce];be===void 0&&(be={type:void 0,texture:void 0},oe[ce]=be),(be.type!==Q||be.texture!==Ie)&&(b!==ce&&(i.activeTexture(ce),b=ce),i.bindTexture(Q,Ie||J[Q]),be.type=Q,be.texture=Ie)}function W(){let Q=oe[b];Q!==void 0&&Q.type!==void 0&&(i.bindTexture(Q.type,null),Q.type=void 0,Q.texture=void 0)}function K(){try{i.compressedTexImage2D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function ue(){try{i.compressedTexImage3D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function se(){try{i.texSubImage2D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Le(){try{i.texSubImage3D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function ye(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Re(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Ge(){try{i.texStorage2D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Ae(){try{i.texStorage3D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Pe(){try{i.texImage2D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Ve(){try{i.texImage3D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function qe(Q){Z.equals(Q)===!1&&(i.scissor(Q.x,Q.y,Q.z,Q.w),Z.copy(Q))}function ke(Q){I.equals(Q)===!1&&(i.viewport(Q.x,Q.y,Q.z,Q.w),I.copy(Q))}function at(Q,Ie){let ce=l.get(Ie);ce===void 0&&(ce=new WeakMap,l.set(Ie,ce));let be=ce.get(Q);be===void 0&&(be=i.getUniformBlockIndex(Ie,Q.name),ce.set(Q,be))}function Ke(Q,Ie){let be=l.get(Ie).get(Q);c.get(Ie)!==be&&(i.uniformBlockBinding(Ie,be,Q.__bindingPointIndex),c.set(Ie,be))}function nt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},b=null,oe={},h={},f=new WeakMap,p=[],g=null,v=!1,m=null,d=null,x=null,_=null,y=null,L=null,C=null,E=new st(0,0,0),D=0,w=!1,S=null,U=null,N=null,P=null,T=null,Z.set(0,0,i.canvas.width,i.canvas.height),I.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:F,disable:z,bindFramebuffer:X,drawBuffers:re,useProgram:Se,setBlending:V,setMaterial:Ce,setFlipSided:Me,setCullFace:ve,setLineWidth:de,setPolygonOffset:_e,setScissorTest:fe,activeTexture:R,bindTexture:M,unbindTexture:W,compressedTexImage2D:K,compressedTexImage3D:ue,texImage2D:Pe,texImage3D:Ve,updateUBOMapping:at,uniformBlockBinding:Ke,texStorage2D:Ge,texStorage3D:Ae,texSubImage2D:se,texSubImage3D:Le,compressedTexSubImage2D:ye,compressedTexSubImage3D:Re,scissor:qe,viewport:ke,reset:nt}}function Kh(i,e,t,n){let r=Nv(n);switch(t){case hu:return i*e;case fu:return i*e;case du:return i*e*2;case cc:return i*e/r.components*r.byteLength;case hc:return i*e/r.components*r.byteLength;case Hr:return i*e*2/r.components*r.byteLength;case uc:return i*e*2/r.components*r.byteLength;case uu:return i*e*3/r.components*r.byteLength;case bn:return i*e*4/r.components*r.byteLength;case fc:return i*e*4/r.components*r.byteLength;case pa:case ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ga:case va:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case el:case nl:return Math.max(i,16)*Math.max(e,8)/4;case Qo:case tl:return Math.max(i,8)*Math.max(e,8)/2;case il:case rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ol:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ll:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case cl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case hl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ul:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case fl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case dl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case pl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ml:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case gl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case vl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case xl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case yl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case xa:case _l:case Ml:return Math.ceil(i/4)*Math.ceil(e/4)*16;case pu:case bl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case wl:case Sl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Nv(i){switch(i){case di:case ou:return{byteLength:1,components:1};case ds:case lu:case Ss:return{byteLength:2,components:1};case oc:case lc:return{byteLength:2,components:4};case pi:case ac:case Xn:return{byteLength:4,components:1};case cu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function zv(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new tt,u=new WeakMap,h,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return p?new OffscreenCanvas(R,M):ms("canvas")}function v(R,M,W){let K=1,ue=fe(R);if((ue.width>W||ue.height>W)&&(K=W/Math.max(ue.width,ue.height)),K<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let se=Math.floor(K*ue.width),Le=Math.floor(K*ue.height);h===void 0&&(h=g(se,Le));let ye=M?g(se,Le):h;return ye.width=se,ye.height=Le,ye.getContext("2d").drawImage(R,0,0,se,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+se+"x"+Le+")."),ye}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),R;return R}function m(R){return R.generateMipmaps}function d(R){i.generateMipmap(R)}function x(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(R,M,W,K,ue=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let se=M;if(M===i.RED&&(W===i.FLOAT&&(se=i.R32F),W===i.HALF_FLOAT&&(se=i.R16F),W===i.UNSIGNED_BYTE&&(se=i.R8)),M===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(se=i.R8UI),W===i.UNSIGNED_SHORT&&(se=i.R16UI),W===i.UNSIGNED_INT&&(se=i.R32UI),W===i.BYTE&&(se=i.R8I),W===i.SHORT&&(se=i.R16I),W===i.INT&&(se=i.R32I)),M===i.RG&&(W===i.FLOAT&&(se=i.RG32F),W===i.HALF_FLOAT&&(se=i.RG16F),W===i.UNSIGNED_BYTE&&(se=i.RG8)),M===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(se=i.RG8UI),W===i.UNSIGNED_SHORT&&(se=i.RG16UI),W===i.UNSIGNED_INT&&(se=i.RG32UI),W===i.BYTE&&(se=i.RG8I),W===i.SHORT&&(se=i.RG16I),W===i.INT&&(se=i.RG32I)),M===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(se=i.RGB8UI),W===i.UNSIGNED_SHORT&&(se=i.RGB16UI),W===i.UNSIGNED_INT&&(se=i.RGB32UI),W===i.BYTE&&(se=i.RGB8I),W===i.SHORT&&(se=i.RGB16I),W===i.INT&&(se=i.RGB32I)),M===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),W===i.UNSIGNED_INT&&(se=i.RGBA32UI),W===i.BYTE&&(se=i.RGBA8I),W===i.SHORT&&(se=i.RGBA16I),W===i.INT&&(se=i.RGBA32I)),M===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),M===i.RGBA){let Le=ue?Va:At.getTransfer(K);W===i.FLOAT&&(se=i.RGBA32F),W===i.HALF_FLOAT&&(se=i.RGBA16F),W===i.UNSIGNED_BYTE&&(se=Le===Ut?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function y(R,M){let W;return R?M===null||M===pi||M===Lr?W=i.DEPTH24_STENCIL8:M===Xn?W=i.DEPTH32F_STENCIL8:M===ds&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===pi||M===Lr?W=i.DEPTH_COMPONENT24:M===Xn?W=i.DEPTH_COMPONENT32F:M===ds&&(W=i.DEPTH_COMPONENT16),W}function L(R,M){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==mn&&R.minFilter!==Wt?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function C(R){let M=R.target;M.removeEventListener("dispose",C),D(M),M.isVideoTexture&&u.delete(M)}function E(R){let M=R.target;M.removeEventListener("dispose",E),S(M)}function D(R){let M=n.get(R);if(M.__webglInit===void 0)return;let W=R.source,K=f.get(W);if(K){let ue=K[M.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&w(R),Object.keys(K).length===0&&f.delete(W)}n.remove(R)}function w(R){let M=n.get(R);i.deleteTexture(M.__webglTexture);let W=R.source,K=f.get(W);delete K[M.__cacheKey],a.memory.textures--}function S(R){let M=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(M.__webglFramebuffer[K]))for(let ue=0;ue<M.__webglFramebuffer[K].length;ue++)i.deleteFramebuffer(M.__webglFramebuffer[K][ue]);else i.deleteFramebuffer(M.__webglFramebuffer[K]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[K])}else{if(Array.isArray(M.__webglFramebuffer))for(let K=0;K<M.__webglFramebuffer.length;K++)i.deleteFramebuffer(M.__webglFramebuffer[K]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let K=0;K<M.__webglColorRenderbuffer.length;K++)M.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[K]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let W=R.textures;for(let K=0,ue=W.length;K<ue;K++){let se=n.get(W[K]);se.__webglTexture&&(i.deleteTexture(se.__webglTexture),a.memory.textures--),n.remove(W[K])}n.remove(R)}let U=0;function N(){U=0}function P(){let R=U;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),U+=1,R}function T(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function k(R,M){let W=n.get(R);if(R.isVideoTexture&&de(R),R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){let K=R.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{I(W,R,M);return}}t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+M)}function O(R,M){let W=n.get(R);if(R.version>0&&W.__version!==R.version){I(W,R,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+M)}function G(R,M){let W=n.get(R);if(R.version>0&&W.__version!==R.version){I(W,R,M);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+M)}function B(R,M){let W=n.get(R);if(R.version>0&&W.__version!==R.version){Y(W,R,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+M)}let b={[Xt]:i.REPEAT,[Zi]:i.CLAMP_TO_EDGE,[jo]:i.MIRRORED_REPEAT},oe={[mn]:i.NEAREST,[_d]:i.NEAREST_MIPMAP_NEAREST,[Hs]:i.NEAREST_MIPMAP_LINEAR,[Wt]:i.LINEAR,[co]:i.LINEAR_MIPMAP_NEAREST,[Nn]:i.LINEAR_MIPMAP_LINEAR},le={[Sd]:i.NEVER,[Id]:i.ALWAYS,[Td]:i.LESS,[Ha]:i.LEQUAL,[Ad]:i.EQUAL,[Rd]:i.GEQUAL,[Ed]:i.GREATER,[Cd]:i.NOTEQUAL};function ee(R,M){if(M.type===Xn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Wt||M.magFilter===co||M.magFilter===Hs||M.magFilter===Nn||M.minFilter===Wt||M.minFilter===co||M.minFilter===Hs||M.minFilter===Nn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,b[M.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,b[M.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,b[M.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,oe[M.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,oe[M.minFilter]),M.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,le[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===mn||M.minFilter!==Hs&&M.minFilter!==Nn||M.type===Xn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Z(R,M){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",C));let K=M.source,ue=f.get(K);ue===void 0&&(ue={},f.set(K,ue));let se=T(M);if(se!==R.__cacheKey){ue[se]===void 0&&(ue[se]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ue[se].usedTimes++;let Le=ue[R.__cacheKey];Le!==void 0&&(ue[R.__cacheKey].usedTimes--,Le.usedTimes===0&&w(M)),R.__cacheKey=se,R.__webglTexture=ue[se].texture}return W}function I(R,M,W){let K=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(K=i.TEXTURE_3D);let ue=Z(R,M),se=M.source;t.bindTexture(K,R.__webglTexture,i.TEXTURE0+W);let Le=n.get(se);if(se.version!==Le.__version||ue===!0){t.activeTexture(i.TEXTURE0+W);let ye=At.getPrimaries(At.workingColorSpace),Re=M.colorSpace===qn?null:At.getPrimaries(M.colorSpace),Ge=M.colorSpace===qn||ye===Re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge);let Ae=v(M.image,!1,r.maxTextureSize);Ae=_e(M,Ae);let Pe=s.convert(M.format,M.colorSpace),Ve=s.convert(M.type),qe=_(M.internalFormat,Pe,Ve,M.colorSpace,M.isVideoTexture);ee(K,M);let ke,at=M.mipmaps,Ke=M.isVideoTexture!==!0,nt=Le.__version===void 0||ue===!0,Q=se.dataReady,Ie=L(M,Ae);if(M.isDepthTexture)qe=y(M.format===Ur,M.type),nt&&(Ke?t.texStorage2D(i.TEXTURE_2D,1,qe,Ae.width,Ae.height):t.texImage2D(i.TEXTURE_2D,0,qe,Ae.width,Ae.height,0,Pe,Ve,null));else if(M.isDataTexture)if(at.length>0){Ke&&nt&&t.texStorage2D(i.TEXTURE_2D,Ie,qe,at[0].width,at[0].height);for(let ce=0,be=at.length;ce<be;ce++)ke=at[ce],Ke?Q&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,ke.width,ke.height,Pe,Ve,ke.data):t.texImage2D(i.TEXTURE_2D,ce,qe,ke.width,ke.height,0,Pe,Ve,ke.data);M.generateMipmaps=!1}else Ke?(nt&&t.texStorage2D(i.TEXTURE_2D,Ie,qe,Ae.width,Ae.height),Q&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae.width,Ae.height,Pe,Ve,Ae.data)):t.texImage2D(i.TEXTURE_2D,0,qe,Ae.width,Ae.height,0,Pe,Ve,Ae.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ke&&nt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,qe,at[0].width,at[0].height,Ae.depth);for(let ce=0,be=at.length;ce<be;ce++)if(ke=at[ce],M.format!==bn)if(Pe!==null)if(Ke){if(Q)if(M.layerUpdates.size>0){let De=Kh(ke.width,ke.height,M.format,M.type);for(let Oe of M.layerUpdates){let $e=ke.data.subarray(Oe*De/ke.data.BYTES_PER_ELEMENT,(Oe+1)*De/ke.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,Oe,ke.width,ke.height,1,Pe,$e)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,ke.width,ke.height,Ae.depth,Pe,ke.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,qe,ke.width,ke.height,Ae.depth,0,ke.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ke?Q&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,ke.width,ke.height,Ae.depth,Pe,Ve,ke.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,qe,ke.width,ke.height,Ae.depth,0,Pe,Ve,ke.data)}else{Ke&&nt&&t.texStorage2D(i.TEXTURE_2D,Ie,qe,at[0].width,at[0].height);for(let ce=0,be=at.length;ce<be;ce++)ke=at[ce],M.format!==bn?Pe!==null?Ke?Q&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,ke.width,ke.height,Pe,ke.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,qe,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ke?Q&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,ke.width,ke.height,Pe,Ve,ke.data):t.texImage2D(i.TEXTURE_2D,ce,qe,ke.width,ke.height,0,Pe,Ve,ke.data)}else if(M.isDataArrayTexture)if(Ke){if(nt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,qe,Ae.width,Ae.height,Ae.depth),Q)if(M.layerUpdates.size>0){let ce=Kh(Ae.width,Ae.height,M.format,M.type);for(let be of M.layerUpdates){let De=Ae.data.subarray(be*ce/Ae.data.BYTES_PER_ELEMENT,(be+1)*ce/Ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,be,Ae.width,Ae.height,1,Pe,Ve,De)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ae.width,Ae.height,Ae.depth,Pe,Ve,Ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,qe,Ae.width,Ae.height,Ae.depth,0,Pe,Ve,Ae.data);else if(M.isData3DTexture)Ke?(nt&&t.texStorage3D(i.TEXTURE_3D,Ie,qe,Ae.width,Ae.height,Ae.depth),Q&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ae.width,Ae.height,Ae.depth,Pe,Ve,Ae.data)):t.texImage3D(i.TEXTURE_3D,0,qe,Ae.width,Ae.height,Ae.depth,0,Pe,Ve,Ae.data);else if(M.isFramebufferTexture){if(nt)if(Ke)t.texStorage2D(i.TEXTURE_2D,Ie,qe,Ae.width,Ae.height);else{let ce=Ae.width,be=Ae.height;for(let De=0;De<Ie;De++)t.texImage2D(i.TEXTURE_2D,De,qe,ce,be,0,Pe,Ve,null),ce>>=1,be>>=1}}else if(at.length>0){if(Ke&&nt){let ce=fe(at[0]);t.texStorage2D(i.TEXTURE_2D,Ie,qe,ce.width,ce.height)}for(let ce=0,be=at.length;ce<be;ce++)ke=at[ce],Ke?Q&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,Pe,Ve,ke):t.texImage2D(i.TEXTURE_2D,ce,qe,Pe,Ve,ke);M.generateMipmaps=!1}else if(Ke){if(nt){let ce=fe(Ae);t.texStorage2D(i.TEXTURE_2D,Ie,qe,ce.width,ce.height)}Q&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Pe,Ve,Ae)}else t.texImage2D(i.TEXTURE_2D,0,qe,Pe,Ve,Ae);m(M)&&d(K),Le.__version=se.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Y(R,M,W){if(M.image.length!==6)return;let K=Z(R,M),ue=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+W);let se=n.get(ue);if(ue.version!==se.__version||K===!0){t.activeTexture(i.TEXTURE0+W);let Le=At.getPrimaries(At.workingColorSpace),ye=M.colorSpace===qn?null:At.getPrimaries(M.colorSpace),Re=M.colorSpace===qn||Le===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let Ge=M.isCompressedTexture||M.image[0].isCompressedTexture,Ae=M.image[0]&&M.image[0].isDataTexture,Pe=[];for(let be=0;be<6;be++)!Ge&&!Ae?Pe[be]=v(M.image[be],!0,r.maxCubemapSize):Pe[be]=Ae?M.image[be].image:M.image[be],Pe[be]=_e(M,Pe[be]);let Ve=Pe[0],qe=s.convert(M.format,M.colorSpace),ke=s.convert(M.type),at=_(M.internalFormat,qe,ke,M.colorSpace),Ke=M.isVideoTexture!==!0,nt=se.__version===void 0||K===!0,Q=ue.dataReady,Ie=L(M,Ve);ee(i.TEXTURE_CUBE_MAP,M);let ce;if(Ge){Ke&&nt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,at,Ve.width,Ve.height);for(let be=0;be<6;be++){ce=Pe[be].mipmaps;for(let De=0;De<ce.length;De++){let Oe=ce[De];M.format!==bn?qe!==null?Ke?Q&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,De,0,0,Oe.width,Oe.height,qe,Oe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,De,at,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ke?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,De,0,0,Oe.width,Oe.height,qe,ke,Oe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,De,at,Oe.width,Oe.height,0,qe,ke,Oe.data)}}}else{if(ce=M.mipmaps,Ke&&nt){ce.length>0&&Ie++;let be=fe(Pe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,at,be.width,be.height)}for(let be=0;be<6;be++)if(Ae){Ke?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,Pe[be].width,Pe[be].height,qe,ke,Pe[be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,at,Pe[be].width,Pe[be].height,0,qe,ke,Pe[be].data);for(let De=0;De<ce.length;De++){let $e=ce[De].image[be].image;Ke?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,De+1,0,0,$e.width,$e.height,qe,ke,$e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,De+1,at,$e.width,$e.height,0,qe,ke,$e.data)}}else{Ke?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,qe,ke,Pe[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,at,qe,ke,Pe[be]);for(let De=0;De<ce.length;De++){let Oe=ce[De];Ke?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,De+1,0,0,qe,ke,Oe.image[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,De+1,at,qe,ke,Oe.image[be])}}}m(M)&&d(i.TEXTURE_CUBE_MAP),se.__version=ue.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function J(R,M,W,K,ue,se){let Le=s.convert(W.format,W.colorSpace),ye=s.convert(W.type),Re=_(W.internalFormat,Le,ye,W.colorSpace),Ge=n.get(M),Ae=n.get(W);if(Ae.__renderTarget=M,!Ge.__hasExternalTextures){let Pe=Math.max(1,M.width>>se),Ve=Math.max(1,M.height>>se);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,se,Re,Pe,Ve,M.depth,0,Le,ye,null):t.texImage2D(ue,se,Re,Pe,Ve,0,Le,ye,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),ve(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,ue,Ae.__webglTexture,0,Me(M)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,ue,Ae.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function F(R,M,W){if(i.bindRenderbuffer(i.RENDERBUFFER,R),M.depthBuffer){let K=M.depthTexture,ue=K&&K.isDepthTexture?K.type:null,se=y(M.stencilBuffer,ue),Le=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=Me(M);ve(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye,se,M.width,M.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye,se,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,se,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Le,i.RENDERBUFFER,R)}else{let K=M.textures;for(let ue=0;ue<K.length;ue++){let se=K[ue],Le=s.convert(se.format,se.colorSpace),ye=s.convert(se.type),Re=_(se.internalFormat,Le,ye,se.colorSpace),Ge=Me(M);W&&ve(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ge,Re,M.width,M.height):ve(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ge,Re,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Re,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function z(R,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(M.depthTexture);K.__renderTarget=M,(!K.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),k(M.depthTexture,0);let ue=K.__webglTexture,se=Me(M);if(M.depthTexture.format===Ar)ve(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0);else if(M.depthTexture.format===Ur)ve(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function X(R){let M=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let K=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),K){let ue=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,K.removeEventListener("dispose",ue)};K.addEventListener("dispose",ue),M.__depthDisposeCallback=ue}M.__boundDepthTexture=K}if(R.depthTexture&&!M.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");z(M.__webglFramebuffer,R)}else if(W){M.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[K]),M.__webglDepthbuffer[K]===void 0)M.__webglDepthbuffer[K]=i.createRenderbuffer(),F(M.__webglDepthbuffer[K],R,!1);else{let ue=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=M.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,se)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),F(M.__webglDepthbuffer,R,!1);else{let K=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,ue)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function re(R,M,W){let K=n.get(R);M!==void 0&&J(K.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&X(R)}function Se(R){let M=R.texture,W=n.get(R),K=n.get(M);R.addEventListener("dispose",E);let ue=R.textures,se=R.isWebGLCubeRenderTarget===!0,Le=ue.length>1;if(Le||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=M.version,a.memory.textures++),se){W.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(M.mipmaps&&M.mipmaps.length>0){W.__webglFramebuffer[ye]=[];for(let Re=0;Re<M.mipmaps.length;Re++)W.__webglFramebuffer[ye][Re]=i.createFramebuffer()}else W.__webglFramebuffer[ye]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){W.__webglFramebuffer=[];for(let ye=0;ye<M.mipmaps.length;ye++)W.__webglFramebuffer[ye]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Le)for(let ye=0,Re=ue.length;ye<Re;ye++){let Ge=n.get(ue[ye]);Ge.__webglTexture===void 0&&(Ge.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&ve(R)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ye=0;ye<ue.length;ye++){let Re=ue[ye];W.__webglColorRenderbuffer[ye]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[ye]);let Ge=s.convert(Re.format,Re.colorSpace),Ae=s.convert(Re.type),Pe=_(Re.internalFormat,Ge,Ae,Re.colorSpace,R.isXRRenderTarget===!0),Ve=Me(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve,Pe,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,W.__webglColorRenderbuffer[ye])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),F(W.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),ee(i.TEXTURE_CUBE_MAP,M);for(let ye=0;ye<6;ye++)if(M.mipmaps&&M.mipmaps.length>0)for(let Re=0;Re<M.mipmaps.length;Re++)J(W.__webglFramebuffer[ye][Re],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Re);else J(W.__webglFramebuffer[ye],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);m(M)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Le){for(let ye=0,Re=ue.length;ye<Re;ye++){let Ge=ue[ye],Ae=n.get(Ge);t.bindTexture(i.TEXTURE_2D,Ae.__webglTexture),ee(i.TEXTURE_2D,Ge),J(W.__webglFramebuffer,R,Ge,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,0),m(Ge)&&d(i.TEXTURE_2D)}t.unbindTexture()}else{let ye=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ye=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,K.__webglTexture),ee(ye,M),M.mipmaps&&M.mipmaps.length>0)for(let Re=0;Re<M.mipmaps.length;Re++)J(W.__webglFramebuffer[Re],R,M,i.COLOR_ATTACHMENT0,ye,Re);else J(W.__webglFramebuffer,R,M,i.COLOR_ATTACHMENT0,ye,0);m(M)&&d(ye),t.unbindTexture()}R.depthBuffer&&X(R)}function ie(R){let M=R.textures;for(let W=0,K=M.length;W<K;W++){let ue=M[W];if(m(ue)){let se=x(R),Le=n.get(ue).__webglTexture;t.bindTexture(se,Le),d(se),t.unbindTexture()}}}let we=[],V=[];function Ce(R){if(R.samples>0){if(ve(R)===!1){let M=R.textures,W=R.width,K=R.height,ue=i.COLOR_BUFFER_BIT,se=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=n.get(R),ye=M.length>1;if(ye)for(let Re=0;Re<M.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Re=0;Re<M.length;Re++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),ye){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Re]);let Ge=n.get(M[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ge,0)}i.blitFramebuffer(0,0,W,K,0,0,W,K,ue,i.NEAREST),c===!0&&(we.length=0,V.length=0,we.push(i.COLOR_ATTACHMENT0+Re),R.depthBuffer&&R.resolveDepthBuffer===!1&&(we.push(se),V.push(se),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,V)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,we))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ye)for(let Re=0;Re<M.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Re]);let Ge=n.get(M[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,Ge,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let M=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Me(R){return Math.min(r.maxSamples,R.samples)}function ve(R){let M=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function de(R){let M=a.render.frame;u.get(R)!==M&&(u.set(R,M),R.update())}function _e(R,M){let W=R.colorSpace,K=R.format,ue=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==Gr&&W!==qn&&(At.getTransfer(W)===Ut?(K!==bn||ue!==di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),M}function fe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=P,this.resetTextureUnits=N,this.setTexture2D=k,this.setTexture2DArray=O,this.setTexture3D=G,this.setTextureCube=B,this.rebindTextures=re,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=X,this.setupFrameBufferTexture=J,this.useMultisampledRTT=ve}function Fv(i,e){function t(n,r=qn){let s,a=At.getTransfer(r);if(n===di)return i.UNSIGNED_BYTE;if(n===oc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===lc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===cu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ou)return i.BYTE;if(n===lu)return i.SHORT;if(n===ds)return i.UNSIGNED_SHORT;if(n===ac)return i.INT;if(n===pi)return i.UNSIGNED_INT;if(n===Xn)return i.FLOAT;if(n===Ss)return i.HALF_FLOAT;if(n===hu)return i.ALPHA;if(n===uu)return i.RGB;if(n===bn)return i.RGBA;if(n===fu)return i.LUMINANCE;if(n===du)return i.LUMINANCE_ALPHA;if(n===Ar)return i.DEPTH_COMPONENT;if(n===Ur)return i.DEPTH_STENCIL;if(n===cc)return i.RED;if(n===hc)return i.RED_INTEGER;if(n===Hr)return i.RG;if(n===uc)return i.RG_INTEGER;if(n===fc)return i.RGBA_INTEGER;if(n===pa||n===ma||n===ga||n===va)if(a===Ut)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===pa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ma)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ga)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===va)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===pa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ma)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ga)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===va)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qo||n===el||n===tl||n===nl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Qo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===el)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===tl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===nl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===il||n===rl||n===sl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===il||n===rl)return a===Ut?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===sl)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===al||n===ol||n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===vl||n===xl||n===yl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===al)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ol)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ll)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===cl)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hl)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ul)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fl)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===dl)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pl)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ml)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gl)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vl)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xl)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yl)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xa||n===_l||n===Ml)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===xa)return a===Ut?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_l)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ml)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pu||n===bl||n===wl||n===Sl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===xa)return s.COMPRESSED_RED_RGTC1_EXT;if(n===bl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Lr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Fl=class extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},qt=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},kv={type:"move"},hs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),d=this._getHandJoint(l,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kv)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new qt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ov=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,kl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new Kt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new St({vertexShader:Ov,fragmentShader:Bv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new In(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ol=class extends Di{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,f=null,p=null,g=null,v=new kl,m=t.getContextAttributes(),d=null,x=null,_=[],y=[],L=new tt,C=null,E=new Bt;E.viewport=new _t;let D=new Bt;D.viewport=new _t;let w=[E,D],S=new Fl,U=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(I){let Y=_[I];return Y===void 0&&(Y=new hs,_[I]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(I){let Y=_[I];return Y===void 0&&(Y=new hs,_[I]=Y),Y.getGripSpace()},this.getHand=function(I){let Y=_[I];return Y===void 0&&(Y=new hs,_[I]=Y),Y.getHandSpace()};function P(I){let Y=y.indexOf(I.inputSource);if(Y===-1)return;let J=_[Y];J!==void 0&&(J.update(I.inputSource,I.frame,l||a),J.dispatchEvent({type:I.type,data:I.inputSource}))}function T(){r.removeEventListener("select",P),r.removeEventListener("selectstart",P),r.removeEventListener("selectend",P),r.removeEventListener("squeeze",P),r.removeEventListener("squeezestart",P),r.removeEventListener("squeezeend",P),r.removeEventListener("end",T),r.removeEventListener("inputsourceschange",k);for(let I=0;I<_.length;I++){let Y=y[I];Y!==null&&(y[I]=null,_[I].disconnect(Y))}U=null,N=null,v.reset(),e.setRenderTarget(d),p=null,f=null,h=null,r=null,x=null,Z.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(I){s=I,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(I){o=I,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(I){l=I},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(I){if(r=I,r!==null){if(d=e.getRenderTarget(),r.addEventListener("select",P),r.addEventListener("selectstart",P),r.addEventListener("selectend",P),r.addEventListener("squeeze",P),r.addEventListener("squeezestart",P),r.addEventListener("squeezeend",P),r.addEventListener("end",T),r.addEventListener("inputsourceschange",k),m.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(L),r.renderState.layers===void 0){let Y={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,Y),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Zt(p.framebufferWidth,p.framebufferHeight,{format:bn,type:di,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let Y=null,J=null,F=null;m.depth&&(F=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Y=m.stencil?Ur:Ar,J=m.stencil?Lr:pi);let z={colorFormat:t.RGBA8,depthFormat:F,scaleFactor:s};h=new XRWebGLBinding(r,t),f=h.createProjectionLayer(z),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new Zt(f.textureWidth,f.textureHeight,{format:bn,type:di,depthTexture:new Yn(f.textureWidth,f.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),Z.setContext(r),Z.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function k(I){for(let Y=0;Y<I.removed.length;Y++){let J=I.removed[Y],F=y.indexOf(J);F>=0&&(y[F]=null,_[F].disconnect(J))}for(let Y=0;Y<I.added.length;Y++){let J=I.added[Y],F=y.indexOf(J);if(F===-1){for(let X=0;X<_.length;X++)if(X>=y.length){y.push(J),F=X;break}else if(y[X]===null){y[X]=J,F=X;break}if(F===-1)break}let z=_[F];z&&z.connect(J)}}let O=new $,G=new $;function B(I,Y,J){O.setFromMatrixPosition(Y.matrixWorld),G.setFromMatrixPosition(J.matrixWorld);let F=O.distanceTo(G),z=Y.projectionMatrix.elements,X=J.projectionMatrix.elements,re=z[14]/(z[10]-1),Se=z[14]/(z[10]+1),ie=(z[9]+1)/z[5],we=(z[9]-1)/z[5],V=(z[8]-1)/z[0],Ce=(X[8]+1)/X[0],Me=re*V,ve=re*Ce,de=F/(-V+Ce),_e=de*-V;if(Y.matrixWorld.decompose(I.position,I.quaternion,I.scale),I.translateX(_e),I.translateZ(de),I.matrixWorld.compose(I.position,I.quaternion,I.scale),I.matrixWorldInverse.copy(I.matrixWorld).invert(),z[10]===-1)I.projectionMatrix.copy(Y.projectionMatrix),I.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{let fe=re+de,R=Se+de,M=Me-_e,W=ve+(F-_e),K=ie*Se/R*fe,ue=we*Se/R*fe;I.projectionMatrix.makePerspective(M,W,K,ue,fe,R),I.projectionMatrixInverse.copy(I.projectionMatrix).invert()}}function b(I,Y){Y===null?I.matrixWorld.copy(I.matrix):I.matrixWorld.multiplyMatrices(Y.matrixWorld,I.matrix),I.matrixWorldInverse.copy(I.matrixWorld).invert()}this.updateCamera=function(I){if(r===null)return;let Y=I.near,J=I.far;v.texture!==null&&(v.depthNear>0&&(Y=v.depthNear),v.depthFar>0&&(J=v.depthFar)),S.near=D.near=E.near=Y,S.far=D.far=E.far=J,(U!==S.near||N!==S.far)&&(r.updateRenderState({depthNear:S.near,depthFar:S.far}),U=S.near,N=S.far),E.layers.mask=I.layers.mask|2,D.layers.mask=I.layers.mask|4,S.layers.mask=E.layers.mask|D.layers.mask;let F=I.parent,z=S.cameras;b(S,F);for(let X=0;X<z.length;X++)b(z[X],F);z.length===2?B(S,E,D):S.projectionMatrix.copy(E.projectionMatrix),oe(I,S,F)};function oe(I,Y,J){J===null?I.matrix.copy(Y.matrixWorld):(I.matrix.copy(J.matrixWorld),I.matrix.invert(),I.matrix.multiply(Y.matrixWorld)),I.matrix.decompose(I.position,I.quaternion,I.scale),I.updateMatrixWorld(!0),I.projectionMatrix.copy(Y.projectionMatrix),I.projectionMatrixInverse.copy(Y.projectionMatrixInverse),I.isPerspectiveCamera&&(I.fov=ps*2*Math.atan(1/I.projectionMatrix.elements[5]),I.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(I){c=I,f!==null&&(f.fixedFoveation=I),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=I)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let le=null;function ee(I,Y){if(u=Y.getViewerPose(l||a),g=Y,u!==null){let J=u.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let F=!1;J.length!==S.cameras.length&&(S.cameras.length=0,F=!0);for(let X=0;X<J.length;X++){let re=J[X],Se=null;if(p!==null)Se=p.getViewport(re);else{let we=h.getViewSubImage(f,re);Se=we.viewport,X===0&&(e.setRenderTargetTextures(x,we.colorTexture,f.ignoreDepthValues?void 0:we.depthStencilTexture),e.setRenderTarget(x))}let ie=w[X];ie===void 0&&(ie=new Bt,ie.layers.enable(X),ie.viewport=new _t,w[X]=ie),ie.matrix.fromArray(re.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(re.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(Se.x,Se.y,Se.width,Se.height),X===0&&(S.matrix.copy(ie.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),F===!0&&S.cameras.push(ie)}let z=r.enabledFeatures;if(z&&z.includes("depth-sensing")){let X=h.getDepthInformation(J[0]);X&&X.isValid&&X.texture&&v.init(e,X,r.renderState)}}for(let J=0;J<_.length;J++){let F=y[J],z=_[J];F!==null&&z!==void 0&&z.update(F,Y,l||a)}le&&le(I,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),g=null}let Z=new xu;Z.setAnimationLoop(ee),this.setAnimationLoop=function(I){le=I},this.dispose=function(){}}},qi=new wn,Vv=new Mt;function Hv(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,vu(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,x,_,y){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),h(m,d)):d.isMeshPhongMaterial?(s(m,d),u(m,d)):d.isMeshStandardMaterial?(s(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,y)):d.isMeshMatcapMaterial?(s(m,d),g(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),v(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?c(m,d,x,_):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===en&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===en&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let x=e.get(d),_=x.envMap,y=x.envMapRotation;_&&(m.envMap.value=_,qi.copy(y),qi.x*=-1,qi.y*=-1,qi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),m.envMapRotation.value.setFromMatrix4(Vv.makeRotationFromEuler(qi)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,x,_){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*x,m.scale.value=_*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,x){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===en&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){let x=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Gv(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,_){let y=_.program;n.uniformBlockBinding(x,y)}function l(x,_){let y=r[x.id];y===void 0&&(g(x),y=u(x),r[x.id]=y,x.addEventListener("dispose",m));let L=_.program;n.updateUBOMapping(x,L);let C=e.render.frame;s[x.id]!==C&&(f(x),s[x.id]=C)}function u(x){let _=h();x.__bindingPointIndex=_;let y=i.createBuffer(),L=x.__size,C=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,L,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,y),y}function h(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){let _=r[x.id],y=x.uniforms,L=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let C=0,E=y.length;C<E;C++){let D=Array.isArray(y[C])?y[C]:[y[C]];for(let w=0,S=D.length;w<S;w++){let U=D[w];if(p(U,C,w,L)===!0){let N=U.__offset,P=Array.isArray(U.value)?U.value:[U.value],T=0;for(let k=0;k<P.length;k++){let O=P[k],G=v(O);typeof O=="number"||typeof O=="boolean"?(U.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,N+T,U.__data)):O.isMatrix3?(U.__data[0]=O.elements[0],U.__data[1]=O.elements[1],U.__data[2]=O.elements[2],U.__data[3]=0,U.__data[4]=O.elements[3],U.__data[5]=O.elements[4],U.__data[6]=O.elements[5],U.__data[7]=0,U.__data[8]=O.elements[6],U.__data[9]=O.elements[7],U.__data[10]=O.elements[8],U.__data[11]=0):(O.toArray(U.__data,T),T+=G.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,U.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(x,_,y,L){let C=x.value,E=_+"_"+y;if(L[E]===void 0)return typeof C=="number"||typeof C=="boolean"?L[E]=C:L[E]=C.clone(),!0;{let D=L[E];if(typeof C=="number"||typeof C=="boolean"){if(D!==C)return L[E]=C,!0}else if(D.equals(C)===!1)return D.copy(C),!0}return!1}function g(x){let _=x.uniforms,y=0,L=16;for(let E=0,D=_.length;E<D;E++){let w=Array.isArray(_[E])?_[E]:[_[E]];for(let S=0,U=w.length;S<U;S++){let N=w[S],P=Array.isArray(N.value)?N.value:[N.value];for(let T=0,k=P.length;T<k;T++){let O=P[T],G=v(O),B=y%L,b=B%G.boundary,oe=B+b;y+=b,oe!==0&&L-oe<G.storage&&(y+=L-oe),N.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=G.storage}}}let C=y%L;return C>0&&(y+=L-C),x.__size=y,x.__cache={},this}function v(x){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function m(x){let _=x.target;_.removeEventListener("dispose",m);let y=a.indexOf(_.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function d(){for(let x in r)i.deleteBuffer(r[x]);a=[],r={},s={}}return{bind:c,update:l,dispose:d}}var Aa=class{constructor(e={}){let{canvas:t=Yd(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,d=null,x=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=nn,this.toneMapping=Ii,this.toneMappingExposure=1;let y=this,L=!1,C=0,E=0,D=null,w=-1,S=null,U=new _t,N=new _t,P=null,T=new st(0),k=0,O=t.width,G=t.height,B=1,b=null,oe=null,le=new _t(0,0,O,G),ee=new _t(0,0,O,G),Z=!1,I=new _s,Y=!1,J=!1,F=new Mt,z=new Mt,X=new $,re=new _t,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ie=!1;function we(){return D===null?B:1}let V=n;function Ce(A,q){return t.getContext(A,q)}try{let A={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",Oe,!1),V===null){let q="webgl2";if(V=Ce(q,A),V===null)throw Ce(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Me,ve,de,_e,fe,R,M,W,K,ue,se,Le,ye,Re,Ge,Ae,Pe,Ve,qe,ke,at,Ke,nt,Q;function Ie(){Me=new sg(V),Me.init(),Ke=new Fv(V,Me),ve=new Q0(V,Me,e,Ke),de=new Uv(V,Me),ve.reverseDepthBuffer&&f&&de.buffers.depth.setReversed(!0),_e=new lg(V),fe=new Mv,R=new zv(V,Me,de,fe,ve,Ke,_e),M=new tg(y),W=new rg(y),K=new mp(V),nt=new J0(V,K),ue=new ag(V,K,_e,nt),se=new hg(V,ue,K,_e),qe=new cg(V,ve,R),Ae=new eg(fe),Le=new _v(y,M,W,Me,ve,nt,Ae),ye=new Hv(y,fe),Re=new wv,Ge=new Rv(Me),Ve=new $0(y,M,W,de,se,p,c),Pe=new Dv(y,se,ve),Q=new Gv(V,_e,ve,de),ke=new j0(V,Me,_e),at=new og(V,Me,_e),_e.programs=Le.programs,y.capabilities=ve,y.extensions=Me,y.properties=fe,y.renderLists=Re,y.shadowMap=Pe,y.state=de,y.info=_e}Ie();let ce=new Ol(y,V);this.xr=ce,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let A=Me.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Me.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(A){A!==void 0&&(B=A,this.setSize(O,G,!1))},this.getSize=function(A){return A.set(O,G)},this.setSize=function(A,q,te=!0){if(ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=A,G=q,t.width=Math.floor(A*B),t.height=Math.floor(q*B),te===!0&&(t.style.width=A+"px",t.style.height=q+"px"),this.setViewport(0,0,A,q)},this.getDrawingBufferSize=function(A){return A.set(O*B,G*B).floor()},this.setDrawingBufferSize=function(A,q,te){O=A,G=q,B=te,t.width=Math.floor(A*te),t.height=Math.floor(q*te),this.setViewport(0,0,A,q)},this.getCurrentViewport=function(A){return A.copy(U)},this.getViewport=function(A){return A.copy(le)},this.setViewport=function(A,q,te,ae){A.isVector4?le.set(A.x,A.y,A.z,A.w):le.set(A,q,te,ae),de.viewport(U.copy(le).multiplyScalar(B).round())},this.getScissor=function(A){return A.copy(ee)},this.setScissor=function(A,q,te,ae){A.isVector4?ee.set(A.x,A.y,A.z,A.w):ee.set(A,q,te,ae),de.scissor(N.copy(ee).multiplyScalar(B).round())},this.getScissorTest=function(){return Z},this.setScissorTest=function(A){de.setScissorTest(Z=A)},this.setOpaqueSort=function(A){b=A},this.setTransparentSort=function(A){oe=A},this.getClearColor=function(A){return A.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor.apply(Ve,arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha.apply(Ve,arguments)},this.clear=function(A=!0,q=!0,te=!0){let ae=0;if(A){let j=!1;if(D!==null){let Ee=D.texture.format;j=Ee===fc||Ee===uc||Ee===hc}if(j){let Ee=D.texture.type,ze=Ee===di||Ee===pi||Ee===ds||Ee===Lr||Ee===oc||Ee===lc,Be=Ve.getClearColor(),He=Ve.getClearAlpha(),Xe=Be.r,Ne=Be.g,Fe=Be.b;ze?(g[0]=Xe,g[1]=Ne,g[2]=Fe,g[3]=He,V.clearBufferuiv(V.COLOR,0,g)):(v[0]=Xe,v[1]=Ne,v[2]=Fe,v[3]=He,V.clearBufferiv(V.COLOR,0,v))}else ae|=V.COLOR_BUFFER_BIT}q&&(ae|=V.DEPTH_BUFFER_BIT),te&&(ae|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),Re.dispose(),Ge.dispose(),fe.dispose(),M.dispose(),W.dispose(),se.dispose(),nt.dispose(),Q.dispose(),Le.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",It),ce.removeEventListener("sessionend",yt),Ot.stop()};function be(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function De(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let A=_e.autoReset,q=Pe.enabled,te=Pe.autoUpdate,ae=Pe.needsUpdate,j=Pe.type;Ie(),_e.autoReset=A,Pe.enabled=q,Pe.autoUpdate=te,Pe.needsUpdate=ae,Pe.type=j}function Oe(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function $e(A){let q=A.target;q.removeEventListener("dispose",$e),gt(q)}function gt(A){Qe(A),fe.remove(A)}function Qe(A){let q=fe.get(A).programs;q!==void 0&&(q.forEach(function(te){Le.releaseProgram(te)}),A.isShaderMaterial&&Le.releaseShaderCache(A))}this.renderBufferDirect=function(A,q,te,ae,j,Ee){q===null&&(q=Se);let ze=j.isMesh&&j.matrixWorld.determinant()<0,Be=it(A,q,te,ae,j);de.setMaterial(ae,ze);let He=te.index,Xe=1;if(ae.wireframe===!0){if(He=ue.getWireframeAttribute(te),He===void 0)return;Xe=2}let Ne=te.drawRange,Fe=te.attributes.position,et=Ne.start*Xe,lt=(Ne.start+Ne.count)*Xe;Ee!==null&&(et=Math.max(et,Ee.start*Xe),lt=Math.min(lt,(Ee.start+Ee.count)*Xe)),He!==null?(et=Math.max(et,0),lt=Math.min(lt,He.count)):Fe!=null&&(et=Math.max(et,0),lt=Math.min(lt,Fe.count));let rt=lt-et;if(rt<0||rt===1/0)return;nt.setup(j,ae,Be,te,He);let bt,ht=ke;if(He!==null&&(bt=K.get(He),ht=at,ht.setIndex(bt)),j.isMesh)ae.wireframe===!0?(de.setLineWidth(ae.wireframeLinewidth*we()),ht.setMode(V.LINES)):ht.setMode(V.TRIANGLES);else if(j.isLine){let Ze=ae.linewidth;Ze===void 0&&(Ze=1),de.setLineWidth(Ze*we()),j.isLineSegments?ht.setMode(V.LINES):j.isLineLoop?ht.setMode(V.LINE_LOOP):ht.setMode(V.LINE_STRIP)}else j.isPoints?ht.setMode(V.POINTS):j.isSprite&&ht.setMode(V.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)ht.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(Me.get("WEBGL_multi_draw"))ht.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Ze=j._multiDrawStarts,Nt=j._multiDrawCounts,pt=j._multiDrawCount,he=He?K.get(He).bytesPerElement:1,ne=fe.get(ae).currentProgram.getUniforms();for(let me=0;me<pt;me++)ne.setValue(V,"_gl_DrawID",me),ht.render(Ze[me]/he,Nt[me])}else if(j.isInstancedMesh)ht.renderInstances(et,rt,j.count);else if(te.isInstancedBufferGeometry){let Ze=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Nt=Math.min(te.instanceCount,Ze);ht.renderInstances(et,rt,Nt)}else ht.render(et,rt)};function xe(A,q,te){A.transparent===!0&&A.side===Vt&&A.forceSinglePass===!1?(A.side=en,A.needsUpdate=!0,Ct(A,q,te),A.side=Pi,A.needsUpdate=!0,Ct(A,q,te),A.side=Vt):Ct(A,q,te)}this.compile=function(A,q,te=null){te===null&&(te=A),d=Ge.get(te),d.init(q),_.push(d),te.traverseVisible(function(j){j.isLight&&j.layers.test(q.layers)&&(d.pushLight(j),j.castShadow&&d.pushShadow(j))}),A!==te&&A.traverseVisible(function(j){j.isLight&&j.layers.test(q.layers)&&(d.pushLight(j),j.castShadow&&d.pushShadow(j))}),d.setupLights();let ae=new Set;return A.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Ee=j.material;if(Ee)if(Array.isArray(Ee))for(let ze=0;ze<Ee.length;ze++){let Be=Ee[ze];xe(Be,te,j),ae.add(Be)}else xe(Ee,te,j),ae.add(Ee)}),_.pop(),d=null,ae},this.compileAsync=function(A,q,te=null){let ae=this.compile(A,q,te);return new Promise(j=>{function Ee(){if(ae.forEach(function(ze){fe.get(ze).currentProgram.isReady()&&ae.delete(ze)}),ae.size===0){j(A);return}setTimeout(Ee,10)}Me.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let Te=null;function ot(A){Te&&Te(A)}function It(){Ot.stop()}function yt(){Ot.start()}let Ot=new xu;Ot.setAnimationLoop(ot),typeof self<"u"&&Ot.setContext(self),this.setAnimationLoop=function(A){Te=A,ce.setAnimationLoop(A),A===null?Ot.stop():Ot.start()},ce.addEventListener("sessionstart",It),ce.addEventListener("sessionend",yt),this.render=function(A,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(q),q=ce.getCamera()),A.isScene===!0&&A.onBeforeRender(y,A,q,D),d=Ge.get(A,_.length),d.init(q),_.push(d),z.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),I.setFromProjectionMatrix(z),J=this.localClippingEnabled,Y=Ae.init(this.clippingPlanes,J),m=Re.get(A,x.length),m.init(),x.push(m),ce.enabled===!0&&ce.isPresenting===!0){let Ee=y.xr.getDepthSensingMesh();Ee!==null&&zt(Ee,q,-1/0,y.sortObjects)}zt(A,q,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(b,oe),ie=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,ie&&Ve.addToRenderList(m,A),this.info.render.frame++,Y===!0&&Ae.beginShadows();let te=d.state.shadowsArray;Pe.render(te,A,q),Y===!0&&Ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let ae=m.opaque,j=m.transmissive;if(d.setupLights(),q.isArrayCamera){let Ee=q.cameras;if(j.length>0)for(let ze=0,Be=Ee.length;ze<Be;ze++){let He=Ee[ze];gn(ae,j,A,He)}ie&&Ve.render(A);for(let ze=0,Be=Ee.length;ze<Be;ze++){let He=Ee[ze];Pt(m,A,He,He.viewport)}}else j.length>0&&gn(ae,j,A,q),ie&&Ve.render(A),Pt(m,A,q);D!==null&&(R.updateMultisampleRenderTarget(D),R.updateRenderTargetMipmap(D)),A.isScene===!0&&A.onAfterRender(y,A,q),nt.resetDefaultState(),w=-1,S=null,_.pop(),_.length>0?(d=_[_.length-1],Y===!0&&Ae.setGlobalState(y.clippingPlanes,d.state.camera)):d=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function zt(A,q,te,ae){if(A.visible===!1)return;if(A.layers.test(q.layers)){if(A.isGroup)te=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(q);else if(A.isLight)d.pushLight(A),A.castShadow&&d.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||I.intersectsSprite(A)){ae&&re.setFromMatrixPosition(A.matrixWorld).applyMatrix4(z);let ze=se.update(A),Be=A.material;Be.visible&&m.push(A,ze,Be,te,re.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||I.intersectsObject(A))){let ze=se.update(A),Be=A.material;if(ae&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),re.copy(A.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),re.copy(ze.boundingSphere.center)),re.applyMatrix4(A.matrixWorld).applyMatrix4(z)),Array.isArray(Be)){let He=ze.groups;for(let Xe=0,Ne=He.length;Xe<Ne;Xe++){let Fe=He[Xe],et=Be[Fe.materialIndex];et&&et.visible&&m.push(A,ze,et,te,re.z,Fe)}}else Be.visible&&m.push(A,ze,Be,te,re.z,null)}}let Ee=A.children;for(let ze=0,Be=Ee.length;ze<Be;ze++)zt(Ee[ze],q,te,ae)}function Pt(A,q,te,ae){let j=A.opaque,Ee=A.transmissive,ze=A.transparent;d.setupLightsView(te),Y===!0&&Ae.setGlobalState(y.clippingPlanes,te),ae&&de.viewport(U.copy(ae)),j.length>0&&un(j,q,te),Ee.length>0&&un(Ee,q,te),ze.length>0&&un(ze,q,te),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function gn(A,q,te,ae){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[ae.id]===void 0&&(d.state.transmissionRenderTarget[ae.id]=new Zt(1,1,{generateMipmaps:!0,type:Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float")?Ss:di,minFilter:Nn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:At.workingColorSpace}));let Ee=d.state.transmissionRenderTarget[ae.id],ze=ae.viewport||U;Ee.setSize(ze.z,ze.w);let Be=y.getRenderTarget();y.setRenderTarget(Ee),y.getClearColor(T),k=y.getClearAlpha(),k<1&&y.setClearColor(16777215,.5),y.clear(),ie&&Ve.render(te);let He=y.toneMapping;y.toneMapping=Ii;let Xe=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),d.setupLightsView(ae),Y===!0&&Ae.setGlobalState(y.clippingPlanes,ae),un(A,te,ae),R.updateMultisampleRenderTarget(Ee),R.updateRenderTargetMipmap(Ee),Me.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let Fe=0,et=q.length;Fe<et;Fe++){let lt=q[Fe],rt=lt.object,bt=lt.geometry,ht=lt.material,Ze=lt.group;if(ht.side===Vt&&rt.layers.test(ae.layers)){let Nt=ht.side;ht.side=en,ht.needsUpdate=!0,vn(rt,te,ae,bt,ht,Ze),ht.side=Nt,ht.needsUpdate=!0,Ne=!0}}Ne===!0&&(R.updateMultisampleRenderTarget(Ee),R.updateRenderTargetMipmap(Ee))}y.setRenderTarget(Be),y.setClearColor(T,k),Xe!==void 0&&(ae.viewport=Xe),y.toneMapping=He}function un(A,q,te){let ae=q.isScene===!0?q.overrideMaterial:null;for(let j=0,Ee=A.length;j<Ee;j++){let ze=A[j],Be=ze.object,He=ze.geometry,Xe=ae===null?ze.material:ae,Ne=ze.group;Be.layers.test(te.layers)&&vn(Be,q,te,He,Xe,Ne)}}function vn(A,q,te,ae,j,Ee){A.onBeforeRender(y,q,te,ae,j,Ee),A.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),j.onBeforeRender(y,q,te,ae,A,Ee),j.transparent===!0&&j.side===Vt&&j.forceSinglePass===!1?(j.side=en,j.needsUpdate=!0,y.renderBufferDirect(te,q,ae,j,A,Ee),j.side=Pi,j.needsUpdate=!0,y.renderBufferDirect(te,q,ae,j,A,Ee),j.side=Vt):y.renderBufferDirect(te,q,ae,j,A,Ee),A.onAfterRender(y,q,te,ae,j,Ee)}function Ct(A,q,te){q.isScene!==!0&&(q=Se);let ae=fe.get(A),j=d.state.lights,Ee=d.state.shadowsArray,ze=j.state.version,Be=Le.getParameters(A,j.state,Ee,q,te),He=Le.getProgramCacheKey(Be),Xe=ae.programs;ae.environment=A.isMeshStandardMaterial?q.environment:null,ae.fog=q.fog,ae.envMap=(A.isMeshStandardMaterial?W:M).get(A.envMap||ae.environment),ae.envMapRotation=ae.environment!==null&&A.envMap===null?q.environmentRotation:A.envMapRotation,Xe===void 0&&(A.addEventListener("dispose",$e),Xe=new Map,ae.programs=Xe);let Ne=Xe.get(He);if(Ne!==void 0){if(ae.currentProgram===Ne&&ae.lightsStateVersion===ze)return fn(A,Be),Ne}else Be.uniforms=Le.getUniforms(A),A.onBeforeCompile(Be,y),Ne=Le.acquireProgram(Be,He),Xe.set(He,Ne),ae.uniforms=Be.uniforms;let Fe=ae.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Fe.clippingPlanes=Ae.uniform),fn(A,Be),ae.needsLights=pe(A),ae.lightsStateVersion=ze,ae.needsLights&&(Fe.ambientLightColor.value=j.state.ambient,Fe.lightProbe.value=j.state.probe,Fe.directionalLights.value=j.state.directional,Fe.directionalLightShadows.value=j.state.directionalShadow,Fe.spotLights.value=j.state.spot,Fe.spotLightShadows.value=j.state.spotShadow,Fe.rectAreaLights.value=j.state.rectArea,Fe.ltc_1.value=j.state.rectAreaLTC1,Fe.ltc_2.value=j.state.rectAreaLTC2,Fe.pointLights.value=j.state.point,Fe.pointLightShadows.value=j.state.pointShadow,Fe.hemisphereLights.value=j.state.hemi,Fe.directionalShadowMap.value=j.state.directionalShadowMap,Fe.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Fe.spotShadowMap.value=j.state.spotShadowMap,Fe.spotLightMatrix.value=j.state.spotLightMatrix,Fe.spotLightMap.value=j.state.spotLightMap,Fe.pointShadowMap.value=j.state.pointShadowMap,Fe.pointShadowMatrix.value=j.state.pointShadowMatrix),ae.currentProgram=Ne,ae.uniformsList=null,Ne}function jt(A){if(A.uniformsList===null){let q=A.currentProgram.getUniforms();A.uniformsList=Cr.seqWithValue(q.seq,A.uniforms)}return A.uniformsList}function fn(A,q){let te=fe.get(A);te.outputColorSpace=q.outputColorSpace,te.batching=q.batching,te.batchingColor=q.batchingColor,te.instancing=q.instancing,te.instancingColor=q.instancingColor,te.instancingMorph=q.instancingMorph,te.skinning=q.skinning,te.morphTargets=q.morphTargets,te.morphNormals=q.morphNormals,te.morphColors=q.morphColors,te.morphTargetsCount=q.morphTargetsCount,te.numClippingPlanes=q.numClippingPlanes,te.numIntersection=q.numClipIntersection,te.vertexAlphas=q.vertexAlphas,te.vertexTangents=q.vertexTangents,te.toneMapping=q.toneMapping}function it(A,q,te,ae,j){q.isScene!==!0&&(q=Se),R.resetTextureUnits();let Ee=q.fog,ze=ae.isMeshStandardMaterial?q.environment:null,Be=D===null?y.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Gr,He=(ae.isMeshStandardMaterial?W:M).get(ae.envMap||ze),Xe=ae.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,Ne=!!te.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),Fe=!!te.morphAttributes.position,et=!!te.morphAttributes.normal,lt=!!te.morphAttributes.color,rt=Ii;ae.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(rt=y.toneMapping);let bt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,ht=bt!==void 0?bt.length:0,Ze=fe.get(ae),Nt=d.state.lights;if(Y===!0&&(J===!0||A!==S)){let Ye=A===S&&ae.id===w;Ae.setState(ae,A,Ye)}let pt=!1;ae.version===Ze.__version?(Ze.needsLights&&Ze.lightsStateVersion!==Nt.state.version||Ze.outputColorSpace!==Be||j.isBatchedMesh&&Ze.batching===!1||!j.isBatchedMesh&&Ze.batching===!0||j.isBatchedMesh&&Ze.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Ze.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Ze.instancing===!1||!j.isInstancedMesh&&Ze.instancing===!0||j.isSkinnedMesh&&Ze.skinning===!1||!j.isSkinnedMesh&&Ze.skinning===!0||j.isInstancedMesh&&Ze.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Ze.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Ze.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Ze.instancingMorph===!1&&j.morphTexture!==null||Ze.envMap!==He||ae.fog===!0&&Ze.fog!==Ee||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==Ae.numPlanes||Ze.numIntersection!==Ae.numIntersection)||Ze.vertexAlphas!==Xe||Ze.vertexTangents!==Ne||Ze.morphTargets!==Fe||Ze.morphNormals!==et||Ze.morphColors!==lt||Ze.toneMapping!==rt||Ze.morphTargetsCount!==ht)&&(pt=!0):(pt=!0,Ze.__version=ae.version);let he=Ze.currentProgram;pt===!0&&(he=Ct(ae,q,j));let ne=!1,me=!1,Ue=!1,ge=he.getUniforms(),je=Ze.uniforms;if(de.useProgram(he.program)&&(ne=!0,me=!0,Ue=!0),ae.id!==w&&(w=ae.id,me=!0),ne||S!==A){de.buffers.depth.getReversed()?(F.copy(A.projectionMatrix),Zd(F),$d(F),ge.setValue(V,"projectionMatrix",F)):ge.setValue(V,"projectionMatrix",A.projectionMatrix),ge.setValue(V,"viewMatrix",A.matrixWorldInverse);let mt=ge.map.cameraPosition;mt!==void 0&&mt.setValue(V,X.setFromMatrixPosition(A.matrixWorld)),ve.logarithmicDepthBuffer&&ge.setValue(V,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&ge.setValue(V,"isOrthographic",A.isOrthographicCamera===!0),S!==A&&(S=A,me=!0,Ue=!0)}if(j.isSkinnedMesh){ge.setOptional(V,j,"bindMatrix"),ge.setOptional(V,j,"bindMatrixInverse");let Ye=j.skeleton;Ye&&(Ye.boneTexture===null&&Ye.computeBoneTexture(),ge.setValue(V,"boneTexture",Ye.boneTexture,R))}j.isBatchedMesh&&(ge.setOptional(V,j,"batchingTexture"),ge.setValue(V,"batchingTexture",j._matricesTexture,R),ge.setOptional(V,j,"batchingIdTexture"),ge.setValue(V,"batchingIdTexture",j._indirectTexture,R),ge.setOptional(V,j,"batchingColorTexture"),j._colorsTexture!==null&&ge.setValue(V,"batchingColorTexture",j._colorsTexture,R));let Je=te.morphAttributes;if((Je.position!==void 0||Je.normal!==void 0||Je.color!==void 0)&&qe.update(j,te,he),(me||Ze.receiveShadow!==j.receiveShadow)&&(Ze.receiveShadow=j.receiveShadow,ge.setValue(V,"receiveShadow",j.receiveShadow)),ae.isMeshGouraudMaterial&&ae.envMap!==null&&(je.envMap.value=He,je.flipEnvMap.value=He.isCubeTexture&&He.isRenderTargetTexture===!1?-1:1),ae.isMeshStandardMaterial&&ae.envMap===null&&q.environment!==null&&(je.envMapIntensity.value=q.environmentIntensity),me&&(ge.setValue(V,"toneMappingExposure",y.toneMappingExposure),Ze.needsLights&&H(je,Ue),Ee&&ae.fog===!0&&ye.refreshFogUniforms(je,Ee),ye.refreshMaterialUniforms(je,ae,B,G,d.state.transmissionRenderTarget[A.id]),Cr.upload(V,jt(Ze),je,R)),ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(Cr.upload(V,jt(Ze),je,R),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&ge.setValue(V,"center",j.center),ge.setValue(V,"modelViewMatrix",j.modelViewMatrix),ge.setValue(V,"normalMatrix",j.normalMatrix),ge.setValue(V,"modelMatrix",j.matrixWorld),ae.isShaderMaterial||ae.isRawShaderMaterial){let Ye=ae.uniformsGroups;for(let mt=0,vt=Ye.length;mt<vt;mt++){let Ht=Ye[mt];Q.update(Ht,he),Q.bind(Ht,he)}}return he}function H(A,q){A.ambientLightColor.needsUpdate=q,A.lightProbe.needsUpdate=q,A.directionalLights.needsUpdate=q,A.directionalLightShadows.needsUpdate=q,A.pointLights.needsUpdate=q,A.pointLightShadows.needsUpdate=q,A.spotLights.needsUpdate=q,A.spotLightShadows.needsUpdate=q,A.rectAreaLights.needsUpdate=q,A.hemisphereLights.needsUpdate=q}function pe(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(A,q,te){fe.get(A.texture).__webglTexture=q,fe.get(A.depthTexture).__webglTexture=te;let ae=fe.get(A);ae.__hasExternalTextures=!0,ae.__autoAllocateDepthBuffer=te===void 0,ae.__autoAllocateDepthBuffer||Me.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ae.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,q){let te=fe.get(A);te.__webglFramebuffer=q,te.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(A,q=0,te=0){D=A,C=q,E=te;let ae=!0,j=null,Ee=!1,ze=!1;if(A){let He=fe.get(A);if(He.__useDefaultFramebuffer!==void 0)de.bindFramebuffer(V.FRAMEBUFFER,null),ae=!1;else if(He.__webglFramebuffer===void 0)R.setupRenderTarget(A);else if(He.__hasExternalTextures)R.rebindTextures(A,fe.get(A.texture).__webglTexture,fe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Fe=A.depthTexture;if(He.__boundDepthTexture!==Fe){if(Fe!==null&&fe.has(Fe)&&(A.width!==Fe.image.width||A.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(A)}}let Xe=A.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(ze=!0);let Ne=fe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ne[q])?j=Ne[q][te]:j=Ne[q],Ee=!0):A.samples>0&&R.useMultisampledRTT(A)===!1?j=fe.get(A).__webglMultisampledFramebuffer:Array.isArray(Ne)?j=Ne[te]:j=Ne,U.copy(A.viewport),N.copy(A.scissor),P=A.scissorTest}else U.copy(le).multiplyScalar(B).floor(),N.copy(ee).multiplyScalar(B).floor(),P=Z;if(de.bindFramebuffer(V.FRAMEBUFFER,j)&&ae&&de.drawBuffers(A,j),de.viewport(U),de.scissor(N),de.setScissorTest(P),Ee){let He=fe.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+q,He.__webglTexture,te)}else if(ze){let He=fe.get(A.texture),Xe=q||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,He.__webglTexture,te||0,Xe)}w=-1},this.readRenderTargetPixels=function(A,q,te,ae,j,Ee,ze){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=fe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ze!==void 0&&(Be=Be[ze]),Be){de.bindFramebuffer(V.FRAMEBUFFER,Be);try{let He=A.texture,Xe=He.format,Ne=He.type;if(!ve.textureFormatReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ve.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=A.width-ae&&te>=0&&te<=A.height-j&&V.readPixels(q,te,ae,j,Ke.convert(Xe),Ke.convert(Ne),Ee)}finally{let He=D!==null?fe.get(D).__webglFramebuffer:null;de.bindFramebuffer(V.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(A,q,te,ae,j,Ee,ze){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=fe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ze!==void 0&&(Be=Be[ze]),Be){let He=A.texture,Xe=He.format,Ne=He.type;if(!ve.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ve.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=A.width-ae&&te>=0&&te<=A.height-j){de.bindFramebuffer(V.FRAMEBUFFER,Be);let Fe=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Fe),V.bufferData(V.PIXEL_PACK_BUFFER,Ee.byteLength,V.STREAM_READ),V.readPixels(q,te,ae,j,Ke.convert(Xe),Ke.convert(Ne),0);let et=D!==null?fe.get(D).__webglFramebuffer:null;de.bindFramebuffer(V.FRAMEBUFFER,et);let lt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Kd(V,lt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Fe),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Ee),V.deleteBuffer(Fe),V.deleteSync(lt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,q=null,te=0){A.isTexture!==!0&&(as("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,A=arguments[1]);let ae=Math.pow(2,-te),j=Math.floor(A.image.width*ae),Ee=Math.floor(A.image.height*ae),ze=q!==null?q.x:0,Be=q!==null?q.y:0;R.setTexture2D(A,0),V.copyTexSubImage2D(V.TEXTURE_2D,te,0,0,ze,Be,j,Ee),de.unbindTexture()},this.copyTextureToTexture=function(A,q,te=null,ae=null,j=0){A.isTexture!==!0&&(as("WebGLRenderer: copyTextureToTexture function signature has changed."),ae=arguments[0]||null,A=arguments[1],q=arguments[2],j=arguments[3]||0,te=null);let Ee,ze,Be,He,Xe,Ne,Fe,et,lt,rt=A.isCompressedTexture?A.mipmaps[j]:A.image;te!==null?(Ee=te.max.x-te.min.x,ze=te.max.y-te.min.y,Be=te.isBox3?te.max.z-te.min.z:1,He=te.min.x,Xe=te.min.y,Ne=te.isBox3?te.min.z:0):(Ee=rt.width,ze=rt.height,Be=rt.depth||1,He=0,Xe=0,Ne=0),ae!==null?(Fe=ae.x,et=ae.y,lt=ae.z):(Fe=0,et=0,lt=0);let bt=Ke.convert(q.format),ht=Ke.convert(q.type),Ze;q.isData3DTexture?(R.setTexture3D(q,0),Ze=V.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(R.setTexture2DArray(q,0),Ze=V.TEXTURE_2D_ARRAY):(R.setTexture2D(q,0),Ze=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,q.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,q.unpackAlignment);let Nt=V.getParameter(V.UNPACK_ROW_LENGTH),pt=V.getParameter(V.UNPACK_IMAGE_HEIGHT),he=V.getParameter(V.UNPACK_SKIP_PIXELS),ne=V.getParameter(V.UNPACK_SKIP_ROWS),me=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,rt.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,rt.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,He),V.pixelStorei(V.UNPACK_SKIP_ROWS,Xe),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Ne);let Ue=A.isDataArrayTexture||A.isData3DTexture,ge=q.isDataArrayTexture||q.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let je=fe.get(A),Je=fe.get(q),Ye=fe.get(je.__renderTarget),mt=fe.get(Je.__renderTarget);de.bindFramebuffer(V.READ_FRAMEBUFFER,Ye.__webglFramebuffer),de.bindFramebuffer(V.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let vt=0;vt<Be;vt++)Ue&&V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,fe.get(A).__webglTexture,j,Ne+vt),A.isDepthTexture?(ge&&V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,fe.get(q).__webglTexture,j,lt+vt),V.blitFramebuffer(He,Xe,Ee,ze,Fe,et,Ee,ze,V.DEPTH_BUFFER_BIT,V.NEAREST)):ge?V.copyTexSubImage3D(Ze,j,Fe,et,lt+vt,He,Xe,Ee,ze):V.copyTexSubImage2D(Ze,j,Fe,et,lt+vt,He,Xe,Ee,ze);de.bindFramebuffer(V.READ_FRAMEBUFFER,null),de.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else ge?A.isDataTexture||A.isData3DTexture?V.texSubImage3D(Ze,j,Fe,et,lt,Ee,ze,Be,bt,ht,rt.data):q.isCompressedArrayTexture?V.compressedTexSubImage3D(Ze,j,Fe,et,lt,Ee,ze,Be,bt,rt.data):V.texSubImage3D(Ze,j,Fe,et,lt,Ee,ze,Be,bt,ht,rt):A.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,j,Fe,et,Ee,ze,bt,ht,rt.data):A.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,j,Fe,et,rt.width,rt.height,bt,rt.data):V.texSubImage2D(V.TEXTURE_2D,j,Fe,et,Ee,ze,bt,ht,rt);V.pixelStorei(V.UNPACK_ROW_LENGTH,Nt),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,pt),V.pixelStorei(V.UNPACK_SKIP_PIXELS,he),V.pixelStorei(V.UNPACK_SKIP_ROWS,ne),V.pixelStorei(V.UNPACK_SKIP_IMAGES,me),j===0&&q.generateMipmaps&&V.generateMipmap(Ze),de.unbindTexture()},this.copyTextureToTexture3D=function(A,q,te=null,ae=null,j=0){return A.isTexture!==!0&&(as("WebGLRenderer: copyTextureToTexture3D function signature has changed."),te=arguments[0]||null,ae=arguments[1]||null,A=arguments[2],q=arguments[3],j=arguments[4]||0),as('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,q,te,ae,j)},this.initRenderTarget=function(A){fe.get(A).__webglFramebuffer===void 0&&R.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?R.setTextureCube(A,0):A.isData3DTexture?R.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?R.setTexture2DArray(A,0):R.setTexture2D(A,0),de.unbindTexture()},this.resetState=function(){C=0,E=0,D=null,de.reset(),nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}};var Fn=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ea=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Al,this.updateRanges=[],this.version=0,this.uuid=ui()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},dn=new $,Ca=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Un(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Dt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Un(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Un(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Un(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Un(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),r=Dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),r=Dt(r,this.array),s=Dt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new ft(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var kn=class extends Kt{constructor(e=null,t=1,n=1,r,s,a,o,c,l=mn,u=mn,h,f){super(null,a,o,c,l,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Kn=class extends ft{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},wr=new Mt,Zh=new Mt,ca=[],$h=new mi,Wv=new Mt,is=new ut,rs=new Li,kr=class extends ut{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Kn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Wv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new mi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,wr),$h.copy(e.boundingBox).applyMatrix4(wr),this.boundingBox.union($h)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Li),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,wr),rs.copy(e.boundingSphere).applyMatrix4(wr),this.boundingSphere.union(rs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(is.geometry=this.geometry,is.material=this.material,is.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rs.copy(this.boundingSphere),rs.applyMatrix4(n),e.ray.intersectsSphere(rs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,wr),Zh.multiplyMatrices(n,wr),is.matrixWorld=Zh,is.raycast(e,ca);for(let a=0,o=ca.length;a<o;a++){let c=ca[a];c.instanceId=s,c.object=this,t.push(c)}ca.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Kn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new kn(new Float32Array(r*this.count),r,this.count,cc,Xn));let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=r*e;s[c]=o,s.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Bl=class extends gi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new st(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Jh=new Mt,Vl=new gs,ha=new Li,ua=new $,Or=class extends tn{constructor(e=new Et,t=new Bl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ha.copy(n.boundingSphere),ha.applyMatrix4(r),ha.radius+=s,e.ray.intersectsSphere(ha)===!1)return;Jh.copy(r).invert(),Vl.copy(e.ray).applyMatrix4(Jh);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let g=f,v=p;g<v;g++){let m=l.getX(g);ua.fromBufferAttribute(h,m),jh(ua,m,c,r,e,t,this)}}else{let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=f,v=p;g<v;g++)ua.fromBufferAttribute(h,g),jh(ua,g,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function jh(i,e,t,n,r,s,a){let o=Vl.distanceSqToPoint(i);if(o<t){let c=new $;Vl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var sn=class extends Kt{constructor(e,t,n,r,s,a,o,c,l){super(e,t,n,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Hl=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,c=s-1,l;for(;o<=c;)if(r=Math.floor(o+(c-o)/2),l=n[r]-a,l<0)o=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===a)return r/(s-1);let u=n[r],f=n[r+1]-u,p=(a-u)/f;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),c=t||(a.isVector2?new tt:new $);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new $,r=[],s=[],a=[],o=new $,c=new Mt;for(let p=0;p<=e;p++){let g=p/e;r[p]=this.getTangentAt(g,new $)}s[0]=new $,a[0]=new $;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(rn(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(o,g))}a[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(rn(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],p*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function gc(){let i=0,e=0,t=0,n=0;function r(s,a,o,c){i=s,e=o,t=-3*s+3*a-2*o-c,n=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){r(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,u,h){let f=(a-s)/l-(o-s)/(l+u)+(o-a)/u,p=(o-a)/u-(c-a)/(u+h)+(c-o)/h;f*=u,p*=u,r(a,o,f,p)},calc:function(s){let a=s*s,o=a*s;return i+e*s+t*a+n*o}}}var fa=new $,ko=new gc,Oo=new gc,Bo=new gc,Ra=class extends Hl{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new $){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let l,u;this.closed||o>0?l=r[(o-1)%s]:(fa.subVectors(r[0],r[1]).add(r[0]),l=fa);let h=r[o%s],f=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(fa.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=fa),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),p),v=Math.pow(h.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(u),p);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),ko.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,g,v,m),Oo.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,g,v,m),Bo.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(ko.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Oo.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Bo.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(ko.calc(c),Oo.calc(c),Bo.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new $().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Ia=class i extends Et{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],c=[],l=new $,u=new tt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let p=n+h/t*r;l.x=e*Math.cos(p),l.y=e*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Lt(a,3)),this.setAttribute("normal",new Lt(o,3)),this.setAttribute("uv",new Lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var Pa=class i extends Et{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],h=new $,f=new $,p=[],g=[],v=[],m=[];for(let d=0;d<=n;d++){let x=[],_=d/n,y=0;d===0&&a===0?y=.5/t:d===n&&c===Math.PI&&(y=-.5/t);for(let L=0;L<=t;L++){let C=L/t;h.x=-e*Math.cos(r+C*s)*Math.sin(a+_*o),h.y=e*Math.cos(a+_*o),h.z=e*Math.sin(r+C*s)*Math.sin(a+_*o),g.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),m.push(C+y,1-_),x.push(l++)}u.push(x)}for(let d=0;d<n;d++)for(let x=0;x<t;x++){let _=u[d][x+1],y=u[d][x],L=u[d+1][x],C=u[d+1][x+1];(d!==0||a>0)&&p.push(_,y,C),(d!==n-1||c<Math.PI)&&p.push(y,L,C)}this.setIndex(p),this.setAttribute("position",new Lt(g,3)),this.setAttribute("normal",new Lt(v,3)),this.setAttribute("uv",new Lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var On=class extends gi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new st(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dc,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Da=class extends gi{static get type(){return"MeshPhongMaterial"}constructor(e){super(),this.isMeshPhongMaterial=!0,this.color=new st(16777215),this.specular=new st(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dc,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function da(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function qv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Br=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Gl=class extends Br{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qc,endingEnd:Qc}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case eh:s=e,o=2*t-n;break;case th:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case eh:a=e,c=2*n-t;break;case th:a=1,c=n+r[1]-r[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(r-t),v=g*g,m=v*g,d=-f*m+2*f*v-f*g,x=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,_=(-1-p)*m+(1.5+p)*v+.5*g,y=p*m-p*v;for(let L=0;L!==o;++L)s[L]=d*a[u+L]+x*a[l+L]+_*a[c+L]+y*a[h+L];return s}},Wl=class extends Br{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(r-t),h=1-u;for(let f=0;f!==o;++f)s[f]=a[l+f]*h+a[c+f]*u;return s}},ql=class extends Br{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Bn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=da(t,this.TimeBufferType),this.values=da(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:da(e.times,Array),values:da(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ql(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Gl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ya:t=this.InterpolantFactoryMethodDiscrete;break;case Tl:t=this.InterpolantFactoryMethodLinear;break;case ho:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ya;case this.InterpolantFactoryMethodLinear:return Tl;case this.InterpolantFactoryMethodSmooth:return ho}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&qv(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ho,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(r)c=!0;else{let h=o*n,f=h-n,p=h+n;for(let g=0;g!==n;++g){let v=t[h+g];if(v!==t[f+g]||v!==t[p+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,f=a*n;for(let p=0;p!==n;++p)t[f+p]=t[h+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=Tl;var $i=class extends Bn{constructor(e,t,n){super(e,t,n)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=ya;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Xl=class extends Bn{};Xl.prototype.ValueTypeName="color";var Yl=class extends Bn{};Yl.prototype.ValueTypeName="number";var Kl=class extends Br{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(r-t),l=e*o;for(let u=l+o;l!==u;l+=4)zn.slerpFlat(s,0,a,l-o,a,l,c);return s}},La=class extends Bn{InterpolantFactoryMethodLinear(e){return new Kl(this.times,this.values,this.getValueSize(),e)}};La.prototype.ValueTypeName="quaternion";La.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends Bn{constructor(e,t,n){super(e,t,n)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=ya;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Zl=class extends Bn{};Zl.prototype.ValueTypeName="vector";var Qh={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},$l=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let p=l[h],g=l[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null}}},Xv=new $l,bs=class{constructor(e){this.manager=e!==void 0?e:Xv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};bs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Jl=class extends bs{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Qh.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;let o=ms("img");function c(){u(),Qh.add(e,this),t&&t(this),s.manager.itemEnd(e)}function l(h){u(),r&&r(h),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}};var ji=class extends bs{constructor(e){super(e)}load(e,t,n,r){let s=new Kt,a=new Jl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},ws=class extends tn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new st(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ua=class extends ws{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new st(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Vo=new Mt,eu=new $,tu=new $,Na=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.map=null,this.mapPass=null,this.matrix=new Mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _s,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;eu.setFromMatrixPosition(e.matrixWorld),t.position.copy(eu),tu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tu),t.updateMatrixWorld(),Vo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Vo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var nu=new Mt,ss=new $,Ho=new $,jl=class extends Na{constructor(){super(new Bt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new tt(4,2),this._viewportCount=6,this._viewports=[new _t(2,1,1,1),new _t(0,1,1,1),new _t(3,1,1,1),new _t(1,1,1,1),new _t(3,0,1,1),new _t(1,0,1,1)],this._cubeDirections=[new $(1,0,0),new $(-1,0,0),new $(0,0,1),new $(0,0,-1),new $(0,1,0),new $(0,-1,0)],this._cubeUps=[new $(0,1,0),new $(0,1,0),new $(0,1,0),new $(0,1,0),new $(0,0,1),new $(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ss.setFromMatrixPosition(e.matrixWorld),n.position.copy(ss),Ho.copy(n.position),Ho.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ho),n.updateMatrixWorld(),r.makeTranslation(-ss.x,-ss.y,-ss.z),nu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nu)}},za=class extends ws{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new jl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ql=class extends Na{constructor(){super(new Ni(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fa=class extends ws{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new Ql}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Vr=class extends Et{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var vc="\\[\\]\\.:\\/",Yv=new RegExp("["+vc+"]","g"),xc="[^"+vc+"]",Kv="[^"+vc.replace("\\.","")+"]",Zv=/((?:WC+[\/:])*)/.source.replace("WC",xc),$v=/(WCOD+)?/.source.replace("WCOD",Kv),Jv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xc),jv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xc),Qv=new RegExp("^"+Zv+$v+Jv+jv+"$"),e1=["material","materials","bones","map"],ec=class{constructor(e,t,n){let r=n||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ft=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Yv,"")}static parseTrackName(e){let t=Qv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);e1.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[r];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=ec;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var B1=new Float32Array(1);var iu=new Mt,ka=class{constructor(e,t,n=0,r=1/0){this.ray=new gs(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new vs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return iu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(iu),this}intersectObject(e,t=!0,n=[]){return tc(e,this,n,t),n.sort(ru),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)tc(e[r],this,n,t);return n.sort(ru),n}};function ru(i,e){return i.distance-e.distance}function tc(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)tc(s[a],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var As=(i,e,t)=>Math.max(e,Math.min(i,t)),Es=i=>Math.floor(i).toLocaleString("ru-RU"),zi="#f4fbff",qr="#6dffe4",Cs="#ffb468",Qi="#ff5a47",t1='"Avenir Next Condensed","Arial Narrow","Helvetica Neue",Arial,sans-serif';function Tn(i,e,t,n,r,s=zi,a="center",o=!0){i.textAlign=a,i.fillStyle=s,i.font=(o?"italic ":"")+"900 "+r+"px "+t1,i.fillText(e,t,n)}function Zn(i,e,t,n,r,s){i.fillStyle=s,i.fillRect(e,t,n,r)}function n1(i,e,t,n){let r=i.createRadialGradient(e,t,0,e,t,n);r.addColorStop(0,"#051019e8"),r.addColorStop(.58,"#07141ec4"),r.addColorStop(.83,"#09162377"),r.addColorStop(1,"#0a142000"),i.fillStyle=r,i.fillRect(e-n,t-n,2*n,2*n)}function Wa(i,e,t,n,r,s){i.beginPath(),i.strokeStyle=s,i.lineWidth=r,i.arc(0,0,e,t,n),i.stroke()}function i1(i,e,t,n){let a=As(e.rpm/1e3,0,7),o=a>6;i.save(),i.translate(146,146),n1(i,0,0,146),Wa(i,104,2.49,2.49+.638*7,15,"#031523c2"),Wa(i,123,2.49,2.49+.638*7,1.4,"#e4faff73");for(let u=0;u<=70;u++){let h=2.49+u*.638/10,f=u%10===0,p=u>=60?Qi:qr;Wa(i,104,h-.021,h+.021,12,u<=a*10&&a>0?p:u>=60?"#ff665577":"#95b3c079"),Wa(i,115,h-.007,h+.007,f?12:u%5?3:6,f?zi:"#c5e1edaf"),f&&Tn(i,u/10,Math.cos(h)*85,Math.sin(h)*85+5,15,u>50?Qi:zi)}let c=2.49+.638*a;i.save(),i.rotate(c),i.shadowColor=o?Qi:qr,i.shadowBlur=8,Zn(i,92,-1.7,38,3.4,zi),i.restore(),Tn(i,n,0,-34,27,o?Qi:qr),i.save(),i.transform(.92,0,-.045,1,0,0);let l=String(t).padStart(3,"0");for(let u=0;u<3;u++)Tn(i,l[u],(u-1)*42,33,76,u<3-String(t).length?"#a1bdc152":zi);i.restore(),Tn(i,"\u043A\u043C/\u0447",0,57,16,qr,"center",!1);for(let u=0;u<2;u++){let h=77+u*10;Zn(i,-39,h,78,4,"#93b7c754"),Zn(i,-39,h,78*(u?Math.max(e.brake,e.hand):e.throttle),4,u?Qi:qr)}i.restore()}function r1(i,e,t,n){i.save(),i.translate(2,238);let r=i.createLinearGradient(0,0,171,0);r.addColorStop(0,"#050a0d00"),r.addColorStop(.46,"#08101ac2"),r.addColorStop(1,"#06080bde"),Zn(i,0,0,171,51,r),Tn(i,e,95,34,35,zi,"right"),Tn(i,"\u043A\u043C/\u0447",103,33,13,"#ecddca","left",!1),Tn(i,t,153,33,22,Cs);for(let s=0;s<28;s++)Zn(i,34+s*4.85,42,3.7,3,s<n.rpm*.004?s>=24?Qi:Cs:"#9a928b70");i.restore()}function s1(i,e,t,n){let r=e.pot>0,s=e.result>0;if(n&&!r&&!s)return;i.save();let a=s&&e.busted?Qi:n?Cs:qr,o=i.createLinearGradient(0,0,290,0);if(o.addColorStop(0,"#06131de6"),o.addColorStop(.55,"#04131bba"),o.addColorStop(1,"#07152500"),n||(Zn(i,0,108,252,31,o),i.strokeStyle=Cs,i.lineWidth=2,i.beginPath(),i.arc(16,123,7.7,0,Math.PI*2),i.stroke(),Tn(i,"\u20B5",16,127,11,Cs),Tn(i,Es(t),33,129,18,zi,"left"),e.total&&Tn(i,Es(e.total)+" \u043E\u0447\u043A.",108,128,15,"#dae9ec","left")),r||s){let c=r?e.pot:e.last,l=r?"\u0414\u0420\u0418\u0424\u0422   "+Math.round(e.angle)+"\xB0":e.busted?"\u0421\u0415\u0420\u0418\u042F \u0421\u041E\u0420\u0412\u0410\u041D\u0410":"\u0421\u0415\u0420\u0418\u042F   +"+e.coins+" \u20B5";Zn(i,0,12,298,88,o),Zn(i,0,12,4,88,a),Tn(i,l,17,37,16,a,"left"),Tn(i,Es(c),14,83,44,zi,"left"),r&&(Tn(i,"\xD7"+e.mult,Math.min(218,38+i.measureText(Es(c)).width),82,29,a,"left"),Zn(i,0,97,212,3,"#9cc9d840"),Zn(i,0,97,212*e.left/1.5,3,a))}i.restore()}function wu(i,e,t,n){let r=document.createElement("div");r.id="telemetry",r.style.cssText="position:fixed;inset:0;pointer-events:none;overflow:hidden",document.getElementById("game").after(r);function s(f,p,g){let v=document.createElement("canvas"),m=v.getContext("2d");return v.width=f*2,v.height=p*2,m.scale(2,2),v.style.cssText="position:absolute;height:auto;"+g,r.appendChild(v),m}let a=s(292,292,""),o=s(300,144,""),c=e.wheels.map((f,p)=>{let g=document.createElement("div");return g.className="wheelScore",g.dataset.tyre=p,g.innerHTML="<i></i><b></b>",r.appendChild(g),{el:g,v:new $,idx:p}}),l="",u="",h="";return(f,p,g,v)=>{if(r.hidden=i.paused||!t.instruments||i.deck||g,r.hidden)return;let m=innerWidth,d=innerHeight,x=As(Math.min(m/1270,d/820),.68,1.3),_=m+"x"+d+p;if(_!==l){l=_,r.classList.toggle("interior",!p);let w=p?248*x:202*x;a.canvas.style.cssText="position:absolute;width:"+w+"px;right:"+(p?10*x:-64*x)+"px;bottom:"+(p?0:14*x)+"px",o.canvas.style.cssText="position:absolute;left:"+22*x+"px;bottom:"+(p?21:0)*x+"px;width:"+(p?300:219)*x+"px",r.style.setProperty("--pin",As(x,.74,1.2))}let y=Math.round(Math.hypot(e.speed,e.lateral)*3.6),L=e.gear<0?"R":e.gear||"N",C=[y,L,p,e.rpm/40|0,e.throttle*50|0,e.brake*50|0,e.hand*50|0].join();C!==u&&(a.clearRect(0,0,292,292),p?i1(a,e,y,L):r1(a,y,L,e),u=C);let E=[p,v,n.pot|0,n.mult,n.left*70|0,n.last,n.result>0].join();E!==h&&(o.clearRect(0,0,300,144),s1(o,n,v,!p),h=E);let D=p&&n.pot>0;for(let w of c){if(w.el.hidden=!D,!D)continue;let S=e.wheels[w.idx];w.v.set(S.x,.27+S.travel*.43,S.z).project(f),w.x=(1+w.v.x)*m*.5,w.y=(1-w.v.y)*d*.5,w.el.hidden=w.v.z>=1||w.v.z<0||w.x<0||w.x>m||w.y<0||w.y>d}if(D)for(let w of c){if(w.el.hidden)continue;let S=w.idx,U=c[S^1],N=c[S^2],P=w.x>U.x?1:-1;Math.abs(w.x-U.x)<72*x&&(P=w.x>N.x?1:-1);let T=Math.abs(w.x-U.x)<72*x,k=(w.y<N.y?-24:24)*x;T&&(k=(w.y<U.y?-40:37)*x);let O=P*(S<2?86:56)*x,G=k,B=As(w.x+O,44,m-44),b=As(w.y+G,46,d-26);for(let ee of c)ee.idx>=S||ee.el.hidden||Math.abs(B-ee.px)<73*x&&Math.abs(b-ee.py)<31*x&&(b=ee.py+(k>0?33:-33)*x);w.px=B,w.py=b,O=B-w.x,G=b-w.y,w.el.style.transform=`translate3d(${w.x}px,${w.y}px,0)`;let oe=w.el.firstChild,le=w.el.lastChild;oe.style.width=Math.hypot(O,G)+"px",oe.style.transform="rotate("+Math.atan2(G,O)+"rad)",le.style.transform=`translate(${O}px,${G}px) translate(-50%,-50%) scale(var(--pin)) skew(-9deg)`,le.textContent="+"+Es(n.points[S]),w.el.style.opacity=String(Math.min(1,n.left*3))}}}/*!
fflate - fast JavaScript compression/decompression
<https://101arrowz.github.io/fflate>
Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
version 0.8.2
*/var En=Uint8Array,Xr=Uint16Array,a1=Int32Array,Su=new En([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Tu=new En([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),o1=new En([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Au=function(i,e){for(var t=new Xr(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var r=new a1(t[30]),n=1;n<30;++n)for(var s=t[n];s<t[n+1];++s)r[s]=s-t[n]<<5|n;return{b:t,r}},Eu=Au(Su,2),Cu=Eu.b,l1=Eu.r;Cu[28]=258,l1[258]=28;var Ru=Au(Tu,0),c1=Ru.b,H1=Ru.r,Mc=new Xr(32768);for(Rt=0;Rt<32768;++Rt)vi=(Rt&43690)>>1|(Rt&21845)<<1,vi=(vi&52428)>>2|(vi&13107)<<2,vi=(vi&61680)>>4|(vi&3855)<<4,Mc[Rt]=((vi&65280)>>8|(vi&255)<<8)>>1;var vi,Rt,Rs=(function(i,e,t){for(var n=i.length,r=0,s=new Xr(e);r<n;++r)i[r]&&++s[i[r]-1];var a=new Xr(e);for(r=1;r<e;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(t){o=new Xr(1<<e);var c=15-e;for(r=0;r<n;++r)if(i[r])for(var l=r<<4|i[r],u=e-i[r],h=a[i[r]-1]++<<u,f=h|(1<<u)-1;h<=f;++h)o[Mc[h]>>c]=l}else for(o=new Xr(n),r=0;r<n;++r)i[r]&&(o[r]=Mc[a[i[r]-1]++]>>15-i[r]);return o}),Is=new En(288);for(Rt=0;Rt<144;++Rt)Is[Rt]=8;var Rt;for(Rt=144;Rt<256;++Rt)Is[Rt]=9;var Rt;for(Rt=256;Rt<280;++Rt)Is[Rt]=7;var Rt;for(Rt=280;Rt<288;++Rt)Is[Rt]=8;var Rt,Iu=new En(32);for(Rt=0;Rt<32;++Rt)Iu[Rt]=5;var Rt;var h1=Rs(Is,9,1);var u1=Rs(Iu,5,1),yc=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},Vn=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},_c=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},f1=function(i){return(i+7)/8|0},d1=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new En(i.subarray(e,t))};var p1=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],An=function(i,e,t){var n=new Error(e||p1[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,An),!t)throw n;return n},Pu=function(i,e,t,n){var r=i.length,s=n?n.length:0;if(!r||e.f&&!e.l)return t||new En(0);var a=!t,o=a||e.i!=2,c=e.i;a&&(t=new En(r*3));var l=function(Se){var ie=t.length;if(Se>ie){var we=new En(Math.max(ie*2,Se));we.set(t),t=we}},u=e.f||0,h=e.p||0,f=e.b||0,p=e.l,g=e.d,v=e.m,m=e.n,d=r*8;do{if(!p){u=Vn(i,h,1);var x=Vn(i,h+1,3);if(h+=3,x)if(x==1)p=h1,g=u1,v=9,m=5;else if(x==2){var C=Vn(i,h,31)+257,E=Vn(i,h+10,15)+4,D=C+Vn(i,h+5,31)+1;h+=14;for(var w=new En(D),S=new En(19),U=0;U<E;++U)S[o1[U]]=Vn(i,h+U*3,7);h+=E*3;for(var N=yc(S),P=(1<<N)-1,T=Rs(S,N,1),U=0;U<D;){var k=T[Vn(i,h,P)];h+=k&15;var _=k>>4;if(_<16)w[U++]=_;else{var O=0,G=0;for(_==16?(G=3+Vn(i,h,3),h+=2,O=w[U-1]):_==17?(G=3+Vn(i,h,7),h+=3):_==18&&(G=11+Vn(i,h,127),h+=7);G--;)w[U++]=O}}var B=w.subarray(0,C),b=w.subarray(C);v=yc(B),m=yc(b),p=Rs(B,v,1),g=Rs(b,m,1)}else An(1);else{var _=f1(h)+4,y=i[_-4]|i[_-3]<<8,L=_+y;if(L>r){c&&An(0);break}o&&l(f+y),t.set(i.subarray(_,L),f),e.b=f+=y,e.p=h=L*8,e.f=u;continue}if(h>d){c&&An(0);break}}o&&l(f+131072);for(var oe=(1<<v)-1,le=(1<<m)-1,ee=h;;ee=h){var O=p[_c(i,h)&oe],Z=O>>4;if(h+=O&15,h>d){c&&An(0);break}if(O||An(2),Z<256)t[f++]=Z;else if(Z==256){ee=h,p=null;break}else{var I=Z-254;if(Z>264){var U=Z-257,Y=Su[U];I=Vn(i,h,(1<<Y)-1)+Cu[U],h+=Y}var J=g[_c(i,h)&le],F=J>>4;J||An(3),h+=J&15;var b=c1[F];if(F>3){var Y=Tu[F];b+=_c(i,h)&(1<<Y)-1,h+=Y}if(h>d){c&&An(0);break}o&&l(f+131072);var z=f+I;if(f<b){var X=s-b,re=Math.min(b,z);for(X+f<0&&An(3);f<re;++f)t[f]=n[X+f]}for(;f<z;++f)t[f]=t[f-b]}}e.l=p,e.p=ee,e.b=f,e.f=u,p&&(u=1,e.m=v,e.d=g,e.n=m)}while(!u);return f!=t.length&&a?d1(t,0,f):t.subarray(0,f)};var m1=new En(0);var g1=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&An(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},v1=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0};var x1=function(i,e){return((i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31)&&An(6,"invalid zlib data"),(i[1]>>5&1)==+!e&&An(6,"invalid zlib data: "+(i[1]&32?"need":"unexpected")+" dictionary"),(i[1]>>3&4)+2};function Du(i,e){var t=g1(i);return t+8>i.length&&An(6,"invalid gzip data"),Pu(i.subarray(t,-8),{i:2},e&&e.out||new En(v1(i)),e&&e.dictionary)}function $n(i,e){return Pu(i.subarray(x1(i,e&&e.dictionary),-4),{i:2},e&&e.out,e&&e.dictionary)}var y1=typeof TextDecoder<"u"&&new TextDecoder,_1=0;try{y1.decode(m1,{stream:!0}),_1=1}catch{}var bc=globalThis.__data.designs;var er={interior:["\u041E\u0431\u0438\u0432\u043A\u0430 \u0441\u0430\u043B\u043E\u043D\u0430",["\u0413\u0440\u0430\u0444\u0438\u0442","#38383a"],["\u041A\u043E\u043D\u044C\u044F\u043A","#a45a2e"],["\u0411\u043E\u0440\u0434\u043E\u0432\u0430\u044F","#762531"],["\u041F\u0435\u0441\u043E\u0447\u043D\u0430\u044F","#ccae8a"],["\u041E\u043A\u0435\u0430\u043D","#2e4e6a"],["\u041E\u043B\u0438\u0432\u0430","#566149"]],inserts:["\u0412\u0441\u0442\u0430\u0432\u043A\u0438",["\u041E\u0440\u0435\u0445","#824530"],["\u0427\u0451\u0440\u043D\u044B\u0439 \u044F\u0441\u0435\u043D\u044C","#312e2e"],["\u0410\u043B\u044E\u043C\u0438\u043D\u0438\u0439","#b6c0c6"],["\u041A\u0430\u0440\u0431\u043E\u043D","#4b535c"]],wrap:["\u041A\u043E\u0436\u0430 \u0440\u0443\u043B\u044F",["\u0427\u0451\u0440\u043D\u0430\u044F","#2b292a"],["\u0428\u043E\u043A\u043E\u043B\u0430\u0434","#693921"],["\u0411\u043E\u0440\u0434\u043E\u0432\u0430\u044F","#862031"],["\u0414\u044B\u043C\u0447\u0430\u0442\u0430\u044F","#636873"],["\u0421\u043B\u043E\u043D\u043E\u0432\u0430\u044F \u043A\u043E\u0441\u0442\u044C","#d4c3a6"]],seam:["\u0421\u0442\u0440\u043E\u0447\u043A\u0430",["\u041B\u044C\u043D\u044F\u043D\u0430\u044F","#998777"],["\u041A\u0440\u0430\u0441\u043D\u0430\u044F","#eb3535"],["\u0417\u043E\u043B\u043E\u0442\u0430\u044F","#e29948"],["\u0413\u043E\u043B\u0443\u0431\u0430\u044F","#419cc5"],["\u0411\u0435\u043B\u0430\u044F","#ece2d5"]],gloves:["\u041F\u0435\u0440\u0447\u0430\u0442\u043A\u0438",["\u0413\u0440\u0430\u0444\u0438\u0442","#484445"],["\u041E\u0440\u0435\u0445\u043E\u0432\u044B\u0435","#ae5a2c"],["\u041A\u0440\u0430\u0441\u043D\u044B\u0435","#bf1c29"],["\u0427\u0451\u0440\u043D\u044B\u0435","#201f24"],["\u041A\u0440\u0435\u043C\u043E\u0432\u044B\u0435","#d6c6a9"],["\u0421\u0438\u043D\u0438\u0435","#274e98"]],texture:["\u0424\u0430\u043A\u0442\u0443\u0440\u0430 \u043F\u0435\u0440\u0447\u0430\u0442\u043E\u043A",["\u0413\u043B\u0430\u0434\u043A\u0430\u044F \u043A\u043E\u0436\u0430","\u041A\u043E\u0436\u0430"],["\u041F\u0435\u0440\u0444\u043E\u0440\u0430\u0446\u0438\u044F","\u041F\u0435\u0440\u0444\u043E\u0440\u0430\u0446\u0438\u044F"],["\u0417\u0430\u043C\u0448\u0430","\u0417\u0430\u043C\u0448\u0430"]],jacket:["\u0420\u0443\u043A\u0430\u0432\u0430",["\u0422\u0451\u043C\u043D\u043E-\u0441\u0438\u043D\u0438\u0435","#303540"],["\u0427\u0451\u0440\u043D\u044B\u0435","#191a1e"],["\u0425\u0430\u043A\u0438","#56604a"],["\u0421\u0432\u0435\u0442\u043B\u044B\u0435","#a59d90"],["\u0412\u0438\u043D\u043D\u044B\u0435","#692437"]],fresh:["\u0410\u0440\u043E\u043C\u0430\u0442\u0438\u0437\u0430\u0442\u043E\u0440",["\u0425\u0432\u043E\u044F","\u0401\u043B\u043E\u0447\u043A\u0430"],["\u0412\u0438\u0448\u043D\u044F","\u0412\u0438\u0448\u043D\u0438"],["\u041D\u043E\u0447\u043D\u043E\u0439 \u0434\u0436\u0430\u0437","\u0412\u0438\u043D\u0438\u043B"],["\u041A\u0435\u0434\u0440","\u0424\u043B\u0430\u043A\u043E\u043D"],["\u0426\u0438\u0442\u0440\u0443\u0441","\u041A\u0430\u0441\u0441\u0435\u0442\u0430"],["\u0411\u0435\u0437 \u043F\u043E\u0434\u0432\u0435\u0441\u043A\u0438","\u0421\u043D\u044F\u0442\u044C"]]},Xa=Object.fromEntries(Object.keys(er).map(i=>[i,0]));function Lu(i){for(let e in er)(!Number.isInteger(i[e])||i[e]<0||i[e]>=er[e].length-1)&&(i[e]=0)}function wc(i,e){return new st(er[i][1+e][1])}function M1(i,e){let t=$n(Uint8Array.from(atob(e),o=>o.charCodeAt(0))),n=new DataView(t.buffer,t.byteOffset,t.byteLength),r=new Et,s=new Float32Array(3*i),a=new Int8Array(3*i);for(let o=0;o<i;o++)for(let c=0;c<3;c++)s[3*o+c]=n.getInt16(9*o+2*c,!0)/1e5,a[3*o+c]=n.getInt8(9*o+6+c);return r.setAttribute("position",new ft(s,3)),r.setAttribute("normal",new ft(a,3,!0)),r.setIndex(new ft(new Uint16Array(t.slice(9*i+i%2).buffer),1)),r}var b1=[];function Sc(i,e=!1){let t=i.children.filter(a=>!a.userData.code),n={},r=-1,s;return(a,o)=>{if(a!==r){if(s&&(s.visible=!1),!e){i.visible=a!==5;for(let c of t)c.visible=a===0||c.name.endsWith("\u2022 thread")}if(r=a,s=n[a],!s&&bc[a-1]){s=n[a]=new qt,s.name="\u0410\u0440\u043E\u043C\u0430\u0442\u0438\u0437\u0430\u0442\u043E\u0440 \u2022 "+er.fresh[a+1][1],i.add(s);let c=b1[a]??=[];bc[a-1].forEach(([l,u,h,f,p,g],v)=>{let m=c[v]??=M1(p,g),d=e?new yn({color:u}):new On({color:u,roughness:h,metalness:f,envMapIntensity:.35,emissive:u,emissiveIntensity:.047}),x=new ut(m,d);x.castShadow=x.receiveShadow=!e,x.name=l,x.userData.color=u,s.add(x)})}s&&(s.visible=!0)}if(e&&s&&s.userData.day!==o){for(let c of s.children)c.material.color.setHex(c.userData.color).multiplyScalar(o?.68:.17);s.userData.day=o}}}function w1(i){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d"),n=t.createImageData(512,512),r=8;for(let a=0;a<512;a++)for(let o=0;o<512;o++){let c=(a*512+o)*4;r=Math.imul(r,1664525)+1013904223>>>0;let l=r/4294967296,u=o+a+512>>3,h=a-o+512>>3,f=(u+h*3)%4<2,p=(f?o+a+512:a-o+512)%8,g=i?88+(f?38:4)+57*Math.sin(Math.PI*p/8)+13*(p%2)+l*7:174+14*Math.sin(a*4.4)+9*Math.sin(a*17.64)+17*l+9*Math.sin(o*.027+a*7.3);n.data[c]=n.data[c+1]=n.data[c+2]=g,n.data[c+3]=255}t.putImageData(n,0,0);let s=new sn(e);return s.wrapS=s.wrapT=Xt,s.anisotropy=6,s.repeat.set(i?3:1,i?3:1),s}function Uu(i,e,t){let n=Sc(t),r=Object.fromEntries(Object.keys(i).map(h=>[h,i[h].color.clone()])),s=i.wood.map,a=i.wood.normalMap,o=[],c=(h,f)=>{let p=wc(h,f),g=wc(h,0);return p.setRGB(p.r/g.r,p.g/g.g,p.b/g.b)},l=(h,f,p=1)=>i[h].color.copy(r[h]).multiply(f.clone().lerp(new st(1,1,1),1-p)),u="";return(h,f)=>{if(!f)return;let p=f,g=[p.interior,p.inserts,p.wrap,p.seam,p.gloves,p.texture,p.jacket,p.fresh].join("/");if(g===u)return;u=g;let v=c("interior",p.interior);for(let L of["card","seat","saddle","leather"])l(L,v);for(let L of["matte","plastic","carpet"])l(L,v,L==="matte"?.52:L==="plastic"?.14:.3);for(let L of["rim","pad"])l(L,c("wrap",p.wrap),L==="rim"?1:.71);l("stitch",c("seam",p.seam));let m=i.wood,d=p.inserts;m.map=d<2?s:o[d]??=w1(d===3),m.normalMap=a,m.normalScale.setScalar([.64,.52,.085,.16][d]),m.metalness=[0,.05,.67,.29][d],m.roughness=[.263,.29,.315,.225][d],m.envMapIntensity=d===2?.94:.49,m.color.copy(d===0?r.wood:wc("inserts",d)).multiplyScalar([1,1.39,1.85,.94][d]);let[x,_,y]=e;x.color.copy(c("gloves",p.gloves)),x.userData.finish.value=p.texture,x.normalScale.setScalar(p.texture===2?.32:.74),x.roughness=p.texture===2?1:[.93,.77,.71,.89,.76,.82][p.gloves],_.color.copy(c("jacket",p.jacket)),y.color.copy(c("seam",p.seam)),n(p.fresh,h.day)}}function Nu(i,e){let t=new ys(256,{generateMipmaps:!0,minFilter:Nn}),n=new xs(.32,166,t),r=[0,5,1,4,2,3],{root:s,uniforms:a}=e,o=i.u,c=new $,l=new $,u=[];i.scene.traverse(x=>{(x.isPoints||x.renderOrder===5)&&u.push(x)});let h=-1,f=-1,p=-1,g=0,v=0,m=Array.from({length:6},()=>new $);a.facePos.value=m;function d(x,_,y,L){if(!L||!y.quality){a.live.value=0,f=-1;return}c.set(_.x,1.08,_.z);let C=y.time,E=c.distanceTo(l),D=h!==y.day||f<0||E>7||Math.abs(p-C)>2,w=y.light+(_.brake>.1?10:0);if(!D&&!(w!==f)&&C>=p&&C-p<(E<.022?.32:y.quality===1?.066:.018))return;v||(n.coordinateSystem=x.coordinateSystem,n.updateCoordinateSystem());let U=x.getRenderTarget(),N=o.wetActive.value;s.visible=!1;for(let T of u)T.userData.oldState=T.visible,T.visible=!1;o.wetActive.value=0,n.position.copy(c),n.updateMatrixWorld(!0);let P=D?6:1;try{for(let T=0;T<P;T++){let k=r[g++%6],O=n.children[k];m[k].copy(c),i.draw(O,!0,0),t.texture.generateMipmaps=T===P-1,x.setRenderTarget(t,k),x.clear(),x.render(i.scene,O)}}finally{x.setRenderTarget(U),s.visible=!0;for(let T of u)T.visible=T.userData.oldState;o.wetActive.value=N}a.live.value=1,a.street.value=t.texture,l.copy(c),h=y.day,f=w,p=C,v+=P}return d}var Hn=(i,e,t)=>Math.min(t,Math.max(e,i)),Ya=i=>Math.atan2(Math.sin(i),Math.cos(i)),zu=Math.PI/180;function Fu(i){let e=null,t=0,n=0,r=0,s=0,a=!1;function o(){e=null,n=t=r=0,a=!1,s=0}function c(u,h){let f=Hn(h.speed*.24,0,1),p=h.yaw+Hn(h.drift,-1,1)*.52*f;e==null&&(e=p);let g=10.4;t+=u*(Ya(p-e)*g**2-t*(g*1.76)),e+=u*t,e=h.yaw+Hn(Ya(e-h.yaw),-1.08,1.08)}function l(u,h,f,p,g,v,m,d,x,_){e===null&&(e=h.yaw);let y=Math.hypot(h.speed,h.lateral),L=Hn(y/27,0,1),C=Hn(y/5,0,1),E=v+(d?Math.PI:0),D=e+E,w=-Math.sin(D),S=Math.cos(D),U=f.chaseDist+.48*L+.21*Math.min(.84,Math.abs(h.drift)),N=Hn(Math.atan2(f.chaseLift-.88,U)+m,-.036,1.05),P=Math.min(U,U*Math.cos(N)*1.045),T=P,k=i(h.x,h.z);for(let z of k){let X=z.x-h.x,re=z.z-h.z,Se=w*X+S*re,ie=z.r+(z.kind==="tree"?.51:.32),we=Math.abs(w*re-S*X);if(Se<=0||Se>P+ie||we>=ie)continue;let V=Se-Math.sqrt(ie*ie-we*we);z.kind==="car"&&V>1.45&&1.46+Math.tan(N)*V>1.87||(T=Math.min(T,Math.max(.36,V)))}let G=d!==a||!n||!g?1:1-Math.exp(-g*5.4);n=n>=T?T:n+(T-n)*G;let B=Hn((3.93-n)/2.16,0,1);r=B>=r?B:r+(B-r)*G;let oe=Math.abs(h.x+w*n)<32&&Math.abs(h.z+S*n+5)<7.8?5.33:9.55,le=Hn(.88+Math.tan(N)*n+r*2.88+.34*h.heave+.088*L+.11*x*Math.sin(_*46),.83,oe),ee=Hn(Math.abs(Ya(E)),0,Math.PI),Z=1.22+.24*L+.095*C+r*.05-.21*Math.sin(ee),I=48.5+(f.fov-66)*.6+6.6*L+r*12+Math.max(0,1.44-u.aspect)*14,Y=2*Math.atan((1.66+1.47*Math.sin(ee))/(Math.hypot(n,le-1)*u.aspect))/zu,J=Hn(Math.max(I,Y),40,102);u.fov=J,u.position.set(h.x+w*n,le,h.z+S*n),u.rotation.set(-Math.atan2(le-Z,n+.67)-.012*f.motion*Hn(h.az*.15,-1,1),-D,p.bank*zu*f.bank*.42*Math.cos(E)+x*.019*Math.sin(_*60),"YXZ"),u.updateProjectionMatrix(),u.updateMatrixWorld();let F=d!==a||Math.abs(Ya(D-s))>.47;return s=D,a=d,F}return{tick:c,update:l,reset:o}}var ku=globalThis.__data.fleet;var tr=new $(-.395,.496,-.865).normalize(),Ka=`
 uniform float dayMode,brightness,sunMap;
 uniform vec3 solar;
 uniform mat4 sunProject;
 uniform highp sampler2DShadow lampDepth;
 float sunVisibility(vec3 point,vec3 norm){
   if(sunMap<.5)return 1.;
   vec3 q=(sunProject*vec4(point+.037*norm,1.)).xyz*.5+.5;
   vec2 edge=min(q.xy,1.-q.xy);
   float fade=smoothstep(.01,.17,min(edge.x,edge.y));
   if(fade<.001)return 1.;
   q.z-=.00016+.00038*(1.-max(0.,dot(norm,solar)));
   vec2 k=vec2(1./2304.,1./1536.)*1.35;
   float t=texture(lampDepth,q);
   t+=texture(lampDepth,q+vec3(k*vec2(.31, .87),0.));
   t+=texture(lampDepth,q+vec3(k*vec2(.87,-.31),0.));
   t+=texture(lampDepth,q+vec3(k*vec2(-.31,-.87),0.));
   t+=texture(lampDepth,q+vec3(k*vec2(-.87,.31),0.));
   return mix(.76,.2*t,fade);
 }
 vec3 cameraGrade(vec3 c){
   c=clamp(c,0.,1.);
   // Lift shadow detail while retaining highlight contrast on snow.
   float gain=brightness*(dayMode>.5?1.:1.38);
   return c*gain/(1.+c*(gain-1.));
 }
`;function Ou(i,e,t,n,r,s){let a=new Ni(-66,66,44,-44,.5,232),o=new $,c=new $,l=new $,u=new $,h=new $,f=new $;u.crossVectors(new $(0,1,0),tr).normalize(),h.crossVectors(tr,u);let p=132/s.width,g=-10;return(v,m,d)=>{let x=e.pose.value;o.set(x.x,3,x.y);let _=o.distanceToSquared(l)>36,y=m.quality===0?.36:m.quality===1?.18:.09;if(!d&&!_&&m.time-g<y)return;l.copy(o),g=m.time;for(let C of[u,h]){let E=o.dot(C);o.addScaledVector(C,Math.round(E/p)*p-E)}c.copy(o).addScaledVector(tr,115),a.position.copy(c),a.lookAt(o),a.updateMatrixWorld(!0),e.sunProject.value.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),s.viewport.set(0,0,s.width,s.height),s.scissor.copy(s.viewport);let L=v.getRenderTarget();try{v.setRenderTarget(s),v.clear(),a.layers.set(1),i.overrideMaterial=n,v.render(i,a),t.draw(a,!0,0,o),a.layers.set(3),i.overrideMaterial=r,v.render(i,a)}finally{i.overrideMaterial=null,v.setRenderTarget(L)}}}var Bu=globalThis.__data.model;var Vu=globalThis.__data.maps;function Hu([i,e],t=!1){let n=atob(e),r=new Uint8Array(n.length);for(let f=0;f<r.length;f++)r[f]=n.charCodeAt(f);let s=t?$n(r).slice():r,a=new DataView(s.buffer),o=new Float32Array(i*3),c=new Int8Array(i*3),l=new Uint8Array(i*4),u=new Uint16Array(i*2);for(let f=0,p=0;f<i;f++,p+=17){for(let g=0;g<3;g++)o[f*3+g]=a.getInt16(p+2*g,!0)*1e-4,c[f*3+g]=a.getInt8(p+6+g);for(let g=0;g<4;g++)l[f*4+g]=s[p+9+g];s[p+9]===179&&s[p+10]===173&&s[p+11]===162&&s[p+12]===0&&(l[4*f+3]=27),u[f*2]=a.getUint16(p+13,!0),u[f*2+1]=a.getUint16(p+15,!0)}let h=new Et;return h.setAttribute("position",new ft(o,3)),h.setAttribute("normal",new ft(c,3,!0)),h.setAttribute("pigment",new ft(l,4)),h.setAttribute("uv",new ft(u,2,!0)),h.setIndex(new ft(new Uint16Array(s.buffer.slice(i*17)),1)),h}function Tc(i){let e=document.createElement("canvas");e.width=1024,e.height=512;let t=e.getContext("2d");t.fillStyle="#eeeedd",t.fillRect(0,0,1024,228),t.fillStyle="#0c1012",t.strokeStyle=t.fillStyle,t.lineWidth=7,t.beginPath(),t.roundRect(7,7,1010,214,13),t.stroke(),t.fillRect(772,7,6,214),t.textAlign="center";function n(s,a,o,c,l){t.save(),t.translate(a,o),t.font="bold 100px Arial",t.scale(c/t.measureText(s).width,l/70),t.fillText(s,0,0),t.restore()}n("\u041A",106,188,86,118);for(let[s,a]of[...i].entries())n(a,237+s*116,188,111,155);n("\u0415",570,188,90,118),n("\u0410",683,188,100,118),n("82",893,126,150,102),n("RUS",846,191,96,39);for(let[s,a]of["#fffeef","#194287","#d51d1e"].entries())t.fillStyle=a,t.fillRect(909,148+s*14,71,14);t.lineWidth=2,t.strokeRect(909,148,71,42),t.translate(134,375),t.fillStyle="#090c0f",t.fillRect(-134,-134,268,268);for(let s=0;s<4;s++)t.beginPath(),t.moveTo(0,0),t.arc(0,0,88,s*Math.PI/2,(s+1)*Math.PI/2),t.closePath(),t.lineWidth=2,t.strokeStyle="#ddd",t.stroke(),t.fillStyle=s%2?"#f5f4ed":"#1481d9",t.fill();t.fillStyle="#fff";for(let s=0;s<3;s++)t.save(),t.rotate((s-1)*.719),n("BMW"[s],0,-94,32,27),t.restore();let r=new sn(e);return r.anisotropy=4,r}var S1=`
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
 }`,T1=Ka+`
 uniform sampler2D salt,probeMap,marks,prisms,badge,airFreshener,headNormal,rimLabel;
 uniform vec4 lamps[12],signals,run;
 uniform vec3 enamelColor;uniform float powderLevel,roadSnow;
 uniform vec3 beamPower;
 uniform float pane,country,live,aroma;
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
    paint*=.86+.075*sin(radius*1653.);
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
    col=mix(enamel,col,crystals);
  }
  if(metal){
    float brushed=m==19?.55:.15;
    vec3 alloy=lights*paint*(.1+brushed*.58);
    col=alloy+shine*(1.19-brushed)+coat*.88+.21*spec;
    #ifdef WHEEL
     float recessed=smoothstep(.027,.109,abs(local.x));
     col*=mix(.48,1.,recessed)*smoothstep(.0,.13,p.y);
    #endif
  }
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
   col=(col*.82+radiant)*filaments;
  }
  if(bruise>.023){
   float scratch=smoothstep(.51,.89,a.r*.68+.41*b.g+grit);
   col=mix(col,lights*vec3(.6,.525,.477),sat(bruise*4.)*scratch);
  }
  gl_FragColor=vec4(cameraGrade(col),alpha);
 }`;function Gu(i,e){let t=new qt,n=new qt;t.name="BMW \u2022 525i",t.visible=!1,i.add(t),t.add(n);let r=e;r||i.traverse(_=>{_.material?.uniforms?.probeMap&&(r=_.material.uniforms)});let s=[Tc("525"),Tc("001"),Tc("500")],a={...Object.fromEntries(["dayMode","solar","brightness","sunMap","sunProject","lampDepth"].map(_=>[_,r[_]])),...Object.fromEntries(["prisms","badge","airFreshener","headNormal","rimLabel"].map((_,y)=>{let L=new ji().load(Vu[y]);return L.anisotropy=4,[_,{value:L}]})),enamelColor:{value:new st},powderLevel:{value:0},roadSnow:{value:0},aroma:{value:0},street:{value:null},live:{value:0},facePos:{value:Array.from({length:6},()=>new $)},salt:r?.salt??{value:null},probeMap:r?.probeMap??{value:null},lamps:r?.lamps??{value:Array.from({length:12},()=>new _t)},beamPower:{value:new $},signals:{value:new _t},run:{value:new _t},drivetrain:{value:new _t},marks:{value:s[0]},pane:{value:0},country:{value:0},dentL:{value:new $},dentR:{value:new $}},o=new qt;n.add(o),A1(o,a);let c=Bu.map(_=>Hu(_)),l=[],u=[c],h=[[.745,1.346,1.414,.32,1,1],[.68,1.212,1.212,.294,.904,.878],[.782,1.52,1.52,.334,1.029,1.11]],f=-1,p=[],g=[];for(let _=0;_<4;_++){let y=new St({vertexShader:S1,fragmentShader:T1,uniforms:a,defines:_>=2?{WHEEL:1}:{},side:Vt,transparent:_===1,depthWrite:_!==1,forceSinglePass:!0});for(let L=0;L<(_>=2?4:1);L++){let C=new ut(c[_],y);C.layers.enable(2),_>=2?(t.add(C),(_===2?p:g).push(C),C.scale.x=L%2?1:-1):(l.push(C),n.add(C))}}let v=new ut(new In(3.2,6.1),new St({transparent:!0,depthWrite:!1,vertexShader:`varying vec2 q;
   void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 q;
   void main(){
    vec2 d=abs(q);
    float t=1.-smoothstep(.067,.321,length((d-vec2(.748,1.38))*vec2(1.235,.89)));
    float a=1.-smoothstep(.01,.71,length(max(vec2(.0),d-vec2(.49,1.799))));
    gl_FragColor=vec4(.008,.012,.02,max(a*.83,t*.939));
   }`}));v.position.set(0,.034,.044),v.rotation.x=-Math.PI*.5,v.renderOrder=-2,t.add(v);let m=new qt;m.position.set(0,1.281,-.211),n.add(m);let d=Sc(m,!0);function x(_,y,L,C,E){if(t.visible=!!C,!C)return;let D=L.carView||0,[w,S,U,N,P,T]=h[D];if(f!==D){let O=u[D]??=ku[D-1].map(G=>Hu(G,!0));l.forEach((G,B)=>G.geometry=O[B]),p.forEach(G=>G.geometry=O[2]),g.forEach(G=>G.visible=D===0),o.scale.set(P,D===1?.93:1,T),o.position.z=D===1||D===2?-.083:0,v.scale.set(P,T,1),a.marks.value=s[D],f=D}a.enamelColor.value.set(L.enamel||"#596373").convertLinearToSRGB(),a.powderLevel.value=L.powder??.55,a.roadSnow.value=L.roadSnow??.1,a.aroma.value=E?.fresh||0,d(a.aroma.value,L.day),t.position.set(y.x,.002,y.z),t.rotation.y=-y.yaw,n.position.y=y.heave??0,n.rotation.set(y.pitch,0,-y.roll,"ZXY");for(let O=0;O<p.length;O++){let G=p[O],B=y.wheels[O];G.position.set((O%2?1:-1)*(w+(!D&&O>=2?.003:0)),N+(B.travel||0)*.43,O>=2?U:-S);let b=O<2?-y.steer:0,oe=(.026+(B.damage||0)*.17)*(O%2?1:-1);G.rotation.set(-(B.phase||0),b,oe,"YZX"),g[O].position.copy(G.position),g[O].rotation.set(0,b,oe,"YZX")}a.drivetrain.value.set(L.time||0,y.speed,y.lateral,y.rpm);let k=y.dent;a.dentL.value.set(k[0],k[2],k[4]),a.dentR.value.set(k[1],k[3],k[5]),a.run.value.set(L.light?1:0,y.brake,y.gear<0?1:0,y.running?1:0),a.signals.value.set(L.blink&&(L.turn<0||L.turn===2)?1:0,L.blink&&(L.turn>0||L.turn===2)?1:0,0,0),a.beamPower.value.set(L.light?y.leftLight:0,L.light?y.rightLight:0,L.light===2?1:0),a.pane.value=L.window||0,a.country.value=Math.min(1,Math.max(0,(Math.hypot(y.x,y.z)-124)/62))}return{root:t,update:x,uniforms:a,wheels:p,brakes:g}}function A1(i,e){let t=[];for(let u of[-1,1])t.push([u*.582,.597,-2.041,0],[u*.407,.597,-2.077,1],[u*.699,.597,-2.012,2]),t.push([u*.67,.728,2.413,3],[u*.696,.843,2.399,4],[u*.411,.774,2.422,5]);t.push([0,1.04,1.65,6]);for(let u=0;u<32;u++)t.push([u%2?-.546:-.628,.31,2.435,7+u]);let n=new Et,r=[],s=[],a=[];for(let[u,h,f,p]of t)for(let[g,v]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])r.push(u,h,f),a.push(g,v),s.push(p);n.setAttribute("position",new Lt(r,3)),n.setAttribute("uv",new Lt(a,2)),n.setAttribute("variant",new Lt(s,1));let o=new St({transparent:!0,blending:Rr,depthWrite:!1,uniforms:e,vertexShader:`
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
  }`,fragmentShader:`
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
  }`}),c=new St({vertexShader:o.vertexShader,fragmentShader:o.fragmentShader,uniforms:e,transparent:!0,depthWrite:!1});n.addGroup(0,78,0),n.addGroup(78,192,1);let l=new ut(n,[o,c]);l.frustumCulled=!1,l.renderOrder=2,l.layers.enable(2),i.add(l)}function Wu(){let i=Array.from({length:8},()=>({x:0,v:0})),e={side:0,lift:0,surge:0,nod:0,bank:0,look:0,focus:0,breath:0},t=(a,o=-1,c=1)=>Math.min(c,Math.max(o,a));function n(){for(let a of i)a.x=a.v=0;for(let a of Object.keys(e))e[a]=0}function r(a,o,c,l,u){let h=i[a];return h.v+=((o-h.x)*c*c-2*l*c*h.v)*u,h.x+=h.v*u,h.x}function s(a,o,c){let l=Math.hypot(o.speed,o.lateral),u=t((l-.25)/5,0,1),h=t(o.speed*.28,0,1),f=t(o.ax*.154),p=t(o.az*.146),g=t(o.yawRate*1.61),v=t(o.drift,-.89,.89)*h,m=Math.tanh(o.steer*6.25)*h,d=(f*.87+g*.41)*u,x=Math.tanh(d*1.17);e.side=r(0,-.062*x+.012*m,10.5,.76,a),e.surge=r(1,.069*p-.009*x*x,11.7,.77,a),e.lift=r(2,-.012*x*x-.008*p*p-o.heave*.535,13,.73,a),e.nod=r(3,-.054*p-.37*o.pitch-.008*Math.abs(d),11.2,.79,a),e.bank=r(4,x,10.8,.716,a);let _=t((.174*o.yawRate+.036*m)*h+.745*v,-.572,.572);e.look=r(5,_,12.8,.865,a),e.focus=r(6,t((l-3.4)/22,0,1)*4.64+Math.min(1.36,Math.abs(v)*2.4),6.4,.91,a);let y=c.time,L=o.running?23e-5*Math.sin(y*75):0;e.breath=L+.00143*Math.sin(y*1.43)+42e-5*Math.sin(y*2.87)}return{pose:e,tick:s,reset:n}}function qu(i){let e=new zr,t=new Fn,n={value:0},r={value:new tt},s={value:1},a=17014,o=()=>(a=Math.imul(a,1664525)+1013904223>>>0)>>>24,c=new Uint8Array(256*256*2);for(let g=0;g<c.length;g++)c[g]=o();let l=new kn(c,256,256,Hr);l.minFilter=l.magFilter=mn,l.wrapS=l.wrapT=Xt,l.needsUpdate=!0;let u=new St({uniforms:{noise:{value:l},strength:n,offset:r,scale:s},transparent:!0,depthWrite:!1,depthTest:!1,blending:ic,blendEquation:ci,blendSrc:Oa,blendDst:us,blendSrcAlpha:rc,blendDstAlpha:Oa,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
    uniform sampler2D noise;
    uniform vec2 offset;
    uniform float strength,scale;
    void main(){
     vec2 p=gl_FragCoord.xy;
     vec2 fine=texture2D(noise,(floor(p)+offset)/256.).rg;
     float coarse=texture2D(noise,(floor(p*.432*scale)+offset.yx)/256.).g;
     float clump=texture2D(noise,(floor(p*.778*scale)+offset.yx+vec2(23.,71.))/256.).r;
     float n=(.85*(fine.x+fine.y-1.)+.96*(coarse-.5)+.78*(clump-.5))*strength;
     // Modulate density and scatter independently, with only a small floor
     // at black. Hardware blending avoids copying the entire framebuffer.
     gl_FragColor=vec4(vec3(.034*max(n,0.)),min(.42,.158*max(-n,0.)));
    }`}),h=new Et;h.setAttribute("position",new Lt([-1,-1,0,3,-1,0,-1,3,0],3));let f=new ut(h,u);f.frustumCulled=!1,t.add(f);let p=-1;return(g,v)=>{if(v<=0)return;let m=Math.floor(g.time*24);m!==p&&(r.value.set(o(),o()),p=m),s.value=Math.min(1.25,1e3/i.domElement.height),n.value=v*(g.day?.54:1),i.render(t,e)}}function Xu(i){let e=[1152,1600,2240],t=[2240,1888,1584,1360,1200],n=2240,r=2240,s=0,a=!1,o=2,c=[],l=0,u=0,h=0;function f(){let v=Math.min(n,r);v!==s&&(s=v,i(s))}function p(v,m){let d=!!m.adaptive&&m.quality!==0,x=Math.min(v,e[m.quality]);(r!==x||a!==d||o!==m.quality)&&(r=x,a=d,o=m.quality,n=2240,h=.5,u=0,c=[],l=0),s=0,f()}function g(v){if(!a||!(v>0))return;if(h>0){h-=v;return}if(l+=v,c.push(Math.min(.15,v)),l<.84||c.length<9)return;c.sort((_,y)=>_-y);let m=c[Math.floor(.5*c.length)],d=c[Math.floor(.75*c.length)],x=l;if(l=0,c.length=0,m>.0368||m>.031&&d>.045){let _=s*(m>.062?.69:m>.048?.82:.94),y=t.find(L=>L<_)??1200;y<s&&(n=y,h=.48,f()),u=0}else d<.025&&s<r?(u+=x,u>3.7&&(n=t.filter(_=>_>s*1.055).at(-1)??2240,h=.57,u=0,f())):u=0}return{configure:p,count:g,value:()=>s}}function Yu(i){let e=new tt,t=new Fn,n=new ut(new In(2,2)),r=new Ni(-1,1,1,-1,0,1);n.frustumCulled=!1,t.add(n);let s=new Zt(2,2,{samples:2,depthBuffer:!0,depthTexture:new Yn(2,2)}),a=new Zt(2,2,{depthBuffer:!1}),o=a.clone(),c=new Fn,l=null;function u(y,L){y.updateMatrixWorld(!0),l=L;let C=[],E=[];if(y.traverse(U=>{if(!U.isMesh||!U.visible||U.parent.name!=="shell"||!/^shell • (matte|dark|plastic|carpet|wood|card|case|metal|black|leather|seat)$/.test(U.name))return;let N=U.material,P=U.geometry;if(N.transparent||N.alphaTest||N.side===en||!P.index)return;let T=P.attributes.position,k=new $,O=C.length/3;for(let G=0;G<T.count;G++)k.fromBufferAttribute(T,G).applyMatrix4(U.matrixWorld),C.push(k.x,k.y,k.z);for(let G of P.index.array)E.push(O+G)}),!E.length)return;let D=new Et;D.setAttribute("position",new Lt(C,3)),D.setIndex(E);let w=new St({colorWrite:!1,depthTest:!0,depthWrite:!0,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"void main(){gl_FragDepth=0.;gl_FragColor=vec4(0.);}"}),S=new ut(D,w);S.frustumCulled=!1,c.add(S)}let h=new Mt,f=new Mt,p=!1,g={dayMode:{value:0},previous:{value:new Mt},shutter:{value:0},plate:{value:s.texture},depthMap:{value:s.depthTexture},glow:{value:a.texture},pixel:{value:new tt(1,1)},dir:{value:new tt},t:{value:0},pass:{value:0}};function v(y){return new St({depthWrite:!1,depthTest:!1,uniforms:g,vertexShader:"varying vec2 tc;void main(){gl_Position=vec4(position.xy,0.,1.);tc=uv;}",fragmentShader:`
  uniform sampler2D plate,depthMap,glow;uniform vec2 pixel,dir;
  uniform float t,pass,shutter,dayMode;uniform mat4 previous;
  varying vec2 tc;
  `+y})}let m=v(`
 vec3 tap(vec2 uv){
  vec3 c=texture2D(plate,uv).rgb;
  float l=max(max(c.r,c.g),c.b);
  float s=smoothstep(.61,.967,l)*.97+.03;
  return c*mix(s,1.,pass);
 }
 void main(){
  vec3 light=tap(tc)*.206;
  light+=(tap(tc-dir*1.42)+tap(tc+dir*1.42))*.241;
  light+=(tap(tc-dir*3.28)+tap(tc+dir*3.28))*.119;
  light+=(tap(tc-dir*5.73)+tap(tc+dir*5.73))*.037;
  gl_FragColor=vec4(light,1.);
 }`),d=v(`
 float distanceAt(vec2 x){return .045/(1.-texture2D(depthMap,x).x*(1.-.045/182.));}
 float contact(vec2 offset,float dist){
   float sampleD=distanceAt(tc+offset*pixel);if(sampleD<.047)return 0.;float dd=sampleD-dist;
   return smoothstep(.012,.087,-dd)*max(0.,1.-abs(dd)*.63);
 }
 void main(){
  vec3 rgb=texture2D(plate,tc).rgb;
  vec3 fog=texture2D(glow,tc).rgb;
  float d=distanceAt(tc);
  vec2 p=tc-.5;
  float ao=0.;
  if(d<.047){gl_FragColor=vec4(0.,0.,0.,1.);return;}
  if(d<41.){
    float sep=clamp(119./max(1.,d),3.,17.);
    vec2 x=vec2(sep,.0),y=x.yx;
    ao=contact(x,d)+contact(-x,d)+contact(y,d)+contact(-y,d);
    ao+=contact((x+y)*.39,d)+contact((-x-y)*.39,d)+contact((x-y)*.39,d)+contact((y-x)*.39,d);
  }
  // A short view-space shutter for passing scenery. Reproject from depth,
  // so that far points move slowly and the vanishing point stays sharp.
  if(shutter>0. && d>.31){
    vec4 q=previous*vec4(p*2.,texture2D(depthMap,tc).x*2.-1.,1.);
    vec2 stepUV=(q.xy/max(.01,q.w)*.5-p)*shutter;
    float spread=length(stepUV/pixel);
    if(spread>.88 && q.w>.01){
      vec2 v=stepUV*min(1.,10./spread);
      vec3 around=texture2D(plate,tc-v*.46).rgb+texture2D(plate,tc+v*.46).rgb;
      around+=texture2D(plate,tc-v*.19).rgb+texture2D(plate,tc+v*.19).rgb;
      rgb=mix(rgb,around*.25,smoothstep(.88,3.4,spread)*.77);
    }
  }
  float vignette=1.-mix(.417,.22,dayMode)*dot(p,p);
  vec3 diff=(rgb-rgb*rgb);
  rgb=rgb*(1.-.036*ao)*(1.+.22*(rgb-.39));
  rgb+=fog*mix(.255,.041,dayMode)*(1.-rgb*.55);
  rgb*=vec3(.995,.998,1.012)*vignette;

  gl_FragColor=vec4(rgb,1.);
 }`);function x(y,L){i.setRenderTarget(L),i.clear(),n.material=y,i.render(t,r)}return Object.assign((y,L,C,E=0,D=0,w=C.exterior)=>{if(i.getDrawingBufferSize(e),C.quality===0){p=!1,i.setRenderTarget(null),i.clear(),i.render(y,L);return}let S=e.x,U=e.y;(s.width!==S||s.height!==U)&&(s.setSize(S,U),a.setSize(Math.ceil(S/4),Math.ceil(U/4)),o.setSize(a.width,a.height),g.pixel.value.set(1/S,1/U)),i.setRenderTarget(s),i.clear(),l&&!w&&i.render(c,l),i.render(y,L),f.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),g.shutter.value=p&&E>0&&E<.15&&!C.paused?Math.min(.68,D*.011/E):0,g.shutter.value>0&&g.previous.value.copy(f).invert().premultiply(h),h.copy(f),p=!0,g.dayMode.value=C.day?1:0,g.t.value=C.time,g.plate.value=s.texture,g.pass.value=0,g.dir.value.set(2.8/U,0),x(m,o),g.plate.value=o.texture,g.pass.value=1,g.dir.value.set(0,3.45/U),x(m,a),g.plate.value=s.texture,x(d,null)},{cover:u,depthOnly:c,plate:{value:s.texture},bloom:{value:a.texture},px:g.pixel})}function Ku(i,e){let t=document.createElement("canvas");t.width=1024,t.height=512;let n=t.getContext("2d");n.fillStyle="#101218",n.fillRect(0,0,1024,512);function r(c,l,u,h,f,p=15){n.fillStyle=f,n.shadowColor=f,n.shadowBlur=p,n.fillRect(c,l,u,h)}r(-20,159,198,123,"#253242"),r(245,192,162,96,"#273346"),r(452,192,130,91,"#1e2736"),r(658,159,209,123,"#2b3946"),r(892,159,172,123,"#293544"),r(616,248,239,22,"#536372",23),r(259,242,125,20,"#626267",27);for(let c of[2,299,542,731,894,961])r(c,203,41,3,c===299?"#99b6cd":"#dab284",45),r(c+13,206,5,72,"#79624765",28);r(346,302,70,2,"#d15216",17),r(648,292,162,3,"#f07323",18),n.shadowBlur=0,n.fillStyle="#11141a";for(let c of[84,288,473,802])n.save(),n.translate(c,180),n.rotate(.3),n.fillRect(0,-20,24,130),n.restore();let s=new sn(t);s.mapping=fs,s.colorSpace=nn;let a=new Fr(i),o=a.fromEquirectangular(s);return e.environment=o.texture,a.dispose(),s.dispose(),c=>{e.environmentIntensity=(c.day?6.85:1.04+(c.lamp||0)*1.82+(c.traffic||0)*.34)*(c.brightness??1)**1.8,e.environmentRotation.y=.39*Math.sin((c.lampZ||0)*.15)}}var Zu=globalThis.__data.parts,$u=globalThis.__data.payload;var Za={};function Jn(i){if(!Za[i])throw Error("\u041C\u043E\u0434\u0435\u043B\u044C "+i);return Za[i]}async function Ju(){let i=atob($u),e=new Uint8Array(i.length);for(let n=0;n<i.length;n++)e[n]=i.charCodeAt(n);let t=$n(e).slice().buffer;for(let[n,[r,s,a]]of Object.entries(Zu)){let o=Za[n]=new Et;n.endsWith("L1")&&(Za[n.replace("L1","L0")]??=o);let c=new Float32Array(t,r,s*5),l=new Int16Array(t,r,s*10),u=new Float32Array(s*3),h=new Float32Array(s*3),f=new Float32Array(s*2),p=new Uint8Array(s),g=new Float32Array(s*3),v=[5718325,2176041,3756355,16316401,11115400,4667699,12241114,7895414,14934743,789776,16011563,2110537,1853306,2171945,4999752,4478311].map(m=>new st(m));for(let m=0;m<s;m++){let d=l[m*10+9];d>=32&&(f[m*2]=(d-32)%101/100,f[m*2+1]=Math.floor((d-32)/101)/100,d=16),p[m]=d;for(let x=0;x<3;x++)u[m*3+x]=c[m*5+x],h[m*3+x]=l[m*10+x+6]/32767;(v[d]||v[3]).toArray(g,m*3)}o.setAttribute("position",new ft(u,3)),o.setAttribute("normal",new ft(h,3)),o.setAttribute("uv",new ft(f,2)),o.setAttribute("bark",new ft(p,1)),o.setAttribute("color",new ft(g,3)),o.setIndex(new ft(new Uint32Array(t,r+s*20,a),1)),o.computeBoundingSphere()}}function ju(i,e,t){let n=[],r=new tn,s=new $,a=new $;for(let h=0;h<7;h++)for(let f=0;f<3;f++){let p=new kr(Jn((h<3?"Spruce"+h:h<5?"Birch"+(h-3):"Thicket"+(h-5))+"L"+f),t,[120,520,1740][f]);p.frustumCulled=!1,p.instanceMatrix.setUsage(Sn),p.count=0,p.userData.trees=!0,n.push(p),i.add(p)}let o=e.map(({x:h,z:f,h:p,evergreen:g,shrub:v,variant:m},d)=>{let x=g?d%3:3+d%2,_=p/(g?12:10);return v&&(x=5+m,_=p),r.position.set(h,v?.17:-.24,f),r.scale.set(_,_,_),r.rotation.set(.016*Math.sin(h*5.7),h*12.86,.013*Math.sin(f*12.2)),r.updateMatrix(),{m:r.matrix.clone(),x:h,z:f,t:x*3}}),c=[];function l(h){c=o.filter(f=>(f.x-h.x)**2+(f.z-h.z)**2<13456)}function u(h,f,p,g){h.getWorldDirection(s);let v=h.matrixWorld.elements[12],m=h.matrixWorld.elements[14],d=Math.cos(Math.atan(Math.tan(Math.abs(h.fov)*Math.PI/360)*h.aspect)+.17+Math.abs(Math.asin(Math.max(-1,Math.min(1,s.y)))));g&&(v=g.x,m=g.z,d=-2);let x=f?80:116;for(let _ of n)_.count=0;for(let _ of c){let y=_.x-v,L=_.z-m,C=Math.hypot(y,L);if(_.t>=15&&C>(f?42:77)||C>x||C>5&&y*s.x+L*s.z<d*C-5)continue;let E=g?C<33?1:2:f?C<18?1:2:C<[13,20,25][p]?0:C<[36,55,62][p]?1:2;_.t>=15&&(E=C<16&&p&&!f?0:C<41&&!f?1:2);let D=n[_.t+E];D.count<D.instanceMatrix.count&&D.setMatrixAt(D.count++,_.m)}for(let _ of n)_.visible=_.count>0,_.visible&&(_.instanceMatrix.clearUpdateRanges(),_.instanceMatrix.addUpdateRange(0,16*_.count),_.instanceMatrix.needsUpdate=!0)}return{draw:u,gather:l}}var wt=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Ac=31794;function ct(){return Ac=Math.imul(Ac,1664525)+1013904223>>>0,Ac/4294967296}var Ps=640,Qu=-60;function Yr(i,e=i){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function $a(i){let e=new sn(i);return e.wrapS=e.wrapT=Xt,e}function ef(){let i=[];function e(v,m=11,d=!1,x="street"){let _=new Ra(v.map(([E,D])=>new $(E,0,D)),d);_.arcLengthDivisions=1200;let y=_.getLength();function L(E,D=0){let w=d?(E/y%1+1)%1:wt(E/y),S=_.getPointAt(w),U=_.getTangentAt(w);return{x:S.x-U.z*D,z:S.z+U.x*D,yaw:Math.atan2(U.x,-U.z)}}let C=Array.from({length:Math.ceil(y/2)+1},(E,D)=>L(D*2));return i.push({a:C,at:L,len:y,w:m,loop:d,kind:x}),i.at(-1)}let t=e([[0,105],[0,60],[0,-15],[0,-79],[-7,-135],[11,-204],[2,-263],[-60,-303],[-126,-287],[-172,-229],[-222,-206],[-259,-145],[-236,-81],[-173,-47],[-154,16],[-202,98],[-190,155],[-133,194],[-61,188],[-11,157],[0,132]],11.8,!0,"forest"),n=e([[0,48],[0,1],[0,-46],[17,-91],[76,-102],[144,-85],[177,-40],[179,42],[160,110],[95,139],[31,141],[0,128],[0,97]],13.5,!0);e([[-112,50],[-58,50],[0,50],[69,50],[114,43],[180,25]],11),e([[-112,50],[-137,16],[-137,-28],[-109,-77],[-60,-87],[0,-79],[46,-60],[77,-18],[80,50],[91,139]],11),e([[-66,50],[-69,8],[-64,-55],[-56,-86]],8),e([[-80,50],[-84,88],[-70,128],[-25,143],[-2,134]],9),e([[80,0],[131,-10],[178,-16]],9),e([[0,1],[37,1],[80,0]],9),e([[80,87],[121,87],[163,96]],9);let r=globalThis.__compact?1536:3200,s=Yr(r),a=s.getContext("2d",{willReadFrequently:!0});a.fillStyle="rgb(0,255,0)",a.fillRect(0,0,r,r),a.setTransform(r/Ps,0,0,r/Ps,r/2,r*(.5-Qu/Ps)),a.lineJoin=a.lineCap="round";function o(v,m,d,x=0,_=0){a.beginPath();for(let{x:y,z:L,yaw:C}of v){let E=x+(_?(ct()-.5)*_:0);a.lineTo(y+E*Math.cos(C),L+E*Math.sin(C))}a.strokeStyle=d,a.lineWidth=m,a.stroke()}for(let[v,m]of[[6,15],[3.2,34],[1.3,48],[0,105]]){for(let{a:d,w:x}of i)o(d,x+v,"rgb("+m+",255,0)",0,v?.55:.28);a.fillStyle="rgb("+m+",255,0)",a.fillRect(22-v/2,12-v/2,45+v,43+v)}for(let[v,m,d,x]of[[[[0,35],[0,-26]],0,12,239],[[[91,47],[122,40],[135,36]],0,9,230],[[[-67,11],[-65,-30]],0,6,176]])o(v.map(([_,y])=>({x:_,z:y,yaw:0})),d,"rgb("+x+",255,0)",0,.65);for(let v of[t,n]){let m=v.a.filter(({x:d,z:x})=>v===t?x<-237&&d<0&&d>-150:x>27&&x<105&&d>152);o(m,v.w-.7,"rgb(173,255,0)",0,.42)}let c=a.getImageData(0,0,r,r).data;for(let{a:v,w:m}of i)for(let d of[-1,1])for(let x of[-1,1]){let _=d*m*.185+x*.756;for(let y=0;y<4;y++)o(v,[.87,.46,.29,.16][y],"rgba(115,255,240,.19)",_,[.46,.21,.06,.04][y])}function l(v,m){let d=Math.floor((.5+v/Ps)*r),x=Math.floor((.5+(m-Qu)/Ps)*r);return d<0||d>=r||x<0||x>=r?0:c[(d+x*r)*4]}let u=[];function h(v,m,d,x,_){u.push({x:v,z:m,axisX:d,axisZ:x,half:_}),a.save(),a.translate(v,m),a.rotate(Math.atan2(-d,x)),a.globalCompositeOperation="lighten";let y=Math.sin(47*v+23*m)*.26;function L(C,E,D,w,S){for(let[U,N]of[[.88,36],[.47,58],[.22,87],[0,102]])a.lineWidth=S+U,a.strokeStyle="rgb("+N+",0,"+Math.floor(N*.86)+")",a.beginPath(),a.moveTo(C,E),a.quadraticCurveTo(.5*(C+D)+y,.5*(E+w)+y*.56,D,w),a.stroke()}L(-_,.04,_,.04,1.85),L(0,-.8,2.26*y,4.18,1.64),a.restore()}function f(v,m){let d=l(v,m);if(d<77&&v>-166&&v<252&&m>-159)for(let x of u){let _=v-x.x,y=m-x.z;if(_*_+y*y>64)continue;let L=_*x.axisZ-y*x.axisX,C=_*x.axisX+y*x.axisZ;if(Math.abs(L)<.87&&C<4.4&&C>-.85||Math.abs(C)<.92&&Math.abs(L)<x.half)return"packed"}return d<18?"loose":d<77?"slush":d>123?Math.abs(v)<8&&m<44&&m>-34||v>80&&v<144&&m>26&&m<56?d>164?"wet":"packed":"ice":"packed"}function p(v,m,d,x=d,_=.7,y=0){a.save(),a.translate(v,m),a.rotate(y),a.scale(d,x);let L=a.createRadialGradient(0,0,0,0,0,1);L.addColorStop(0,"rgba(255,0,255,"+_+")"),L.addColorStop(.45,"rgba(255,0,255,"+_*.75+")"),L.addColorStop(1,"rgba(255,0,255,0)"),a.globalCompositeOperation="multiply",a.fillStyle=L,a.fillRect(-1,-1,2,2),a.restore()}let g=$a(s);return g.flipY=!1,g.anisotropy=4,{paths:i,ring:n,bypass:t,read:l,surface:f,ao:p,map:g,clearWalk:h}}function tf(i){let e=[],t=[0,0,0,0,0,0];for(let r=0;r<6;r+=2){let s=r===0,a=r===2,o=Jn("Panel"+r/2).clone(),c=new Da({color:2898244,specular:10464173,shininess:34,side:Vt,vertexColors:!0,emissive:395789}),l=o.attributes.position,u=l.array.slice(),h=new ft(new Float32Array(l.count*3),3);o.setAttribute("color",h);let f=new ut(o,c);f.frustumCulled=!1,i.add(f),e.push((p,g,v)=>{if(c.color.set(v?.enamel||"#596373").multiplyScalar(.64),s&&c.color.lerp(new st(13096416),.48*(v?.powder||0)),!(!g&&t[r]===p.dent[r]&&t[r+1]===p.dent[r+1])){t[r]=p.dent[r],t[r+1]=p.dent[r+1];for(let m=0;m<l.count;m++){let d=u[3*m]-.335,x=a?(1.82-u[3*m+2])/3.7:s?(-u[3*m+2]-1.014)/1.38:(u[3*m+2]-1.555)/1.38,_=0,y=1,L=0;if(a){let C=d<0?t[2]:t[3],E=Math.exp(-((x-.53)**2)*34);l.setXYZ(m,.335+d*(1-C*E*.24),-.91+Math.abs(d)*.19+.036*E*C,1.82-x*3.7)}else{for(let C of[-1,1]){let E=t[r+(C===1?1:0)],D=d-C*.608,w=Math.exp(-D*D*8.4),S=Math.exp(-((x-.75-.23*D)**2)*26);_+=E*(.364*w+.065)*x*x*x;let U=1-Math.abs(Math.sin(44*x-15*D+Math.cos(d*17)*.65));L+=E*(w+.21)*S*(.218+.046*U-.043*Math.sin(D*12)),E>.01&&Math.abs(x-.845+.058*Math.cos(d*8))<.012&&w>.7&&(y=4.1)}l.setXYZ(m,u[3*m],u[3*m+1]+L,u[3*m+2]+(s?_:-_))}h.setXYZ(m,y,y,y)}l.needsUpdate=h.needsUpdate=!0,o.computeVertexNormals()}})}let n=!0;return(r,s)=>{for(let a of e)a(r,n,s);n=!1}}function nf(i,e){let n=new Vr,r=new Kn(new Float32Array(896),4).setUsage(Sn),s=new Kn(new Float32Array(896),4).setUsage(Sn);n.setAttribute("position",new Lt([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),n.setIndex([0,1,2,1,3,2]),n.setAttribute("centerSize",r),n.setAttribute("phase",s),n.instanceCount=0;let a=new St({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:`
  attribute vec4 centerSize,phase;
  uniform float dayMode;uniform vec4 lamps[12],pose,beam;uniform vec2 tail;
  varying vec2 q;varying vec4 air;varying vec4 life;
  void main(){
    vec3 p=centerSize.xyz;
    vec3 offset=p-cameraPosition;
    float distanceEye=length(offset);
    vec4 center=viewMatrix*vec4(p,1.);
    vec2 size=vec2(1.26+.27*phase.w,.77+.22*phase.w)*centerSize.w;
    q=position.xy;
    vec2 uv=q*size;
    uv.x+=q.y*.123*centerSize.w*sin(phase.z*70.);
    gl_Position=projectionMatrix*(center+vec4(uv,0.,0.));
    vec2 rel=p.xz-pose.xy;
    float side=dot(rel,pose.zw),back=dot(rel,vec2(-pose.w,pose.z));
    float brake=exp(-.51*abs(back-2.78)-.64*abs(abs(side)-.78));
    float head=(1.-smoothstep(2.,6.,abs(side)))*smoothstep(1.04,3.5,-back);
    vec3 rgb=vec3(.257,.318,.423);
    for(int i=0;i<6;i++){
     vec4 lamp=lamps[i];vec3 d=lamp.xyz-p;
     vec3 color=lamp.w>0.?vec3(1.,.684,.395):vec3(.64,.82,1.);
     rgb+=color*abs(lamp.w)*max(0.,1.-dot(d,d)/299.)*.565;
    }
    rgb=mix(rgb,vec3(.871,.904,.961),dayMode);
    rgb+=brake*(tail.x*vec3(.96,.071,.022)+tail.y*vec3(.67,.61,.49));
    rgb+=head*(beam.x+beam.y)*vec3(.397,.336,.24);
    rgb*=.814+.15*q.y;
    // Do not let overlapping sheets next to the rear glass fill
    // the whole mirror. A wider cloud has a lower optical density.
    float close=smoothstep(.68,2.23,distanceEye);
    float inWake=smoothstep(1.25,5.25,distanceEye);
    float nearEye=close*mix(.39,.91,inWake)*(1.-smoothstep(17.,37.,distanceEye));
    nearEye*=1.-.33*smoothstep(.62,1.38,centerSize.w);
    float ground=p.y+uv.y;
    life=vec4(phase.x,phase.z,ground,phase.w);
    air=vec4(rgb,phase.y*nearEye);
  }`,fragmentShader:`
   varying vec4 life,air;varying vec2 q;uniform sampler2D salt;
   void main(){
    float r2=dot(q,q);
    if(r2>.996||life.z<-.018)discard;
    float a=life.x,k=life.y,b=life.w;
    float theta=6.28*k+a*(k-.5)*1.36;
    vec2 p=mat2(cos(theta),sin(theta),-sin(theta),cos(theta))*q;
    vec2 o=vec2(k,fract(k*111.751));
    vec3 f=texture2D(salt,o+p*.0087+vec2(.0,a*.004)).rgb;
    float fb=texture2D(salt,o.yx+p*.022+(f.xy-.5)*.006+vec2(a*.002,-a*.008)).g;
    float top=texture2D(salt,o+p*.069+(f.zy-.5)*.013).r;
    float eddy=clamp((f.r*.48+f.g*.15+fb*.26+top*.11-.5)*2.28+.52,.04,.97);
    float feather=1.-smoothstep(.02,1.,r2+(1.-eddy)*.35);
    float density=(.17+eddy*1.20)*feather*smoothstep(-.018,.119,life.z);
    vec3 color=air.rgb*(.87+.21*eddy+.057*life.z);
    gl_FragColor=vec4(min(color,vec3(1.)),min(.72,air.a*density));
   }`}),o=new ut(n,a);o.name="\u0421\u043D\u0435\u0436\u043D\u0430\u044F \u0432\u0437\u0432\u0435\u0441\u044C",o.frustumCulled=!1,o.renderOrder=3.7,i.add(o);let c=Array.from({length:224},()=>({})),l=[0,0,0,0],u=0,h=75441,f=()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296;function p(g,v,m,d){d&&(u=0,l.fill(0));let x=Math.sin(v.yaw),_=Math.cos(v.yaw),y=Math.hypot(v.speed,v.lateral);for(let L=0;L<4;L++){let C=v.wheels[L],E=C.side>0?1:-1,D=L>=2,w=C.surface;if(w==="wet"||w==="ice"||C.spray<.005)continue;let S=w==="loose"||w==="slush",U=v.lateral+C.fwd*v.yawRate,N=C.spin*.317-v.speed,P=wt(Math.abs(U)*.158+C.slip*.36),T=wt((Math.abs(N)*.092+P*.81)*(D?1:.57)),k=wt((y-.92)/9.65+.32*T),O=wt(C.spray*1.05+.15*(1-C.rut));if(k<.025)continue;let G=wt((.18+O*.34+T*.61+.16*P+(S?.18:0))*(D?1.14:.77)),B=m.quality===0?.55:1;l[L]+=g*k*(D?22:11)*(1+.51*G)*B;let b=Math.floor(l[L]);l[L]-=b;for(let oe=0;oe<b&&u<224;oe++){let le=c[u++],ee=g*(oe+f())/b,Z=f(),I=f(),Y=-Math.sign(v.speed)*(.77+1.46*f())-.181*wt(N,-18,18)+.058*v.speed,J=E*(.61+1.54*f()+G*.44)+.75*U;le.vx=_*J+x*Y,le.vz=x*J-_*Y,le.x=C.x-(_*U+x*v.speed)*ee+E*.095*_,le.z=C.z-(x*U-_*v.speed)*ee+E*.095*x,le.y=.057+f()*.105,le.vy=(.72+1.78*I+2.27*T)*(D?1:.82),le.time=0,le.life=(.89+f()*.61+.79*G)*(D?1:.82),le.radius=.124+.16*Z,le.alpha=k*(.167+.305*G)*(.89+.39*f())*(D?1:.81)/Math.sqrt(B),le.angle=f(),le.power=G}}for(let L=0;L<u;){let C=c[L];C.time+=g;let E=C.time/C.life;if(E>=1){c[L]=c[--u],c[u]=C;continue}let D=Math.exp(-2.61*g);C.vx*=D,C.vz*=D,C.x+=g*(C.vx+.42*E),C.z+=g*C.vz,C.vy=C.vy*D-.74*g,C.y+=C.vy*g;let w=C.radius+(.87+.79*C.power)*(1-Math.exp(-1.41*C.time));r.setXYZW(L,C.x,C.y,C.z,w),s.setXYZW(L,E,C.alpha*(1-E)**1.58*wt(.23+C.time*13),C.angle,C.power),L++}n.instanceCount=u,o.visible=u>0,u&&(r.needsUpdate=!0,s.needsUpdate=!0)}return p}function rf(i,e){let t=nf(i,e),n=2070,r=new Et,s=new Float32Array(n*3),a=new Float32Array(n*4),o=new ft(s,3).setUsage(Sn),c=new ft(a,4).setUsage(Sn);r.setAttribute("position",o),r.setAttribute("particle",c);let l=new St({uniforms:e,depthWrite:!1,transparent:!0,vertexShader:`
  attribute vec4 particle;
  uniform vec4 lamps[12],pose;uniform vec2 tail;uniform float pixels,dayMode;
  varying vec3 tint;varying vec4 cloud;
  void main(){
    vec3 p=position;
    vec4 eye=viewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*eye;
    float range=length(eye.xyz);
    float rad=particle.x*pixels*min(1.7,.61*projectionMatrix[1][1])/max(.3,-eye.z);
    gl_PointSize=clamp(rad,1.,151.);
    vec2 rel=p.xz-pose.xy;
    float fx=dot(rel,pose.zw),fy=dot(rel,vec2(-pose.w,pose.z));
    float close=smoothstep(.84,1.87,range)*(1.-smoothstep(13.,26.,range));
    vec3 color=vec3(.176,.247,.344);
    for(int j=0;j<5;j++){
     vec4 s=lamps[j];vec3 d=s.xyz-p;
     color+=(s.w>0.?vec3(1.,.623,.322):vec3(.58,.76,1.))*abs(s.w)*max(0.,1.-dot(d,d)/218.)*.634;
    }
    float rear=exp(-abs(fy-2.35)*.61-abs(abs(fx)-.59)*.91);
    color+=rear*(tail.x*vec3(.96,.082,.024)+tail.y*vec3(.63,.55,.43));
    float alpha=particle.y*close;
    color=mix(color,vec3(.804,.87,.945)+.21*color,dayMode);
    tint=color*vec3(.921,.961,1.);
    cloud=vec4(alpha,particle.z,particle.w,rad);
  }
 `,fragmentShader:`
  uniform sampler2D salt;uniform float time;varying vec3 tint;varying vec4 cloud;
  void main(){
   vec2 xy=gl_PointCoord-.5;
   float r=dot(xy,xy)*4.;
   if(r>1.)discard;
   float a=cloud.x*(1.-smoothstep(.045,1.,r));
   if(cloud.y>.5){
    vec2 q=xy*vec2(.013,.011)+vec2(cloud.z,.11*time*.007);
    float v=texture2D(salt,q).g*.61+texture2D(salt,q*2.7+.16).r*.27+texture2D(salt,q*6.9).b*.12;
    a*=clamp(.5+1.6*(v-.5),.0,1.)*(1.-r);
   }else a*=min(1.,cloud.w*.74);
   gl_FragColor=vec4(tint,a);
  }
 `}),u=new Or(r,l);u.name="\u0412\u044B\u0431\u0440\u043E\u0441 \u0438\u0437-\u043F\u043E\u0434 \u043A\u043E\u043B\u0451\u0441",i.add(u),u.frustumCulled=!1,u.renderOrder=4;let h=new tt;u.onBeforeRender=_=>{let y=_.getRenderTarget();e.pixels.value=y?y.height:_.getDrawingBufferSize(h).y};let f=Array.from({length:n},()=>({})),p=[0,0,0,0],g,v,m=0,d=202702,x=()=>(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296;return(_,y,L)=>{let C=Math.hypot(g-y.x,v-y.z)>Math.max(4.7,_*Math.hypot(y.speed,y.lateral)*1.42);t(_,y,L,C),C&&(m=0),g=y.x,v=y.z;let E=Math.cos(y.yaw),D=Math.sin(y.yaw),w=Math.hypot(y.speed,y.lateral),S=wt((w-1.65)/13);if(S>.001)for(let U=0;U<4;U++){let N=y.wheels[U],P=U%2?1:-1,T=N.plume||0,k=wt(N.spray+T),O=wt(N.slip+Math.abs(y.drift)*.83);if(N.surface==="wet"||N.surface==="ice"||k<.018)continue;let G=N.surface==="slush"||N.surface==="loose",B=wt((.25+.72*k+.5*O)*(U>=2?1.12:.69));p[U]+=_*S*B*(296+O*485+T*860)*(L.quality===0?.38:1);let b=Math.floor(p[U]);p[U]-=b;for(let oe=0;oe<b&&m<n;oe++){let le=f[m++],ee=x()<.067,Z=N.spin*.318,I=x()-.5,Y=-Math.sign(y.speed)*(x()*2.81+.64)+y.speed*(ee?.07:.21)-.39*wt(Z-y.speed,-21,21),J=P*(.52+1.5*x()+.79*B)+.62*(y.lateral+y.yawRate*N.fwd)+.74*I,F=x()*_;le.x=N.x+(x()-.5)*.215-(D*y.speed+E*y.lateral)*F,le.z=N.z+(x()-.5)*.215+(E*y.speed-D*y.lateral)*F;let z=T>.04&&x()<.74;if(z){let X=U<2?.74:-.78;le.x+=E*P*.17+D*X,le.z+=D*P*.17-E*X,J+=P*T*(1.6+3*x()),Y+=y.speed*.22}le.y=(z?.31+T*.22:G?.14:.057)+x()*.043,le.vx=E*J+D*Y,le.vz=D*J-E*Y,le.vy=(ee?.56+x()*.91:.46+x()*2.73)*(.62+B*.71+O*.79),le.age=0,le.duration=ee?.58+x()*.83:.42+x()*.46,le.radius=(ee?.22+.34*x():.005+x()**2*.058)*(z?1+T*.93:1),le.alpha=ee?.17+.27*B:.48+.44*x(),le.flake=+ee,le.random=x(),le.stuck=!1}}for(let U=0;U<m;){let N=f[U];if(N.age+=_,N.age>=N.duration||N.y<-.015||N.stuck){f[U]=f[--m],f[m]=N;continue}let P=N.flake,T=1-N.age/N.duration,k=1/(1+_*(P?2.86:.86));N.vx*=k,N.vz*=k,N.x+=_*(N.vx+(P?.47:0)),N.z+=_*N.vz,N.vy=(N.vy-(P?.58:9.81)*_)*k,N.y+=N.vy*_,N.y<.013&&N.vy<0&&(N.age<.45&&!P&&N.vy<-1.1?(N.vy*=-.24,N.y=.014,N.vx*=.51,N.vz*=.51):N.stuck=!0),o.setXYZ(U,N.x,N.y,N.z),c.setXYZW(U,N.radius+(P?1.94*N.age:0),N.alpha*T*(P?T:1),P,N.random),U++}r.setDrawRange(0,m),u.visible=m>0,m&&(o.clearUpdateRanges(),o.addUpdateRange(0,m*3),o.needsUpdate=!0,c.clearUpdateRanges(),c.addUpdateRange(0,m*4),c.needsUpdate=!0)}}var Fi=768,Ds=3,Cc=2,Ec=Ds*Cc;function sf(i,e,t,n,r,s){let a=new Bt(146,1,.22,22);a.rotation.set(-Math.PI/2,0,0);let o=new Yn(Fi*Ds,Fi*Cc,pi);o.compareFunction=Ha,o.minFilter=o.magFilter=Wt;let c=new Zt(Fi*Ds,Fi*Cc,{depthTexture:o});c.scissorTest=!0,e.lampDepth={value:o};let l=Array.from({length:12},()=>new $);e.lampTile={value:l};let u=Array.from({length:Ec},(m,d)=>({i:d,x:d%Ds,y:d/Ds|0,source:null,stamp:0})),h=[];function f(m,d,x,_){d.source=x,d.stamp=_,a.position.set(x.x,x.y,x.z),a.updateMatrixWorld(),c.viewport.set(d.x*Fi,d.y*Fi,Fi,Fi),c.scissor.copy(c.viewport),m.setRenderTarget(c),m.clear(),a.layers.set(1),i.overrideMaterial=r,m.render(i,a),n.draw(a,!0,0),a.layers.set(3),i.overrideMaterial=s,m.render(i,a),i.overrideMaterial=null,m.setRenderTarget(null)}let p=Ou(i,e,n,r,s,c),g=!1,v=!1;return(m,d,x)=>{if(e.sunMap.value=Number(d.day),d.day){p(m,d,!v),v=!0;return}if(v){for(let E of u)E.source=null;v=g=!1}let _=d.quality===2?6:d.quality===1?4:0;for(let E of l)E.set(0,0,0);if(!_&&g)return;let y=t.lamps;h.length=0;for(let E of t.traffic)if(!(!E.route&&!E.free)&&(E.mesh.visible&&(h.push(E.mesh),E.mesh.visible=!1),E.free&&!E.route&&!E.invalidated)){for(let D of u)D.source&&(D.source.x-E.x)**2+(D.source.z-E.z)**2<576&&(D.source=null);E.invalidated=!0}let L=y.slice(0,12).filter(E=>E.d<(E.y<4?361:2025)).sort((E,D)=>{let w=S=>(S.d+1)/Math.abs(S.k)**1.48;return w(E)-w(D)}).slice(0,_),C=g?1:Ec;for(let E of L){if(!C||u.some(w=>w.source===E))continue;let D=u.find(w=>!w.source);D||(D=u.filter(w=>!L.includes(w.source)).sort((w,S)=>w.stamp-S.stamp)[0]),D&&(f(m,D,E,d.time),C--)}!g&&C===Ec&&(m.setRenderTarget(c),m.clear(),m.setRenderTarget(null));for(let E of u){let D=E.source,w=y.indexOf(D);if(!D||w<0||w>11)continue;let S=Math.min(1,Math.max(0,((D.y<4?19:45)-Math.sqrt(D.d))/6));g&&x>5&&E.stamp>.25&&(S*=Math.min(1,(d.time-E.stamp)*6+Math.abs(D.d<100?.25:0))),l[w].set(E.x,E.y,S)}for(let E of h)E.visible=!0;g=!0}}var af=`
 uniform vec3 lampTile[12];
 float streetMask(vec3 d,vec3 N,vec3 tile) {
   if(tile.z<.001||d.y<.22)return 1.;
   vec2 local=vec2(-d.x,d.z)*(.15286534/d.y)+.5;
   float q=max(abs(local.x-.5),abs(local.y-.5));
   if(q>.486)return 1.;
   float c=max(0.,dot(normalize(d),N));
   float bias=.018+.056*(1.-c)+.002*d.y;
   float z=1.01010101*(1.-.22/max(.22,d.y-bias));
   vec2 uv=(tile.xy+local)*vec2(.333333333,.5);
   vec2 stepSize=vec2(.000434028,.000651042)*(.76+.048*d.y);
   float sum=texture(lampDepth,vec3(uv+stepSize*vec2(-.64,-.37),z));
   sum+=texture(lampDepth,vec3(uv+stepSize*vec2(.39,-.73),z));
   sum+=texture(lampDepth,vec3(uv+stepSize*vec2(.66,.42),z));
   sum+=texture(lampDepth,vec3(uv+stepSize*vec2(-.41,.74),z));
   return mix(1.,.095+.905*sum*.25,tile.z*(1.-smoothstep(.416,.486,q)));
 }
 // Intersect a ray with the two heights of the player's shell; its exterior
 // shell need not be drawn in front of the driver's camera.
 float bodyShade(vec3 p,vec3 d){
   vec2 rel=p.xz-pose.xy;
   if(dot(rel,rel)>73.||d.y<1.32||p.y>.92)return 1.;
   vec2 axis=pose.zw,axisZ=vec2(-pose.w,pose.z);
   vec2 r=vec2(dot(rel,axis),dot(rel,axisZ));
   vec2 v=vec2(dot(d.xz,axis),dot(d.xz,axisZ))/d.y;
   vec2 a=abs(r+v*(.89-p.y))-vec2(.86,2.19);
   vec2 b=abs(r+v*(1.31-p.y)-vec2(0.,.17))-vec2(.69,1.12);
   float t=min(max(a.x,a.y),max(b.x,b.y));
   return .137+.863*smoothstep(-.11,.17,t);
 }`;var Kr=32,xi=128,Ls=16,Ja=xi*Ls,of=xi*xi*4,Zr=(i,e)=>i+e*2048,lf={packed:.069,loose:.166,slush:.114,wet:0,ice:0},Gn=i=>i<=0?0:i>=1?1:i*i*(3-2*i);function cf(i,e,t){let n=new Uint8Array(2048);function r(I,Y){let J=new kn(Y,I,I,Hr);return J.wrapS=J.wrapT=Xt,J.magFilter=J.minFilter=Wt,J.needsUpdate=!0,J}let s=r(512,new Uint8Array(512*512*2)),a=r(32,n);e.bankField={value:s};let o=new Map,c=new Array(Ls*Ls).fill(null),l=new kn(new Uint8Array(Ja*Ja*4),Ja,Ja);l.wrapS=l.wrapT=Xt,l.magFilter=l.minFilter=Wt,l.generateMipmaps=!1,l.needsUpdate=!0,e.packedSnow={value:l};let u=new Uint8Array(of),h=new kn(u,xi,xi),f=new tt,p=1/0,g=1/0,v=!0,m=[],d=[],x=[],_=0;function y(I,Y){let J=Zr(I,Y),F=o.get(J);if(!F){if(o.size>=1730){let z=o.keys().next().value;o.delete(z)}F={key:J,x:I,z:Y,pixels:new Uint8Array(of),dirty:!0},o.set(J,F),v=!0}return F.dirty||(o.delete(J),o.set(J,F),F.dirty=!0),F}function L(I,Y,J=0){let F=Math.floor(I*.25),z=Math.floor(Y*.25),X=o.get(Zr(F,z));if(!X)return 0;let re=Math.floor(I*Kr)&127,Se=Math.floor(Y*Kr)&127;return X.pixels[(Se*xi+re)*4+J]/255}function C(I,Y){return L(I,Y,1)*.08-L(I,Y)*.19}function E(I,Y,J,F,z,X,re,Se,ie,we){let V=Math.min(1,Se*6.88),Ce=0,Me=I*Kr-.5,ve=Y*Kr-.5,de=Math.floor(Me),_e=Math.floor(ve),fe=.112+.012*X+.021*re,R=1/0,M,W=z*255/.19;for(let K=_e-8;K<=_e+8;K++){let ue=(K-ve)/Kr;for(let se=de-8;se<=de+8;se++){let Le=(se-Me)/Kr,ye=F*Le-J*ue;if(Math.abs(ye)>.127)continue;let Re=J*Le+F*ue,Ge=Math.abs(Re);if(Ge>fe+.119)continue;let Ae=Zr(se>>7,K>>7);Ae!==R&&(R=Ae,M=y(se>>7,K>>7).pixels);let Pe=((se&127)+xi*(K&127))*4,Ve=((se*1597334677^K*3812015801)>>>23)/512,qe=(((se>>1)*374761393^(K>>1)*668265263)>>>23)/512,ke=fe+.017*(qe-.47)+.008*Ve,at=Gn((.123-Math.abs(ye))*14.87),Ke=at*Gn((ke-Ge)*26.4),nt=M[Pe];if(Ke>.001){let Ie=(ie+ye-.84*Ge+.022*Math.sign(Re))*7.93,ce=1-Gn((Math.abs(Ie-Math.round(Ie))-.061)/.205),be=(1-Gn(Math.abs(Ge-.052)*53))*.76,De=Math.max(be*.91,ce)*(.95-.82*re),Oe=Ke*(.88+.083*X+.054*Ve)*(.98-.156*De),$e=W*Oe,gt=Math.max(nt,Math.max($e*.34,nt+($e-nt)*.609*V)),Qe=Math.max(0,Math.round(gt)-nt);Qe>0&&(M[Pe]=gt+.5,M[Pe+1]*=1-.95*Ke,M[Pe+2]=wt(Ke*(.05+.94*De)+.03*Ve)*255,M[Pe+3]=Math.max(M[Pe+3],Math.min(255,Math.round(251*gt/W))),Ce+=Qe)}let Q=Ge-ke-.009-.047*Ve-.018*qe;if(Math.abs(Q)<.106&&Ke<.5){let ce=(1-Gn(Math.abs(Q)*10.43))*at*(.21+.69*Ve+.22*qe)*(.56+.42*re+.26*X),be=Math.min(250,z*(we?992:1430)*ce);M[Pe+1]=Math.max(M[Pe+1],be*(1-Gn(nt/W*1.52)))}}}return Ce/255}let D=NaN,w=NaN,S=0;function U(I,Y,J=0){let F=o.get(Zr(Math.floor(I*.25),Math.floor(Y*.25)));return F?.bank?F.bank[2*((Math.floor(I*8)&31)+32*(Math.floor(Y*8)&31))+J]/255:0}function N(I,Y){if(!t)return 0;let J=t.read(I,Y);if(J>85)return 0;let F=Gn((88-J)/74);return J<77&&t.surface(I,Y)==="packed"?0:F*(.84+.16*Math.cos(.89*I+1.23*Y))}function P(I,Y){return N(I,Y)*(1-U(I,Y))+.36*U(I,Y,1)}function T(I,Y){let J=Math.cos(I.yaw),F=Math.sin(I.yaw),z=I.speed>=0?1:-1,X=I.lateral>0?1:-1,re=Math.hypot(I.speed,I.lateral),Se=0,ie=0,we=0;for(let[_e,fe]of I.wheels.entries()){let R=N(fe.x,fe.z),M=fe.fwd*z>0,W=fe.side*X>0,K=M?z*2.39:fe.fwd,ue=W?X*1.04:fe.side,se=M?P(I.x+J*fe.side+F*K,I.z+F*fe.side-J*K):0,Le=W?P(I.x+J*ue+F*fe.fwd,I.z+F*ue-J*fe.fwd):0,ye=Math.min(1,(se*Math.abs(I.speed)+Le*Math.abs(I.lateral))/Math.max(.5,re));fe.bank+=(R*.24+ye*.76-fe.bank)*Math.min(1,Y*14),fe.plume=Math.max(fe.plume*Math.exp(-Y*9),ye*Math.min(1,re*.32)),ie+=fe.bank*.25,we+=R*.25,Se+=ye}I.bankDrag+=(Math.min(1,we*.21+ie*.28+Se*.374)-I.bankDrag)*Math.min(1,Y*10),I.bankLoad=we;let V=Math.hypot(I.x-D,I.z-w);if(!(V<1.6)){D=I.x,w=I.z,S=I.yaw;return}if(V+2*Math.abs(I.yaw-S)<.095||(D=I.x,w=I.z,S=I.yaw,we<.001&&Se<.001))return;let Ce=Math.ceil((1.45*Math.abs(J)+2.42*Math.abs(F))*8),Me=Math.ceil((1.45*Math.abs(F)+2.42*Math.abs(J))*8),ve=Math.floor(I.x*8),de=Math.floor(I.z*8);for(let _e=de-Me;_e<=de+Me;_e++)for(let fe=ve-Ce;fe<=ve+Ce;fe++){let R=(fe+.5)*.125,M=(_e+.5)*.125,W=R-I.x,K=M-I.z,ue=Math.abs(J*W+F*K),se=Math.abs(F*W-J*K);if(ue>1.41||se>2.42)continue;let Le=N(R,M);if(!Le)continue;let ye=((fe*374761393^_e*668265263)>>>23)/512,Re=ue-.91+.057*(ye-.5),Ge=Math.max(Re,se-2.19)+.2*Gn((ue-.65)*4)*Gn((se-1.89)*3),Ae=Gn((.149-Ge)*4.67),Pe=(1-Gn(Math.abs(Ge-.222)*4.1))*Le;if(Ae+Pe<.003)continue;let Ve=y(fe>>5,_e>>5),qe=Ve.bank??=new Uint8Array(2048),ke=((fe&31)+(_e&31)*32)*2;qe[ke]=Math.max(qe[ke],Math.round(Ae*(241+ye*14))),qe[ke+1]=Math.max(qe[ke+1],Pe*(86+149*ye)*Math.min(1,.15+.76*Se))*(1-Ae)}}function k(I,Y){T(I,Y);for(let J=0;J<4;J++){let F=I.wheels[J],z=m[J]??={x:F.x,z:F.z,dir:I.yaw,phase:0},X=I.yaw+(J<2?I.steer:0),re=F.x-z.x,Se=F.z-z.z,ie=Math.sqrt(re*re+Se*Se),we=lf[F.surface]||0,V=Math.cos(X),Ce=Math.sin(X),Me=Math.max(-.17,Math.min(.055,C(F.x,F.z))),ve=I.speed<-.08?-1:1,de=L(F.x+ve*Ce*.124,F.z-ve*V*.124,3);if(F.rut=(F.rut||0)+((we?de:0)-(F.rut||0))*Math.min(1,Y*26),F.bed=(F.bed||0)+((we?Me*.49+.121*N(F.x,F.z):0)-(F.bed||0))*Math.min(1,Y*16),F.spray=(F.spray||0)*Math.exp(-Y*11),!(ie<.019)){if(ie<1.8&&we){let _e=Math.ceil(ie/.044),fe=ie/_e,R=(re*Ce-Se*V)/_e,M=wt(F.load/3690,.37,1.91),W=wt(F.slip+Math.abs(I.drift)*.57+(F.locked?.5:0)),K=0;for(let ue=1;ue<=_e;ue++)z.phase+=R,K+=E(z.x+re*ue/_e,z.z+Se*ue/_e,V,Ce,we,M,W,fe,z.phase,F.surface==="slush");_+=K,F.spray=Math.min(1.6,F.spray+K*.018+.012*W)}z.x=F.x,z.z=F.z}}}let O=new WeakMap;function G(I,Y,J){for(let F of Y){if(!(F.route||F.free))continue;if((F.x-I.x)**2+(F.z-I.z)**2>2304){O.delete(F);continue}let X=O.get(F);X||O.set(F,X=[]);let re=Math.cos(F.yaw),Se=Math.sin(F.yaw);for(let ie=0;ie<4;ie++){let we=ie%2?.756:-.756,V=ie<2?1.317:-1.343,Ce=F.x+we*re+V*Se,Me=F.z+we*Se-V*re,ve=X[ie]??={x:Ce,z:Me,phase:0},de=Ce-ve.x,_e=Me-ve.z,fe=Math.hypot(de,_e);if(fe<.032)continue;let R=J(Ce,Me),M=lf[R]||0;if(M&&fe<1.75){let W=Math.ceil(fe/.062),K=fe/W;for(let ue=1;ue<=W;ue++)ve.phase+=(de*Se-_e*re)/W,_+=E(ve.x+de*ue/W,ve.z+_e*ue/W,re,Se,M,.91,F.free?.49:0,K,ve.phase,R==="slush")}ve.x=Ce,ve.z=Me}}}function B(I,Y){let J=Math.round(Y.x/4)-8,F=Math.round(Y.z/4)-8;if(p!==J||g!==F||v){p=J,g=F,v=!1;for(let z=F;z<F+Ls;z++)for(let X=J;X<J+Ls;X++){let re=(X&15)+16*(z&15),Se=o.get(Zr(X,z))||null;c[re]!==Se&&(Se?(c[re]=Se,Se.dirty=!0):c[re]=!1)}}for(let z=0;z<c.length;z++){let X=c[z];X===null||X&&!X.dirty||(h.image.data=X?X.pixels:u,f.set((z&15)*xi,(z>>4)*xi),I.copyTextureToTexture(h,l,null,f),a.image.data=X?.bank||n,f.set((z&15)*32,(z>>4)*32),I.copyTextureToTexture(a,s,null,f),X?X.dirty=!1:c[z]=null)}}let b=new Mt,oe=new $;function le(I){for(let[Y,J]of[["Road1",300],["Road0",90],["Drift0",600],["Drift1",240],["Drift2",96]]){let F=new kr(Jn(Y),I,J);F.frustumCulled=!1,F.instanceMatrix.setUsage(Sn),F.count=0,i.add(F),d.push(F)}}function ee(I,Y){x.length=0;let J=Math.floor(I.x/20),F=Math.floor(I.z/20);for(let z=F-7;z<=F+7;z++)for(let X=J-7;X<=J+7;X++){if(X<-16||X>=16||z<-19||z>=13)continue;let re=X*20+10,Se=z*20+10,ie=Math.hypot(re-I.x,Se-I.z);if(!(ie>138)){if(ie>41){x.push({x:re,z:Se,group:ie<65?1:0,s:15});continue}for(let we=z*5;we<z*5+5;we++)for(let V=X*5;V<X*5+5;V++){let Ce=V*4+2,Me=we*4+2,ve=Math.hypot(Ce-I.x,Me-I.z),_e=o.has(Zr(V,we))&&ve<30?ve<(Y===2?13:8)&&Y?4:3:2;x.push({x:Ce,z:Me,group:_e,s:3})}}}}function Z(I,Y,J){I.getWorldDirection(oe);let F=I.matrixWorld.elements[12],z=I.matrixWorld.elements[14],X=Math.cos(Math.min(2.62,Math.atan(Math.tan(Math.abs(I.fov)*Math.PI/360)*I.aspect)+Math.abs(Math.asin(wt(oe.y,-1,1)))+.08));for(let re of d)re.count=0;for(let re=0;re<x.length;re++){let Se=x[re],ie=Se.x-F,we=Se.z-z,V=Math.sqrt(ie*ie+we*we);if(V>Se.s*1.9&&ie*oe.x+we*oe.z<V*X-Se.s*1.54||V>(Y?94:130)+Se.s)continue;let Ce=d[Se.group];Ce.count<Ce.instanceMatrix.count&&Ce.setMatrixAt(Ce.count++,b.makeTranslation(Se.x,0,Se.z))}for(let re of d)re.visible=re.count>0,re.visible&&(re.instanceMatrix.clearUpdateRanges(),re.instanceMatrix.addUpdateRange(0,16*re.count),re.instanceMatrix.needsUpdate=!0)}return{tick:k,convoy:G,upload:B,terrain:le,gather:ee,draw:Z,height:C,depth:L,readBank:U,fresh:P,shoulder:N,stats:()=>[o.size,_,d.map(I=>I.count)]}}function hf(i,e,t,n,r){let s=[],a=[],o=new yn({vertexColors:!0,side:Vt,color:4409942});function c(u,h,f,p){let g=new ut(Jn(u),o);return g.position.set(h,0,f),g.rotation.y=-p,g.userData.fixture=!0,i.add(g),a.push(g),g}function l(u,h,f,p,g){let v=Yr(512,234),m=v.getContext("2d");m.fillStyle="#184387",m.fillRect(0,0,512,234),m.lineWidth=7,m.strokeStyle="#dfebed",m.strokeRect(8,8,496,218),m.fillStyle="#f6f4ea",m.textAlign="left",m.textBaseline="middle";for(let[_,y]of[p,g].entries())m.font="bold 68px Arial",m.fillText(y[0],35,56+_*110),m.font="bold 49px Arial",m.fillText(y.slice(1),118,64+_*108,358);m.lineWidth=3,m.beginPath(),m.moveTo(15,116),m.lineTo(496,116),m.stroke();let d=new sn(v);d.colorSpace=qn,d.anisotropy=4;let x=new ut(new In(3.15,1.44),new yn({map:d}));x.rotation.y=-f,x.position.set(u-Math.sin(f)*.159,2.69,h+Math.cos(f)*.159),i.add(x),c("Wayfinding",u,h,f),t(u,h,.091,"pole"),s.push(x)}l(7.85,61,0,"\u2191\u041E\u0411\u042A\u0415\u0417\u0414\u041D\u0410\u042F","\u2192\u041F\u0410\u0420\u041A\u041E\u0412\u041A\u0410"),l(7.64,-33,0,"\u2191\u041B\u0415\u0421","\u2192\u0421\u0415\u0412\u0415\u0420\u041D\u042B\u0419"),l(16.7,56,Math.PI/2,"\u2191\u0421\u0415\u0412\u0415\u0420\u041D\u042B\u0419","\u2190\u041F\u0410\u0420\u041A\u041E\u0412\u041A\u0410"),l(-17,155,1.08,"\u2191\u0416\u0418\u041B\u041E\u0419 \u0420\u0410\u0419\u041E\u041D","\u2190\u0413\u0410\u0420\u0410\u0416\u0418");for(let u=229;u<1206;u+=21)for(let h of[-1,1]){let{x:f,z:p,yaw:g}=n.bypass.at(u,6.36*h);n.read(f,p)>78||c("Marker",f,p,g)}return(u,h)=>{for(let f of a)f.visible=f.position.distanceToSquared(new $(u.x,0,u.z))<7800;o.color.setScalar((h.day?.873:h.light?.34:.15)*(h.brightness??1));for(let f of s){let p=f.position.x-u.x,g=f.position.z-u.z,v=Math.hypot(p,g);f.visible=v<88;let m=(p*Math.sin(u.yaw)-g*Math.cos(u.yaw))/v;f.material.color.setScalar((h.day?.89:.211+.633*(h.light?1:0)*Ts.smoothstep(m,.74,.98))*(h.brightness??1)),f.material.transparent=!0,f.material.opacity=1-Ts.smoothstep(v,57,88)}}}var uf=globalThis.__data.town;var ff=globalThis.__data.images;var df=globalThis.__data.labels,pf=globalThis.__data.plates;var mf=globalThis.__data.skins,gf=globalThis.__data.rooms;var vf=globalThis.__data.reflections;var nr=[...ff,df,gf,pf,vf].map(i=>{let e=new Image,t=new Kt(e);return t.wrapS=t.wrapT=Xt,t.anisotropy=4,e.onload=()=>{t.needsUpdate=!0},e.src=i,t});async function ja(){await Promise.all(nr.map(i=>i.image.decode()))}var xf=()=>({townRock:{value:nr[0]},townBump:{value:nr[1]},townLabels:{value:nr[2]},roomsMap:{value:nr[3]},plateMap:{value:nr[4]},probeMap:{value:nr[5]},probeActive:{value:1}}),yf=`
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
`,_f=`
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
`;async function E1(){let i=atob(uf),e=new Uint8Array(i.length);for(let a=0;a<e.length;a++)e[a]=i.charCodeAt(a);let t=Du(e).slice().buffer,n={},r=new TextDecoder,s=0;for(;s<t.byteLength;){let a=r.decode(new Uint8Array(t,s,16)).split("\0")[0],[o,c]=new Uint32Array(t,s+16,2);s+=24;let l=new Float32Array(t,s,o*9);s+=l.byteLength;let u=new(o<65536?Uint16Array:Uint32Array)(t,s,c);if(s+=u.byteLength,a.startsWith("Auto")){let g=16*(1+Number(a.slice(4,6)));for(let v=8;v<l.length;v+=9)l[v]+=g}let h=new Int8Array(t,s,o*3);s+=h.byteLength,s=s+3&-4;let f=new Et,p=new Ea(l,9);for(let[g,v,m]of[["position",3,0],["tint",3,3],["uv",2,6],["mode",1,8]])f.setAttribute(g,new Ca(p,v,m));f.setAttribute("normal",new ft(h,3,!0)),f.setIndex(new ft(u,1)),f.computeBoundingSphere(),f.computeBoundingBox(),f.name=a,n[a]=f,a.endsWith("Far")&&(n[a.slice(0,-3)]??=f),a.startsWith("FlatFar")&&(n[a.replace("Far","")]??=f)}return n}async function Mf(i,e,t,n){let[r]=await Promise.all([E1(),ja()]),s=[],a=[];function o(T,k,O,G=0,B=1,b=null){let oe=new ut(r[T],t);oe.scale.x=B,oe.position.set(k,0,O),oe.rotation.y=-G,oe.updateMatrix(),oe.matrixAutoUpdate=!1,oe.name=T,i.add(oe),s.push([T,k,O,G,B]);let le=r[T].boundingSphere.radius;return a.push({mesh:oe,radius:le,near:r[T],far:b&&r[b],x:k,z:O,lod:T.startsWith("Flat")?48:39}),oe}let c=new Map,l=[],u=[],h=[],f=(T,k,O=12)=>Math.floor(T/O)*1e4+Math.floor(k/O),p=(T,k)=>{let O=c.get(f(T,k))||[];for(let G of h)(G.x-T)**2+(G.z-k)**2<75&&(O=O.concat(G.parts));return O};function g(T,k,O,G="wall"){let B={x:T,z:k,r:O,kind:G};for(let b=-1;b<=1;b++)for(let oe=-1;oe<=1;oe++){let le=f(T+b*12,k+oe*12);c.has(le)||c.set(le,[]),c.get(le).push(B)}return B}function v(T,k,O,G=1,B=1){l.push({x:T,y:k,z:O,k:G,d:0}),n(T,k,O,G,B)}let m=[],d=[];function x(T,k,O,G=0){let B=Math.cos(G),b=Math.sin(G),oe=(Y,J,F)=>[T+Y*B-b*F,J,k+Y*b+B*F],le=O*.5,ee=~~(ct()*4),Z=Math.round(O/12),I=O/Z;for(let Y=0;Y<Z;Y++){let J=ee%2?Z-Y-1:Y,[F,,z]=oe(-le+(Y+.5)*I,0,0);o("Flat"+J,F,z,G,I/12,"FlatFar"+J)}m.push([T,k,B,b,le+1,7]);for(let Y of[-1,1]){let[J,,F]=oe(le*Y,0,0);o("Gable",J,F,G);for(let z=0;z<Z;z++){let X=Y===1||z<4&&ct()<.4,[re,Se,ie]=oe(-le+(z+.5)*I,2.546,Y*6.88);d.push({x:re,z:ie,ax:-b*Y,az:B*Y}),e.clearWalk(re,ie,-b*Y,B*Y,I*.5),X?v(re,Se,ie,.39,.23):l.push({x:re,y:Se,z:ie,k:.22,d:0})}if(Y<0)for(let z=Z;z<4;z++)ct();for(let z=0;z<32;z++)ct();for(let z=-le;z<le;z+=1.6){let[X,,re]=oe(z,0,5.65*Y);g(X,re,.88)}for(let z=-6;z<=6;z+=1.6){let[X,,re]=oe((le-.37)*Y,0,z);g(X,re,.79)}}e.ao(T,k,O*.655,8.85,.82,G)}function _(T,k,O){for(let G=0;G<O;G++){let B=T+G*3.45;o("Garage"+G,B,k,0,1,"GarageFar"+G);for(let b of[-1.7,0,1.7])g(B,k+b,1.48);e.ao(B,k,3.13,4.88,.69)}m.push([T+1.7*(O-1),k,1,0,O*1.72,3])}x(-17,91,57,Math.PI/2),x(24,92,54,Math.PI/2),x(-36,33,44),x(51,61.9,36),x(-51,93,48,Math.PI/2),x(-58,157,42),x(47,96,49,Math.PI/2),x(124,108,51),x(110,25,39),x(157,61,45,Math.PI/2),x(103,-34,51),x(145,-49,45,Math.PI/2),x(35,-22,42),x(32,-44,42),x(-35,-19,45,Math.PI/2),x(-93,-27,54,Math.PI/2),x(-92,25,39),x(-35,-65,36),x(74,-123,66),x(199,42,59,Math.PI/2),_(-54,63,8),_(97,63,13),_(-49,10,10),_(11,123,6);function y(T,k,O,G=!1){let B=Math.cos(O),b=Math.sin(O);o(G?"Mercury":"Sodium",T,k,O,1,G?"MercuryFar":"SodiumFar"),v(T+1.95*B,6.955,k+1.95*b,G?-.86:1),g(T,k,.145,"pole"),e.ao(T,k,1.55)}y(5.25,85,Math.PI),y(-5.37,65,0,!0),y(7.47,39,Math.PI),y(-7.68,15,0),y(7.7,-15,Math.PI,!0),y(-7.53,-45,0),y(-6.8,108.8,0);for(let[T,{at:k,len:O,w:G}]of e.paths.entries())for(let B=17;B<O-7;B+=T===0?41:T===1?30:35){let b=ct()>.68?-1:1,{x:oe,z:le,yaw:ee}=k(B,b*(G/2+.75));Math.abs(oe)<10&&le<126&&le>-65||T===1&&oe<8&&le<132||e.read(oe,le)>77||y(oe,le,ee+(b>0?Math.PI:0),ct()<.27)}for(let[T,k,O,G]of[[-6.8,108.8,-5.37,65],[5.25,85,7.47,39],[-5.37,65,-7.68,15]])o("Catenary",T,k,Math.atan2(G-k,O-T),Math.hypot(O-T,G-k)/20);o("Bridge",0,-5);for(let T of[-23,-9,9,23])for(let k of[-4,2.4])g(T,k-5,.94),e.ao(T,k-5,3),Math.abs(T)<10&&v(T*.72,5.4,k-5,.4,.42);function L(T,k,O,G=!0){for(let b of d){let oe=T-b.x,le=k-b.z,ee=b.az,Z=-b.ax;if(oe*oe+le*le>35)continue;let I=oe*b.ax+le*b.az,Y=oe*ee+le*Z;if(I>-.31&&I<4.61&&Math.abs(Y)<1.41){let J=(Y<0?-1:1)*(1.94-Math.abs(Y));T+=ee*J,k+=Z*J}}u.push({x:T,z:k,h:O,evergreen:G});let B=O*(G?.344:.473);ct(),ct(),g(T,k,O*.018,"tree"),e.ao(T,k,B*.89,B*.9,.73)}for(let T of[[8.7,79,11],[-7.5,69,10.5],[-10,59,13],[12.4,68,12],[10,100,14],[-8.23,94.19,12],[15,61,12],[-8,106,11]])L(...T,ct()<.55);for(let T=0;T<11030;T++){let k=ct()*630-315,O=ct()*606-360,G=k>-145&&k<206&&O>-118&&O<163;G&&ct()<.62||e.read(k,O)>5||k>-12&&k<17&&O>61&&O<116||m.some(([B,b,oe,le,ee,Z])=>Math.abs((k-B)*oe+(O-b)*le)<ee+1&&Math.abs((O-b)*oe-(k-B)*le)<Z+1)||p(k,O).some(B=>(k-B.x)**2+(O-B.z)**2<6)||L(k,O,(G?5:7)+ct()*10,ct()>(G?.48:.07))}let C=51526,E=()=>(C=C*16807%2147483647)/2147483647;function D(T,k,O,G){e.read(T,k)>48||d.some(B=>Math.abs((T-B.x)*B.az-(k-B.z)*B.ax)<1.44&&Math.hypot(T-B.x,k-B.z)<4.84)||m.some(([B,b,oe,le,ee,Z])=>Math.abs((T-B)*oe+(k-b)*le)<ee&&Math.abs((k-b)*oe-(T-B)*le)<Z-.38)||p(T,k).some(B=>(T-B.x)**2+(k-B.z)**2<(B.r+.51)**2)||(u.push({x:T,z:k,h:O,shrub:!0,variant:G}),e.ao(T,k,O*1.18,O,.37))}for(let{at:T,w:k,len:O}of e.paths)for(let G=2.2;G<O;G+=6.7+E()*21.3){let B=E()>.5?-1:1,b=1+Math.floor(E()*4.3);for(let oe=0;oe<b;oe++){let le=G+oe*(1.14+.58*E()),ee=T(le,B*(k*.5+1.13+2.22*E()));D(ee.x,ee.z,.68+.61*E(),+(E()<.33))}}for(let[T,k,O,G]of[[-7.03,86,1,0],[-7.38,87.8,.96,1],[-8.35,104,.88,0],[7.41,82,1.13,1],[8.09,88.74,1.08,0],[8.41,90.19,1.2,1],[7.62,95.6,.89,0],[10.9,95.1,1.06,1],[-7.31,73.5,.84,1],[7.36,69.56,.91,0],[-7.32,98.82,.98,1]])D(T,k,O,G);function w(T,k,O,G,B=0,b=0){let oe=!!G,le="Auto"+String(h.length).padStart(2,"0"),ee=new ut(r[le],t);ee.name=le;let Z=[];for(let J of[-1,1])for(let F of[-1.317,1.343]){let z=new ut(r["Wheel"+h.length%3],t);z.name=le+" \u2022 "+(J<0?"L":"R")+(F<0?"F":"R"),z.position.set(J*.756,.311,F),z.scale.x=J,ee.add(z),Z.push(z)}ct(),oe||e.ao(T,k,1.55,3.19,.67,O);let I={x:T,z:k,yaw:O,route:G,d:B,speed:b,mesh:ee,wheels:Z,near:r[le],far:r[le+"Far"],parts:[],vx:0,vz:0,damage:0,free:!1};i.add(ee);function Y(J,F,z,X){let re=Math.cos(I.yaw),Se=Math.sin(I.yaw),ie=Math.max(.001,Math.hypot(J,F)),we=(J*re+F*Se)/ie,V=(-J*Se+F*re)/ie;if(I.free=!0,I.vx+=J,I.vz+=F,I.spin=wt((I.spin||0)+we*ie*X*.28,-4,4),z<.018)return;let Ce=Math.min(.14*z+1.19*z*z,1-I.damage);if(I.damage+=Ce,Ce<=0)return;ee.geometry=I.near;let{position:Me,tint:ve}=I.near.attributes;for(let de=0;de<Me.count;de++){let _e=Me.getX(de),fe=Me.getZ(de),R=Me.getY(de),M=(_e+.9*we)**2+(fe+X+.9*V)**2+1.4*(R-.6)**2,W=Ce*Math.exp(-M*1.2);W<.001||(Me.setXYZ(de,_e+.55*we*W,R+.075*W*Math.sin(11*fe+7*_e),fe+.55*V*W),ve.setXYZ(de,ve.getX(de)*(1-.45*W),ve.getY(de)*(1-.45*W),ve.getZ(de)*(1-.45*W)))}Me.needsUpdate=!0}for(let J of[-1.27,0,1.27])I.parts.push({x:T,z:k,r:.9,kind:"car",offset:J,hit:(F,z,X)=>Y(F,z,X,J)});if(h.push(I),oe)for(let J of[-1,1])n(.6*J,.67,-2.38,1,.42,ee);S(I,0),s.push([le,I.x,I.z,I.yaw,1])}function S(T,k){T.free?(T.x+=T.vx*k,T.z+=T.vz*k,T.yaw+=T.spin*k,T.vx*=Math.exp(-1.43*k),T.vz*=Math.exp(-1.43*k),T.spin*=Math.exp(-1.8*k)):T.route&&(T.d+=k*T.speed,Object.assign(T,T.route.at(T.d,T.speed<0?-2.72:2.35)),T.speed<0&&(T.yaw+=Math.PI),T.vx=Math.abs(T.speed)*Math.sin(T.yaw),T.vz=-Math.abs(T.speed)*Math.cos(T.yaw));let O=T.vx*Math.sin(T.yaw)-T.vz*Math.cos(T.yaw);for(let G of T.wheels)G.rotation.x-=O*k/.323;T.mesh.position.set(T.x,0,T.z),T.mesh.rotation.y=-T.yaw;for(let G of T.parts)Object.assign(G,{x:T.x+Math.sin(T.yaw)*G.offset,z:T.z-Math.cos(T.yaw)*G.offset,vx:T.vx,vz:T.vz})}for(let[T,k,O]of[[-5.4,80,0],[5.58,72,3.19],[-5.2,97,3.09],[5.44,109,0],[-5.4,119,.18],[-28,43,1.57],[-35,43,1.6],[90,57,1.5],[139,53,-1.6],[68,-97,0],[-118,10,3.14],[68,134,-1.5],[98,82,0]])w(T,k,O);w(0,0,0,e.ring,143,-9.1),w(0,0,0,e.ring,280,7.4),w(0,0,0,e.bypass,470,10.7);let U=hf(i,null,g,e);function N(T){for(let k of h)(k.free||k.route)&&S(k,T)}function P(T,k,O){U(T,k);for(let Z of a){let I=(Z.x-T.x)**2+(Z.z-T.z)**2,Y=Z.mesh;Y.visible=I<(119+Z.radius)**2,Z.far&&(Y.geometry=I<(Z.lod*(k.quality===0?.69:k.quality===2?1.26:1))**2?Z.near:Z.far)}let G=1e8,B=null;for(let Z of h){let I=(Z.x-T.x)**2+(Z.z-T.z)**2;Z.mesh.visible=I<16e3;let Y=Z.damage>.001||I<(k.quality===0?23:42)**2;Z.mesh.geometry=Y?Z.near:Z.far;for(let J of Z.wheels)J.visible=Y;Z.route&&I<G&&(G=I,B=Z)}let b=0;for(let Z of d)if(!((Z.x-T.x)**2+(Z.z-T.z)**2>169)&&(O.approaches.value[b++].set(Z.x,Z.z,Z.ax,Z.az),b===4))break;for(;b<4;)O.approaches.value[b++].set(999,999,1,0);h.slice().sort((Z,I)=>(Z.x-T.x)**2+(Z.z-T.z)**2-(I.x-T.x)**2-(I.z-T.z)**2).slice(0,6).forEach((Z,I)=>O.contactCars.value[I].set(Z.x,Z.z,Math.cos(Z.yaw),Math.sin(Z.yaw))),B&&O.rush.value.set(B.x,B.z,Math.sin(B.yaw),-Math.cos(B.yaw)),k.city=T.x>-145&&T.x<206&&T.z>-118&&T.z<163,k.traffic=wt(1-Math.sqrt(G)/48),B&&k.traffic>.08?k.passSide=wt(((B.x-T.x)*Math.cos(T.yaw)+(B.z-T.z)*Math.sin(T.yaw))/Math.max(3,Math.sqrt(G)),-.95,.95):k.passSide=void 0;for(let Z of l)Z.d=((Z.x-T.x)**2+(Z.z-T.z)**2)*(Math.abs(Z.k)<.4?3.3:1);l.sort((Z,I)=>Z.d-I.d);let le=Math.max(1,Math.min(7396,l[12].d)),ee=0;for(let Z=0;Z<12;Z++){let I=l[Z],Y=wt((le-I.d)/(.54*le)),J=k.day?0:I.k*Y*Y*(3-2*Y);if(O.lamps.value[Z].set(I.x,I.y,I.z,J),Z<8){let z=X=>{let re=wt((l[X].d-I.d)/Math.max(5,.32*l[X].d));return re*re*(3-2*re)};O.ranks.value[Z].set(z(3),z(6),z(8))}let F=wt(1-Math.sqrt(I.d)/14)**1.55*Math.abs(J);F>ee&&(ee=F,k.cold=I.k<0,k.lampX=(I.x-T.x)*Math.cos(T.yaw)+(I.z-T.z)*Math.sin(T.yaw),k.lampZ=(I.z-T.z)*Math.cos(T.yaw)-(I.x-T.x)*Math.sin(T.yaw))}k.lamp=ee}return{nearby:p,tick:N,update:P,lamps:l,traffic:h,allTrees:u,instances:s}}var bf=globalThis.__data.bark;var wf=globalThis.__data.branch;var Sf=globalThis.__data.scan;function Tf(){let i=Yr(2048),e=i.getContext("2d");function t(s,a,o,c,l){e.fillStyle=l,e.fillRect(s,a,o,c)}function n(s,a,o,c,l,u){e.strokeStyle=u,e.lineWidth=l,e.beginPath(),e.moveTo(s,a),e.lineTo(o,c),e.stroke()}for(let s=0;s<4;s++){e.save(),e.translate(0,s*384),t(0,0,2048,384,["#706b60","#696762","#6d655d","#7a7771"][s]);for(let a=0;a<5;a++)for(let o=0;o<25;o++){let c=o*82,l=10+a*71;t(c,l,81,70,"rgba(20,20,24,"+ct()*.22+")"),t(c,l,81,1,"#948777"),t(c,l+1,1,69,"#3a3936");let u=o%6===3;u&&(t(c+20,l,41,71,"#484947"),l+=22);let h=u?29:ct()<.7?39:52,f=c+(82-h)*.5,p=l+12,g=ct()<(u?.69:.193),v=.55+ct()*.45;t(f-4,p-3,h+8,45,"#292823"),t(f,p,h,39,"#89857d");let m=g?u?"#ffb147":["#ffd18d","#ffe3ad","#ff9a47","#fcbe71","#cfdde4"][Math.floor(ct()*5)]:["#151923","#222733","#2c333c","#161824"][Math.floor(ct()*4)];if(t(f+2,p+2,h-4,35,m),g){let d=e.createRadialGradient(f+h/2,p+14,0,f+h/2,p+14,63);d.addColorStop(0,"#ffca723b"),d.addColorStop(.44,"#ffab412b"),d.addColorStop(1,"#ff8a2200"),t(f-36,p-36,h+72,104,d),t(f+2,p+2,h-4,35,"rgba(70,30,0,"+(1-v)+")")}for(let d=0;d<7;d++)t(f+2+ct()*(h-5),p+2,1+ct()*4,35,"rgba(25,23,21,"+ct()*.22+")");if(t(f+2,p+2,h-4,ct()*9,"#18171c60"),t(f+2,p+30+ct()*3,ct()*(h-4),5,"#1b161591"),t(f+h*.6,p,2,39,"#554f45"),t(f+2,p+9,h*.6,1.8,"#504b45"),t(f-5,p+40,h+10,4,"#b9b5ab"),o%6===1||o%6===5){t(c+4,l+3,76,65,"#141621b0"),t(c+4,l+41,76,23,["#675448","#51595b","#716f6a"][Math.floor(ct()*3)]);for(let d=0;d<6;d++)t(c+4+d*14.8,l+4,2,38,"#988e7d");t(c+3,l+2,78,4,"#b8b6b3"),t(c+4,l+40,76,2,"#cecec3")}}t(0,361,2048,23,"#454342");for(let a=0;a<2048;a+=9)t(a,0,2,384,"#100c0808");t(0,0,2048,8,"#bebdb6"),e.restore()}for(let s=0;s<6;s++){if(e.save(),e.translate(s*340+170,2045),e.lineCap="round",s<4){n(0,0,0,-490,7,"#372e2a");for(let a=0;a<62;a++){let o=a/62,c=-77-o*417,l=(1-o)**.77*150+2;for(let u of[-1,1]){let h=l*(.35+.65*ct()),f=.1+ct()*.55,p=v=>c+h*(v*f+.16*Math.sin(v*3));n(0,c,u*h,p(1),4,"#191e1e");let g=95+Math.floor(ct()*80);for(let v=0;v<45;v++){let m=ct(),d=u*m*h,x=p(m),_=(.3+ct())*(1-m*.6)*(l*.17+6);n(d,x,d+u*_*.66,x+_,_*.5+2,"#1b2423"),n(d,x+2,d+u*_*.54,x-_*.25,3+ct()*5,"#384040"),ct()>.23&&n(d,x-2,d+u*_*.42,x-4-ct()*4,1+ct()*4,"rgb("+g+","+(g+3)+","+(g+7)+")")}}}}else{let a=function(o,c,l,u,h,f){for(let p=0;p<4;p++){let g=o+Math.sin(u)*l*.24,v=c-Math.cos(u)*l*.24;n(o,c,g,v,h,"#443e3c"),h>1.3&&n(o-1,c-1,g-1,v-1,h*.35,"#a69e96"),o=g,c=v,u+=ct()*.39-.195,h*=.94,f>0&&p>0&&a(o,c,l*(.48+ct()*.24),u+(ct()>.5?1:-1)*(.2+ct()*.86),h*.5,f-1)}};n(0,0,0,-109,10,"#423535");for(let o=-2;o<=2;o++)a(0,-92,155+ct()*40,o*.26,6,5)}e.restore()}let r=$a(i);return r.flipY=!1,r.anisotropy=4,r}function Af(){let i=Yr(512),e=i.getContext("2d"),t=e.createImageData(512,512);for(let r=0;r<t.data.length;r+=4)t.data[r]=ct()*255,t.data[r+1]=ct()*255,t.data[r+2]=ct()*255,t.data[r+3]=255;e.putImageData(t,0,0);let n=$a(i);return n.anisotropy=4,n}async function Ef(i){let e={};await Promise.all([ja(),...Object.entries({...Sf,...bf,branch:wf}).map(async([u,h])=>{let f=new Image;f.src=h,await f.decode();let p=new Kt(f);p.wrapS=p.wrapT=Xt,p.anisotropy=6,p.needsUpdate=!0,e[u]={value:p}})]);let t={solar:{value:tr},dayMode:{value:0},sunMap:{value:0},sunProject:{value:new Mt},brightness:{value:1},approaches:{value:Array.from({length:4},()=>new _t)},contactCars:{value:Array.from({length:6},()=>new _t)},ranks:{value:Array.from({length:8},()=>new $)},...e,...xf(),wetImage:{value:null},wetProject:{value:new Mt},wetActive:{value:0},shadowDepth:{value:null},shadowTransform:{value:new Mt},shadowsOn:{value:0},road:{value:i.map},salt:{value:Af()},book:{value:Tf()},lamps:{value:Array.from({length:12},()=>new _t)},pose:{value:new _t},beam:{value:new _t},tail:{value:new tt},rush:{value:new _t},sky:{value:new $(.112,.137,.167)},time:{value:0}},n=Ka+`
 uniform sampler2D road,salt,book;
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
   vec3 zenith=vec3(.243,.475,.741);
   vec3 horizon=mix(vec3(.823,.882,.931),vec3(.908,.872,.815),scatter);
   vec3 blue=mix(horizon,zenith,pow(smoothstep(0.,.8,v),.63));
   vec3 layer=mix(vec3(.62,.694,.776),vec3(.982,.971,.947),.73*scatter+.49*cloud);
   layer+=.065*streak+.12*(cloud-.5);
   vec3 c=mix(blue,layer,mass*.867*smoothstep(.01,.19,v));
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
   float mistDay=1.-exp(-d*(.00144+.000032*d));
   vec3 airColor=vec3(.801,.851,.903);
   if(d>56.)airColor=mix(airColor,night(ray),smoothstep(56.,114.,d));
   return cameraGrade(mix(rgb,airColor,mix(mistDay,1.,smoothstep(105.,121.,d))));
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
 `+af+`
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
 `,r=`
 vec3 film(vec3 rgb){
   rgb=max(rgb,0.);
   return min(rgb,vec3(.59))+.424*(1.-exp(-max(rgb-.59,vec3(0.))*2.30));
 }
 `,s=`
 uniform sampler2D packedSnow;
 float compression(vec4 s){return s.g*.08-s.r*.19;}
 float weightAt(vec2 pos){return 1.-smoothstep(21.,28.,distance(pos,pose.xy));}
 `,a=new St({uniforms:t,defines:{GROUND:1},vertexShader:n+s+`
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
 }`,fragmentShader:n+r+s+`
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
   vec3 light=vec3(.587,.679,.801)*(.87+.13*N.y)+vec3(1.,.858,.648)*direct*.988;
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
 }`}),o=new St({uniforms:t,side:Vt,vertexShader:`
 attribute vec3 tint;attribute float mode;
 varying vec3 p,col,worldNormal,local;varying float bodyIndex;varying vec2 tc; varying float kind;
 void main(){
 vec4 v=vec4(position,1.);
 worldNormal=(normalMatrix*normal)*mat3(viewMatrix);
 #ifdef USE_INSTANCING
 v=instanceMatrix*v;
 #endif
 p=(modelMatrix*v).xyz;col=tint;tc=uv;local=position;
 bodyIndex=floor(mode/16.)-1.;kind=mod(mode,16.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:n+r+`
 varying vec3 p,col,worldNormal,local;varying float bodyIndex;varying vec2 tc;varying float kind;
 `+yf+`
 void main(){
  vec3 base=col;vec3 emissive=vec3(0.);
  if(kind>.5&&kind<2.5){vec4 t=texture2D(book,tc);if(t.a<.39)discard;base*=t.rgb;if(kind<1.5)emissive=t.rgb*smoothstep(.58,.865,t.r+.11*(t.r-t.b));}
  if(kind>2.5&&kind<3.5)emissive=col;
  vec3 E=normalize(cameraPosition-p);
  vec3 N=normalize(worldNormal);
  if(dot(N,E)<0.)N=-N;
  `+_f+`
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
   ill=vec3(.770,.848,.956)*bounce+vec3(1.,.865,.66)*.647*side+H*.55;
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
 }`}),c=new St({uniforms:t,side:Vt,vertexShader:`
 attribute float bark;varying vec2 leaf;varying vec3 p,col,N;varying float type;
 attribute vec3 color;
 void main(){
  vec4 m=instanceMatrix*vec4(position,1.);
  p=m.xyz;col=color;type=bark;leaf=uv;
  N=normalize(mat3(instanceMatrix)*normal);
  gl_Position=projectionMatrix*viewMatrix*m;
 }`,fragmentShader:n+r+`
 varying vec3 p,col,N;varying float type;
 varying vec2 leaf;uniform sampler2D branch;uniform sampler2D pine_bark_Diffuse,pine_bark_nor_gl,snow_02_Diffuse,birch,birch_nor;
 void main(){
  vec3 E=normalize(cameraPosition-p);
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
 }`}),l=new St({uniforms:t,side:en,depthWrite:!1,vertexShader:`varying vec3 d;
 void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:n+`
 varying vec3 d;void main(){
 vec3 ray=normalize(d);
 gl_FragColor=vec4(cameraGrade(night(ray)+mist(ray,176.)),1.);
 }`});return{u:t,ground:a,prop:o,trees:c,sky:l}}function C1(i,e){let t=new Et,n=[];for(let c=0;c<9800;c++)n.push(ct(),ct(),ct());t.setAttribute("position",new Lt(n,3)),e.pixels={value:820},e.exposureHeight={value:820},e.velocity={value:new $};let r=new St({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:`
 uniform float time,exposureHeight,dayMode;uniform vec4 pose,beam,lamps[12];uniform vec3 velocity;
 varying vec3 tint;varying float size,extent;varying vec2 streak;
 void main(){
   float t=time*(.63+.42*position.x);float range=position.y<.255?15.:52.;
   vec3 p=position*vec3(range,14.,range)+vec3(sin(t*.86+position.z*62.)*.44+.5*t,-t*1.65,cos(t+position.y*150.)*.46);
   p=mod(p-vec3(cameraPosition.x,0.,cameraPosition.z),vec3(range,14.,range))-vec3(range*.5,0.,range*.5)+vec3(cameraPosition.x,0.,cameraPosition.z);
   vec4 v=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;
   float d=length(v.xyz);
   if(abs(p.x)<31.&&abs(p.z+5.)<6.35&&p.y<6.15)p.y=-1.;
   if(p.y<0.)gl_Position.w=-1.;
   vec2 q=p.xz-pose.xy;
   float z=dot(q,vec2(pose.w,-pose.z));
   float f=smoothstep(.3,2.,z)*(1.-smoothstep(.01,.3,p.y/max(.1,z)))*(1.-smoothstep(.2,.82,abs(dot(q,pose.zw))/max(.1,z)));
   tint=vec3(.28,.32,.37)+f*.58*(beam.x+beam.y)*vec3(1.,.91,.78);
   for(int i=0;i<8;i++){
    vec4 l=lamps[i];vec3 dist=l.xyz-p;
    tint+=(l.w<0.?vec3(.7,.86,1.):vec3(1.,.74,.45))*abs(l.w)*max(0.,1.-dot(dist,dist)/128.)*.72;
   }
   // Integrate only the flakes over a short exposure. The camera's actual
   // projection makes flakes expand at the sides and stay small at the focus.
   float px=.5*exposureHeight*projectionMatrix[1][1];
   float zEye=max(.6,-v.z);
   vec3 wind=vec3(.3784*cos(t*.86+position.z*62.)+.5,-1.65,-.46*sin(t+position.y*150.))*(.63+.42*position.x);
   vec3 vel=mat3(viewMatrix)*(wind-velocity);
   vec2 ds=(vel.xy+v.xy*vel.z/zEye)*vec2(1.,-1.)*px/zEye;
   vec2 motion=ds*(.0046+.0038*position.x);
   float cap=clamp(.016*exposureHeight,5.,27.);
   streak=motion*min(1.,cap/max(.001,length(motion)));
   float angle=position.z*.035+.008;
   size=clamp(angle*px/max(1.,d),1.16,clamp(.013*exposureHeight,4.,18.));
   extent=size*1.1+max(abs(streak.x),abs(streak.y))+.72;
   float visible=smoothstep(.71,1.39,d)*(1.-smoothstep(range*.38,range*.54,d));
   if(dayMode>.5)tint=vec3(.926,.954,.985);
   tint*=visible;
   gl_PointSize=visible>.001?extent:0.;
   if(visible<=.001)gl_Position.w=-1.;
 }`,fragmentShader:`
 varying vec3 tint;varying float size,extent;varying vec2 streak;
 void main(){
  vec2 local=(gl_PointCoord-.5)*extent;
  float c=clamp(dot(local,streak)/max(.006,dot(streak,streak)),-.5,.5);
  float r=length((local-streak*c)*vec2(2.19,1.97))/size;
  float energy=size/(size+length(streak)*.72);
  float a=(1.-smoothstep(.0,1.,r))*(.97-size*.02)*mix(.56,1.,1.-abs(c)*2.)*sqrt(energy);
  gl_FragColor=vec4(tint,a);
 }
 `}),s=new Or(t,r);s.frustumCulled=!1,s.renderOrder=5,i.add(s);let a=new tt;s.onBeforeRender=c=>{let l=c.getRenderTarget();e.exposureHeight.value=l?l.height:c.getDrawingBufferSize(a).y};let o=rf(i,e);return(c,l,u)=>{s.geometry.setDrawRange(0,u.quality==0?3860:9800);let h=Math.cos(l.yaw),f=Math.sin(l.yaw);e.velocity.value.set(l.lateral*h+l.speed*f,0,l.lateral*f-l.speed*h),o(c,l,u)}}async function Cf(){let i=Ju(),e=new Fn,t=ef(),n=await Ef(t),r=n.u;await i;let s=new ut(new Pa(157,28,12),n.sky);s.renderOrder=100,e.add(s);let a=cf(e,r,t);a.terrain(n.ground);let o=[],c=new In(1,1),l={};function u(N,P,T,k,O,G=e){let B=[k,O].join(),b=l[B]??=new St({uniforms:{k:{value:k},rad:{value:O},dayMode:r.dayMode},transparent:!0,depthWrite:!1,blending:Rr,vertexShader:`
    varying vec2 tc;uniform float rad;varying float dist;
    void main(){
      vec4 pos=modelViewMatrix*vec4(0.,0.,0.,1.);dist=length(pos.xyz);
      pos.z+=min(.32,.04*dist);pos.xy+=position.xy*rad*(12.+dist*.079);
      gl_Position=projectionMatrix*pos;tc=uv-.5;
    }`,fragmentShader:`
    varying vec2 tc;varying float dist;uniform float k,rad,dayMode;
    void main(){
     float r=length(tc);
     float w=exp(-r*6.)*.097+exp(-r*22.)*.365+exp(-r*122.)*1.47;
     w+=exp(-abs(tc.y)*380.-abs(tc.x)*8.)*.097;
     w+=exp(-abs(tc.x*.43+tc.y)*290.-abs(tc.x)*27.)*.062;
     float y=max(0.,-tc.y);
     float cone=exp(-pow(abs(tc.x)/(.019+.341*y),2.1))*smoothstep(.0,.072,y);
     float spill=exp(-pow(abs(tc.x)/(.073+.285*y),1.3))*smoothstep(.0,.135,y);
     w=(w+cone*.153+spill*.041)*(1.-smoothstep(.268,.51,r));
     vec3 c=k<0.?vec3(.54,.764,1.):vec3(1.,.613,.252);
     gl_FragColor=vec4(c,w*(1.-dayMode*.93)*(1.-smoothstep(33.,123.,dist))*(rad<.3?.8:1.));
    }`}),oe=new ut(c,b);oe.position.set(N,P,T),oe.frustumCulled=!1,oe.renderOrder=3,G.add(oe),G===e&&o.push(oe)}let h=await Mf(e,t,n.prop,u),f=C1(e,r),p=ju(e,h.allTrees||[],n.trees),g=new Bt(53,2,.38,62),v=new Zt(1024,512,{depthTexture:new Yn(1024,512)}),m=new Ms({colorWrite:!1,side:Vt}),d=new St({uniforms:{branch:r.branch},side:Vt,colorWrite:!1,vertexShader:`attribute float bark;varying vec3 cutout;
  void main(){
   cutout=vec3(uv,bark);
   gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
  }`,fragmentShader:`varying vec3 cutout;uniform sampler2D branch;
  void main(){
   if(cutout.z>15.5&&texture2D(branch,cutout.xy).a<.39)discard;
   gl_FragColor=vec4(1.);
  }`});e.traverse(N=>{N.material===n.trees?N.layers.enable(3):(N.material===n.prop||N.userData.fixture)&&N.layers.enable(1)}),g.layers.set(1);let x=sf(e,r,h,p,m,d),_=null;function y(N,P,T,k){if(x(N,T,k),r.shadowsOn.value=+(T.light>0&&T.quality>0),!r.shadowsOn.value){_=null;return}let O=_;O&&Math.hypot(O.x-P.x,O.z-P.z)<.008&&Math.abs(O.yaw-P.yaw)<36e-5&&Math.abs(O.pitch-P.pitch)<38e-5&&T.time-O.time<.36&&!h.traffic.some(B=>(B.route||B.free)&&Math.hypot(P.x-B.x,P.z-B.z)<64&&Math.hypot(B.vx,B.vz)>.018)||(_={x:P.x,z:P.z,yaw:P.yaw,pitch:P.pitch,time:T.time},g.position.set(P.x+Math.sin(P.yaw)*1.68,.662,P.z-Math.cos(P.yaw)*1.68),g.rotation.set(-.086+P.pitch,-P.yaw,0,"YXZ"),g.updateMatrixWorld(),p.draw(g,!0,0),e.overrideMaterial=m,r.shadowDepth.value=null,N.setRenderTarget(v),N.clear(),N.render(e,g),g.layers.set(3),e.overrideMaterial=d,N.render(e,g),N.setRenderTarget(null),g.layers.set(1),e.overrideMaterial=null,r.shadowDepth.value=v.depthTexture,r.shadowTransform.value.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse))}function L(N,P,T){r.dayMode.value=T.day?1:0,r.brightness.value=T.brightness??1,h.update(P,T,r),p.gather(P);for(let k of o)k.visible=!T.day&&(k.position.x-P.x)**2+(k.position.z-P.z)**2<11e3;a.gather(P,T.quality),s.position.set(P.x,0,P.z),r.time.value=T.time,r.pixels.value=innerHeight,r.pose.value.set(P.x,P.z,Math.cos(P.yaw),Math.sin(P.yaw)),r.beam.value.set(T.light?P.leftLight:0,T.light?P.rightLight:0,T.light===2?1:0,P.pitch),r.tail.value.set(P.brake+(T.light?.14:0),P.gear<0?1:0),f(N,P,T)}let C=new Bt,E=new Zt(576,344);e.traverse(N=>{(N.material===n.prop||N.material===n.trees||N.userData.fixture||N.renderOrder===3||N===s)&&N.layers.enable(2)});let D=new $,w=new $;function S(N,P,T,k,O){let G=T.z<-188||T.x>110&&T.z>0,B=Math.abs(T.x)<78&&T.z>-85&&T.z<88,b=T.x>37&&T.x<207&&T.z>-17&&T.z<105;if(k.quality===0||!(G||B||b)){r.wetActive.value=0;return}C.copy(P,!1),C.layers.set(2),C.position.y=-P.position.y,P.getWorldDirection(D),D.y=-D.y,w.set(0,1,0).applyQuaternion(P.quaternion),w.y*=-1,C.up.copy(w),C.lookAt(D.add(C.position)),C.updateMatrixWorld(),r.wetProject.value.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),p.draw(C,!0,0),N.setRenderTarget(E),N.clear(),r.wetActive.value=0,r.wetImage.value=null,N.render(e,C),N.setRenderTarget(null),r.wetImage.value=E.texture,r.wetActive.value=1}function U(N,P,T){p.draw(N,P,T),a.draw(N,P,T)}return{scene:e,road:t,town:h,update:L,shadows:y,reflect:S,draw:U,pack:a,u:r}}var $r=globalThis.__data.cabin;var Us=globalThis.__data.hands;function If(i){let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return $n(t)}function Rc(i,e){let t=new kn(i,e,e,bn);return t.wrapS=t.wrapT=Xt,t.anisotropy=3,t.generateMipmaps=!0,t.minFilter=Nn,t.magFilter=Wt,t.needsUpdate=!0,t}function Rf([i,e]){let t=If(e),n=new Uint8Array(t.length),r=new Uint8Array(t.length),s=new Uint8Array(t.length);for(let a=0;a<t.length;a+=4){n[a]=n[a+1]=n[a+2]=t[a],s[a]=s[a+1]=s[a+2]=t[a+1];let o=(r[a]=t[a+2])/127.5-1,c=(r[a+1]=t[a+3])/127.5-1;r[a+2]=Math.round(127.5*(1+Math.sqrt(Math.max(0,1-o*o-c*c)))),n[a+3]=r[a+3]=s[a+3]=255}return{map:Rc(n,i),normalMap:Rc(r,i),roughnessMap:Rc(s,i)}}function R1({n:i,data:e,pose:t}){let n=If(e),r=new DataView(n.buffer,n.byteOffset,n.byteLength),s=0;function a(c,l,u=!1){let h=new Float32Array(i*c);for(let f=0;f<h.length;f++)l===127?h[f]=r.getInt8(s++)/127:(h[f]=(u?r.getUint16(s,!0):r.getInt16(s,!0))/l,s+=2);return new ft(h,c)}let o=new Et;if(o.setAttribute("position",a(3,64e3)),o.setAttribute("normal",a(3,127)),t){o.morphAttributes.position=[],o.morphAttributes.normal=[];for(let c=0;c<t;c++)o.morphAttributes.position.push(a(3,64e3)),o.morphAttributes.normal.push(a(3,127))}return o.setAttribute("uv",a(2,4e3)),o.setAttribute("color",a(3,1023,!0)),o.setIndex(new ft(new Uint16Array(n.buffer.slice(n.byteOffset+s,n.byteOffset+n.length)),1)),o}async function Pf(i,e={value:new $},t){let n=[new On({...Rf(Us.maps[0]),vertexColors:!0,roughness:.93,normalScale:new tt(.74,.74)}),new On({...Rf(Us.maps[1]),vertexColors:!0,roughness:1,normalScale:new tt(.57,.57)}),new On({vertexColors:!0,roughness:.71}),new On({vertexColors:!0,roughness:.37,metalness:.67})],r={value:0};n[0].userData.finish=r;for(let c of n){let l=c===n[0],u=c===n[1];c.customProgramCacheKey=()=>l?"leather-hand":u?"weave-sleeve":"glove-trim",c.onBeforeCompile=h=>{if(l||u){h.uniforms.fibre={value:l?t.pores:t.weave},h.uniforms.fabric={value:l?t.hide:t.weave};let f=l?"vec2 pore=texture2D(fibre, vNormalMapUv*.49).rg*2.-vec2(.948,.993);mapN.xy=mapN.xy*normalScale*.73+1.62*pore;":"vec2 pore=texture2D(fibre, vNormalMapUv*.69).rg*2.-1.;mapN.xy=mapN.xy*normalScale*.66+1.12*pore;",p=dt.normal_fragment_maps.replace("mapN.xy *= normalScale;",f);h.fragmentShader=`uniform sampler2D fibre,fabric;
`+h.fragmentShader.replace("#include <normal_fragment_maps>",p),l&&(h.uniforms.finish=r,h.fragmentShader=`uniform float finish;
`+h.fragmentShader.replace("#include <map_fragment>",dt.map_fragment+`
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
        `),h.fragmentShader=h.fragmentShader.replace("#include <opaque_fragment>",`
          if(finish>1.5)outgoingLight+=diffuseColor.rgb*.376*pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.);
          #include <opaque_fragment>`))}h.uniforms.portal=e,h.vertexShader=`varying vec3 vCloth;
`+h.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vCloth=(modelMatrix*vec4(transformed,1.)).xyz;`),h.fragmentShader=`uniform vec3 portal;varying vec3 vCloth;
`+h.fragmentShader.replace("#include <opaque_fragment>",`
        float gap=vCloth.z-(portal.y+1.8)*.12+vCloth.x*portal.x*.071;
        float band=exp(-gap*gap*39.)*smoothstep(-9.,-6.,portal.y);
        float under=1.-smoothstep(-.55,-.18,vCloth.y-.17*abs(vCloth.x-.34));
        float edge=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
        outgoingLight+=vec3(.0024,.0026,.0032)*edge;
        outgoingLight*=mix(1.,.784+band*1.84,portal.z)*(1.-.46*under);
        #include <opaque_fragment>`)}}let s=Us.meshes.map(R1),a=c=>c<=0?0:c>=1?1:c*c*(3-2*c),o=[];for(let c of[-1,1]){let l=new qt,u=new qt,h=[];l.scale.x=u.scale.x=c,i.add(l,u),Us.meshes.forEach(({name:p,mat:g,arm:v,pose:m},d)=>{let x=new ut(s[d],n[g]);x.name=p,x.castShadow=x.receiveShadow=!0,(v?u:l).add(x),m&&h.push(x)});let f=(p,g,v,{release:m=0,shifting:d=0,radio:x=0})=>{let _=c===1?Math.max(d,x):0,y=c===1?a((x-.26)/.57):0,L=Math.max(a(m*1.72)*.812,a(_/.142)*(1-a((_-.55)/.4))*.93),C=Math.sin(Math.PI*Math.min(1,Math.pow(L/.634,.72)));for(let E of h)E.morphTargetInfluences[0]=L*(1-y),E.morphTargetInfluences[1]=y,E.morphTargetInfluences[2]=C*(1-y)};o.push({hand:l,sleeve:u,d:c,offset:0,grip:0,theta:0,update:f})}return o.materials=n,o}var{sin:jn,cos:Qa,PI:Dc,abs:ki,min:Yt,max:an}=Math,Ic=Dc/180,eo=(...i)=>new $(...i);function Jr(i,e){let t=document.createElement("canvas");t.width=i,t.height=e;let n=new sn(t);return n.colorSpace=nn,n.anisotropy=4,n}function Cn(i,e,t,n,r,s="#ff8236",a="500",o="Arial"){i.fillStyle=s,i.font=a+" "+r+"px "+o,i.textAlign="center",i.textBaseline="middle",i.fillText(e,t,n)}var Lc=["BracketLeft","KeyK","BracketRight","KeyL","Minus","Equal"];function I1(i){let e=i.image.getContext("2d"),t="Menlo, Courier New, monospace",n=118,r=493,s="",a=0,o="",c=0,l=0;return(u,h)=>{let f=!!u.ym,p=!f&&u.playing,g=String(u.track||""),v=g.match(/^(\d+)\s+/),m=Number.isInteger(u.trackIndex)?u.trackIndex+1:Number(v?.[1]||1),d=f?"--":String(m).padStart(2,"0"),x=f?"\u042F\u041D\u0414\u0415\u041A\u0421 \u041C\u0423\u0417\u042B\u041A\u0410":String(u.trackTitle||g.slice(v?.[0].length||0)||"\u041D\u041E\u0427\u041D\u041E\u0419 \u042D\u0424\u0418\u0420").trim().toUpperCase(),_=f?"AUX":(u.radioFx??.67)>0?"FM":"\u0427\u0418\u0421\u0422\u041E",y=f?"\u042F\u041D\u0414\u0415\u041A\u0421":p?"PLAY":"\u041F\u0410\u0423\u0417\u0410",L=d+" "+x;if(s!==L||u.time<a){a=u.time,s=L,e.font="bold 59px "+t;let P=e.measureText(x).width;l=P<=r*1.17?Yt(59,Math.floor(59*r/an(1,P))):57,e.font="bold "+l+"px "+t,c=e.measureText(x).width}let C=0,E=85;if(c>r){let P=c-r,T=3.35+(c+E)/94,k=(u.time-a)%T;C=Math.floor(an(0,Yt(P,(k-2.05)*94))+an(0,(k-3.35)*94-P))}let D=Math.round(100*u.volume),w=p?Math.floor(u.time*9):0,S=!f&&u.trackDuration>0?Math.round(r*Yt(1,an(0,u.trackTime/u.trackDuration||0))):0,U=[L,_,y,C,D,h,w,S].join("|");if(o===U)return;o=U,e.fillStyle="#0d0805",e.fillRect(0,0,744,146),e.shadowColor="#ff4c0e",e.shadowBlur=5,e.save(),e.transform(1,0,-.25,1,7,0),Cn(e,"Pioneer",94,28,34,"#f68b4b","900"),e.restore(),Cn(e,_,258,28,32,"#ffb461","bold",t),Cn(e,y,426,28,31,"#ff8640","bold",t),Cn(e,f?"MUSIC":"VOL "+String(D).padStart(2,"0"),632,28,30,h?"#ffd090":"#fb8a40","bold",t),e.shadowBlur=0,e.fillStyle="#693618",e.fillRect(20,49,704,2),e.fillRect(99,64,2,57),e.shadowBlur=6,Cn(e,d,54,93,Yt(58,126/d.length),"#ffa657","bold",t),e.save(),e.beginPath(),e.rect(n,53,r,77),e.clip();let N=c>r?n+c/2-C:n+r/2;Cn(e,x,N,93,l,"#ff9b48","bold",t),c>r&&C>c+E-r&&Cn(e,x,N+c+E,93,l,"#ff9b48","bold",t),e.restore(),e.shadowBlur=0,f||(e.fillStyle="#492510",e.fillRect(n,130,r,3),e.fillStyle="#ed7433",e.fillRect(n,130,S,3));for(let P=0;P<6;P++){let T=h?D*.42-P*7:p?2.5+1.6*jn(w*1.19+P)+2.4*ki(jn(P*3.5-w*.79)):1;for(let k=0;k<7;k++)e.fillStyle=k<T?k>4?"#ffb757":"#f58030":"#37200e",e.fillRect(634+15*P,124-10*k,12,7)}i.needsUpdate=!0}}var Pc;function Df(){return Uc()}function Uc(){if(!Pc){let i=new ji;Pc=Promise.all(Object.entries(mf).map(async([e,t])=>{let n=await i.loadAsync(t);return n.wrapS=n.wrapT=Xt,n.anisotropy=6,n.repeat.setScalar(e==="wood"||e==="veins"?.29:e==="weave"?.69:.39),n.name="\u0421\u0430\u043B\u043E\u043D \xB7 "+e,[e,n]})).then(Object.fromEntries)}return Pc}function P1(i,e){i.onBeforeCompile=t=>{t.uniforms.portal=e,t.vertexShader=`varying vec3 vInside;
`+t.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vInside=(modelMatrix*vec4(transformed,1.)).xyz;`),t.fragmentShader=`uniform vec3 portal;varying vec3 vInside;
`+t.fragmentShader.replace("#include <opaque_fragment>",`
    float distanceZ=vInside.z-(portal.y+1.8)*.12+vInside.x*portal.x*.071;
    float wash=exp(-distanceZ*distanceZ*39.)*smoothstep(-9.,-6.,portal.y);
    float shadow=1.-smoothstep(-.59,-.185,vInside.y-.15*abs(vInside.x-.31));
    float rim=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),4.);
    outgoingLight+=vec3(.0011,.0013,.0017)*rim;
    outgoingLight*=mix(1.,.861+wash*1.46,portal.z)*(1.-.59*shadow);
    #include <opaque_fragment>`)}}async function D1(i,e){let t=await Uc(),n={},r=new ji,s={mileage:Jr(456,120),trip:Jr(456,78),lcdMat:Jr(744,146),clockMat:Jr(420,184),readout:Jr(640,54)},a=async o=>{let c=await r.loadAsync("data:image/png;base64,"+o);return c.colorSpace=nn,c.anisotropy=4,c};return await Promise.all(Object.entries($r.materials).map(async([o,c])=>{let l={color:c.color,opacity:c.alpha,transparent:c.alpha<1||o==="Frost"||o==="Sheen",side:c.side};if(l.transparent&&(l.depthWrite=!1),c.png&&(l.map=await a(c.png)),c.mask&&(l.alphaMap=await a(c.mask),l.alphaTest=.5),o.startsWith("reflection_")&&(l.map=i[o.slice(11)]),s[o]&&(l.map=s[o]),!c.lit){n[o]=new yn({...l,toneMapped:!1});return}l.roughness=c.rough??.5,l.metalness=c.metal??0,l.envMapIntensity=.32;let u={denim:1.55,matte:.62,plastic:.76,leather:1.25,card:.93,saddle:1.15,carpet:2.08,seat:1.62,pad:1.32,rim:1.16,dark:.54}[o],h=o==="denim"||o==="carpet";u&&(l.normalMap=h?t.weave:t.pores,l.normalScale=new tt(u*1.15,u*1.15),h||(l.map=t.hide,l.roughnessMap=t.rough,l.color=new st(c.color).multiply(new st(1.61,1.63,1.81)),l.roughness*=o==="rim"?1.32:o==="leather"?1.34:1.57)),o==="wood"&&(l.map=t.wood,l.normalMap=t.veins,l.color=new st(.108,.047,.022),l.normalScale=new tt(.64,.64),l.roughness=.254,l.envMapIntensity=.58,l.roughnessMap=t.rough),(o==="green"||o==="firEdge"||o==="firInk")&&(l.normalMap=t.weave,l.normalScale=new tt(1.79,1.79),l.emissive=o==="green"?1537:463883,l.envMapIntensity=.15),(o==="Enamel"||o==="ShiftPattern")&&(l.emissiveMap=l.map,l.emissive=2171169),(o==="rim"||o==="chrome"||o==="edge")&&(l.envMapIntensity=.46);let f=new On(l);if(l.transparent||P1(f,e),u&&!h){let p=f.onBeforeCompile;f.customProgramCacheKey=()=>"grain-pbr",f.onBeforeCompile=g=>{p(g);let v=dt.normal_fragment_maps.replace("mapN.xy *= normalScale;","mapN.xy=(mapN.xy+vec2(.052,.007))*normalScale;");g.fragmentShader=g.fragmentShader.replace("#include <normal_fragment_maps>",v).replace("#include <roughnessmap_fragment>",dt.roughnessmap_fragment.replace("roughnessFactor *= texelRoughness.g;","roughnessFactor *= clamp(.617+(texelRoughness.g-.617)*2.4,.39,.85);")).replace("#include <map_fragment>",dt.map_fragment.replace("diffuseColor *= sampledDiffuseColor;","diffuseColor.rgb *= max(vec3(.22),sampledDiffuseColor.rgb*1.61-vec3(.351,.344,.299));"))}}n[o]=f})),n}function L1(i,e){let t=atob($r.data),n=new Uint8Array(t.length);for(let m=0;m<t.length;m++)n[m]=t.charCodeAt(m);let r=$n(n),s=r.buffer,a=r.byteOffset;function o(m,d){a&1&&a++;let x=new m(s,a,d);return a+=x.byteLength,x}let c={},l=[];function u(m,d,x){new Mt().fromArray(x).decompose(m.position,m.quaternion,m.scale),d.add(m)}for(let[m,d]of Object.entries($r.nodes)){let x=new qt;x.name=m,c[m]=x,u(x,c[d.parent]||i,d.m)}for(let[m,d,x,_,y,L,C,E,D,w]of $r.meshes){let S=new Et,U=o(Uint16Array,x*3),N=new Float32Array(x*3);for(let O=0;O<U.length;O+=3)N[O]=U[O]/65535*E+y,N[O+1]=U[O+1]/65535*D+L,N[O+2]=U[O+2]/65535*w+C;S.setAttribute("position",new ft(N,3)),S.setAttribute("normal",new ft(o(Int8Array,x*3),3,!0));let P=o(Int16Array,x*2),T=new Float32Array(x*2);for(let O=0;O<T.length;O++)T[O]=P[O]/4096;S.setAttribute("uv",new ft(T,2)),S.setIndex(new ft(o(Uint16Array,_),1));let k=new ut(S,e[d]);k.material.isMeshStandardMaterial&&!k.material.transparent&&(k.castShadow=!0,k.receiveShadow=!0),k.name=m+" \u2022 "+d,c[m].add(k)}for(let m of $r.targets){let d=m.node==="consoleFace"&&m.code==="KeyK"&&m.size[0]>.1,x=m.node==="consoleFace"&&Lc.includes(m.code)&&m.size[0]<.03,_=d?[.143,.033,.001]:x?[.0233,.0175,.001]:m.size,y=new ut(new Ui(..._),e.black);y.visible=!1,y.userData.code=d?"KeyO":m.code,u(y,c[m.node],m.m),x&&(y.position.z=.021),l.push(y)}let h=new ut(new Ui(.074,.086,.024),e.black);h.userData.code="Digit5",h.position.y=-.102,h.visible=!1,c.branch.add(h),l.push(h);let f=[],p=[],g=c.stalks1.children.filter(m=>m.visible&&m.isMesh);function v(m){f.length=0,m.intersectObjects(l,!1,f);let d=f[0]?.object;if(d===h&&!c.branch.visible)return null;if(d?.parent===c.stalks1){let x=f.find(_=>_.object.parent===c.consoleFace&&(_.object.userData.code==="KeyO"||Lc.includes(_.object.userData.code)));if(x&&(p.length=0,m.intersectObjects(g,!1,p),!p.length||p[0].distance>x.distance))return x.object.userData.code}return d?.userData.code??null}return{nodes:c,pick:v}}async function Lf(i,e){let t={value:new $},n=await D1(e,t),{nodes:r,pick:s}=L1(i,n),{sideGlass:a,branch:o,spd:c,tach:l,temp:u,left:h,right:f,bright:p,controls:g,volume:v,fogKey:m,haz:d,shifter:x,ignition:_,rack:y,wheel:L}=r,{brakeStrip:C,dial:E,rimMat:D,needleMat:w,amber:S,defog:U,hazard:N}=n,P=n.readout.map,T=n.lcdMat.map,k=n.clockMat.map,O=I1(T),G=(Qe,xe)=>Array.from({length:xe},(Te,ot)=>r[Qe+ot]),B=G("warn",4),b=G("win",4),oe=G("stalks",2),le=G("rockers",2),ee=G("fans",3),Z=G("littleKeys",6),I=.172,Y=Jr(256,256),J=new ut(new Ia(.0218,48),new yn({map:Y}));J.position.set(0,-.005,.0355),L.add(J);let F=-1;function z(Qe){if(F===Qe)return;F=Qe,J.visible=!!Qe;let xe=Y.image.getContext("2d");if(xe.fillStyle="#14171a",xe.fillRect(0,0,256,256),xe.strokeStyle="#cdd4db",xe.lineWidth=8,Qe===2){xe.beginPath(),xe.arc(128,128,105,0,Math.PI*2),xe.stroke();for(let Te=0;Te<3;Te++){let ot=2*Math.PI*Te/3;xe.beginPath(),xe.moveTo(128,128),xe.lineTo(128+104*Math.sin(ot),128-104*Math.cos(ot)),xe.stroke()}}else Qe===1&&(xe.fillStyle="#741709",xe.fillRect(59,38,138,180),xe.strokeRect(59,38,138,180),xe.beginPath(),xe.moveTo(164,69),xe.lineTo(96,105),xe.lineTo(164,158),xe.lineTo(79,180),xe.stroke());Y.needsUpdate=!0}let X=await Pf(y,t,await Uc()),re=Uu(n,X.materials,o),Se=new Ua(12375807,5782827,.5),ie=new Fa(16764036,1),we=new za(16741428,.007,.57,1.45);ie.position.set(-.38,.56,-.45),we.position.set(.015,-.257,-.589),i.add(Se,ie,we),ie.castShadow=!0,Object.assign(ie.shadow.camera,{near:.075,far:28,left:-1.48,right:1.48,top:1.48,bottom:-1.48}),ie.shadow.camera.updateProjectionMatrix(),ie.shadow.mapSize.set(1024,1024),ie.shadow.bias=-75e-6,ie.shadow.normalBias=.00182,ie.shadow.radius=2.1;let V=new st(16759158),Ce=new st(12771071),Me=new st(12897249),ve=new st(14992548);ie.shadow.autoUpdate=!1;let de,_e=-10,fe=-10,R=-10,M=0,W=0,K=-1,ue=0,se=1,Le=1,ye=0,Re=0,Ge=0,Ae=0,Pe=0,Ve="",qe="",ke=null,at=0,Ke=0,nt=eo(),Q=eo(),Ie=eo(),ce=eo(0,0,1),be=new zn,De=new zn,Oe=new wn,$e=Qe=>Qe<=0?0:Qe>=1?1:Qe*Qe*(3-2*Qe);function gt(Qe,xe,Te,ot){z(xe.model||0),re(Te,ot);let It=Te.time,yt=!!(xe.running||xe.starting),Ot=yt||Te.light;Qe=Yt(.066,an(0,Qe));let zt=an(0,Yt(1,Te.lamp||0)),Pt=Te.lampX??-2.7,gn=Te.lampZ??-4.9,un=Te.day||zt>.004,vn=ki(xe.speed)<.12&&ki(xe.yawRate)<.012&&ki(fe-xe.steer)<.001&&ki(zt-R)<.02&&ye<=0&&Te.radioTouch<=0;ie.shadow.needsUpdate=un&&(!vn||It-_e>.14||It<.15||de!==Te.day),de=Te.day,ie.shadow.needsUpdate&&(_e=It,fe=xe.steer,R=zt),ie.intensity=zt*(2.482+.75*(1-$e((gn+4.1)*.4))),ie.color.lerp(Te.cold?Ce:V,Math.min(1,Qe*12)),ie.position.lerp(nt.set(Pt,5.2,gn),Math.min(1,Qe*21.5)),t.value.set(Pt,gn,Yt(1,zt*2.18)),Se.color.lerpColors(Me,ve,(Te.light?.174:0)+.24*zt*(Te.cold?0:1)),C.color.setHex(xe.brake>.07?11869198:1508356);let Ct=(Te.brightness??1)**1.88;if(Se.intensity=(.778+zt*.44+(Te.light?.06:0))*Ct,Se.groundColor.setHex(8218718),ie.intensity*=Ct,Te.day){let{x:Ne,y:Fe,z:et}=tr,lt=jn(xe.yaw),rt=Qa(xe.yaw);ie.position.set(rt*Ne+lt*et,Fe,rt*et-lt*Ne).multiplyScalar(5.2),ie.color.setHex(16770758),ie.intensity=2.28*Ct,Se.color.setHex(15003647),Se.groundColor.setHex(12044250),Se.intensity=2.85*Ct}we.intensity=Ot?.0098:96e-5,n.green.color.setHex(2446902).multiplyScalar(.47+.56*zt),n.green.emissive.setHex(266758).multiplyScalar(.52+.65*zt);let jt=Ot?xe.starting?.75:1.14:.46;E.color.setScalar(jt),D.color.setHex(16756325).multiplyScalar(jt),w.color.setHex(16731929).multiplyScalar(jt),w.color.multiplyScalar(1.03+zt*.13),S.color.setHex(15362343).multiplyScalar(jt),c.rotation.z=-(134+Yt(1,Math.hypot(xe.speed,xe.lateral)*3.6/260)*272)*Ic,l.rotation.z=-(169+Yt(1,xe.rpm/7e3)*202)*Ic;let fn=xe.running?Yt(20,(.75+xe.rpm*19e-5+(xe.engineLoad||0)*xe.rpm*.0059)*100/an(5,ki(xe.speed)*3.6)):0;if(ue+=(fn-ue)*(1-Math.exp(-Qe*4.3)),r.economy.rotation.z=(-137+94*ue/20)*Ic,M+=an(0,(xe.distance||0)-an(0,W)),W=xe.distance||0,n.mileage.color.setScalar(jt),n.trip.color.setScalar(jt),K!==Math.floor(M/100)){K=Math.floor(M/100);let Ne=(Fe,et,lt)=>{let rt=n[Fe].map,bt=rt.image.getContext("2d");bt.fillStyle="#050403",bt.fillRect(0,0,456,120),bt.shadowColor="#ff5604",bt.shadowBlur=6,Cn(bt,et,228,rt.image.height*.52,lt,"#ff883a","bold","Menlo, monospace"),rt.needsUpdate=!0};Ne("mileage",String(241586+Math.floor(M/1e3)),104),Ne("trip",((894+K)/10%1e3).toFixed(1).padStart(5,"0"),73)}u.rotation.z+=(yt?1.55-u.rotation.z:2.49-u.rotation.z)*Qe*.077,h.visible=!!((Te.turn===-1||Te.turn===2)&&Te.blink||xe.starting),f.visible=!!((Te.turn===1||Te.turn===2)&&Te.blink||xe.starting),p.visible=Te.light===2||!!xe.starting,B[0].visible=!!xe.starting||xe.damage>.53,B[1].visible=!!xe.starting||xe.hand>.1||xe.damage>.28,B[2].visible=!!xe.starting||!!xe.disabled,B[3].visible=!!xe.starting||xe.damage>.73;let it=xe.gear===-1?"R":xe.gear===0?"N":String(xe.gear),H=xe.disabled?"\u0420\u0415\u041C\u041E\u041D\u0422 \u2022 "+(Te.repairKey||"M"):xe.damage>.3?"CHECK CONTROL":xe.starting?"CHECK":yt?"\u2212 12.5 \xB0C":"",pe=it+" "+H+" "+Te.clock;if(Ve!==pe){let Ne=P.image.getContext("2d");Ne.fillStyle="#080608",Ne.fillRect(0,0,640,54),Ne.shadowColor="#ff3f18",Ne.shadowBlur=6,Cn(Ne,it,47,29,39,"#ff8c3a","bold","Menlo, Courier New, monospace"),Cn(Ne,H,302,29,31,"#ff7334","bold","Menlo, Courier New, monospace"),Cn(Ne,Te.clock,550,29,37,"#ff8030","bold","Menlo, Courier New, monospace"),P.needsUpdate=!0,Ve=pe}if(qe!==Te.clock){let Ne=k.image.getContext("2d");Ne.fillStyle="#0a0808",Ne.fillRect(0,0,420,184),Ne.shadowColor="#ff570e",Ne.shadowBlur=7,Cn(Ne,Te.clock,210,78,99,"#ff762d","bold","Menlo, Courier New, monospace"),Cn(Ne,"H R   \u2022   M I N",210,149,20,"#e87332"),k.needsUpdate=!0,qe=Te.clock}ke!=null&&ke!==Te.volume&&(at=1.14),at=an(0,at-Qe),O(Te,at>0&&!Te.ym),ke=Te.volume;let A=Te.radioTouch||0,q=Lc.indexOf(Te.radioKey);A>0&&q>=0&&(se=q);let te=$e(Yt((.38-A)/.055,(A-.22)/.05));for(let Ne=0;Ne<Z.length;Ne++){let Fe=Ne===se?te:0;Z[Ne].position.z=.018-.0032*Fe,n["label_littleKeys"+Ne].color.setScalar(1+Fe*.86)}v.rotation.z=2.5-Te.volume*5,ee[1].rotation.z=2.14-Te.heat*1.395,ee[0].rotation.z=ee[2].rotation.z=.87-Te.heat*.69,U.color.setHex(Te.defrost?16764007:9322002),m.position.z=Te.defrost?.005:.008,N.color.setHex(Te.turn===2&&Te.blink?16730646:9970713),d.position.z=Te.turn===2?.006:.009,le[0].rotation.x=Te.light?-.24:.24,le[1].rotation.x=Te.light===2?-.25:.25,_.rotation.z=xe.starting?-1.05:xe.running?-.58:0,oe[0].rotation.z=ki(Te.turn)===1?-Te.turn*.12:0,oe[0].rotation.y=Te.light===2?-.052:0,oe[1].rotation.z=.035*Te.wiper+(Te.wipe||0)*.045,a.position.y=-.187-Te.window*.446;for(let Ne=0;Ne<b.length;Ne++)b[Ne].rotation.x=(Ne%2?Te.window:Te.window-1)*.17;let ae=an(1,Math.ceil(120*Qe)),j=Qe/ae;for(let Ne=0;Ne<ae;Ne++)Ae+=j*((-9.81*jn(Re)-an(-14,Yt(14,xe.ax))*Qa(Re))/.126-2.86*Ae),Pe+=j*((-9.81*jn(Ge)-an(-14,Yt(14,xe.az))*Qa(Ge))/.126-3.33*Pe),Re=Yt(.9,an(-.9,Re+j*Ae)),Ge=Yt(.79,an(-.65,Ge+j*Pe));o.rotation.set(Te.studio?0:Ge,Te.studio?-.345:-.295+jn(It*1.43)*.052+Re*.43,Te.studio?0:Re,"ZXY"),y.position.y=-.288+(xe.starting?42e-5:xe.running?8e-5:0)*jn(It*82.4);let Ee=xe.handAngle||0;L.rotation.z=Ee,Ke=ki(xe.handRate||0),xe.gear!==Le&&(ye=.57,Le=xe.gear),ye=an(0,ye-Qe);let ze=$e(Yt(ye/.21,(.57-ye)/.18)),Be=$e(Yt((Te.radioTouch||0)/.22,(.6-(Te.radioTouch||0))/.22)),He=xe.gear<0?-.24:(Math.ceil(xe.gear/2)-2)*.206,Xe=xe.gear<0||xe.gear%2?-.17:.17;x.rotation.z+=(-He-x.rotation.z)*Yt(1,Qe*13),x.rotation.x+=(Xe-x.rotation.x)*Yt(1,Qe*13),y.updateMatrix(),be.copy(y.quaternion).invert();for(let Ne=0;Ne<2;Ne++){let Fe=X[Ne],{hand:et,sleeve:lt,d:rt}=Fe,bt=rt*(Ne?.438:.452),ht=rt*Ee,Ze=$e((ht-.23)/.69),Nt=Ee*(1-.36*Ze),pt=bt+Nt,he=Ze*(.092+.125*Yt(1,Ke*.18));if(et.position.set(rt*(I+.021*he)*Qa(pt),rt*(I+.021*he)*jn(pt),he*.022),et.rotation.set(0,0,pt),Ne&&(ze||Be)){let ne=$e((an(ze,Be)-.13)/.87);if(Be>=ze){De.setFromEuler(Oe.set(-.13,-.22,.13));let me=Ie.set(.016,.033,-.079).applyQuaternion(De).applyQuaternion(y.quaternion);nt.copy(Z[se].position),nt.z+=.0048,nt.applyQuaternion(g.quaternion).add(g.position).sub(me)}else nt.set(0,.151,0).applyQuaternion(x.quaternion).add(x.position),De.setFromEuler(Oe.set(-.44,-.69,.44));nt.sub(y.position).applyQuaternion(be),et.position.lerp(nt,ne),et.position.x+=.067*jn(ne*Dc),et.position.z+=.089*jn(ne*Dc),et.quaternion.slerp(De,ne)}Fe.update?.(Qe,xe,Te,{release:he,shifting:ze,radio:Be,th:pt,steerV:Ke}),Ie.set(rt*.001,-.075,.082).applyQuaternion(et.quaternion).add(et.position),lt.position.copy(Ie),Q.set(rt*.201,-.145,.592).sub(Ie),lt.scale.z=Q.length()/.42,lt.quaternion.setFromUnitVectors(ce,Q.normalize())}}return{update:gt,pick:s}}function Uf(i,e=()=>[],t=()=>{}){let n=(z,X,re)=>Math.max(X,Math.min(z,re)),r=z=>n(z,0,1),s=(z,X,re,Se)=>z+(X-z)*(1-Math.exp(-re*Se)),a={wet:[.96,.012,.0024,.085],packed:[.66,.019,.004,.111],loose:[.51,.044,.009,.147],ice:[.24,.009,.0017,.07],slush:[.435,.057,.012,.171]},o=120/3.6;function c(){let z=Math.hypot(b.speed,b.lateral);if(z>o){let X=o/z;b.speed*=X,b.lateral*=X}}let l=1510,u=2450,h=9.81,f=.317,p=3.23,g=[0,4.23,2.52,1.66,1.22,1],v=2.76,m=.54,d=[[-.745,1.346],[.745,1.346],[-.748,-1.414],[.748,-1.414]].map(([z,X])=>({side:z,fwd:X})),x=0,_=0,y=0,L=0,C,E,D,w,S,U,N,P,T,k,O=0,G=0,B=0,b={wheels:d,reset:ee,repair:Z,ignite:I,shift:Y,step:F,tune:oe,model:0};function oe(z){b.model=z;let X=[[1510,2450,.317,3.23,.745,1.346,1.414],[970,1375,.294,3.91,.68,1.212,1.212],[2050,3670,.334,2.93,.782,1.52,1.52]][z];l=X[0],u=X[1],f=X[2],p=X[3],v=X[5]+X[6],d.forEach((re,Se)=>{re.side=(Se%2?1:-1)*(X[4]+(!z&&Se>=2?.003:0)),re.fwd=Se<2?X[5]:-X[6]}),ee(b.x,b.z,b.yaw)}function le(){let z=Math.cos(b.yaw),X=Math.sin(b.yaw);for(let re of d)re.x=b.x+re.side*z+re.fwd*X,re.z=b.z+re.side*X-re.fwd*z,re.surface=i(re.x,re.z)||"packed"}function ee(z=0,X=0,re=0){Object.assign(b,{x:z,z:X,yaw:re,gear:1,running:!1,rpm:0,starting:0,distance:0,throttle:0,brake:0,clutch:0,hand:0}),Z()}function Z(){Object.assign(b,{lateral:0,speed:0,steer:0,yawRate:0,ax:0,az:0,pitch:0,roll:0,heave:0,slip:0,drift:0,damage:0,dent:[0,0,0,0,0,0],leftLight:1,rightLight:1,pull:0,disabled:!1,shock:0,shiftTime:0,rumble:0,feedback:0,handAngle:0,handRate:0,bankDrag:0,bankLoad:0}),O=G=B=0,x=_=y=L=C=E=D=w=S=U=N=P=T=k=0;for(let z of d)Object.assign(z,{load:l*h/4,travel:0,velocity:0,bed:0,rut:0,spray:0,spin:0,phase:0,bank:0,plume:0,shear:0,slip:0,skid:0,locked:!1,damage:0});le()}function I(){if(b.running||b.starting>0){b.running=!1,b.starting=0;return}b.disabled||(b.starting=.56)}function Y(z){if(!z||w>.18)return;let X=n(b.gear+Math.sign(z),-1,5);X===b.gear||X*b.speed<-2||(b.gear=X,w=.246,L=.76)}function J(){let z=Math.cos(b.yaw),X=Math.sin(b.yaw);for(let re of e(b.x,b.z)){let Se=re.x-b.x,ie=re.z-b.z,we=re.r+.18;if(Se*Se+ie*ie>(we+2.63)**2)continue;let V=z*Se+X*ie,Ce=X*Se-z*ie,Me=b.model===1?.625:b.model===2?.765:.7,ve=n(V,-Me,Me),de=n(Ce,b.model===1?-1.905:b.model===2?-2.49:-2.24,b.model===1?1.83:b.model===2?2.305:2.12),_e=ve-V,fe=de-Ce,R=Math.sqrt(_e*_e+fe*fe);if(R>=we)continue;R>1e-6?(_e/=R,fe/=R):(_e=V>0?-1:1,fe=0);let M=we-R+1e-4;b.x+=M*(_e*z+fe*X),b.z+=M*(_e*X-fe*z),ve-=_e*.18,de-=fe*.18;let W=re.vx||0,K=re.vz||0,ue=re.kind==="car",se=b.lateral+b.yawRate*de-(W*z+K*X),Le=b.speed-b.yawRate*ve-(W*X-K*z),ye=-(_e*se+fe*Le);if(ye<=0)continue;let Re=de*_e-ve*fe,Ge=1/l+(ue?1/1450:0),Ae=ye*1.13/(Ge+Re*Re/u),Pe=n((fe*se-_e*Le)/(Ge+(de*fe+ve*_e)**2/u),-Ae*.43,Ae*.43),Ve=_e*Ae-fe*Pe,qe=fe*Ae+_e*Pe;b.lateral+=Ve/l,b.speed+=qe/l,b.yawRate=n(b.yawRate+(de*Ve-ve*qe)/u,-4.7,4.7);let ke=ve<0?-1:1,at=n(de/1.68,-1,1),Ke=r(ye/(ue?20:17));if(ue&&re.hit&&re.hit(-(Ve*z+qe*X)/1450,-(Ve*X-qe*z)/1450,Ke),ye<.62||U>0&&Ke<b.shock*.8)continue;let nt=(re.kind==="pole"?1.24:1)*Ke,Q=(de>1?0:de<-.95?4:2)+(ve>0?1:0),Ie=.12*nt+1.15*nt**1.8;b.dent[Q]=r(b.dent[Q]+Ie),Math.abs(ve)<.44&&(b.dent[Q^1]=r(b.dent[Q^1]+Ie*(1-Math.abs(ve)/.44))),b.damage=r(b.damage+Ie*(de>1?.78:.49));let ce=d[(de<0?2:0)+(ve>0?1:0)];ce.damage=r(ce.damage+Ie*(Math.abs(ve)>.48?1:.45)*(Math.abs(de)>.6?1:.55)),ce.locked=ce.damage>.88,b.pull=n((d[1].damage-d[0].damage)*.087+(d[3].damage-d[2].damage)*.023,-.085,.085),b.leftLight=1-r((b.dent[0]-.1)*3.25),b.rightLight=1-r((b.dent[1]-.1)*3.25),(b.damage>=.94||b.dent[0]+b.dent[1]>1.5)&&(b.disabled=!0),(b.disabled||nt>.79)&&(b.running=!1,b.starting=0),U=.17,b.shock=Ke,T+=Ke*.15,k-=Ke*at*.53,t(Ke,ke,at,re.kind)}}function F(z,X={}){L-=z,U-=z,w=Math.max(0,w-z),N-=z,b.shiftTime=w,b.shock*=Math.exp(-6.4*z);let re=Math.abs(b.speed),Se=Math.hypot(b.speed,b.lateral),ie=r(X.gas||0),we=r(X.brake||0),V=!!X.manual,Ce=X.arcade===!0,Me=X.sport===!1?0:1,ve=r(1-Math.abs(b.drift)*4.4-Math.abs(b.yawRate)*.38-b.hand*1.3);if(!V){if(b.gear===0&&w===0&&(b.gear=1),b.gear<0){let it=we;we=ie,ie=it}if(we>.1&&ie<.1&&re<.55&&w===0?(S+=z,S>(b.gear<0?.12:.36)&&(b.gear=b.gear<0?1:-1,S=0,w=.21,ie=we,we=0)):S=0,b.gear>0&&w===0){let it=re*p*g[b.gear]*30/(Math.PI*f);(!(Math.abs(b.drift)>.124||D>.145||X.hand>.3)&&L<=0||it<1260||it>6390)&&(it>2920+2710*ie+126*Me&&b.gear<5?Y(1):it<1370+1100*ie&&b.gear>1&&Y(-1))}}C=s(C,ie,ie>C?7+Me*4.5:13,z),E=s(E,we,14,z),D=s(D,r(X.hand||0),20,z),b.throttle=C,b.brake=E,b.hand=D;let de=n(X.steer||0,-1,1),_e=Ce&&!b.disabled?r((b.speed-2.8)/3.7)*(1-.67*b.damage)*(1-r(b.shock*3)):0;if(Ce){O=s(O,de,de*O<0?10:de?12:7,z);let it=b.running&&b.gear>0?C*(1-r(X.clutch||0)):0;B=Math.max(D,B*Math.exp(-z*(it>.3?.87:1.55)));let H=r((Math.abs(O)-.28)/.72)*it;G=s(G,H,H>G?4.7:5.7,z)}else O=G=B=0;let fe=de*b.lateral>0&&b.speed>1,R=fe?Math.min(.39,Math.abs(b.drift)*.86):0,M=.081+.509/(1+(re/8.03)**2.13),W=X.wheel?.59:Math.min(.59,M+R),K=de*W,ue=X.wheel?35:K*b.steer<0?15:de===0?11:9;if(X.keys){let it=Math.sign(de),H=de*b.steer<-.005;it!==_&&(x=0),_=it,x+=z;let pe=r(x/(fe?.28:.375)),A=pe*pe*(3-2*pe),q=Ce?.674+.326*A:.313+.687*A,te=de*Math.min(.59,M*q+R*(.69+.31*A));if(Ce&&it&&X.trail!==!1){let Ee=r((Math.abs(b.drift)-.135)/.34)*_e;te+=Ee*(n(b.drift+de*.17,-.55,.55)-te)}if(!it&&X.trail!==!1&&b.speed>1){let Ee=Math.atan2(b.lateral+1.346*b.yawRate,Math.max(3,b.speed)),ze=r((Math.abs(Ee)-.016)/.113);te=n((Ee-.115*Math.tanh(Ee/.117)-b.yawRate*.126)*ze,-.56,.56)}let ae=Ce?32:H?28:it===0?21:22,j=(te-b.steer)*ae*ae-y*2*ae;y=Ce?n(y+z*n(j,-38,38),-3.23,3.23):n(y+z*n(j,-19,19),-1.97,1.97),b.steer=n(b.steer+z*y,-.59,.59),!it&&Math.abs(b.steer)<8e-5&&(b.steer=0,y=0)}else{y=x=_=0;let it=K;if(Ce&&!X.wheel&&X.trail!==!1){let H=r((Math.abs(b.drift)-.135)/.34)*_e;it+=H*(n(b.drift+de*.17,-.55,.55)-it)}b.steer+=n((it-b.steer)*(1-Math.exp(-ue*z)),-z*2.24,z*2.24)}let se=-.962*Math.tanh(b.steer*3.48),Le=16.8;b.handRate+=(Le*Le*(se-b.handAngle)-2*Le*b.handRate)*z,b.handAngle+=b.handRate*z;let ye=b.steer+b.pull;b.starting>0&&(b.starting=Math.max(0,b.starting-z),b.starting===0&&(b.running=!0,P=1)),P*=Math.exp(-3*z);let Re=p*(b.gear===-1?-3.89:g[b.gear]),Ge=Math.max(0,(d[2].spin+d[3].spin)*Re*15/Math.PI),Ae=1-r(X.clutch||0),Pe=b.running&&Re?Ae*r(1-w/.212)*(1-D)*r((Ge-480)/560+C*1.38):0;b.clutch=1-Pe;let Ve=780+P*1220,qe=!V&&w>0&&Re!==0,ke=qe?Math.max(Ve,Math.abs(b.speed*Re)*30/(Math.PI*f)):!V&&Re&&D<.12&&Ae>.85?780+C*1570:Ve+C*5640,at=b.starting>0?225:b.running?Math.max(Ve,Ge*Pe+(1-Pe)*ke,Ve+C*940*Pe):0;b.rpm=s(b.rpm,Math.min(6770,at),b.running?13:6,z),b.rpm>6480&&(N=.087);let Ke=(b.model===1?.49:b.model===2?1.64:1)*(245-6e-6*(b.rpm-4220)**2)*(1+Me*(.31+.074*r(1-re/20)));b.firing=b.running&&!b.disabled&&N<=0,b.engineLoad=b.firing?C*(qe?r(1-w/.184):1):0;let nt=.34+.66*r((o-Se)/1.44);b.engineLoad*=nt;let Q=b.engineLoad*Ke*(1-.44*b.damage),Ie=(1-C)*Math.min(31,Ge*.009),ce=1-r((b.rpm-5670)/860)*.45,be=V?1:b.gear===1?.65+.14*Me:b.gear===-1?.52-.06*Me:b.gear===2?.92+.05*Me:1,De=Pe*(Q*ce*be-Ie)*Re*.91/f,Oe=n((d[3].spin-d[2].spin)*41,-220-Math.abs(De)*.14,220+Math.abs(De)*.14),$e=l*h,gt=0,Qe=0,xe=0,Te=0,ot=0,It=0,yt=0,Ot=0,zt=0;for(let it=0;it<4;it++){let H=d[it],pe=it>=2,A=it&1,[q,te,ae,j]=a[H.surface]||a.packed,Ee=H.bed+ae*(Math.sin(H.x*2.14-H.z*1.93)+.56*Math.sin(H.x*6.52+H.z*6.72)+.24*Math.sin(H.z*19.8-H.x*14.6)),ze=l*m*((pe?1:-1)*b.az/(v*2)+(A?-1:1)*b.ax/2.98),Be=$e*(pe?.244:.256)+ze,He=Ee+ze/40500;H.velocity+=((He-H.travel)*830-H.velocity*35)*z,H.travel+=H.velocity*z,H.load=Math.max(220,Be+n(Ee-H.travel+ze/40500,-.026,.026)*23800),yt+=H.travel*.25,Ot+=(A?-1:1)*H.travel*.33,zt+=(pe?1:-1)*H.travel*.181;let Xe=pe?0:ye*(1+(A?1:-1)*ye*.24),Ne=Math.cos(Xe),Fe=Math.sin(Xe),et=b.lateral+b.yawRate*H.fwd,lt=b.speed-b.yawRate*H.side,rt=et*Ne-lt*Fe,bt=et*Fe+lt*Ne,ht=q*H.load*(l*h/(4*H.load))**.14*(1-H.damage*.27),Ze=n((pe?E*.89+D*1.7:E*1.22)+(H.locked||b.disabled?1.6:0),0,1.7),Nt=pe?De*.5+(it===2?Oe:-Oe):0,pt=H.spin*f-bt,he={packed:.355,wet:.12,slush:.365,loose:.31,ice:.11}[H.surface]||0,ne=ht*(1+Me*he*(.32+.68*ve));if(Ce&&(gt+=ht/$e,pe&&b.gear>0&&Nt>0&&(ne*=1+(.236+.157*Me)*ve*r((21-re)/10))),pe&&!V&&C>.14&&Nt*bt>=-.25){let sr=Math.abs(pt),ar=ve*r((sr-.45-.062*re)/(.98+.04*re)),Mi=ne*(.98-.16*r(sr/5));Nt+=(n(Nt,-Mi,Mi)-Nt)*ar}let me=Ze*(4200+350*Me),Ue=Nt+pt*25/z;Ue-=n(Ue+bt*l/(4*z),-me,me);let ge=r(Math.abs(pt)/(3+Math.abs(bt)*.55)),je=Math.atan2(rt,Math.max(3.6,Math.abs(bt))),Je=pe?.385:.224;H.shear=s(H.shear,je,Math.max(6.7,Math.abs(bt))/Je,z);let Ye=H.shear/j*(pe?1.135:.924),mt=ne*(1-.16*ge)*(1-.24*r(Math.abs(Ye)/2)),vt=n(Ue,-mt,mt),Ht=Nt-vt,on=H.spin*f+Ht*z/25;H.spin=n(on-n(on,-me*z/25,me*z/25),-70,83)/f,(H.locked||b.disabled)&&(H.spin=0),H.phase=(H.phase+H.spin*z)%(Math.PI*2);let Tt=Math.abs(vt/ne),Qn=pe?ge*C*(1-D):0,yi=Math.sqrt(Math.max(.064,1-(.323+.09*Qn)*Tt*Tt))*(1-.047*ge)*(1-(pe?D*.695:0)),xn=r((Math.abs(Ye)-1.34)/3.48),jr=1-(pe?.07:.307)*xn,Oi=-ht*yi*Math.tanh(Ye*1.54)*jr;pe||(ot-=Oi*.044/(1+.56*Ye*Ye));let ir=(te*(1-.31*H.rut)*H.load+H.damage*140)*Math.tanh(bt*1.7),rr=Oi*Ne+(vt-ir)*Fe,_i=(vt-ir)*Ne-Oi*Fe;Qe+=rr,xe+=_i,Te+=H.fwd*rr-H.side*_i,H.skid=ge,H.slip=Math.max(ge,r((Math.abs(je)-j*.75)/.43)),pe&&(It=Math.max(It,H.slip))}if(Qe-=b.lateral*Se*1.65,xe-=b.speed*Se*.44,_e>0){let it=b.speed/Se,H=b.lateral/Se,pe=Qe*H+xe*it,A=Qe*it-xe*H,q=r((Se-3.9)/4.5),te=r(Math.abs(b.drift)/.49),ae=O*gt*$e*(1.12+.18*q)*(1-.24*D);A+=(ae-A)*_e*(.39+.32*te);let j=b.running&&b.gear>0?C*Ae*(1-D)*(1-E)*r(1-w/.21):0,Ee=r((22-Se)/9),ze=re*Re*30/(Math.PI*f),Be=r((6510-ze)/530),He=Ke*be*Re*.91/f*Be,Xe=l*gt*j*(1-.65*b.damage)*(.17+Ee*2.36);pe+=_e*te*n(Xe-pe,0,Math.max(0,Math.min(He,$e*gt*.69)))*j,Qe=A*it+pe*H,xe=pe*it-A*H;let Ne=.53*G,Fe=B*(.609-.456*G),et=O*q*(.079+Ne+Fe)*n(1.165-.257*gt,.894,1.061),lt=A/(Se*l),rt=(et+b.drift)*(de===0?3.17:O*b.drift>0?3.25:3.85),bt=lt+1.52*Math.tanh(rt/1.52),ht=7.6+gt*4.1,Ze=u*ht*(bt-b.yawRate);Te+=_e*.884*(Ze-Te)}if(Se>.001&&b.bankDrag>0){let it=l*Math.min(Se/z,b.bankDrag*(.96+.38*Se)*Math.tanh(Se*1.6));Qe-=it*b.lateral/Se,xe-=it*b.speed/Se;let H=d[1].bank+d[3].bank-d[0].bank-d[2].bank;Te+=n(H*it*.076,-960,960)*Math.tanh(b.speed)}let Pt=Qe/l,gn=xe/l;b.ax=s(b.ax,Pt,8,z),b.az=s(b.az,gn,8,z),T+=((yt-b.heave)*98-T*13)*z,b.heave+=T*z,k+=((zt-b.pitch)*122-k*14)*z,b.pitch+=k*z,b.roll=s(b.roll,Ot,9,z),b.feedback=s(b.feedback,n(ot/154,-1,1),29,z),b.rumble=s(b.rumble,Math.abs(yt-b.heave)*75,8,z),b.slip=s(b.slip,It,9,z);let un=b.lateral+z*Pt,vn=b.speed+z*gn;b.yawRate+=z*Te/u;let Ct=z*b.yawRate,jt=Math.cos(Ct),fn=Math.sin(Ct);if(b.lateral=jt*un-fn*vn,b.speed=jt*vn+fn*un,Se<.024&&Math.abs(b.yawRate)<.06&&Math.abs(De)<100){b.lateral=b.speed=b.yawRate=0;for(let it of d)it.spin=0}c(),b.yaw+=Ct,b.x+=z*(Math.cos(b.yaw)*b.lateral+Math.sin(b.yaw)*b.speed),b.z+=z*(Math.sin(b.yaw)*b.lateral-Math.cos(b.yaw)*b.speed),b.distance+=Se*z,J(),c(),le(),b.drift=Math.atan2(b.lateral,Math.max(1.5,Math.abs(b.speed)))}return ee(),b}var Nf=globalThis.__data.samples;function zf(i,e={}){let t=(he,ne=0,me=1)=>Math.min(me,Math.max(ne,he)),n=Math.sin,r=Math.random,s=[{title:"NEVA",bpm:86,root:38,swing:.055,chords:[[0,3,7,10,14],[-4,0,3,7,10],[-9,-2,2,5,9],[-2,2,5,9,14]],lead:[15,0,0,14,0,10,0,0,0,7,0,10,0,0,0,0,0,0,0,7,10,0,14,0,12,0,0,0,0,0,0,0]},{title:"VIADUCT",bpm:108,root:33,swing:0,chords:[[0,3,7,10,14],[3,7,10,14,17],[-2,2,5,9,14],[-4,0,3,7,14]],lead:[19,0,0,15,0,0,14,0,12,0,7,0,0,0,10,0,9,0,0,12,0,0,14,0,0,7,0,12,0,0,0,0]},{title:"BLUE HOUR",bpm:71,root:40,swing:.09,chords:[[-4,0,3,7,14],[-2,2,5,7,12],[0,3,7,14,19],[-5,2,5,7,10]],lead:[0,0,7,0,0,0,10,0,0,0,14,0,0,0,0,0,15,0,14,0,0,0,0,0,10,0,0,0,7,0,0,0]}],a,o,c,l,u,h,f,p,g,v,m,d,x,_,y,L,C,E,D,w,S,U,N,P,T,k,O,G=[],B="",b=0,oe=0,le=0,ee,Z,I,Y,J,F,z,X,re=!1,Se,ie,we,V,Ce,Me,ve,de=!0,_e=-1,fe,R,M,W,K,ue,se=!1,Le=!1,ye=0,Re=!1,Ge=0,Ae=0,Pe=0,Ve=!1,qe=!1,ke=-1,at=-1,Ke=!1,nt=!1,Q=0,Ie={},ce={},be={},De=(he,ne,me)=>{let Ue=t((he-ne)/(me-ne));return Ue*Ue*(3-2*Ue)},Oe={};for(let[he,[ne,me,Ue]]of Object.entries(Nf)){let ge=atob(Ue),je=new Float32Array(ge.length/2);for(let Je=0;Je<je.length;Je++)je[Je]=(ge.charCodeAt(Je*2)|ge.charCodeAt(Je*2+1)<<24>>16)/32768;Oe[he]=[ne,je],be[he]=me*20}i.playing=!1,i.audioError="",i.radioFx=t(i.radioFx??.67);let $e=he=>he.name.replace(/\.[^.]+$/,"")||"AUX",gt=()=>[...s.map(he=>he.title),...G.map($e)];function Qe(){let he=s[b];i.trackIndex=b,i.trackTitle=he?.title||$e(G[b-s.length]),i.track=String(b+1).padStart(2,"0")+"  "+i.trackTitle,i.trackTime=0,i.trackDuration=he?7680/he.bpm:0}Qe();let xe=()=>a.currentTime;function Te(he,ne,me=.038){Number.isFinite(ne)&&he.goal!==ne&&(he.setTargetAtTime(ne,xe(),me),he.goal=ne)}function ot(he,ne=0){let me=a.createGain();return me.gain.value=ne,he&&me.connect(he),me}function It(he,ne=0){let me=a.createStereoPanner();return me.pan.value=ne,me.connect(he),me}function yt(he,ne,me,Ue=.75){let ge=a.createBiquadFilter();return ge.type=ne,ge.frequency.value=me,ge.Q.value=Ue,ge.connect(he),ge}function Ot(he,ne,me,Ue){let ge=a.createDelay(1),je=ot(yt(he,"lowpass",Ue),me);return ge.delayTime.value=ne,ge.connect(je),{d:ge,mix:je}}function zt(he){return a.createPeriodicWave(new Float32Array(he.length+1),new Float32Array([0,...he]))}function Pt(he,ne){let me=a.createOscillator();return typeof he=="string"?me.type=he:me.setPeriodicWave(he),me.frequency.value=ne,me}function gn(he){let ne=a.createBuffer(1,Math.round(a.sampleRate*2.77),a.sampleRate),me=ne.getChannelData(0),Ue=0;for(let ge=0;ge<me.length;ge++)he&&(Ue*=.991,r()<.0017&&(Ue+=r()*.84)),me[ge]=(r()*2-1)*(he?Math.min(1,Ue+.024):1);return ne}function un(he,ne=1){let me=a.createBufferSource();return me.buffer=he,me.loop=!0,me.playbackRate.value=ne,me}function vn(he,ne,me,Ue,ge,je){let Je=ot(he),Ye=Ue&&yt(Je,Ue,ge,je),mt=ne===y,vt=mt?un(ne,me):Pt(ne,me);return vt.connect(Ye||Je),mt?vt.start(0,r()*ne.duration):vt.start(),{n:vt,g:Je.gain,p:mt?vt.playbackRate:vt.frequency,b:Ye?.frequency}}function Ct(he,ne,me,Ue,ge=.04){Te(he.g,ne,ge),Te(he.p,me,ge),he.b&&Te(he.b,Ue,ge)}function jt(he,ne,me,Ue,ge,je=.002,Je=null,Ye=null){let mt=ot(ne);he.connect(mt);let vt=mt.gain;vt.setValueAtTime(1e-5,Ue),vt.linearRampToValueAtTime(Math.max(1e-4,me),Ue+je),vt.exponentialRampToValueAtTime(1e-5,Ue+ge),Ye&&Je&&(he.frequency.setValueAtTime(Je,Ue),he.frequency.exponentialRampToValueAtTime(Ye,Ue+ge*.52)),he.buffer?he.start(Ue,r()*he.buffer.duration):he.start(Ue),he.stop(Ue+ge+.012)}function fn(he,ne,me,Ue,ge,je="sine",Je=l,Ye=.002){jt(Pt(je,he),Je,me,Ue,ge,Ye,he,ne)}function it(he,ne,me,Ue,ge,je=l,Je=.0015,Ye="bandpass"){let mt=un(y);jt(mt,yt(je,Ye,he,ne),me,Ue,ge,Je)}function H(he,ne,me=0,Ue=0,ge=he){let je=ce[he],Je=ot(me?It(ne,me):ne),Ye=a.createBufferSource();Ye.buffer=je,Ye.loop=!0,Ye.connect(Je),Ye.playbackRate.value=be[he]?780/be[he]:1,Ye.start(0,Ue),Ie[ge]={n:Ye,g:Je.gain,p:Ye.playbackRate}}function pe(he,ne,me=l,Ue=1,ge=0,je=0,Je=0){let Ye=a.createBufferSource(),mt=ot(ge?It(me,ge):me,ne);return Ye.buffer=ce[he],Ye.playbackRate.value=Ue,Ye.connect(mt),Ye.start(xe()+.002+je,Je),mt.gain}function A(){Se=ot(c),ie=ot(Se,1),Ce=a.createDynamicsCompressor(),Ce.threshold.value=-17,Ce.ratio.value=1,Ce.knee.value=9,Ce.attack.value=.012,Ce.release.value=.195,Ce.connect(ie),m=ot(null,1),we=ot(Ce,1),V=ot(Ce),m.connect(we),fe=yt(V,"lowpass",6650,-1);let he=(je,Je,Ye,mt)=>{let vt=yt(je,"peaking",Je,Ye);return vt.gain.value=mt,vt};K=he(fe,1740,.91,2.7);let ne=W=he(he(K,550,.84,-1.8),154,.99,3.8),me=a.createWaveShaper();me.curve=Float32Array.from({length:4097},(je,Je)=>{let Ye=Je/2048-1;return .51*Math.tanh(Ye*(2.64+.38*Ye))}),M=yt(ne,"highpass",73,-1),me.connect(M),R=yt(me,"lowpass",9100,-1);let Ue=ot(R,.69);Ue.channelCount=1,Ue.channelCountMode="explicit",m.connect(Ue),m.connect(ot(R,.31));for(let[je,Je,Ye]of[[-.66,.0042,.074],[.48,.0073,.057]]){let mt=Ot(It(ne,je),Je,Ye,3250);Ue.connect(mt.d)}Me=yt(V,"highpass",930,-2),ue=ot(Me),ve=vn(yt(Me,"lowpass",7780,-2),y,1.1,"bandpass",4220,.93);let ge=Pt("sine",.59);ge.connect(ot(ve.b,575)),ge.start(),q()}function q(){let he=t(i.radioFx??.67);if(he===_e)return;let ne=he*he,me=1+2.45*he,Ue=.73*10**(-.37*(1-1/me)),ge=(je,Je)=>{_e<0?je.value=Je:Te(je,Je,.018)};ge(we.gain,1-he),ge(V.gain,he),ge(Ce.ratio,me),ge(fe.frequency,8120-5140*ne),ge(R.frequency,10220-6610*ne),ge(M.frequency,52+116*ne),ge(W.frequency,136+115*ne),ge(W.gain,3.4+2.8*ne),ge(K.gain,1.9+3.1*ne),ge(ie.gain,Ue),ge(ve.g,.004+.025*ne),ge(ue.gain,.36+.64*ne),_e=he}function te(){let he=xe()+.002,ne=yt(ue,"bandpass",1560,1.35),me=un(y),Ue=ot(ne);me.connect(Ue),me.start(he,r()*y.duration),me.stop(he+.257);for(let[ge,je,Je]of[[0,1130,0],[16,2690,.24],[53,5810,.16],[78,3290,.07],[96,2030,.225],[165,3980,.025],[245,2540,0]])ne.frequency.linearRampToValueAtTime(je,he+ge*.001),Ue.gain.linearRampToValueAtTime(Je,he+ge*.001);it(3700,.72,.14,he+.059,.24,ue,.017),fn(1860,910,.024,he+.032,.21,"sine",ue,.018)}function ae(){a=new(globalThis.AudioContext||globalThis.webkitAudioContext)({latencyHint:"interactive"});for(let[me,[Ue,ge]]of Object.entries(Oe))(ce[me]=a.createBuffer(1,ge.length,Ue)).copyToChannel(ge,0),delete Oe[me];y=gn(!1),o=a.createDynamicsCompressor(),o.threshold.value=-10,o.ratio.value=5,o.knee.value=10,o.attack.value=.003,o.release.value=.18;let he=a.createWaveShaper();he.curve=Float32Array.from({length:4097},(me,Ue)=>.963*Math.tanh((Ue/2048-1)*1.11)),o.connect(he),he.connect(a.destination),c=ot(yt(o,"highpass",27,.57),i.paused?0:.94),d=ot(c,e.motorLevel??1),x=ot(c,e.roadLevel??.9),_=ot(c,e.fxLevel??.8),l=ot(_,1),h=yt(x,"lowpass",1400,.64),u=ot(h,.46),f=yt(d,"lowpass",1720,.61),p=ot(f,1),w=yt(d,"lowpass",490,.72),g=ot(w,.57);for(let[me,Ue,ge,je]of[[-.67,.0036,.14,3600],[.72,.0087,.118,3020],[.23,.015,.089,1960]]){let Je=Ot(It(_,me),Ue,ge,je);l.connect(Je.d)}E=Ot(It(d,-.76),.061,.035,1650),D=Ot(It(d,.75),.103,.028,1920),p.connect(E.d),g.connect(D.d),p.connect(D.d),g.connect(E.d);for(let me of["idle","low","pull","cruise","manifold","head","intake"])H(me,p);for(let me of["idleTail","exhaust","runoff","throat"])H(me,g);H("wind",u,-.31),H("wet",u,.15),H("snow",u,-.23),H("scrub",u,.14),H("granules",u,-.095),H("road",x);let ne=yt(yt(x,"lowpass",4540,.57),"highpass",372,.59);H("snow",ne,-.69,1.47,"sprayL"),H("snow",ne,.63,.37,"sprayR"),H("granules",ne,-.47,.88,"crushL"),H("granules",ne,.54,2.39,"crushR"),H("up",l,-.59),H("down",l,-.61),N=It(u,0),v=ot(N,1),L=vn(It(l,.22),y,.88,"bandpass",460,.8),C=vn(l,y,1,"lowpass",200,.58),U=vn(It(u,-.68),y,1,"lowpass",236,.67),A(),Z=zt([1,.36,.26,.11,.085,.054,.039,.025]),I=zt([1,.26,.02,.18,.015,.11,.03,.02,.01]),Y=zt([1,.34,.13,.04]),J=zt([1,.24,.14,.07,.034,.028,.016]),b>=s.length&&lt()}function j(){if(!a){if(!(globalThis.AudioContext||globalThis.webkitAudioContext))return;ae()}(a.state==="suspended"||a.state==="interrupted")&&a.resume().catch(()=>{})}function Ee(he,ne=1){if(!a)return;let me=xe()+.002,Ue=.958+r()*.08;if(he==="impact"){if(ne=t(ne,.04),me-ke<.118)return;ke=me,pe("impact",.26+1.38*ne,l,.87+.16*r(),0,0,.032),ne>.28&&pe("glass",Math.min(.96,1.25*(ne-.27)),l,.84+r()*.22,0,.022),fn(101,33,.04+.38*ne,me,.24+.15*ne),it(142,.83,.15+ne*.76,me,.16+.31*ne)}else he==="washer"?it(2950,.7,.25*ne,me+.082,.91,l,.094):he==="horn"?pe("horn",.83*ne,p,.955,.012):he==="door"?pe("latch",.52*ne,l,Ue,-.51):he==="relay"?pe(Re?"signalOn":"signalOff",.396*ne,l,Ue,-.19):he==="hand"?pe("leverB",.41*ne,l,.78,.31):pe("switch",.31*ne,l,Ue,.17)}function ze(){ee&&Te(ee.gain,0,.009),ee=ot(m,1.57),z=ot(ee,.86);let he=Ot(It(ee,.41),X*.75,.21,3600);z.connect(he.d),F=Ot(It(ee,-.53),X,.13,2400),z.connect(F.d)}function Be(he,ne,me,Ue,ge,je=z,Je=.012,Ye=0){let mt=440*2**((ne-69)/12),vt=Pt(he,mt);vt.detune.value=Ye;let Ht=ot(je),on=Ht.gain;vt.connect(Ht),on.setValueAtTime(1e-5,me),on.linearRampToValueAtTime(ge,me+Je),on.exponentialRampToValueAtTime(ge*.38,me+Ue*.6+Je),on.exponentialRampToValueAtTime(1e-5,me+Ue+Je),vt.start(me),vt.stop(me+Ue+Je+.01)}function He(he,ne){let me=s[b],Ue=he>>4,ge=he%16,je=me.chords[Ue%4],Je=me.root,Ye=b===1,mt=b===2,vt=Ue>>2,Ht=vt!==4&&(!mt||vt>0);if(ge%2&&(ne+=X*me.swing),!ge)for(let Tt=1;Tt<5;Tt++){let Qn=Je+je[Tt]+12;Be(Z,Qn,ne+Tt*.01,X*5.15,.046,z,Ye?.14:.31),Be("sine",Qn,ne+Tt*.012,X*5.4,.018,z,.22,-7)}if(!ge||Ye&&ge%4===2||!Ye&&ge===10||!mt&&ge===14&&Ue%2){let Tt=ge===14,Qn=Ye&&ge%4===2;Be(Y,Je+je[0]+(Qn?12:Tt?7:0),ne+.005,X*(Ye?.48:Tt?.5:ge?1.6:2.67),Qn?.079:.154,ee,.016)}if(Ye&&ge%2===0||!Ye&&ge%4===2&&(!mt||vt>1)){let Tt=[2,4,3,1,2,4,3,2][ge>>1];Be(Ye?J:I,Je+je[Tt]+24,ne,X*(Ye?.84:1.75),.048,z,.011)}let on=me.lead[he%32];if(on&&vt!==3&&vt!==7){let Tt=Je+on+24+(Ue%8===7?-5:0);Be(I,Tt,ne,X*(mt?3:1.7),.084,z,.012),Be("sine",Tt+12,ne,X*.59,.018,z,.007,3)}Ht&&((Ye&&ge%4===0||!Ye&&(ge===0||ge===10||Ue%2===1&&ge===7))&&(fn(127,42,.28,ne,.35,"sine",ee,.004),it(1500,.85,.09,ne,.033,ee)),(ge===4||ge===12)&&(fn(205,112,.076,ne,.13,"sine",ee),it(2100,.79,mt?.095:.16,ne+.01,.205,ee),it(1260,1.5,.082,ne+.021,.13,z)),ge%2===0&&it(7400,.88,ge%4?.059:.032,ne,ge%4?.13:.061,ee,.002,"highpass"))}function Xe(he,ne){if(he.goal===ne)return;let me=xe();if(he.cancelAndHoldAtTime)he.cancelAndHoldAtTime(me);else{let Ue=he.value;he.cancelScheduledValues(me),he.setValueAtTime(Ue,me)}he.linearRampToValueAtTime(ne,me+(ne?.024:.012)),he.goal=ne}function Ne(){if(!T)return;let he=T,ne=k,me=O,Ue=B;he.onerror=he.onended=he.onloadedmetadata=he.onplaying=null,T=k=O=null,B="",Xe(me.gain,0),setTimeout(()=>{he.pause(),ne.disconnect(),me.disconnect(),he.removeAttribute("src"),he.load(),URL.revokeObjectURL(Ue)},42)}function Fe(){i.audioError="\u0424\u0430\u0439\u043B \u043D\u0435 \u0432\u043E\u0441\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0438\u0442\u0441\u044F. \u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 MP3, AAC \u0438\u043B\u0438 WAV.",i.playing=!1,re=!1,Xe(Se.gain,0)}function et(){let he=B;T.play().catch(ne=>{he===B&&ne.name!=="AbortError"&&i.playing&&!i.paused&&!i.ym&&Fe()})}function lt(){T=new Audio,O=ot(m),k=a.createMediaElementSource(T),k.connect(O),T.onended=()=>{i.playing&&!i.paused&&!i.ym&&bt(1)},T.onerror=Fe,T.onloadedmetadata=()=>{Number.isFinite(T.duration)&&(i.trackDuration=T.duration)},T.onplaying=()=>{T&&Nt()},B=URL.createObjectURL(G[b-s.length]),T.src=B}function rt(he){!Number.isInteger(he)||he<0||he>=s.length+G.length||(j(),Ne(),ee&&Xe(ee.gain,0),ee=null,b=he,oe=0,re=!1,de=!0,i.playing=!0,i.audioError="",Qe(),a&&(he>=s.length&&lt(),Nt()))}function bt(he=1){let ne=s.length+G.length;rt(((b+he)%ne+ne)%ne)}function ht(){if(j(),i.playing=!i.playing,i.audioError="",!!a){if(T?.error&&i.playing){rt(b);return}Nt()}}function Ze(he){he?.length&&(G=Array.from(he),rt(s.length))}function Nt(){q();let he=!!i.playing&&!i.paused&&!i.ym,ne=xe(),me=b>=s.length;if(re!==he)if(re=he,me)he?(Xe(O.gain,1),et()):T.pause();else if(he){X=60/s[b].bpm;let Je=de&&i.volume!==0?.138*_e*_e:0;ze(),le=ne+.012+Je-i.trackTime,oe=Math.ceil(i.trackTime*4/X)}else i.trackTime=t(ne-le,0,i.trackDuration),ee&&Xe(ee.gain,0),ee=null;let Ue=he&&(!me||!T.paused&&T.readyState>=3),ge=Ue?t(i.volume??.52):0;if(Xe(Se.gain,ge),Ue&&de&&(de=!1,ge&&_e&&te()),me){Number.isFinite(T.currentTime)&&(i.trackTime=T.currentTime);return}if(!he)return;if(i.trackTime=t(ne-le,0,i.trackDuration),i.trackTime>=i.trackDuration){bt(1);return}let je=X/4;for(le+oe*je<ne-.1&&(oe=Math.ceil((ne-le)/je));oe<512&&le+oe*je<ne+.13;)He(oe,Math.max(le+oe*je,ne+.002)),oe++}function pt(he,ne){if(!a||(Te(c.gain,i.paused?0:.94,.016),Nt(),Te(d.gain,e.motorLevel??1),Te(_.gain,e.fxLevel??.82),Te(x.gain,e.roadLevel??.91),i.paused))return;let me=xe(),Ue=i.time??me,ge=Math.sqrt(t(i.window||0)),je=i.city===!1?0:1,Je=!!ne.running,Ye=ne.starting>0,mt=t(i.gas||0),vt=t(ne.damage||0),Ht=t(ne.rpm||0,650,6900),on=Math.hypot(ne.speed||0,ne.lateral||0),Tt=t(on/31),Qn=t(on/4),to=je*De(11-Math.abs(ne.x||0),0,4)*De(14-Math.abs((ne.z||0)+5),0,8),yi=i.exterior?1:0;Te(l.gain,yi?.45:1,.16),Te(h.frequency,yi?9650:1470+ge*10500,.12),Te(u.gain,yi?.985:.492+.61*ge,.12),Te(f.frequency,yi?3550+mt*1500:1370+ge*3500+mt*930,.08),Te(w.frequency,yi?4320+mt*2260:682+ge*4020+mt*1290,.09),Te(g.gain,yi?1.27:.61+.49*ge,.12),Te(E.mix.gain,.008+je*(.042+.058*ge)+to*.192,.15),Te(D.mix.gain,.005+je*(.033+.018*ge)+to*.136,.18),Ye&&!Le&&(pe("key",.295,l,1.08,-.1,0,.16),P=pe("start",.635,p,1.07),pe("turnover",.465,g,1.22,0,0,.095)),!Je&&se&&(pe("stop",.449,p,1.03),P&&Te(P,0,.055)),Le&&!Ye&&!Je&&P&&Te(P,0,.04),Le=Ye,se=Je;let xn=(ne.engineLoad??mt)*(1-.59*t(ne.clutch||0)),jr=De(Ht,1150,4950),Oi=Je?(.82+.035*n(5.7*me)+.011*n(71*me))*(1-vt*.23):0,ir=1-De(Ht,816,1188),rr=1-De(Ht,1170,1610),_i=1-De(Ht,1500,2760),sr=1-De(Ht,2720,4210),ar=ne.model===1,Mi=ne.model===2,Gf=ar?2/3:Mi?4/3:1,Wf=Ht*Gf*(1+.0027*n(me*7.2)+.0012*n(me*28.7)+vt*.008*n(70*me)),ei=(ln,ti,Bs=1)=>{let Vs=Ie[ln];Te(Vs.g,ti*Oi,.039),Te(Vs.p,Wf*Bs/be[ln],.031)};ei("idle",.48*ir),ei("idleTail",(ar?.37:Mi?.69:.55)*ir,Mi?1:2),ei("low",(.51+.21*xn)*(1-ir)*rr),ei("pull",.69*xn*(1-rr)*_i),ei("cruise",.47*(1-.89*xn)*(1-rr)*_i),ei("manifold",(.158+.39*xn)*(1-_i)*sr),ei("head",(.315+.22*xn)*(1-sr),ar?1:.5),ei("exhaust",(.367+.73*xn)*(1-_i)*(.66+.34*sr)*(Mi?1.26:ar?.72:1),Mi?.5:1),ei("runoff",(.41+.16*jr)*(1-xn)*(1-_i),.5),Ct(Ie.throat,Oi*(.032+.276*jr+.08*xn)*(.18+xn),.566+.0037*Math.sqrt(Ht)+Ht*1e-4,0,.062),Ct(Ie.intake,Oi*xn*(.13+.26*jr),.67+Ht*131e-6,0,.052),Q>.54&&xn<.39&&Ht>2600&&Je&&ne.shiftTime<.05&&it(400,.63,.138,me,.27,p,.019),Q=xn,ne.gear!==ye&&Je&&on>1.3&&pe(ne.gear%2?"leverA":"leverB",.289,l,.94+.12*r(),.32),ye=ne.gear,ne.hand>.46&&!qe&&Ee("hand"),qe=ne.hand>.46;let or=0,Ns=0,zs=0,no=0,Nc=0;for(let ln of ne.wheels||[])switch(Nc+=.25*(ln.rut||0),ln.surface){case"ice":no+=.25;break;case"wet":or+=.25;break;case"loose":Ns+=.25;break;case"slush":zs+=.25;break}let bi=t(Math.max(ne.slip||0,Math.abs(ne.drift||0)*2.5)),zc=Math.max(0,1-or-no),Fs=t(on/7+.24*bi);for(let ln=0;ln<2;ln++){let ti=ne.wheels?.[2+ln],Bs=ln?"R":"L",Vs=ti&&ti.surface!=="wet"&&ti.surface!=="ice"?1:0,ao=t((ti?.slip??bi)*.77+Math.abs(ne.drift||0)*1.47),kc=t((ti?.plume||0)+(ne.wheels?.[ln]?.plume||0)*.6),Xf=t((ti?.spray??.65)+kc*.55),Oc=t((ti?.load??3720)/3750,.52,1.42),Bc=Fs*kc*.65+Fs*Vs*(.22+.78*Xf)*Oc*(.22+.78*ao),Vc=(ln?1.047:.957)+.082*Oc,Hc=ln?1:1+.37*ge;Ct(Ie["spray"+Bs],.37*Bc*Hc,(.77+.4*Tt+.16*ao)*Vc,0,.075),Ct(Ie["crush"+Bs],.216*Bc*Hc*(1-.35*Tt),(.8+.43*Tt+.075*ao)*Vc,0,.054)}let io=Fs*zc*(1-.18*Nc);Ct(Ie.road,Qn*(.056+.126*Tt+.122*or)*(1-.8*no),.73+.41*Tt,0,.102),Ct(Ie.snow,io*(.196+.16*Tt+.23*zs+.21*Ns+.29*bi),.56+.65*Tt+.16*bi,0,.077),Ct(Ie.wet,Fs*(.495*or+.28*zs+.058*zc),.73+.51*Tt,0,.068),Ct(Ie.scrub,io*(.048+.465*bi+.21*Ns+.13*zs),.82+.42*bi+.27*Tt,0,.056),Ct(Ie.granules,io*(.24+.18*Ns+.13*bi)*(.96-.51*Tt),.75+.46*Tt+.19*bi,0,.05),or>0&&!Ve&&on>4&&it(205,.79,.358,me,.45,x,.034),Ve=or>0,Ct(Ie.wind,.084+ge*.112+.139*Tt*Tt,.96+.21*Tt,0,.22),Ct(U,(.07+.54*Tt*Tt)*(.12+ge),1,128+143*Tt+30*n(.77*Ue),.12);let qf=t(i.traffic||0);Ke||(Ke=!0,je&&Ue<6&&pe("passing",.123,v,1.05,0,0,2.2)),qf>.4&&me-at>6&&(pe("passing",.39,v,1.24,0,0,2.96),at=me),Te(N.pan,t(i.passSide??.85*Math.tanh(Ue-2.9),-1,1),.12);let ks=t(((i.heat||0)+(i.defrost?1.75:0))/4.3);Ct(L,.227*ks,1,454+ks*625,.22),Ct(C,ks*.29,1,136+160*ks,.23);let ro=i.window-Ge,so=Math.abs(ro)>1e-6;so&&!nt&&pe("latch",.2,l,1.15,-.62),!so&&nt&&(i.window===0||i.window>=1)&&pe("latch",.31,l,.98,-.63),nt=so,Ct(Ie.down,ro>1e-6?.258:0,1.07,0,.032),Ct(Ie.up,ro<-1e-6?.27:0,1.12,0,.032),Ge=i.window;let Os=Math.sign((i.wipe||0)-Ae);if(Os!==Pe){let ln=i.wiper===3?1.5:1;Os>0?pe("sweepOut",.286,l,ln*1.066,-.13):Os<0&&pe("sweepIn",.24,l,ln*.92,.17),Pe=Os}Ae=i.wipe||0;let Fc=!!(i.turn&&i.blink);Re!==Fc&&(Re=Fc,Ee("relay"))}return{unlock:j,update:pt,fx:Ee,load:Ze,next:bt,toggle:ht,tracks:gt,select:rt}}function Ff(i,e){let n=Math.hypot(.37,.39),r=1104,s=Math.random,{sin:a,cos:o,PI:c}=Math,l=new qt;l.position.set(-.4,-.16,-.89),l.rotation.x=Math.atan2(.39,.37),i.add(l);function u(ie,we){let V=document.createElement("canvas");return V.width=ie,V.height=we,V.getContext("2d")}let h=u(1.5*r,Math.round(n*r)),f=new sn(h.canvas);h.translate(0,h.canvas.height),h.scale(r,-r),f.generateMipmaps=!1,f.minFilter=Wt;let p=48,g=u(p*24,p*2);for(let ie=0;ie<24;ie++){g.save(),g.translate(p*(ie+.5),p*.5);let we=3+Math.floor(s()*5);g.save(),g.rotate(s()*2*c);for(let Ce=0;Ce<we;Ce++){let Me=11+s()*11,ve=(de,_e,fe,R,M,W)=>{g.lineCap="round",g.strokeStyle="rgba(255,66,5,"+W+")",g.lineWidth=M,g.beginPath(),g.moveTo(de,_e),g.lineTo(fe,R),g.stroke()};ve(0,0,0,Me,.75+s()*1.93,.37+s()*.57);for(let de=1;de<7;de++){let _e=Me*de/7;for(let fe of[-1,1]){let R=(1-de/8)*(.47+.48*s())*Me*.55;ve(0,_e,fe*R,_e+R*.8,.54+s()*1.6,.31+s()*.59),de<4&&ve(fe*R*.61,_e+R*.48,fe*R*.65,_e+R*.91,.71,.51)}}g.rotate(2*c/we)}g.restore();for(let Ce=0;Ce<39;Ce++){let Me=s()*c*2,ve=s()**1.65*18;g.fillStyle="rgba(255,"+Math.floor(s()*65)+",9,"+(.16+.53*s())+")",g.beginPath(),g.ellipse(ve*o(Me),ve*a(Me),.42+s()*2.84,.56+s()*3.21,Me,0,2*c),g.fill()}g.translate(0,p),g.rotate(s()*.93-.5),g.scale(.71+s()*.288,1);let V=g.createRadialGradient(0,1,0,0,0,p*.46);V.addColorStop(0,"#01ff03ff"),V.addColorStop(.35,"#02ec0dfd"),V.addColorStop(.65,"#009b28fb"),V.addColorStop(.78,"#00557aea"),V.addColorStop(.845,"#001adad0"),V.addColorStop(1,"#00003d00"),g.fillStyle=V,g.fillRect(-23,-23,46,46),g.restore()}function v(ie,we,V,Ce,Me=!1){h.globalAlpha=Ce,h.drawImage(g.canvas,p*Math.floor(s()*24),Me?p:0,p,p,ie-V,we-V,V*2,V*2)}function m(ie,we=0){for(let V=0;V<ie;V++){let Ce=s()*1.5,Me=s()*n,ve=s(),de=s()<.52+.41*we;v(Ce,Me,65e-5+ve**3*(de?.00319:.0046),.18+s()*.75,de)}}function d(ie){for(let we=0;we<ie;we++){let V=s(),Ce=s(),Me=s()**2.21,ve=89e-5+s()**1.81*.0079,de=1.5*Ce,_e=.023+.0075*a(11*de+2)+.0115*a(16*de-.2)+.0063*a(47*de)+.005*a(91*de)+.0065*s(),fe=n-(.014+_e+.108*Math.abs(Ce-.5)**2.6)*Me;V<.44&&(fe=(.019+.667*_e)*Me),V>.78&&(fe=Ce*n,de=.042*Ce+(.045+.017*a(18*Ce))*Me,V>.89&&(de=1.5-de)),v(de,fe,ve,.23+s()*.734,s()<.267)}}function x(ie){h.lineCap="round",h.strokeStyle="rgb(255,52,2)";for(let we=0;we<ie;we++){let V=s()*1.5,Ce=s()<.55?0:n,Me=Ce===0?1:-1,ve=(s()-.5)*1.81,de=.013+s()**2*(Me===1?.02:.041);h.save(),h.translate(V,Ce),h.rotate(ve);for(let _e=0;_e<21;_e++){let fe=_e/21;h.globalAlpha=(.075+.36*s())*(1.13-fe);let R=de*(.026+s()*.32)*(1-fe);h.lineWidth=37e-5+s()*76e-5,h.beginPath(),h.moveTo(0,Me*de*fe),h.lineTo((_e%2?1:-1)*R,Me*(de*fe+R*.86)),h.stroke()}h.restore()}}let _={dayMode:{value:0},behind:e.plate,bloom:e.bloom,px:e.px,canBend:{value:1},lantern:{value:new tt(.38,1.12)},glassPixel:{value:new tt(1/h.canvas.width,1/h.canvas.height)},film:{value:f},smear:{value:0},lamp:{value:0},beam:{value:0},cold:{value:0},traffic:{value:0},mist:{value:0}},y=new St({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:_,vertexShader:`
      varying vec2 pos;
      void main(){pos=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
    `,fragmentShader:`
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
    `}),L=Jn("Glass"),C=L.attributes.position,E=new Float32Array(C.count*2);for(let ie=0;ie<C.count;ie++)E[2*ie]=.5+C.getX(ie)/1.5,E[2*ie+1]=.5+C.getY(ie)/n;L.setAttribute("uv",new ft(E,2));let D=new ut(L,y);D.position.set(1.5/2,n/2,0),l.add(D);let w=new sn(g.canvas);w.minFilter=Wt,w.generateMipmaps=!1;let S=2180,U=new Vr,N=new Kn(new Float32Array(S*4),4).setUsage(Sn),P=new Kn(new Float32Array(S*4),4).setUsage(Sn);U.setAttribute("position",new Lt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),U.setIndex([0,1,2,0,2,3]),U.instanceCount=0,U.setAttribute("water",N),U.setAttribute("freeze",P);let T=new ut(U,new St({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{..._,flakes:{value:w}},vertexShader:`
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
    `,fragmentShader:`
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
    `}));T.name="Snow \u2022 melting on windscreen",T.frustumCulled=!1,T.renderOrder=1,l.add(T);let k=new yn({vertexColors:!0,toneMapped:!1});function O(ie,we,V,Ce,Me){let _e=Jn(ie<.5?"Blade0":"Blade1"),fe=new ut(_e,k);fe.position.set(ie,-.018,0),fe.rotation.z=Ce,l.add(fe);let R=[];for(let M=0;M<15;M++){let W=we+s()*(V-we);R.push([W,88e-5+.0016*s(),.127+.18*s()]),R.push([W+.0025+s()*.001,84e-5,.09+.107*s()]),M%3===0&&R.push([W-.003,.004+s()*.006,.06])}return{x:ie,y:-.018,lo:we,hi:V,extra:.027,start:Ce,end:Me,model:fe,marks:R}}let G=[O(.136,.061,.551,.054,1.644),O(.716,.072,.546,.051,1.967)];function B(ie,we,V){let Ce=ie.start+(ie.end-ie.start)*we,Me=ie.start+(ie.end-ie.start)*V,ve=Me>Ce?1:-1,{x:de,y:_e,lo:fe,hi:R,extra:M}=ie,W=Math.atan2(M,fe),K=Math.atan2(M,R),ue=Math.hypot(R,M),se=Math.hypot(fe,M);h.save(),h.translate(de,_e),h.globalCompositeOperation="destination-out",h.globalAlpha=.976,h.beginPath(),h.arc(0,0,ue,Ce+K-.009*ve,Me+K+.009*ve,ve<0),h.arc(0,0,se,Me+W+.009*ve,Ce+W-.009*ve,ve>0),h.closePath(),h.fill(),h.globalCompositeOperation="source-over",h.strokeStyle="#00b5ff";for(let[Le,ye,Re]of ie.marks){let Ge=Math.atan2(M,Le);h.globalAlpha=Re*(.68+.32*s()),h.lineWidth=ye,h.beginPath(),h.arc(0,0,Math.hypot(Le,M),Ce+Ge-.009*ve,Me+Ge+.009*ve,ve<0),h.stroke()}for(let Le=0;Le<Math.ceil(Math.abs(Ce-Me)*121);Le++){let ye=Ce+K+s()*(Me-Ce),Re=ue+s()*.007;v(Re*o(ye),Re*a(ye),.001+s()*.004,s()*.55)}if(V>.976&&ve>0||V<.025&&ve<0){h.rotate(Me);for(let Le=0;Le<92;Le++)v(fe+s()*(R-fe),M+ve*s()*.009,.001+s()*.004,.1+s()*.46)}h.restore()}let b=0,oe=0,le=0,ee=0,Z=0,I=.085,Y=0,J=-1,F=[],z=new Int16Array(8100);function X(ie,we,V,Ce=!1,Me=!1){if(F.length>=S)return;let ve=s(),de=!Me&&s()<.415-.217*V,_e=Me?.0016+.007*s():.00181+.00593*ve*ve,fe=de?.48+4.25*s():0,R=Me?.27+s()*1.7:2.22+s()*4.83,M=Ce?s()*(fe+R):0,W=Me||s()<(_e-.0015)*58;F.push({x:ie,y:we,ox:ie,oy:we,r:_e,snowLife:fe,life:fe+R,age:M,slip:W,wash:Me,seed:s(),phase:s()*c*2,alpha:.64+.33*s(),drag:.19+s()*.84,dx:0,dy:0})}function re(ie,we,V){let Ce=ie.start+(ie.end-ie.start)*Math.min(we,V),Me=ie.start+(ie.end-ie.start)*Math.max(we,V),ve=o(Ce),de=a(Ce),_e=o(Me),fe=a(Me);for(let R=0;R<F.length;R++){let M=F[R],W=M.x-ie.x,K=M.y-ie.y,ue=W*W+K*K,se=M.r+.003;ue<(ie.lo-se)**2||ue>(ie.hi+se)**2||K*ve-W*de>ie.extra-se&&K*_e-W*fe<ie.extra+se&&(M.life=0)}}function Se(ie,we,V,Ce,Me,ve,de,_e){let fe=Ce/1.65;for(Y+=ie*(77+101*V)*(1+we*.36)*fe;Y>=1;Y--)X(s()*1.5,s()*n,we);if(ve>1.08||ve>ee)for(let W of[.32,.94])for(let K=0;K<Math.ceil(242*ie);K++){let ue=Math.sqrt(s());X(W+ue*(s()-.5)*.51,.06+ue*(.11+.244*s()),0,!1,!0)}if(le!==_e)for(let W of G)re(W,le,_e);let R=0,M=Math.min(1,Math.max(-1,-(Me.ax||0)*.05));z.fill(-1);for(let W=0;W<F.length;W++){let K=F[W];K.age+=ie*(1+.31*V+we*(K.age<K.snowLife?3.7:1.04));let ue=K.life-K.age;if(ue<=0||K.y<0||K.y>n||K.x<0||K.x>1.5)continue;let se=K.snowLife>0?Math.min(1,Math.max(0,1.31-1.31*K.age/K.snowLife)):0,Le=K.r*(1+se*.978)+se*.0019,ye=K.alpha*Math.min(1,ue*1.48)*Math.min(1,.53+K.age*8.5);if(se<.23&&K.slip){let Ae=.53+.47*a(K.age*4.53+K.phase),Pe=((.017+6.84*K.r)*K.drag*(.1+Ae*1.36)+we*.016)*(K.wash?2.36:1);K.dy+=(-Pe+.024*V-K.dy)*Math.min(1,ie*11);let Ve=(.48*M+.26*a(K.phase+K.age*8.4))*Pe;K.dx+=(Ve-K.dx)*Math.min(1,ie*7),K.y+=K.dy*ie,K.x+=K.dx*ie,de&&(h.strokeStyle="#00db8a",h.globalAlpha=.22,h.lineCap="round",h.lineWidth=K.r*.515,h.beginPath(),h.moveTo(K.ox,K.oy),h.lineTo(K.x,K.y),h.stroke(),s()<.24&&v(K.ox,K.oy,K.r*.455,.55,!0),K.ox=K.x,K.oy=K.y)}let Re=Math.floor(K.y*100)*150+Math.floor(K.x*100);if(se<.25&&Re>=0&&Re<z.length){let Ae=z[Re],Pe=Ae<0?null:F[Ae];if(Pe&&(Pe.x-K.x)**2+(Pe.y-K.y)**2<.42*(Pe.r+K.r)**2){Pe.r=Math.min(.0084,Math.hypot(K.r,Pe.r)),Pe.slip=Pe.r>.0055;continue}z[Re]=R}F[R]=K;let Ge=Math.min(.61,Math.abs(K.dy)*7);N.setXYZW(R,K.x,K.y,Le,Ge),P.setXYZW(R,se,K.seed,ye,-K.dx*5),R++}F.length=R,U.instanceCount=R,N.needsUpdate=P.needsUpdate=!0}return function(we,V,Ce,Me=1.65){let ve=Number.isFinite(Me)?Math.max(0,Math.min(2.5,Me)):1.65,de=ve/1.65,_e=V.wipe||0,fe=V.light||0,R=V.lamp||0,M=V.wash||0,W=V.defrost?1:(V.heat||0)*.066;if(_.dayMode.value=V.day?1:0,_.canBend.value=+(V.quality>0),_.lantern.value.set(.294+.063*(V.lampX||0),.924+.052*(V.lampZ||0)),_.lamp.value=R,_.cold.value=V.cold?1:0,_.traffic.value=V.traffic||0,_.beam.value=fe===2?1:fe*.66,k.color.setScalar(.39+.91*R+.18*fe),I+=(.12-.108*W-I)*(1-Math.exp(-we*(.058+.63*W))),_.mist.value=I*Math.min(1,de),_e!==le)for(let ye of G)ye.model.rotation.z=ye.start+(ye.end-ye.start)*_e;if(Z=M>0?3.8:Math.max(0,Z-we),!ve&&!Z){D.visible&&(D.visible=T.visible=!1,F.length=U.instanceCount=0,h.clearRect(-.01,-.01,1.5+.02,n+.02),_.smear.value=Y=oe=b=0),J=0,le=_e,ee=M;return}D.visible=T.visible=!0;let K=ve!==J;if(K){let ye=(ve-Math.max(0,J))/1.65;if(ye<0){h.globalCompositeOperation="destination-out",h.globalAlpha=Math.min(1,1-ve/J),h.fillRect(0,0,1.5,n),h.globalCompositeOperation="source-over";for(let Re of F)!Re.wash&&s()*J>ve&&(Re.life=0)}else if(ye>0){m(1920*ye,W),d(11440*ye),x(216*ye);for(let Re=0;Re<Math.ceil(482*ye);Re++)X(s()*1.5,s()*n,W,!0)}J=ve}if(we<=0&&!K)return;oe+=we,b+=we;let ue=_e!==le,se=Math.min(1,Math.abs(Ce.speed||0)/24);_.smear.value=ue?Math.min(1,de+M):_.smear.value*Math.exp(-we*(.87+.96*W));let Le=oe>=.097;if(Le&&(b>.8-.46*W&&(h.globalCompositeOperation="destination-out",h.globalAlpha=1-Math.exp(-b*(.049+.081*se+W*.24)),h.fillRect(0,0,1.5,n),h.globalCompositeOperation="source-over",b=0),m(Math.floor((82+193*se)*de*oe),W),d(Math.floor((204+171*se)*de*oe)),s()<.49*de&&!W&&x(1),oe=0),Se(we,W,se,ve,Ce,M,Le,_e),!K&&!Le&&!ue&&M===0){ee=M;return}if(M>0&&(M>ee||M>1.08))for(let ye of[.32,.94])for(let Re=0;Re<Math.ceil(720*we);Re++){let Ge=Math.sqrt(s());v(ye+Ge*(s()-.5)*.53,.033+Ge*(.115+.24*s()),s()*.009+.001,.63,!0)}if(ue)for(let ye of G)B(ye,le,_e);le=_e,ee=M,f.needsUpdate=!0}}function kf({s:i,opt:e,action:t,save:n,sound:r,ym:s,bind:a}){let o=F=>document.getElementById(F),c={back:"M6 4h2v16H6z M19 4v16L8 12z",next:"M16 4h2v16h-2z M5 4l11 8-11 8z",play:"M6 3.8v16.4l14-8.2z",pause:"M5 4h5v16H5z M14 4h5v16h-5z",list:"M3 5h14v2H3z M3 11h10v2H3z M3 17h8v2H3z M15 12l7 4.5-7 4.5z",close:"M5 6.4 6.4 5l5.6 5.6L17.6 5 19 6.4 13.4 12l5.6 5.6-1.4 1.4L12 13.4 6.4 19 5 17.6l5.6-5.6z",file:"M2 5h8l2 2h10v13H2z M11 9v3H8v2h3v3h2v-3h3v-2h-3V9z"},l=F=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="'+c[F]+'"/></svg>',u=(F,z,X)=>'<button type="button" id="'+F+'" data-action="'+z+'">'+l(X)+"</button>",h=o("deck");h.innerHTML=`
  <div id="dList" hidden>
   <div class="dHead"><strong>\u0421\u043F\u0438\u0441\u043E\u043A \u0442\u0440\u0435\u043A\u043E\u0432</strong><button id="dAdd" data-action="KeyL">+ \u0410\u0443\u0434\u0438\u043E\u0444\u0430\u0439\u043B\u044B</button><button id="dFold" aria-label="\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u0441\u043F\u0438\u0441\u043E\u043A">`+l("close")+`</button></div>
   <div id="dTracks"></div>
  </div>
  <div id="dBar">
   <div class="dKeys">`+u("dPrev","BracketLeft","back")+u("dPlay","KeyK","play")+u("dNext","BracketRight","next")+`</div>
   <button id="dDial" aria-controls="dList" aria-expanded="false" title="\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0441\u043F\u0438\u0441\u043E\u043A \u0442\u0440\u0435\u043A\u043E\u0432">
    <span class="dMeta"><span id="dSource"></span><span id="dCount"></span><span id="dTime"></span></span>
    <span class="dName"><strong id="dSong"></strong>`+l("list")+`</span><i id="dProgress"></i>
   </button>
   <div id="dMix">
    <div><button id="dFM" data-action="Digit2" aria-label="\u042D\u0444\u0444\u0435\u043A\u0442 \u0440\u0430\u0434\u0438\u043E">FM</button><input id="dRange" type="range" min="0" max="100" step="1" aria-label="\u042D\u0444\u0444\u0435\u043A\u0442 \u0440\u0430\u0434\u0438\u043E"><output id="dFx"></output></div>
    <div><button id="dMute" title="\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0438\u043B\u0438 \u0432\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A \u043C\u0443\u0437\u044B\u043A\u0438">VOL</button><input id="dLevel" type="range" min="0" max="100" step="1" aria-label="\u0413\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u044C \u043C\u0443\u0437\u044B\u043A\u0438"><output id="dVol"></output></div>
   </div>
   <div class="dTools">`+u("dFile","KeyL","file")+`<button id="dLink" data-action="KeyY">\u042F</button></div>
   `+u("dClose","KeyO","close")+`
  </div>`;let f=o("dBar"),p=o("dList"),g=o("dTracks"),v=o("dNote"),m=o("dHint"),d=o("pause"),x={Digit5:"\u0421\u043C\u0435\u043D\u0438\u0442\u044C \u0430\u0440\u043E\u043C\u0430\u0442\u0438\u0437\u0430\u0442\u043E\u0440",KeyO:"\u041C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u0430",KeyY:"\u042F\u043D\u0434\u0435\u043A\u0441 \u041C\u0443\u0437\u044B\u043A\u0430 \u0438 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438",KeyK:"\u0418\u0433\u0440\u0430\u0442\u044C",KeyL:"\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0430\u0443\u0434\u0438\u043E\u0444\u0430\u0439\u043B\u044B",BracketLeft:"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0439 \u0442\u0440\u0435\u043A",BracketRight:"\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u0442\u0440\u0435\u043A",Minus:"\u0422\u0438\u0448\u0435",Equal:"\u0413\u0440\u043E\u043C\u0447\u0435",Digit2:"\u042D\u0444\u0444\u0435\u043A\u0442 \u0440\u0430\u0434\u0438\u043E"},_=i.radioFx||.67,y=i.volume||.48,L=r.tracks(),C="",E=-1,D=i.trackIndex,w,S=F=>String(F).padStart(2,"0"),U=F=>Math.floor(F/60)+":"+S(Math.floor(F%60)),N=F=>Math.round(F*100);function P(){for(let[F,z,X]of[["dRange","dFx",i.radioFx],["dLevel","dVol",i.volume]]){let re=N(X);o(F).value=re,o(F).style.setProperty("--pos",re+"%"),o(F).setAttribute("aria-valuetext",re+"%"),o(z).textContent=re+"%"}o("dFM").setAttribute("aria-pressed",!!i.radioFx),o("dMute").setAttribute("aria-pressed",!i.volume),o("dMute").setAttribute("aria-label",i.volume?"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A \u043C\u0443\u0437\u044B\u043A\u0438":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A \u043C\u0443\u0437\u044B\u043A\u0438")}function T(F,z){let X=Math.max(0,Math.min(1,N(z)/100));F==="volume"?(i.radioKey=X>i.volume?"Equal":"Minus",i.radioTouch=.6,X&&(y=X)):X&&(_=X),i[F]=e[F]=X,n(),P()}function k(){T("radioFx",i.radioFx?0:_)}function O(){return p.hidden?!1:(p.hidden=!0,o("dDial").setAttribute("aria-expanded","false"),!0)}function G(F){if(p.hidden)return;g.querySelector("[aria-current]")?.removeAttribute("aria-current");let z=g.children[i.trackIndex];z?.setAttribute("aria-current","true"),F&&z?.scrollIntoView({block:"nearest"})}function B(){if(!O()){if(!g.childElementCount){let F=document.createDocumentFragment();L.forEach((z,X)=>{let re=document.createElement("button");re.dataset.track=X,re.innerHTML="<small>"+S(X+1)+"</small><span></span>"+l("play"),re.querySelector("span").textContent=z,re.title=z,F.append(re)}),g.append(F)}p.hidden=!1,o("dDial").setAttribute("aria-expanded","true"),G(!0)}}function b(){L=r.tracks(),O(),g.replaceChildren(),C=""}function oe(F){if(D=i.trackIndex,i.paused||i.deck||i.ym)return;let z=F==="Digit2"?i.radioFx?"\u042D\u0444\u0444\u0435\u043A\u0442 FM   "+N(i.radioFx)+"%":"\u0427\u0438\u0441\u0442\u044B\u0439 \u0437\u0432\u0443\u043A":F==="Minus"||F==="Equal"?"\u0413\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u044C   "+N(i.volume)+"%":i.audioError||(i.playing?"\u25B6  ":"\u2161  ")+i.track;v.textContent=z,v.hidden=!1,clearTimeout(w),w=setTimeout(()=>v.hidden=!0,1950)}function le(){if(i.paused||i.ym||(i.trackIndex!==D&&(oe(),G(!0)),!i.deck))return;let F=i.trackTitle,z=[i.trackIndex,i.playing,i.radioFx,i.audioError].join("/");z!==C&&(C=z,o("dPlay").innerHTML=l(i.playing?"pause":"play"),o("dPlay").setAttribute("aria-label",i.playing?"\u041F\u0430\u0443\u0437\u0430":"\u0418\u0433\u0440\u0430\u0442\u044C"),o("dPlay").title=(i.playing?"\u041F\u0430\u0443\u0437\u0430":"\u0418\u0433\u0440\u0430\u0442\u044C")+" \xB7 "+a("KeyK"),o("dCount").textContent=S(i.trackIndex+1)+" / "+S(L.length),o("dSource").textContent=(i.radioFx?"FM":"HI-FI")+(i.playing?"":" \xB7 \u2161"),o("dSong").textContent=i.audioError||F,o("dDial").setAttribute("aria-label",F+" \xB7 \u0421\u043F\u0438\u0441\u043E\u043A \u0442\u0440\u0435\u043A\u043E\u0432"),o("dDial").title=F+" \xB7 \u0421\u043F\u0438\u0441\u043E\u043A \u0442\u0440\u0435\u043A\u043E\u0432",G(!0),E=-1);let X=i.trackTime||0;Math.floor(X*5)!==E&&(E=Math.floor(X*5),o("dTime").textContent=U(X)+(i.trackDuration?" / "+U(i.trackDuration):""),o("dProgress").style.transform="scaleX("+Math.min(1,X/(i.trackDuration||1))+")")}function ee(){if(i.deck&&i.ym){let F=Math.min(.83,(innerWidth-38)/560,(innerHeight-96)/380);o("ySlot").style.setProperty("--scale",Math.max(.25,F))}}function Z(){I(),O(),v.hidden=!0,h.hidden=!i.deck||i.ym;let F=i.deck&&i.ym;if(d.setAttribute("aria-label",F?"\u041F\u043B\u0435\u0435\u0440 \u042F\u043D\u0434\u0435\u043A\u0441\u0430":"\u041F\u0430\u0443\u0437\u0430"),d.classList.toggle("quick",F),i.paused||(d.hidden=!F),!!i.deck)if(F)o("ym").hidden=!1,o("yReturn").textContent="\u041A \u0440\u0443\u043B\u044E  \xB7  "+a("KeyO"),o("scroller").scrollTop=0,ee();else{for(let z of f.querySelectorAll("button[data-action]")){let X=z.dataset.action,re=X==="KeyO"?"\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u043C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u0443":x[X];z.title=re+" \xB7 "+a(X),z.setAttribute("aria-label",re)}C="",P(),le()}}function I(F,z){if(m.hidden=!F||!x[z]||i.paused,m.hidden)return;let X=i.ym&&z!=="KeyL"&&z!=="Digit5"?"\u041F\u043B\u0435\u0435\u0440 \u042F\u043D\u0434\u0435\u043A\u0441\u0430":z==="KeyK"&&i.playing?"\u041F\u0430\u0443\u0437\u0430":x[z];m.textContent=X+"  \xB7  "+a(z),m.style.left=Math.max(6,Math.min(innerWidth-m.offsetWidth-6,F.clientX+12))+"px",m.style.top=Math.max(4,F.clientY-39)+"px"}function Y(F){if(F.ctrlKey||F.metaKey||!F.deltaY||i.ym||i.paused)return;F.preventDefault();let z=F.target===o("dRange")?"radioFx":"volume",X=Math.min(5,Math.max(1,Math.round(Math.abs(F.deltaY)/20)))/100;T(z,i[z]-Math.sign(F.deltaY)*X),oe(z==="volume"?"Equal":"Digit2")}function J(){o("game").focus({preventScroll:!0})}return h.addEventListener("click",F=>{let z=F.target.closest("button");if(z){if(r.unlock(),z.dataset.action)t(z.dataset.action,!0);else if(z.hasAttribute("data-track")){let X=Number(z.dataset.track);i.radioKey=X<i.trackIndex?"BracketLeft":"BracketRight",i.radioTouch=.6,r.select(X),r.fx("click"),O()}else z.id==="dDial"?B():z.id==="dFold"?O():z.id==="dMute"&&T("volume",i.volume?0:y);le(),i.paused||J()}}),o("dRange").oninput=F=>T("radioFx",F.target.value/100),o("dLevel").oninput=F=>T("volume",F.target.value/100),f.addEventListener("wheel",Y,{passive:!1}),o("yReturn").onclick=()=>{t("KeyO"),J()},o("yChange").onclick=()=>t("KeyY"),o("yRadio").onclick=()=>{s.disconnect(),Z(),J()},addEventListener("resize",ee),{show:Z,update:le,flip:k,adjust:T,fold:O,hint:I,notice:oe,library:b,wheel:Y}}function Of(i){let e=String(i??"").trim();if(e.length>4096)return null;/^<iframe\s/i.test(e)&&(e=e.match(/\ssrc\s*=\s*["']([^"']+)["']/i)?.[1]||""),e.startsWith("//")&&(e="https:"+e),/^music\.yandex\./i.test(e)&&(e="https://"+e);let t;try{t=new URL(e)}catch{return null}if(!/^https?:$/.test(t.protocol)||t.username||t.password||t.port||!/^music\.yandex\.(ru|com|by|kz|uz|net|com\.tr)$/.test(t.hostname))return null;let n=t.pathname.replace(/^\/(iframe\/?)?/,"").replace(/\/+$/,"");!n&&t.hash&&(n=t.hash.replace(/^#\/?/,"").split("?")[0]);let r=n.match(/^track\/(\d{1,15})\/(\d{1,15})$/);r&&(n="album/"+r[2]+"/track/"+r[1]);let s=n.match(/^users\/([a-z0-9_@.-]{1,100})\/playlists\/(\d{1,15})$/i);s&&(n="playlist/"+s[1]+"/"+s[2]);let a=n.match(/^artist\/(\d{1,15})(?:\/(?:tracks|albums|info|similar|compilations))?$/);a&&(n="artist/"+a[1]);let o=/^(?:album\/\d{1,15}\/)?track\/\d{1,15}$/.test(n),c=/^album\/\d{1,15}$/.test(n),l=/^playlists\/(?:[a-z]{1,10}\.)?[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(n),u=n.match(/^playlist\/([a-z0-9_@.-]{1,100})\/(\d{1,15})$/i);if(!(a||o||c||l||u)||u&&/^\.+$/.test(u[1]))return null;let h="https://music.yandex.ru/";return{url:h+(u?"users/"+u[1]+"/playlists/"+u[2]:n),src:h+"iframe/"+n,track:o,artist:!!a}}function Bf(i,e,t){let n=v=>document.getElementById(v),r=n("musicUrl"),s=n("yMessage"),a=n("ySlot"),o=n("yLink"),c=n("yVisit"),l="N5-Music-URL",u=null,h=v=>{s.textContent=v};function f(){i.ym=!1,u=null,a.replaceChildren(),a.hidden=!0,n("yStop").hidden=!0,n("yConnect").textContent="\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u044C",n("yStatus").textContent="\u041F\u043E \u0441\u0441\u044B\u043B\u043A\u0435",c.href="https://music.yandex.ru/",c.textContent="\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u042F\u043D\u0434\u0435\u043A\u0441 \u041C\u0443\u0437\u044B\u043A\u0443 \u2197",h("\u0412\u0441\u0442\u0430\u0432\u044C \u0441\u0441\u044B\u043B\u043A\u0443 \u0438\u0437 \u043C\u0435\u043D\u044E \xAB\u041F\u043E\u0434\u0435\u043B\u0438\u0442\u044C\u0441\u044F\xBB. \u0412\u0445\u043E\u0434 \u0432 \u0441\u0432\u043E\u0439 \u0430\u043A\u043A\u0430\u0443\u043D\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u0443 \u042F\u043D\u0434\u0435\u043A\u0441\u0430.")}function p(){f(),t()}function g(){let v=Of(r.value);if(!v){r.setCustomValidity("\u041D\u0443\u0436\u043D\u0430 \u0441\u0441\u044B\u043B\u043A\u0430 music.yandex.ru \u043D\u0430 \u0438\u0441\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044F, \u0442\u0440\u0435\u043A, \u0430\u043B\u044C\u0431\u043E\u043C \u0438\u043B\u0438 \u043E\u0442\u043A\u0440\u044B\u0442\u044B\u0439 \u043F\u043B\u0435\u0439\u043B\u0438\u0441\u0442."),r.reportValidity();return}if(r.value=v.url,i.playing&&e.toggle(),!u||u.src!==v.src){let m=document.createElement("iframe");m.title="\u041F\u043B\u0435\u0435\u0440 \u042F\u043D\u0434\u0435\u043A\u0441 \u041C\u0443\u0437\u044B\u043A\u0438",m.allow="autoplay; encrypted-media; fullscreen",m.referrerPolicy="no-referrer",m.src=v.src,m.height="414",a.hidden=!1,a.replaceChildren(m),u=m}i.ym=!0,c.href=v.url,c.textContent="\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0432 \u042F\u043D\u0434\u0435\u043A\u0441 \u041C\u0443\u0437\u044B\u043A\u0435 \u2197",n("yStatus").textContent="\u041F\u043B\u0435\u0435\u0440 \u042F\u043D\u0434\u0435\u043A\u0441\u0430",n("yStop").hidden=!1,n("yConnect").textContent="\u0417\u0430\u043C\u0435\u043D\u0438\u0442\u044C",h(v.artist?"\u0412\u044B\u0431\u0435\u0440\u0438 \u043F\u0435\u0441\u043D\u044E \u0432 \u043F\u043B\u0435\u0435\u0440\u0435 \u0438 \u043D\u0430\u0436\u043C\u0438 \u25B6, \u0437\u0430\u0442\u0435\u043C \xAB\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C\xBB. \u0412 \u043F\u043E\u0435\u0437\u0434\u043A\u0435 \u043E\u0442\u043A\u0440\u043E\u0439 \u044D\u0442\u043E\u0442 \u0436\u0435 \u043F\u043B\u0435\u0435\u0440 \u0441 \u043C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u044B.":"\u041D\u0430\u0436\u043C\u0438 \u25B6 \u0432 \u043F\u043B\u0435\u0435\u0440\u0435, \u0437\u0430\u0442\u0435\u043C \xAB\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C\xBB. \u0415\u0441\u043B\u0438 \u043F\u043B\u0435\u0435\u0440 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D, \u043E\u0442\u043A\u0440\u043E\u0439 \u0441\u0441\u044B\u043B\u043A\u0443 \u0443 \u042F\u043D\u0434\u0435\u043A\u0441\u0430. \u0421\u0432\u043E\u0435\u0439 \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u043E\u0439 \u0443\u043F\u0440\u0430\u0432\u043B\u044F\u0439 \u043D\u0430 \u0441\u0430\u0439\u0442\u0435 \u0441\u0435\u0440\u0432\u0438\u0441\u0430.");try{localStorage.setItem(l,v.url)}catch{}t()}f();try{r.value=Of(localStorage.getItem(l))?.url||""}catch{}return o.onsubmit=v=>{v.preventDefault(),g()},r.oninput=()=>r.setCustomValidity(""),n("yStop").onclick=()=>{r.value="",r.setCustomValidity("");try{localStorage.removeItem(l)}catch{}p()},{disconnect:p}}function Vf({garageUI:i,opt:e,preset:t,s:n,car:r,maps:s,save:a,action:o,world:c,resize:l,pause:u,sound:h}){let f=ee=>document.getElementById(ee),p=f("pane"),g=document.querySelector("nav"),v={packed:"\u0423\u043A\u0430\u0442\u0430\u043D\u043D\u044B\u0439 \u0441\u043D\u0435\u0433",loose:"\u0420\u044B\u0445\u043B\u044B\u0439 \u0441\u043D\u0435\u0433",wet:"\u041C\u043E\u043A\u0440\u044B\u0439 \u0430\u0441\u0444\u0430\u043B\u044C\u0442",ice:"\u041B\u0451\u0434",slush:"\u0421\u043D\u0435\u0436\u043D\u0430\u044F \u043A\u0430\u0448\u0430"},m=f("scroller"),d=Bf(n,h,B),x={Digit6:"\u0413\u0430\u0440\u0430\u0436 \u0438 \u043C\u0430\u0433\u0430\u0437\u0438\u043D",Digit5:"\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430 \u0441\u0430\u043B\u043E\u043D\u0430",Digit4:"\u0421\u043C\u0435\u043D\u0438\u0442\u044C \u0434\u0435\u043D\u044C \u0438 \u043D\u043E\u0447\u044C",Digit3:"\u0421\u043C\u0435\u043D\u0438\u0442\u044C \u0432\u0438\u0434 \u043A\u0430\u043C\u0435\u0440\u044B",Digit1:"\u0412\u0438\u0434 \u0438\u0437 \u0441\u0430\u043B\u043E\u043D\u0430",KeyY:"\u042F\u043D\u0434\u0435\u043A\u0441 \u041C\u0443\u0437\u044B\u043A\u0430",Enter:"\u0417\u0430\u0436\u0438\u0433\u0430\u043D\u0438\u0435",KeyW:"\u0413\u0430\u0437",KeyS:"\u0422\u043E\u0440\u043C\u043E\u0437 \u0438 \u0437\u0430\u0434\u043D\u0438\u0439 \u0445\u043E\u0434",KeyA:"\u041F\u043E\u0432\u043E\u0440\u043E\u0442 \u0432\u043B\u0435\u0432\u043E",KeyD:"\u041F\u043E\u0432\u043E\u0440\u043E\u0442 \u0432\u043F\u0440\u0430\u0432\u043E",Space:"\u0420\u0443\u0447\u043D\u0438\u043A",Period:"\u041F\u0435\u0440\u0435\u0434\u0430\u0447\u0430 \u0432\u044B\u0448\u0435",Comma:"\u041F\u0435\u0440\u0435\u0434\u0430\u0447\u0430 \u043D\u0438\u0436\u0435",ShiftLeft:"\u0421\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0435",KeyU:"\u041F\u043E\u043C\u043E\u0449\u044C \u0441 \u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0430\u043C\u0438",KeyF:"\u0411\u043B\u0438\u0436\u043D\u0438\u0439 \u0441\u0432\u0435\u0442",KeyG:"\u0414\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0432\u0435\u0442",KeyQ:"\u041B\u0435\u0432\u044B\u0439 \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u043D\u0438\u043A",KeyR:"\u041F\u0440\u0430\u0432\u044B\u0439 \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u043D\u0438\u043A",KeyV:"\u0410\u0432\u0430\u0440\u0438\u0439\u043A\u0430",KeyE:"\u041E\u0434\u0438\u043D \u0432\u0437\u043C\u0430\u0445",KeyC:"\u0420\u0435\u0436\u0438\u043C \u0449\u0451\u0442\u043E\u043A",KeyT:"\u041E\u043C\u044B\u0432\u0430\u0442\u0435\u043B\u044C",KeyB:"\u041F\u0435\u0447\u043A\u0430",KeyN:"\u041E\u0431\u0434\u0443\u0432 \u0441\u0442\u0435\u043A\u043B\u0430",KeyZ:"\u041E\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u0441\u0442\u0435\u043A\u043B\u043E",KeyX:"\u041F\u043E\u0434\u043D\u044F\u0442\u044C \u0441\u0442\u0435\u043A\u043B\u043E",KeyJ:"\u0421\u0438\u0433\u043D\u0430\u043B",KeyI:"\u0412\u0437\u0433\u043B\u044F\u0434 \u043D\u0430 \u0434\u043E\u0440\u043E\u0433\u0443",Tab:"\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0432 \u0437\u0435\u0440\u043A\u0430\u043B\u043E, \u043F\u043E\u043A\u0430 \u043D\u0430\u0436\u0430\u0442\u0430",KeyO:"\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u0443",Digit2:"\u042D\u0444\u0444\u0435\u043A\u0442 \u0440\u0430\u0434\u0438\u043E",KeyK:"\u041F\u0443\u0441\u043A \u0438 \u043F\u0430\u0443\u0437\u0430",BracketLeft:"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0439 \u0442\u0440\u0435\u043A",BracketRight:"\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u0442\u0440\u0435\u043A",Minus:"\u0422\u0438\u0448\u0435",Equal:"\u0413\u0440\u043E\u043C\u0447\u0435",KeyL:"\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0430\u0443\u0434\u0438\u043E\u0444\u0430\u0439\u043B\u044B",KeyM:"\u0420\u0435\u043C\u043E\u043D\u0442 \u043D\u0430 \u0434\u043E\u0440\u043E\u0433\u0435",KeyP:"\u0412\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u0434\u043E\u043C\u043E\u0439",Digit0:"\u0412\u044B\u0435\u0445\u0430\u0442\u044C \u043D\u0430 \u043F\u0430\u0440\u043A\u043E\u0432\u043A\u0443",KeyH:"\u041F\u043E\u0434\u0441\u043A\u0430\u0437\u043A\u0438"},_=["\u041F\u043E\u0435\u0437\u0434\u043A\u0430","\u041A\u0430\u043C\u0435\u0440\u0430","\u041A\u043B\u0430\u0432\u0438\u0448\u0438","\u0420\u0443\u043B\u044C","\u041C\u0443\u0437\u044B\u043A\u0430","\u0421\u0430\u043B\u043E\u043D","\u0413\u0430\u0440\u0430\u0436"],y=0,L=null,C=ee=>({Period:">",Comma:"<",ArrowLeft:"\u2190",ArrowRight:"\u2192",ArrowUp:"\u2191",ArrowDown:"\u2193",BracketLeft:"[",BracketRight:"]",Minus:"\u2212",Equal:"+",Space:"\u041F\u0440\u043E\u0431\u0435\u043B",ShiftLeft:"Shift",ShiftRight:"Shift R"})[ee]||ee.replace(/^Key|^Digit/,""),E=ee=>C(s[ee]||ee),D=kf({s:n,opt:e,action:o,save:a,sound:h,ym:d,bind:E}),w=(ee,Z)=>'<div class="line"><span>'+ee+"</span>"+Z+"</div>",S=(ee,Z)=>'<button id="'+ee+'">'+Z+"</button>",U=(ee,Z)=>'<label class="line">'+Z+'<input type=checkbox data-k="'+ee+'" '+(e[ee]?"checked":"")+"></label>";function N(ee,Z,I,Y,J=1,F=""){return'<label class="slider"><div class="title">'+Z+"<output>"+e[ee]+F+'</output></div><input data-k="'+ee+'" type="range" min="'+I+'" max="'+Y+'" step="'+J+'" value="'+e[ee]+'" data-unit="'+F+'"></label>'}function P(ee,Z,I,Y=0){return w(Z,'<select data-k="'+ee+'">'+I.map((J,F)=>"<option "+(F+Y===e[ee]?"selected":"")+' value="'+(F+Y)+'">'+J+"</option>").join("")+"</select>")}function T(ee,Z){return'<label class="slider"><div class="title">'+Z+"<output>"+Math.round(e[ee]*100)+'%</output></div><input type="range" min="0" max="1" step="0.01" value="'+e[ee]+'" data-k="'+ee+'"></label>'}function k(){let ee=f("map"),Z=ee.getContext("2d");Z.scale(1.14,1.14),Z.translate(344,340),Z.strokeStyle="#1c252b",Z.lineWidth=1;for(let I=-350;I<450;I+=50)Z.beginPath(),Z.moveTo(-400,I),Z.lineTo(400,I),Z.moveTo(I,-400),Z.lineTo(I,250),Z.stroke();Z.lineCap=Z.lineJoin="round",Z.fillStyle="#525f62",Z.fillRect(22,12,45,43);for(let I of c.road.paths.slice().reverse()){Z.beginPath();for(let{x:Y,z:J}of I.a)Z.lineTo(Y,J);I.loop&&Z.closePath(),Z.strokeStyle=I.kind==="forest"?"#94bcb4":"#566368",Z.lineWidth=I.w*.75,Z.stroke()}Z.strokeStyle="#c2c3b8",Z.lineWidth=3,Z.strokeRect(-21,-11,42,12),Z.font="bold 19px Arial",Z.fillStyle="#c5dcd5",Z.fillText("\u041E\u0431\u044A\u0435\u0437\u0434\u043D\u0430\u044F",-144,-175),Z.fillStyle="#dde2dd",Z.fillText("\u041F\u0430\u0440\u043A\u043E\u0432\u043A\u0430",79,35),Z.fillText("\u0414\u0432\u043E\u0440",20,111),Z.fillStyle="#ff994e",Z.translate(r.x,r.z),Z.rotate(r.yaw),Z.beginPath(),Z.moveTo(0,-18),Z.lineTo(12,11),Z.lineTo(0,7),Z.lineTo(-12,11),Z.closePath(),Z.strokeStyle="#121415",Z.lineWidth=5,Z.stroke(),Z.fill()}let O={cabin:"\u041E\u0431\u0449\u0438\u0439 \u0432\u0438\u0434",wheel:"\u0420\u0443\u043B\u044C",wood:"\u0412\u0441\u0442\u0430\u0432\u043A\u0438",scent:"\u041F\u043E\u0434\u0432\u0435\u0441\u043A\u0430"};function G(){let ee=n.studio,Z=Object.entries(O).map(([Y,J])=>'<button data-inspect="'+Y+'" class="'+(Y===ee?"active":"")+'">'+J+"</button>").join(""),I="";for(let[Y,[J,...F]]of Object.entries(er)){let z=e[Y],X=Y==="fresh"||Y==="texture",re=F.map(([Se,ie],we)=>{let V=X?ie:'<i style="--dye:'+ie+'"></i>';return'<button type="button" aria-pressed="'+(z===we)+'" aria-label="'+J+" \xB7 "+Se+'" title="'+Se+'" data-part="'+Y+'" data-number="'+we+'">'+V+"</button>"}).join("");I+='<section class="choice"><div class="title"><strong>'+J+"</strong><span>"+F[z][0]+'</span></div><div class="'+(X?"scents":"tones")+'">'+re+"</div></section>"}p.innerHTML='<div class="inspect">'+Z+"</div>"+I+'<button id="stockInterior">\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u0437\u0430\u0432\u043E\u0434\u0441\u043A\u043E\u0439 \u0441\u0430\u043B\u043E\u043D</button>'}function B(){let ee=n.studio;n.studio=y===5?ee||"cabin":null,f("pause").classList.toggle("studio",y===5||y===6),i.enter(y===6),f("pause").classList.toggle("garage",y===6),(n.preview||ee||n.studio)&&(n.preview=null,l());let Z=m.scrollTop;g.innerHTML=_.map((J,F)=>'<button data-tab="'+F+'" class="'+(F===y?"active":"")+'">'+J+"</button>").join(""),document.querySelector("time").textContent=n.clock,f("ym").hidden=y!==4,f("pause").classList.toggle("withMusic",y===4);let I='<div class="pair viewmode daylight" role="group" aria-label="\u0412\u0440\u0435\u043C\u044F \u0441\u0443\u0442\u043E\u043A"><button data-sun="day" aria-pressed="'+n.day+'" class="'+(n.day?"active":"")+'">\u0414\u0435\u043D\u044C</button><button data-sun="night" aria-pressed="'+!n.day+'" class="'+(n.day?"":"active")+'">\u041D\u043E\u0447\u044C</button></div>',Y=()=>'<div class="pair viewmode"><button data-view="in" class="'+(n.exterior?"":"active")+'">\u0421\u0430\u043B\u043E\u043D\u3000'+E("Digit1")+'</button><button data-view="out" class="'+(n.exterior?"active":"")+'">\u041E\u0442 \u0442\u0440\u0435\u0442\u044C\u0435\u0433\u043E \u043B\u0438\u0446\u0430\u3000'+E("Digit3")+"</button></div>";if(y===0){let J=r.disabled?"\u041D\u0435\u0442 \u0445\u043E\u0434\u0430":r.damage>.02?"\u041F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u044F "+Math.round(r.damage*100)+"%":r.running?"\u041C\u043E\u0442\u043E\u0440 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442":"\u041C\u043E\u0442\u043E\u0440 \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D";if(p.innerHTML=Y()+I+'<div class="title"><strong>'+i.name()+"</strong><span>"+J+'</span></div><canvas id="map" width=680 height=640></canvas><div class="pair">'+S("repair","\u0420\u0435\u043C\u043E\u043D\u0442")+S("park","\u041D\u0430 \u043F\u0430\u0440\u043A\u043E\u0432\u043A\u0443")+S("home","\u0414\u043E\u043C\u043E\u0439")+"</div><p>"+E("Enter")+" \u0437\u0430\u0436\u0438\u0433\u0430\u043D\u0438\u0435\u3000 "+E("KeyF")+" \u0444\u0430\u0440\u044B\u3000 "+E("KeyE")+" \u0434\u0432\u043E\u0440\u043D\u0438\u043A\u0438<br>"+["KeyW","KeyA","KeyS","KeyD"].map(E).join(" ")+" \u0438\u043B\u0438 \u0441\u0442\u0440\u0435\u043B\u043A\u0438\u3000 "+E("Space")+" \u0440\u0443\u0447\u043D\u0438\u043A\u3000 "+E("KeyH")+" \u043F\u043E\u0434\u0441\u043A\u0430\u0437\u043A\u0438<br>"+E("Digit0")+" \u043F\u0430\u0440\u043A\u043E\u0432\u043A\u0430\u3000 "+E("KeyP")+" \u0434\u0432\u043E\u0440\u3000 "+E("KeyM")+" \u0440\u0435\u043C\u043E\u043D\u0442</p>"+P("quality","\u0413\u0440\u0430\u0444\u0438\u043A\u0430",["\u042D\u043A\u043E\u043D\u043E\u043C\u043D\u0430\u044F","\u041E\u0431\u044B\u0447\u043D\u0430\u044F","\u0412\u044B\u0441\u043E\u043A\u0430\u044F"])+U("adaptive","\u041F\u043E\u0434\u0441\u0442\u0440\u0430\u0438\u0432\u0430\u0442\u044C \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u0435 \u043F\u043E\u0434 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0443")+U("arcade","\u0410\u0440\u043A\u0430\u0434\u043D\u044B\u0439 \u0434\u0440\u0438\u0444\u0442")+U("sport","\u0423\u0441\u043A\u043E\u0440\u0435\u043D\u043D\u044B\u0439 \u0440\u0430\u0437\u0433\u043E\u043D")+U("manual","\u041F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0442\u044C \u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0438 \u0432\u0440\u0443\u0447\u043D\u0443\u044E")+"<p>\u041C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u0430 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043A\u043B\u0430\u0432\u0438\u0448\u0435\u0439 "+E("KeyO")+", \u042F\u043D\u0434\u0435\u043A\u0441 \u041C\u0443\u0437\u044B\u043A\u0430 \u2014 "+E("KeyY")+". \u0423\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0439 "+E("Tab")+", \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043D\u0430\u0437\u0430\u0434. \u0412\u0440\u0430\u0449\u0430\u0439 \u043A\u0430\u043C\u0435\u0440\u0443 \u043C\u044B\u0448\u044C\u044E. \u041F\u0440\u0430\u0432\u044B\u0439 \u043A\u043B\u0438\u043A \u0438\u043B\u0438 "+E("KeyI")+" \u0432\u0435\u0440\u043D\u0451\u0442 \u0432\u0437\u0433\u043B\u044F\u0434 \u043D\u0430 \u0434\u043E\u0440\u043E\u0433\u0443. \u041D\u0430 \u043F\u0440\u0438\u0431\u043E\u0440\u043D\u043E\u0439 \u043F\u0430\u043D\u0435\u043B\u0438 \u043C\u043E\u0436\u043D\u043E \u043D\u0430\u0436\u0438\u043C\u0430\u0442\u044C \u043A\u043D\u043E\u043F\u043A\u0438.</p>",p.insertAdjacentHTML("beforeend",'<p class="credits">\u041C\u043E\u0434\u0435\u043B\u044C <a target="_blank" rel="noopener noreferrer" href="https://sketchfab.com/3d-models/bmw-e34-stance-style-ffe1a3a1bcb34e0bb80f1aa41c9edb46">BMW E34 [stance style]</a> \xB7 Myedsu<br>\u0414\u0438\u0441\u043A\u0438 <a target="_blank" rel="noopener noreferrer" href="https://sketchfab.com/3d-models/bbs-lm-93fbcf56ebab4be99f00b8b1246b6010">BBS LM</a> \xB7 Lexyc16\u3000<a target="_blank" rel="noopener noreferrer" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a><br>\u0414\u043B\u044F \u0438\u0433\u0440\u044B \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u044B \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B, \u0441\u0432\u0435\u0442, \u043F\u043E\u0434\u0432\u0435\u0441\u043A\u0430, \u043D\u043E\u043C\u0435\u0440\u043D\u044B\u0435 \u0437\u043D\u0430\u043A\u0438 \u0438 \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u044F.</p>'),k(),r.damage>0){let F=[r.leftLight<.7&&"\u041B\u0435\u0432\u0430\u044F \u0444\u0430\u0440\u0430 \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0430",r.rightLight<.7&&"\u041F\u0440\u0430\u0432\u0430\u044F \u0444\u0430\u0440\u0430 \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0430",r.wheels.some(z=>z.locked)&&"\u0417\u0430\u043A\u043B\u0438\u043D\u0438\u043B\u043E \u043A\u043E\u043B\u0435\u0441\u043E",Math.abs(r.pull)>.014&&"\u041D\u0430\u0440\u0443\u0448\u0435\u043D\u043E \u0440\u0443\u043B\u0435\u0432\u043E\u0435 \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435",!r.running&&"\u0414\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u044C \u0437\u0430\u0433\u043B\u043E\u0445"].filter(Boolean);F.length&&f("map").insertAdjacentHTML("afterend","<p>"+F.join(" \xB7 ")+"</p>")}f("repair").onclick=()=>{o("KeyM",!0),u(!1)},f("home").onclick=()=>{o("KeyP",!0),u(!1)},f("park").onclick=()=>{o("Digit0",!0),u(!1)},f("map").insertAdjacentHTML("afterend",e.arcade?"<p>\u0414\u043B\u044F \u0434\u0440\u0438\u0444\u0442\u0430 \u0440\u0430\u0437\u0433\u043E\u043D\u0438\u0441\u044C \u043D\u0430 \u043F\u0430\u0440\u043A\u043E\u0432\u043A\u0435, \u0434\u0435\u0440\u0436\u0438 \u0433\u0430\u0437 \u0438 \u043F\u043E\u0432\u0435\u0440\u043D\u0438. \u041A\u043E\u0440\u043E\u0442\u043A\u043E \u043D\u0430\u0436\u043C\u0438 "+E("Space")+", \u0447\u0442\u043E\u0431\u044B \u0443\u0432\u0435\u043B\u0438\u0447\u0438\u0442\u044C \u0443\u0433\u043E\u043B \u0437\u0430\u043D\u043E\u0441\u0430. \u041E\u0442\u043F\u0443\u0441\u0442\u0438 \u0440\u0443\u043B\u044C \u0434\u043B\u044F \u0432\u044B\u0445\u043E\u0434\u0430.</p>":"<p>\u0414\u043B\u044F \u0437\u0430\u043D\u043E\u0441\u0430 \u043D\u0430 \u043F\u0430\u0440\u043A\u043E\u0432\u043A\u0435 \u043D\u0430\u0431\u0435\u0440\u0438 45\u201350 \u043A\u043C/\u0447. \u0423\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u044F \u0433\u0430\u0437, \u043D\u0430\u0436\u043C\u0438 "+E("KeyA")+" \u0438 \u043D\u0430 \u043F\u043E\u043B\u0441\u0435\u043A\u0443\u043D\u0434\u044B \u0437\u0430\u0436\u043C\u0438 "+E("Space")+". \u041E\u0442\u043F\u0443\u0441\u0442\u0438 \u0440\u0443\u0447\u043D\u0438\u043A, \u0447\u0435\u0440\u0435\u0437 \u0441\u0435\u043A\u0443\u043D\u0434\u0443 \u043E\u0442\u043F\u0443\u0441\u0442\u0438 "+E("KeyA")+" \u0438 \u0441\u0431\u0440\u043E\u0441\u044C \u0433\u0430\u0437.</p>")}if(y===1&&(p.innerHTML=Y()+I+N("brightness","\u042F\u0440\u043A\u043E\u0441\u0442\u044C \u043A\u0430\u043C\u0435\u0440\u044B",65,155,5,"%")+N("cabMotion","\u0414\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \u043A\u0430\u043C\u0435\u0440\u044B \u0432 \u0441\u0430\u043B\u043E\u043D\u0435",0,100,1,"%")+U("instruments","\u0421\u043F\u0438\u0434\u043E\u043C\u0435\u0442\u0440 \u0438 \u043E\u0447\u043A\u0438 \u0434\u0440\u0438\u0444\u0442\u0430")+(n.exterior?"<h2>\u041A\u0430\u043C\u0435\u0440\u0430 \u0437\u0430 \u043C\u0430\u0448\u0438\u043D\u043E\u0439</h2>"+N("chaseDist","\u0420\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0435",4.7,9.5,.1," \u043C")+N("chaseLift","\u0412\u044B\u0441\u043E\u0442\u0430",1.45,3.8,.05," \u043C")+"<p>\u041F\u043E\u0442\u044F\u043D\u0438 \u043C\u044B\u0448\u044C\u044E, \u0447\u0442\u043E\u0431\u044B \u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043C\u0430\u0448\u0438\u043D\u0443. \u041A\u043E\u043B\u0435\u0441\u043E \u043C\u0435\u043D\u044F\u0435\u0442 \u0440\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0435. \u0423\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0439 "+E("Tab")+", \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043D\u0430\u0437\u0430\u0434.</p>":"")+"<h2>\u042D\u0444\u0444\u0435\u043A\u0442\u044B</h2>"+N("grain","\u0417\u0435\u0440\u043D\u043E \u043F\u043B\u0451\u043D\u043A\u0438",0,2.8,.05)+N("precip","\u041A\u0430\u043F\u043B\u0438 \u0438 \u0441\u043D\u0435\u0433 \u043D\u0430 \u0441\u0442\u0435\u043A\u043B\u0435",0,2.5,.05)+N("blur","\u0421\u043C\u0430\u0437 \u0432 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0438",0,1.5,.05)+"<h2>\u041F\u043E\u0441\u0430\u0434\u043A\u0430</h2>"+N("height","\u0412\u044B\u0441\u043E\u0442\u0430",-6,7,.5," \u0441\u043C")+N("seat","\u0412\u043F\u0435\u0440\u0451\u0434 / \u043D\u0430\u0437\u0430\u0434",-5,10,.5," \u0441\u043C")+N("back","\u0421\u043F\u0438\u043D\u043A\u0430",-6,12,.5,"\xB0")+"<h2>\u041E\u0431\u044A\u0435\u043A\u0442\u0438\u0432 \u0438 \u0432\u0437\u0433\u043B\u044F\u0434</h2>"+N("fov","\u041F\u043E\u043B\u0435 \u0437\u0440\u0435\u043D\u0438\u044F",50,88,1,"\xB0")+N("pitch","\u041D\u0430\u043A\u043B\u043E\u043D \u0433\u043E\u043B\u043E\u0432\u044B",-3,25,.5,"\xB0")+N("sens","\u0427\u0443\u0432\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C \u043C\u044B\u0448\u0438",.25,2.7,.05)+N("motion","\u041F\u043E\u043A\u0430\u0447\u0438\u0432\u0430\u043D\u0438\u0435",0,1.5,.05)+N("shake","\u0422\u0440\u044F\u0441\u043A\u0430 \u043F\u0440\u0438 \u0443\u0434\u0430\u0440\u0435",0,1.5,.05)+N("bank","\u041D\u0430\u043A\u043B\u043E\u043D \u0432 \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u0430\u0445",0,10,.5,"\xB0")+U("lead","\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u0443 \u0432\u044B\u0445\u043E\u0434\u0430 \u0438\u0437 \u0437\u0430\u043D\u043E\u0441\u0430")+"<h2>\u0417\u0435\u0440\u043A\u0430\u043B\u0430</h2>"+[["rear","\u0421\u0430\u043B\u043E\u043D\u043D\u043E\u0435"],["left","\u041B\u0435\u0432\u043E\u0435"],["right","\u041F\u0440\u0430\u0432\u043E\u0435"]].map(([J,F])=>N(J,F+" \u043F\u043E \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u0438",-25,25,1,"\xB0")+N(J+"Y",F+" \u043F\u043E \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u0438",-13,13,1,"\xB0")).join("")+S("defaultCam","\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u0438\u0441\u0445\u043E\u0434\u043D\u0443\u044E \u043F\u043E\u0441\u0430\u0434\u043A\u0443"),f("defaultCam").onclick=()=>{for(let J of p.querySelectorAll("[data-k]"))e[J.dataset.k]=t[J.dataset.k];a(),l(),B()}),y===2&&(p.innerHTML="<h2>\u041A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u0430</h2><p>\u041D\u0430\u0436\u043C\u0438 \u043D\u0430 \u043A\u043B\u0430\u0432\u0438\u0448\u0443 \u0432 \u0441\u043F\u0438\u0441\u043A\u0435 \u0438 \u0437\u0430\u0434\u0430\u0439 \u043D\u043E\u0432\u0443\u044E. Esc \u043E\u0442\u043C\u0435\u043D\u0438\u0442 \u0432\u044B\u0431\u043E\u0440. \u041F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u043A\u043B\u0430\u0432\u0438\u0448 \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u0435\u0442\u0441\u044F \u043F\u0440\u0438 \u0441\u043C\u0435\u043D\u0435 \u044F\u0437\u044B\u043A\u0430.</p>"+Object.entries(x).map(([J,F])=>w(F,'<button data-key="'+J+'">'+(L===J?"\u041D\u0430\u0436\u043C\u0438\u2026":E(J))+"</button>")).join("")+"<p>\u0412 \u0440\u0443\u0447\u043D\u043E\u043C \u0440\u0435\u0436\u0438\u043C\u0435 \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0439 \u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0438 \u043A\u043B\u0430\u0432\u0438\u0448\u0430\u043C\u0438 &lt; \u0438 &gt;. \u041C\u0435\u0436\u0434\u0443 \u043F\u0435\u0440\u0432\u043E\u0439 \u0438 \u0437\u0430\u0434\u043D\u0435\u0439 \u0435\u0441\u0442\u044C \u043D\u0435\u0439\u0442\u0440\u0430\u043B\u044C. \u0423\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0439 \u0441\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0435, \u0447\u0442\u043E\u0431\u044B \u0440\u0430\u0437\u044A\u0435\u0434\u0438\u043D\u0438\u0442\u044C \u0434\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u044C \u0438 \u043A\u043E\u0440\u043E\u0431\u043A\u0443.</p>"+S("resetKey","\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u043A\u043B\u0430\u0432\u0438\u0448\u0438"),f("resetKey").onclick=()=>{for(let J in s)delete s[J];L=null,a(),B()}),y===3){let J=["\u041E\u0441\u044C 1","\u041E\u0441\u044C 2","\u041E\u0441\u044C 3","\u041E\u0441\u044C 4","\u041E\u0441\u044C 5","\u041E\u0441\u044C 6","\u041E\u0441\u044C 7","\u041E\u0441\u044C 8"];p.innerHTML='<h2>\u041A\u043E\u043D\u0442\u0440\u043E\u043B\u043B\u0435\u0440</h2><p id="padinfo"></p>'+N("curve","\u0427\u0443\u0432\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C \u0440\u0443\u043B\u044F",.35,1.65,.05)+N("dead","\u041C\u0451\u0440\u0442\u0432\u0430\u044F \u0437\u043E\u043D\u0430",0,.4,.01)+N("haptic","\u0421\u0438\u043B\u0430 \u0432\u0438\u0431\u0440\u0430\u0446\u0438\u0438",0,1,.05)+U("trail","\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u0445\u043E\u0434 \u0440\u0443\u043B\u044F \u043F\u0440\u0438 \u043E\u0442\u043F\u0443\u0441\u043A\u0430\u043D\u0438\u0438 \u043A\u043B\u0430\u0432\u0438\u0448")+U("wheel","\u0418\u0433\u0440\u043E\u0432\u043E\u0439 \u0440\u0443\u043B\u044C \u0441 \u043F\u0435\u0434\u0430\u043B\u044F\u043C\u0438")+P("steerAxis","\u0420\u0443\u043B\u044C",J)+P("gasAxis","\u0413\u0430\u0437",J)+P("brakeAxis","\u0422\u043E\u0440\u043C\u043E\u0437",J)+P("clutchAxis","\u0421\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0435",["\u041D\u0435\u0442",...J],-1)+U("invert","\u0418\u043D\u0432\u0435\u0440\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0445\u043E\u0434 \u043F\u0435\u0434\u0430\u043B\u0435\u0439")+"<p>\u041D\u0430 \u0433\u0435\u0439\u043C\u043F\u0430\u0434\u0435 \u043B\u0435\u0432\u044B\u0439 \u0441\u0442\u0438\u043A \u0443\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u0442 \u0440\u0443\u043B\u0451\u043C, \u043F\u0440\u0430\u0432\u044B\u0439 \u2014 \u0432\u0437\u0433\u043B\u044F\u0434\u043E\u043C. \u041A\u0440\u0435\u0441\u0442\u043E\u0432\u0438\u043D\u0430 \u0432\u043D\u0438\u0437 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u043C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u0443. \u041F\u043E\u043A\u0430 \u043E\u043D\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u0430, LB \u0438 RB \u043C\u0435\u043D\u044F\u044E\u0442 \u043F\u0435\u0441\u043D\u0438, Y \u0443\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u0442 \u043F\u0430\u0443\u0437\u043E\u0439. RT \u0438 LT \u043E\u0442\u0432\u0435\u0447\u0430\u044E\u0442 \u0437\u0430 \u0433\u0430\u0437 \u0438 \u0442\u043E\u0440\u043C\u043E\u0437. A \u0437\u0430\u043F\u0443\u0441\u043A\u0430\u0435\u0442 \u0434\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u044C, X \u0432\u043A\u043B\u044E\u0447\u0430\u0435\u0442 \u0444\u0430\u0440\u044B, B \u2014 \u0449\u0451\u0442\u043A\u0438, \u043D\u0430\u0436\u0430\u0442\u0438\u0435 \u043F\u0440\u0430\u0432\u043E\u0433\u043E \u0441\u0442\u0438\u043A\u0430 \u2014 \u0440\u0443\u0447\u043D\u0438\u043A. \u0414\u043B\u044F \u0432\u0438\u0431\u0440\u0430\u0446\u0438\u0438 \u043D\u0443\u0436\u043D\u0430 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0430 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430 \u0438 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430. \u0421\u0438\u043B\u043E\u0432\u043E\u0435 \u0441\u043E\u043F\u0440\u043E\u0442\u0438\u0432\u043B\u0435\u043D\u0438\u0435 \u0440\u0443\u043B\u044F \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E.</p>",b()}if(y===4){p.innerHTML='<div class="title" style="margin-bottom:12px"><strong style="font-size:18px">\u041C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u0430</strong>'+S("toDeck","\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0432 \u0438\u0433\u0440\u0435 \xB7 "+E("KeyO"))+'</div><div class="title"><span id="song"></span><b>'+(n.playing?"\u0418\u0433\u0440\u0430\u0435\u0442":"\u041F\u0430\u0443\u0437\u0430")+"</b></div><p>\u041D\u0430\u0436\u043C\u0438 "+E("KeyO")+", \u0447\u0442\u043E\u0431\u044B \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u043C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u0443. \u041D\u0430\u0436\u043C\u0438 \u043D\u0430 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043F\u0435\u0441\u043D\u0438 \u0434\u043B\u044F \u0432\u044B\u0431\u043E\u0440\u0430 \u0438\u0437 \u0441\u043F\u0438\u0441\u043A\u0430. \u041A\u043B\u0430\u0432\u0438\u0448\u0438 "+E("BracketLeft")+" \u0438 "+E("BracketRight")+" \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u044E\u0442 \u0442\u0440\u0435\u043A\u0438, "+E("KeyK")+' \u0432\u043A\u043B\u044E\u0447\u0430\u0435\u0442 \u043F\u0430\u0443\u0437\u0443.</p><div class="pair">'+S("prev","\u041D\u0430\u0437\u0430\u0434")+S("pp",n.playing?"\u041F\u0430\u0443\u0437\u0430":"\u0418\u0433\u0440\u0430\u0442\u044C")+S("next","\u0414\u0430\u043B\u044C\u0448\u0435")+"</div><br>"+T("volume","\u0413\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u044C")+T("radioFx","\u042D\u0444\u0444\u0435\u043A\u0442 \u0440\u0430\u0434\u0438\u043E \xB7 FM")+'<p id="radioHelp">\u041F\u0440\u0438 0% \u0437\u0432\u0443\u043A \u0447\u0438\u0441\u0442\u044B\u0439. \u0427\u0435\u043C \u0432\u044B\u0448\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435, \u0442\u0435\u043C \u0441\u0438\u043B\u044C\u043D\u0435\u0435 \u0438\u0441\u043A\u0430\u0436\u0435\u043D\u0438\u044F \u0438 \u0448\u0443\u043C \u044D\u0444\u0438\u0440\u0430. \u041A\u043B\u0430\u0432\u0438\u0448\u0430 '+E("Digit2")+" \u0432\u043A\u043B\u044E\u0447\u0430\u0435\u0442 \u0438 \u043E\u0442\u043A\u043B\u044E\u0447\u0430\u0435\u0442 \u044D\u0444\u0444\u0435\u043A\u0442.</p>"+S("local","\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0430\u0443\u0434\u0438\u043E\u0444\u0430\u0439\u043B\u044B")+"<h2>\u0417\u0432\u0443\u043A \u0432 \u0441\u0430\u043B\u043E\u043D\u0435</h2>"+N("motorLevel","\u0414\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u044C",0,1.35,.05)+N("roadLevel","\u0414\u043E\u0440\u043E\u0433\u0430 \u0438 \u0432\u0435\u0442\u0435\u0440",0,1.35,.05)+N("fxLevel","\u041C\u0435\u0445\u0430\u043D\u0438\u0437\u043C\u044B \u0438 \u0443\u0434\u0430\u0440\u044B",0,1.35,.05)+"<p>\u041C\u0443\u0437\u044B\u043A\u0430 \u0441 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u0434\u043E \u0437\u0430\u043A\u0440\u044B\u0442\u0438\u044F \u0438\u0433\u0440\u044B. \u0417\u0432\u0443\u043A \u0432\u043E\u0437\u043E\u0431\u043D\u043E\u0432\u0438\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u0432\u044B\u0445\u043E\u0434\u0430 \u0438\u0437 \u043C\u0435\u043D\u044E.</p><p>"+n.audioError+"</p>",f("toDeck").onclick=()=>{u(!1),o("KeyO")},n.ym?(f("song").textContent="\u0412\u0445\u043E\u0434 AUX",f("song").nextElementSibling.textContent="\u042F\u043D\u0434\u0435\u043A\u0441",f("pp").parentElement.hidden=!0,f("pane").querySelector("[data-k=volume]").closest("label").hidden=!0,f("pane").querySelector("[data-k=radioFx]").closest("label").hidden=!0,f("radioHelp").hidden=!0,f("song").parentElement.nextElementSibling.textContent="\u0412 \u0434\u043E\u0440\u043E\u0433\u0435 \u043D\u0430\u0436\u043C\u0438 "+E("KeyO")+", \u0447\u0442\u043E\u0431\u044B \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u043F\u043B\u0435\u0435\u0440 \u042F\u043D\u0434\u0435\u043A\u0441\u0430. \u041E\u043D \u0432\u043E\u0441\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0438\u0442 \u043C\u0443\u0437\u044B\u043A\u0443 \u043D\u0430\u043F\u0440\u044F\u043C\u0443\u044E, \u0431\u0435\u0437 \u044D\u0444\u0444\u0435\u043A\u0442\u0430 FM.",f("local").insertAdjacentHTML("beforebegin",S("radioBack","\u0412\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043A \u043C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u0435")),f("radioBack").onclick=()=>d.disconnect()):f("song").textContent=n.track;for(let[J,F]of[["prev","BracketLeft"],["next","BracketRight"],["pp","KeyK"],["local","KeyL"]])f(J).onclick=()=>{o(F,!0),B()}}y===5&&G(),y===6&&(p.innerHTML=i.html(N)),m.scrollTop=Z}function b(ee){f("padinfo")&&(f("padinfo").textContent=ee?ee.id+" \xB7 "+ee.axes.map((Z,I)=>I+1+" = "+Z.toFixed(2)).join("\u3000"):"\u041D\u0430\u0436\u043C\u0438 \u043B\u044E\u0431\u0443\u044E \u043A\u043D\u043E\u043F\u043A\u0443 \u043D\u0430 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0451\u043D\u043D\u043E\u043C \u0433\u0435\u0439\u043C\u043F\u0430\u0434\u0435 \u0438\u043B\u0438 \u0440\u0443\u043B\u0435.")}g.onclick=ee=>{ee.target.dataset.tab&&(y=Number(ee.target.dataset.tab),L=null,m.scrollTop=0,B())},p.onclick=ee=>{let Z=ee.target.closest("button");if(y===6&&Z&&i.click(Z)){B();return}if(Z?.dataset.part){let I=Z.dataset.part;e[I]=Number(Z.dataset.number),n.studio={fresh:"scent",texture:"wheel",gloves:"wheel",wrap:"wheel",seam:"wheel",inserts:"wood"}[I]||"cabin",a(),B();return}if(Z?.dataset.inspect){n.studio=Z.dataset.inspect,B();return}if(Z?.id==="stockInterior"){Object.assign(e,Xa),n.studio="cabin",a(),B();return}if(ee.target.dataset.sun){ee.target.dataset.sun==="day"!==n.day&&o("Digit4",!0);return}if(ee.target.dataset.view){ee.target.dataset.view==="out"!==n.exterior&&(o("Digit3",!0),B());return}ee.target.dataset.key&&(L=ee.target.dataset.key,B())},p.oninput=ee=>{let Z=ee.target,I=Z.dataset.k;if(Z.id==="customPaint"){i.paint(Z.value),f("paintName").textContent=n.enamel.toUpperCase(),p.querySelectorAll("[data-color]").forEach(Y=>Y.setAttribute("aria-pressed",String(Y.dataset.color===n.enamel)));return}if(I==="coating"&&i.cover(+Z.value),!!I){if(I==="radioFx"||I==="volume"){D.adjust(I,Number(Z.value)),Z.parentNode.querySelector("output").textContent=Math.round(100*e[I])+"%";return}if(e[I]=Z.type==="checkbox"?Z.checked:Number(Z.value),I==="arcade"){a(),B();return}Z.type==="range"&&(Z.parentNode.querySelector("output").textContent=Z.value+Z.dataset.unit),n.preview=I.match(/^(left|rear|right)/)?.[1],n.volume=e.volume,a(),l()}};function oe(ee){if(!L)return!1;if(ee!=="Escape"){let Z=Object.keys(x).find(I=>(s[I]||I)===ee);Z&&(s[Z]=s[L]||L),s[L]=ee}return L=null,a(),B(),!0}f("play").onclick=()=>u(!1),f("settings").onclick=()=>u(!0),f("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{f("full").textContent="\u041D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E"}},document.onfullscreenchange=()=>f("full").textContent=document.fullscreenElement?"\u0412 \u043E\u043A\u043D\u043E":"\u0412\u043E \u0432\u0435\u0441\u044C \u044D\u043A\u0440\u0430\u043D";function le(){let ee=Math.hypot(r.speed,r.lateral)*3.6,Z=ee>8&&r.speed>1?Math.round(Math.abs(r.drift)*180/Math.PI):0,I=Z>=4?"\u3000<strong>\u0417\u0430\u043D\u043E\u0441 "+Z+"\xB0</strong>":"";f("read").innerHTML="<strong>"+Math.round(ee)+" \u043A\u043C/\u0447</strong>\u3000"+(r.gear===0?"N":r.gear<0?"R":r.gear)+"\u3000"+(e.manual?"\u041C\u041A\u041F\u041F":"\u0410\u0432\u0442\u043E")+"\u3000"+v[r.wheels[0].surface]+I,f("tip").textContent=r.disabled?E("KeyM")+"  \u0440\u0435\u043C\u043E\u043D\u0442":(r.running?"":E("Enter")+"  \u0437\u0430\u0436\u0438\u0433\u0430\u043D\u0438\u0435\u3000"+E("KeyW")+"  \u043F\u043E\u0435\u0445\u0430\u0442\u044C\u3000")+E("KeyF")+"  \u0444\u0430\u0440\u044B\u3000"+E("KeyE")+"  \u0449\u0451\u0442\u043A\u0438\u3000"+E("Digit3")+"  \u043A\u0430\u043C\u0435\u0440\u0430\u3000"+E("Digit4")+(n.day?"  \u043D\u043E\u0447\u044C\u3000":"  \u0434\u0435\u043D\u044C\u3000")+E("Digit5")+"  \u0441\u0430\u043B\u043E\u043D\u3000"+E("KeyO")+"  \u043C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u0430\u3000"+E("Tab")+(n.exterior?"  \u043D\u0430\u0437\u0430\u0434\u3000":"  \u0437\u0435\u0440\u043A\u0430\u043B\u043E\u3000")+E("Digit0")+"  \u043F\u0430\u0440\u043A\u043E\u0432\u043A\u0430\u3000"+E("KeyH")+"  \u0441\u043A\u0440\u044B\u0442\u044C"}return{pad:b,capture:oe,refresh:B,status:le,ym:d,deck:D,open(ee=0){y=ee,L=null,f("pause").hidden=!1,B(),m.scrollTop=n.studio==="scent"?m.scrollHeight:0},close(){i.enter(!1),f("pause").hidden=!0,f("pause").classList.remove("studio"),L=null},hud(ee){f("hud").hidden=!ee}}}async function U1(){let i=H=>document.getElementById(H),e=Math.PI/180,t=(H,pe,A)=>H+(pe-H)*A,n=globalThis.__compact??matchMedia("(pointer:coarse)").matches,r={...Xa,cabMotion:8,instruments:!0,day:!0,brightness:100,seat:1.5,height:0,back:0,fov:66,pitch:9.5,sens:1,motion:.88,bank:5,grain:1.55,precip:1.65,chaseDist:6.1,chaseLift:2.15,exterior:n,blur:n?.1:.55,trail:!0,shake:.84,lead:!0,dead:.09,curve:1,quality:n?0:2,adaptive:!0,manual:!1,rear:0,rearY:0,left:0,leftY:0,right:0,rightY:0,motorLevel:1,fxLevel:.85,roadLevel:.92,volume:.48,radioFx:.67,wheel:!1,steerAxis:0,gasAxis:2,brakeAxis:3,clutchAxis:-1,invert:!0,haptic:.54,arcade:!0,sport:!0},s={};try{s=JSON.parse(localStorage.getItem("N5-03")||"{}")}catch{}let a=s.keys||{},o={...r,...s.opt};Lu(o),!s.v32&&o.grain===.6&&(o.grain=r.grain),!s.v33&&o.chaseDist===6.7&&o.chaseLift===2.55&&(o.chaseDist=r.chaseDist,o.chaseLift=r.chaseLift);function c(){try{localStorage.setItem("N5-03",JSON.stringify({opt:o,keys:a,v32:!0,v33:!0}))}catch{}}let l={day:o.day,brightness:o.brightness/100,exterior:o.exterior,time:0,clock:o.day?"12:17":"02:17",light:0,window:0,heat:0,defrost:!1,turn:0,blink:!1,wiper:0,wipe:0,wash:0,sweep:0,lamp:0,cold:!1,traffic:0,paused:!1,playing:!1,volume:o.volume,radioFx:o.radioFx,deck:!1,track:"",radioTouch:0,gas:0,hand:0,quality:o.quality};document.querySelector("#boot b").textContent=globalThis.__compact!=null?"\u041F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u043A\u0430 \u0433\u043E\u0440\u043E\u0434\u0430\u2026":l.clock;function u(){let H=(l.day?737:137)+Math.floor(l.time/60);l.clock=String(Math.floor(H/60)%24).padStart(2,"0")+":"+String(H%60).padStart(2,"0")}let h=i("game").getContext("webgl2",{antialias:!n,powerPreference:"high-performance",alpha:!1});if(!h)throw i("fail").hidden=!1,Error("WebGL 2");let f=new Aa({canvas:i("game"),context:h,antialias:!0});f.autoClear=!1,f.shadowMap.enabled=!0,f.shadowMap.type=nc;let p=Yu(f),g=qu(f),v=Wu(),m=zf(l,o),d=new Set,x=!1,_=!1,y=!1,L=null,C=null;function E(H){if(H.metaKey||H.ctrlKey||H.altKey)return;let pe=It(H);["KeyO","KeyY","KeyK","Digit5","Digit6"].includes(D(pe))&&!H.repeat&&(C=D(pe)),D(pe)==="Digit4"&&!H.repeat&&(x=!x),D(pe)==="Enter"&&!H.repeat&&(_=!0),D(pe)==="Digit0"&&!H.repeat&&(y=!0),["Digit3","Digit1"].includes(D(pe))&&!H.repeat&&(L=D(pe)),d.add(pe);try{m.unlock()}catch{}}function D(H){return Object.keys(a).find(pe=>a[pe]===H)||H}function w(H){d.delete(It(H))}function S(){d.clear(),x=_=y=!1,L=C=null}addEventListener("keydown",E,!0),addEventListener("keyup",w,!0),addEventListener("blur",S);let U=Df();U.catch(()=>{});let N=await Cf(),P=Uf(N.road.surface,N.town.nearby,(H,pe,A,q)=>{m.fx("impact",H),Ge=Math.max(Ge,H),Ae=pe,Pe=q});P.reset(0,105,0);let T=Fu(N.town.nearby),k=Gu(N.scene,N.u),O=Nu(N,k);k.root.visible=!1;let G=new Fn,B=new Bt(64,1,.015,7),b=new Bt(64,1,.045,182),oe={},le=[],ee={};for(let[H,pe,A,q]of[["rear",640,180,20],["left",384,220,36],["right",384,220,36]]){let te=oe[H]=new Zt(pe,A);ee[H]=te.texture,le.push({id:H,cam:new Bt(q,pe/A,.12,180),tex:te})}let Z=tf(G),I=await Lf(G,ee),Y=Ff(G,p),J=Ku(f,G);p.cover(G,B);let F,z,X=0,re=!0;if(globalThis.__compact===!1){let H=await U;globalThis.__detail=async(pe,A)=>{let q=H[pe]||N.u[pe]?.value;if(!q?.isTexture)return;let te=new Image;te.src=A,await te.decode(),q.image=te,q.needsUpdate=!0,re=!0}}let Se=Xu(H=>{let pe=H/Math.max(F,z);f.setDrawingBufferSize(F,z,pe),l.renderWidth=f.domElement.width});function ie(){F=innerWidth,z=innerHeight,l.quality=o.quality,l.brightness=o.brightness/100,Se.configure(Math.min(n?o.quality===0?896:1350:1/0,Math.max(F,z)*(devicePixelRatio||1)),o),B.aspect=b.aspect=F/z,re=!0}addEventListener("resize",ie),ie();let we=!1,V=!1,Ce=new Set,Me=!1,ve=-1,de=0,_e=0,fe=0,R=0,M=0,W=0,K=!1,ue=0,se=null,Le=[],ye=!1,Re=0,Ge=0,Ae=1,Pe="",Ve=0,qe=0,ke=0,at=0,Ke=Zc(l,P,o,c,ie,()=>{nt.reset(),T.reset(),v.reset(),Ge=0,Qe(!0)}),nt=Wc(Ke.reward),Q=wu(l,P,o,nt),Ie=Gc(l,Te,()=>m.unlock()),ce=Vf({garageUI:Ke,opt:o,preset:r,s:l,car:P,maps:a,save:c,action:Te,world:N,resize:ie,pause:xe,sound:m}),be={KeyW:"ArrowUp",KeyS:"ArrowDown",KeyA:"ArrowLeft",KeyD:"ArrowRight"},De=H=>Ie.down(H)||Ce.has(a[H]||H)||!!be[H]&&Ce.has(be[H])&&!Object.values(a).includes(be[H]);function Oe(){P.disabled||!P.running&&!P.starting&&(o.manual||(P.gear=1),P.ignite(),l.light||(l.light=1))}function $e(H){l.deck=H,K=H&&!l.exterior&&!l.ym&&Math.abs(P.speed)<1,K&&(_e=fe=ue=0),ce.deck.show()}function gt(){$e(!1),_e=fe=ue=0,Ce.delete(a.Tab||"Tab")}function Qe(H){l.exterior=o.exterior=!!H,gt(),M=W=R=0,T.reset(),re=!0,c()}function xe(H=!l.paused,pe=0,A=null){l.paused=H,Ie.release(),V=!1,Ce.clear(),qe=0,ue=0,re=!0,l.preview=null,l.studio=A,l.paused?($e(!1),ce.open(pe)):(ce.close(),Pt.focus({preventScroll:!0})),m.update(0,P)}function Te(H,pe=!1){if(pe&&(H==="ArrowUp"||H==="ArrowDown")&&(H=H==="ArrowUp"?"Period":"Comma"),H==="Escape"){l.deck?ce.deck.fold()||$e(!1):xe();return}if(l.paused&&!pe)return;if(H==="KeyY"){xe(!0,4);return}if(H==="Digit6"){xe(!0,6);return}if(H==="Digit5"){xe(!0,5,pe?"scent":"cabin");return}let A=["KeyK","BracketLeft","BracketRight","Minus","Equal","Digit2"];if(l.ym&&A.includes(H)){$e(!0);return}switch(A.includes(H)&&(l.radioKey=H),H){case"KeyW":case"KeyS":case"ArrowUp":case"ArrowDown":Oe();return;case"KeyA":case"KeyD":case"Space":case"ShiftLeft":case"Tab":return;case"Enter":P.ignite();break;case"KeyF":l.light=l.light?0:1;break;case"KeyG":l.light=l.light===2?1:2;break;case"KeyQ":case"KeyR":case"KeyV":{let q=H==="KeyQ"?-1:H==="KeyR"?1:2;l.turn=q===l.turn?0:q,ye=!1,Re=l.time;break}case"KeyE":ve<0&&(ve=0);break;case"KeyT":l.wash=1.5,ve=Math.max(ve,0),m.fx("washer");break;case"KeyC":l.wiper=(l.wiper+1)%4,l.wiper&&ve<0&&(ve=0);break;case"KeyB":l.heat=(l.heat+1)%4;break;case"KeyN":l.defrost=!l.defrost;break;case"KeyZ":case"KeyX":Ve=H==="KeyZ"?1:0,qe=pe?0:l.time+.001;break;case"KeyH":Me=!Me,ce.hud(Me);return;case"Digit4":l.day=o.day=!l.day,u(),re=!0,c(),l.paused&&ce.refresh();return;case"Digit3":Qe(!l.exterior);return;case"Digit1":Qe(!1);return;case"KeyO":$e(!l.deck);break;case"Digit2":ce.deck.flip();break;case"KeyI":gt();return;case"KeyK":m.toggle(),l.radioTouch=.6;break;case"BracketLeft":case"BracketRight":m.next(H==="BracketLeft"?-1:1),l.radioTouch=.6;break;case"Minus":case"Equal":ce.deck.adjust("volume",o.volume+(H==="Minus"?-.05:.05));break;case"KeyL":i("songs").click();return;case"Period":case"Comma":o.manual=!0,P.shift(H==="Period"?1:-1),c();break;case"KeyU":o.manual=!o.manual,c();break;case"KeyJ":m.fx("horn");return;case"KeyM":ot(!1);break;case"KeyP":ot(!0);break;case"Digit0":ot("parking");break;default:return}A.includes(H)&&ce.deck.notice(H),m.fx("click")}function ot(H){if(nt.reset(),H==="parking")P.reset(8,50,Math.PI/2),l.light=1,l.turn=0,P.ignite();else if(H)P.reset(0,105,0),l.light=0,l.turn=0;else{let pe=null,A=1/0;for(let q of N.road.paths)for(let te of q.a){let ae=(te.x-P.x)**2+(te.z-P.z)**2;ae<A&&!N.town.nearby(te.x,te.z).some(j=>(te.x-j.x)**2+(te.z-j.z)**2<(j.r+2.45)**2)&&(pe=te,A=ae)}if(pe){let q=pe.yaw;Math.cos(q-P.yaw)<0&&(q+=Math.PI),P.reset(pe.x,pe.z,q)}else P.reset(0,105,0);P.ignite()}Ge=R=M=W=0,v.reset(),T.reset(),gt(),re=!0}function It(H){if(/^Numpad[0123456]$/.test(H.code))return"Digit"+H.code.at(-1);if(H.code&&H.code!=="Unidentified")return H.code==="NumpadEnter"?"Enter":H.code;let pe=(H.key||"").toLowerCase(),A="\u0439\u0446\u0443\u043A\u0435\u043D\u0433\u0448\u0449\u0437\u0444\u044B\u0432\u0430\u043F\u0440\u043E\u043B\u0434\u044F\u0447\u0441\u043C\u0438\u0442\u044C".indexOf(pe);return A>=0&&pe?"Key"+"QWERTYUIOPASDFGHJKLZXCVBNM"[A]:/^[a-z]$/.test(pe)?"Key"+pe.toUpperCase():["\u0445","\u044A","[","]","-","=","+"].includes(pe)?{\u0445:"BracketLeft",\u044A:"BracketRight","[":"BracketLeft","]":"BracketRight","-":"Minus","=":"Equal","+":"Equal"}[pe]:/^[0123456]$/.test(pe)?"Digit"+pe:pe===" "?"Space":H.key||""}addEventListener("keydown",H=>{if(H.metaKey||H.altKey||H.ctrlKey)return;let pe=It(H);if(ce.capture(pe)){H.preventDefault();return}if(V&&["KeyW","KeyS","ArrowUp","ArrowDown","Enter","Digit0","KeyP","KeyM"].includes(D(pe))&&xe(!1),l.paused&&pe!=="Escape"){!H.repeat&&H.target.id!=="musicUrl"&&(D(pe)==="Digit4"?(H.preventDefault(),Te("Digit4",!0)):D(pe)==="Digit6"?(H.preventDefault(),l.garage?xe(!1):xe(!0,6)):D(pe)==="Digit5"?(H.preventDefault(),l.studio?xe(!1):xe(!0,5)):D(pe)==="KeyY"?(H.preventDefault(),xe(!1)):D(pe)==="KeyO"&&i("toDeck")&&(H.preventDefault(),xe(!1),Te("KeyO")));return}H.preventDefault();let A=Ce.has(pe);Ce.add(pe),(!A||["Minus","Equal"].includes(D(pe)))&&Te(D(pe));try{m.unlock()}catch{}},!0),addEventListener("keyup",H=>{let pe=It(H);Ce.delete(pe),["KeyX","KeyZ"].includes(D(pe))&&qe&&(l.time-qe>.25&&(Ve=l.window),qe=0)},!0),i("songs").onchange=H=>{H.target.files.length&&(l.ym&&ce.ym.disconnect(),m.load(H.target.files),l.radioKey="KeyL",l.radioTouch=.6,ce.deck.library(),l.paused?ce.refresh():ce.deck.show()),H.target.value=""};let yt=null,Ot=new ka;function zt(H){return l.exterior?null:(Ot.setFromCamera(new tt(H.clientX/F*2-1,1-H.clientY/z*2),B),I.pick(Ot))}let Pt=i("game");if(Pt.tabIndex=0,Pt.focus({preventScroll:!0}),removeEventListener("keydown",E,!0),removeEventListener("keyup",w,!0),removeEventListener("blur",S),!document.hidden){x&&Te("Digit4"),L&&Te(L),y?Te("Digit0"):_&&Te("Enter");for(let H of d)["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowLeft","ArrowDown","ArrowRight","Space","ShiftLeft"].includes(D(H))&&(Ce.add(H),Te(D(H)));C&&Te(C)}d.clear(),Pt.oncontextmenu=H=>H.preventDefault();let gn;Pt.addEventListener("wheel",H=>{if(l.paused||H.ctrlKey||H.metaKey)return;if(!l.exterior){!l.ym&&["Equal","Minus","BracketLeft","BracketRight","KeyK","KeyO","KeyL"].includes(zt(H))&&ce.deck.wheel(H);return}H.preventDefault();let pe=H.deltaY*(H.deltaMode===1?12:1);o.chaseDist=Math.round(100*wt(o.chaseDist+pe*.007,4.7,9.5))/100,clearTimeout(gn),gn=setTimeout(c,330)},{passive:!1}),Pt.onpointerleave=()=>ce.deck.hint(),Pt.onpointerdown=H=>{if(ce.deck.hint(),!l.paused){if(Pt.focus({preventScroll:!0}),m.unlock(),H.button===2){gt();return}yt={x:H.clientX,y:H.clientY,dist:0},Pt.setPointerCapture(H.pointerId)}},Pt.onpointermove=H=>{if(l.paused)return;if(!yt){let q=zt(H);Pt.style.cursor=q?"pointer":"grab",ce.deck.hint(H,q);return}let pe=H.clientX-yt.x,A=H.clientY-yt.y;yt.x=H.clientX,yt.y=H.clientY,yt.dist+=Math.abs(pe)+Math.abs(A),!(yt.dist<3)&&(Pt.style.cursor="grabbing",K&&(_e=.14*R,fe=.35*R,K=!1),_e+=pe*.0041*o.sens,fe=wt(fe+A*.0035*o.sens,-1.48,1.24),ue=H.clientX<5?-1:H.clientX>F-5?1:0)},Pt.onpointerup=H=>{if(!l.paused&&yt?.dist<4){let pe=zt(H);pe&&Te(pe,!0)}yt=null,ue=0,Pt.style.cursor="grab"},Pt.onpointercancel=()=>{yt=null,ue=0},addEventListener("blur",()=>{Ce.clear(),yt=null,ue=0;function H(){(P.running||P.starting)&&!l.paused&&(xe(!0),V=!0)}l.ym&&l.deck?setTimeout(()=>{document.hasFocus()||H()},0):H()}),addEventListener("visibilitychange",()=>{document.hidden&&!l.paused&&(xe(!0),V=!0),ke=0});function un(){try{se=Array.from(navigator.getGamepads?.()||[]).find(Boolean)}catch{return}if(!se)return;let H=se.buttons,pe={0:"Enter",1:"KeyE",2:"KeyF",3:"KeyK",4:"Comma",5:"Period",8:"KeyM",9:"Escape",10:"KeyI",12:"KeyG",13:"KeyO",14:"KeyQ",15:"KeyR"};l.deck&&!l.ym&&(pe[4]="BracketLeft",pe[5]="BracketRight");for(let A in pe){let q=H[A]?.pressed;q&&!Le[A]&&(m.unlock(),Te(pe[A])),Le[A]=q}if(X%5===0&&o.haptic&&!l.paused){let A=se.vibrationActuator,q=wt(.4*P.rumble+Ge+Math.abs(P.feedback||0)*.6),te=wt(.55*P.slip+.08*P.rumble);if(A?.playEffect&&q+te>.04)try{A.playEffect("dual-rumble",{duration:95,strongMagnitude:q*o.haptic,weakMagnitude:te*o.haptic}).catch(()=>{})}catch{}}}function vn(){let H=se?.buttons,pe=se?.axes,A=!!se&&o.wheel,q=He=>Math.sign(He)*wt((Math.abs(He)-o.dead)/(1-o.dead)),te=He=>He<0||pe?.[He]===void 0?0:wt((1+(o.invert?-1:1)*pe[He])*.5),ae=q(pe?.[A?o.steerAxis:0]||0),j=Number(De("KeyD"))-Number(De("KeyA")),Ee=De("KeyD")||De("KeyA"),ze=wt((Ee?j:ae)*o.curve,-1,1),Be=H?.[7]?.value>.05||H?.[6]?.value>.05||A&&te(o.gasAxis)>.55;return Be&&!we&&Oe(),we=Be,{steer:ze,keys:!A&&(Ee||Math.abs(ae)<.001),gas:De("KeyW")?1:A?te(o.gasAxis):H?.[7]?.value||0,brake:De("KeyS")?1:A?te(o.brakeAxis):H?.[6]?.value||0,hand:De("Space")?1:H?.[11]?.value||0,clutch:De("ShiftLeft")?1:A?te(o.clutchAxis):0,manual:o.manual,wheel:A,arcade:o.arcade,sport:o.sport,trail:o.trail}}function Ct(H,pe){N.town.tick(H),P.step(H,pe),N.pack.tick(P,H),nt.tick(P,H),Xc(P,l,o,H),N.pack.convoy(P,N.town.traffic,N.road.surface),(Math.abs(P.x)>306||Math.abs(P.z+60)>306)&&ot(!1),l.gas=P.throttle,l.hand=P.hand,l.repairKey=(a.KeyM||"KeyM").replace(/^Key|^Digit/,""),l.time+=H,Ge*=Math.exp(-H*5);let A=j=>1-Math.exp(-H*j);l.turn&&l.turn!==2&&(l.turn*P.steer>.035&&(ye=!0),ye&&P.steer*l.turn<.012&&(l.turn=0)),l.blink=!!l.turn&&(l.time-Re)%.84<.42,l.window+=wt(Ve-l.window,-H*.54,H*.54),l.wash=Math.max(0,l.wash-H),ve<0?(de-=H,(l.wash>0||l.wiper&&de<=0)&&(ve=0)):(ve+=H*(l.wiper===3?1.52:1.01),ve>=1&&(ve=-1,de=l.wiper===1?3.3:.076)),l.wipe=l.sweep=ve<0?0:Math.sin(Math.PI*ve)**2,l.radioTouch=Math.max(0,l.radioTouch-H),K&&(Math.abs(P.speed)>1.4||pe.gas>.1)&&(K=!1),R+=((K?1:0)-R)*A(8);let q=De("Tab")?1:0;W+=((q-M)*21*21-42*W)*H,M+=W*H,Math.abs(q-M)<1e-4&&(M=q,W=0),v.tick(H,P,l),l.exterior&&T.tick(H,P);let te=se&&!o.wheel&&se.axes[2]||0,ae=se&&!o.wheel&&se.axes[3]||0;_e+=H*o.sens*(ue*2.25+(Math.abs(te)>.18?te*2.74:0)),Math.abs(ae)>.18&&(fe=wt(fe+H*ae*2.2,-1.48,1.24)),u()}function jt(H){let pe=o.cabMotion*.01,A=Math.sin(P.yaw),q=Math.cos(P.yaw),te=Ge*o.shake*pe,ae=o.motion*pe,j=l.time,Ee=v.pose,ze=1-R,Be=o.lead?Ee.look*pe:0,He=Ee.bank*e*o.bank*pe*ze*(1-.91*M),Xe=_e+Be,Ne=o.pitch*e+fe+ae*Ee.nod+He*Math.sin(Xe)*.66+te*.047*Math.sin(j*77),Fe=Ee.side*ae+Ae*te*.036*Math.sin(j*53),et=o.height*.01+ae*(Ee.lift+Ee.breath)+te*.039*Math.sin(j*78),lt=(o.seat+o.back*.49)*.01+Ee.surge*ae;Fe+=.295*Ts.smoothstep(-Math.cos(Xe),.15,.98),Fe=t(Fe,.255,R),et=t(et,0,R),lt=t(lt,0,R);let rt=t(Ne,.49,R);Xe=t(Xe,.14,R);let bt=Ee.focus*Math.min(1,ae*1.15);if(B.fov=b.fov=t(Math.max(o.fov+bt,2*Math.atan(.79/B.aspect)/e),Math.max(30,2*Math.atan(.28/B.aspect)/e),R),M>0){let ne=Math.atan2(.248192-Fe,.48384+lt),me=Math.atan2(et-.12096,Math.hypot(.248192-Fe,.48384+lt)),Ue=ne-Xe;Xe+=Math.atan2(Math.sin(Ue),Math.cos(Ue))*M,rt=t(rt,me+.056,M),B.fov=b.fov=t(B.fov,Math.max(24,2*Math.atan(.264/B.aspect)/e),M)}if(B.fov=b.fov=Math.min(114,B.fov),l.paused&&l.preview){let ne={left:[-.52,.16],right:[1.24,.11],rear:[.69,-.214]}[l.preview];ne&&([Xe,rt]=ne,B.fov=b.fov=43,Fe=et=lt=0)}if(l.studio&&l.paused){let ne=i("pause").getBoundingClientRect(),me=ne.width>F*.92,Ue=me?0:ne.width,ge=me?ne.height:0,je={cabin:[.01,.021,.081,.254,.39,61,.724],wheel:[0,-.076,.046,0,.399,48,.522],scent:[.059,.022,.005,.381,.066,16,.146],wood:[.242,-.024,.016,.208,.47,41,.397]}[l.studio],Je,Ye;[Fe,et,lt,Xe,rt,Je,Ye]=je,B.fov=b.fov=Math.min(125,2*Math.atan(Math.max(Math.tan(.5*Je*e)*z/(z-ge),Ye*z/(F-Ue)))/e);for(let mt of[B,b])mt.setViewOffset(F,z,Ue*.5,ge*.5,F,z)}else(B.view?.enabled||b.view?.enabled)&&(B.clearViewOffset(),b.clearViewOffset());B.updateProjectionMatrix(),b.updateProjectionMatrix(),B.position.set(Fe,et,lt),B.rotation.set(-rt,-Xe,l.studio?0:(l.preview?0:He*Math.cos(Xe))+te*.035*Math.sin(j*67),"YXZ");let ht=l.garage||l.exterior&&!(l.paused&&(l.preview||l.studio));l.garage&&Yc(b,P,l.angle,i("pause").getBoundingClientRect(),F,z,l.carView);let Ze=l.garage||ht&&T.update(b,P,o,Ee,H,_e,fe,De("Tab"),Ge*o.shake,j),Nt=(ne,me,Ue,ge)=>ne.position.set(P.x+q*me-A*ge,Ue,P.z+A*me+q*ge);ht||(Nt(b,Fe-.335,1.254+et+P.heave*pe,lt+.1),b.rotation.set(-rt,-Xe-P.yaw,B.rotation.z+Math.max(-.012,Math.min(.012,P.roll*.21))*ae*Math.cos(Xe),"YXZ")),N.update(H,P,l),N.pack.upload(f,P),N.shadows(f,P,l,X),k.update(H,P,l,ht,o),O(f,P,l,ht),Y(H,l,P,o.precip),J(l),Z(P,l),I.update(H,P,l,o),m.update(H,P);let pt=o.quality===0?6:3;if(!ht)for(let ne=0;ne<3;ne++){let{id:me,tex:Ue,cam:ge}=le[ne];!re&&X%pt!==ne&&!(ne===0&&M>.24)||(Nt(ge,[0,-.88,.88][ne],ne?1.13:1.35,ne?-.5:1.97),ge.rotation.set(-.114+o[me+"Y"]*e,-P.yaw+Math.PI+[0,-.255,.255][ne]-o[me]*e,0,"YXZ"),N.draw(ge,!0,l.quality),f.setRenderTarget(Ue),f.clear(),f.render(N.scene,ge))}let he=re||Ze;re=!1,N.reflect(f,b,P,l,X),N.draw(b,!1,l.quality),p(N.scene,b,l,H,he?0:o.blur*(ht?1:.36),ht),ht||(f.clearDepth(),f.render(G,B)),g(l,o.grain),Q(b,ht,M>.1||l.paused,Ke.state.coins),Ie.update(),ce.deck.update(),Me&&ce.status(),i("boot").hidden||(i("boot").hidden=!0)}function fn(H){let pe=requestAnimationFrame(fn);try{it(H)}catch(A){cancelAnimationFrame(pe),Hf(A)}}function it(H){let pe=ke?wt((H-ke)/1e3,0,.22):.016;if(ke=H,X++,un(),l.paused){re&&jt(0),X%18===0&&ce.pad(se);return}X>=10&&Se.count(pe),at+=pe;let A=vn();for(;at+1e-11>=1/120;)Ct(1/120,A),at-=1/120;jt(pe)}requestAnimationFrame(fn)}function Hf(i){let e=document.getElementById("boot"),t=document.getElementById("fail");e.hidden=!0,t.hidden=!1,t.textContent="\u041D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u0438\u0433\u0440\u0443. "+i.message+" ";let n=document.createElement("button");n.textContent="\u0417\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u0437\u0430\u043D\u043E\u0432\u043E",n.onclick=()=>location.reload(),t.appendChild(n),console.error(i)}U1().catch(Hf);

/*
The MIT License

Copyright © 2010-2024 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

MIT License

Copyright (c) 2023 Arjun Barrett

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
