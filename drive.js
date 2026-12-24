function Hc(i,e,t){let n=document.createElement("section");n.id="touch",n.setAttribute("aria-label","\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435"),document.getElementById("game").after(n);let r=new Map,s=(a,c)=>{let l=document.createElement("div");l.className=a,n.append(l);for(let[u,h,f]of c){let m=document.createElement("button");m.dataset.drive=u,m.innerText=h,m.setAttribute("aria-label",f||h),l.append(m),m.onpointerdown=g=>{if(g.preventDefault(),!i.paused){if(m.hasPointerCapture?.(g.pointerId)===!1)try{m.setPointerCapture(g.pointerId)}catch{}t(),a!=="tools"&&(r.set(g.pointerId,u),m.classList.add("pressed")),e(u)}},m.onlostpointercapture=m.onpointercancel=m.onpointerup=g=>{r.delete(g.pointerId),m.classList.remove("pressed")},m.oncontextmenu=g=>g.preventDefault()}};s("tools",[["Escape","\u2161","\u041F\u0430\u0443\u0437\u0430"],["Digit6","\u0413\u0430\u0440\u0430\u0436"],["Digit3","\u041A\u0430\u043C\u0435\u0440\u0430"],["KeyO","\u266B","\u041C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u0430"],["KeyM","\u21BB","\u0420\u0435\u043C\u043E\u043D\u0442"]]),s("steer",[["KeyA","\u2039","\u0412\u043B\u0435\u0432\u043E"],["KeyD","\u203A","\u0412\u043F\u0440\u0430\u0432\u043E"]]),s("pedals",[["Space","\u0420\u0443\u0447\u043D\u0438\u043A"],["KeyS","\u0422\u043E\u0440\u043C\u043E\u0437","\u0422\u043E\u0440\u043C\u043E\u0437 \u0438 \u0437\u0430\u0434\u043D\u0438\u0439 \u0445\u043E\u0434"],["KeyW","\u0413\u0430\u0437"]]);function o(){r.clear(),n.querySelectorAll(".pressed").forEach(a=>a.classList.remove("pressed"))}return addEventListener("blur",o),{down:a=>{for(let c of r.values())if(c===a)return!0;return!1},update:()=>{n.hidden=i.paused||i.deck,n.hidden&&r.size&&o()},release:o}}function Gc(i){let e={total:0,best:0,pot:0,mult:1,time:0,left:0,result:0,last:0,coins:0,busted:!1,angle:0,points:[0,0,0,0],lastPoints:[0,0,0,0],reset:t,tick:r};function t(){e.time=e.pot=e.left=e.result=e.angle=e.last=e.coins=0,e.points.fill(0),e.busted=!1,e.mult=1}function n(s){let o=Math.floor(e.pot);for(let a=0;a<4;a++)e.lastPoints[a]=e.points[a];t(),!(o<2)&&(e.result=2.2,e.last=o,e.busted=s,s||(e.total+=o,e.best=Math.max(e.best,o),e.coins=i(o)))}function r(s,o){e.result=Math.max(0,e.result-o);let a=Math.hypot(s.speed,s.lateral),c=Math.abs(s.drift)*180/Math.PI;if(s.shock>.105||s.disabled||c>78){e.pot&&n(!0);return}if(a<4.2||s.speed<2.8||c<8||Math.abs(s.yawRate)<.075){e.left=Math.max(0,e.left-o),!e.left&&e.pot&&n(!1);return}e.pot||(e.busted=!1),e.time+=o,e.left=1.5,e.result=0,e.angle=c,e.mult=1+Math.min(4,Math.floor(e.time/1.6));let l=Math.min(1,(c-5)/29)*Math.min(1,(80-c)/24);for(let u=0;u<4;u++){let h=s.wheels[u],f=u<2?s.steer*(1+(u===1?1:-1)*.24):0,m=s.speed-s.yawRate*h.side,g=s.lateral+s.yawRate*h.fwd,v=Math.abs(g*Math.cos(f)-m*Math.sin(f)),d=Math.min(1,v/6),p=Math.min(1.35,h.load/3650)*(1-.36*h.damage),_=o*a*l*p*(1.22+d*7.7+3.1*h.slip)*e.mult;e.pot+=_,e.points[u]+=_}}return e}var oo=[["\u0413\u0440\u0430\u0444\u0438\u0442","#596373"],["\u0427\u0451\u0440\u043D\u044B\u0439 \u043E\u043D\u0438\u043A\u0441","#11141b"],["\u0410\u043B\u044C\u043F\u0438\u0439\u0441\u043A\u0438\u0439 \u0431\u0435\u043B\u044B\u0439","#f0f1ee"],["\u0422\u0438\u0442\u0430\u043D","#a0a9b5"],["\u041A\u0440\u0430\u0441\u043D\u044B\u0439 \u043B\u0430\u043A","#ca172f"],["\u0412\u0438\u0448\u043D\u044F","#690c26"],["\u041C\u0430\u043D\u0434\u0430\u0440\u0438\u043D","#ff6021"],["\u042F\u043D\u0442\u0430\u0440\u044C","#fcb72a"],["\u041C\u0430\u043B\u0430\u0445\u0438\u0442","#126349"],["\u041B\u0430\u0433\u0443\u043D\u0430","#06a6a6"],["\u041A\u043E\u0431\u0430\u043B\u044C\u0442","#1644c9"],["\u0422\u0435\u0445\u043D\u043E-\u0444\u0438\u043E\u043B\u0435\u0442\u043E\u0432\u044B\u0439","#59188d"]];function Wc(i){/^#[0-9a-f]{6}$/i.test(i.paint)||(i.paint=oo[0][1]),(!Number.isFinite(i.coating)||i.coating<0||i.coating>100)&&(i.coating=70)}function qc(i,e,t,n){let r=Math.hypot(i.lateral,i.speed),s=t.coating*.01,o=Math.min(1,r*.033),a=Math.max(i.bankLoad,...i.wheels.map(c=>c.plume));e.powder+=(s*(1-.59*o)-e.powder)*(1-Math.exp(-n*(.014+.043*o))),e.roadSnow+=(s*Math.min(1,.11+.27*i.slip+.87*a)-e.roadSnow)*(1-Math.exp(-n*(.017+.78*a+.07*i.slip)))}function Xc(i,e,t,n,r,s,o){let a=n.width>r*.92,c=a?0:n.width,l=a?n.height:0,u=Math.max(.24,(r-c)/(s-l)),h=e.yaw+t,f=Math.max(5.25,5.25/u+1.88)*(o===2?1.09:1);i.position.set(e.x-Math.sin(h)*f,1.53+f*.155,e.z+Math.cos(h)*f),i.fov=Math.min(104,2*Math.atan(Math.max(.36,.45/u)*s/(s-l))*180/Math.PI),i.lookAt(e.x,.73+e.heave,e.z),i.setViewOffset(r,s,c*.5,l*.5,r,s),i.updateProjectionMatrix(),i.updateMatrixWorld()}function Yc(i,e,t){let n=oo.find(r=>r[1]===e.paint)?.[0]||e.paint.toUpperCase();return'<div class="inspect bodyShots">'+[["\u0421\u043F\u0435\u0440\u0435\u0434\u0438",2.43],["\u0421\u0431\u043E\u043A\u0443",1.57],["\u0421\u0437\u0430\u0434\u0438",.67]].map(([r,s])=>`<button data-rotate="${s}" class="${i.angle===s?"active":""}">${r}</button>`).join("")+`</div>
  <div class="title"><strong>\u0426\u0432\u0435\u0442 \u043A\u0443\u0437\u043E\u0432\u0430</strong><span id="paintName">${n}</span></div>
  <div class="lacquers">`+oo.map(([r,s])=>`<button aria-label="${r}" title="${r}" style="--enamel:${s}" data-color="${s}" aria-pressed="${s===e.paint}"></button>`).join("")+`</div><label class="line">\u0421\u0432\u043E\u0439 \u043E\u0442\u0442\u0435\u043D\u043E\u043A<input type="color" id="customPaint" value="${e.paint}"></label>
  `+t("coating","\u0421\u043D\u0435\u0433 \u043D\u0430 \u043A\u0443\u0437\u043E\u0432\u0435",0,100,5,"%")+`<div class="pair"><button data-cover="0">\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u044C</button><button data-cover="100">\u0417\u0430\u0441\u044B\u043F\u0430\u0442\u044C \u0441\u043D\u0435\u0433\u043E\u043C</button></div>
  <p>\u041D\u0430 \u0445\u043E\u0434\u0443 \u0440\u044B\u0445\u043B\u044B\u0439 \u0441\u043D\u0435\u0433 \u0441\u043B\u0435\u0442\u0430\u0435\u0442 \u0441 \u043A\u0440\u044B\u0448\u0438. \u0412 \u0441\u0443\u0433\u0440\u043E\u0431\u0430\u0445 \u043E\u043D \u043D\u0430\u0431\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u0432 \u0430\u0440\u043A\u0438 \u0438 \u043E\u0441\u0435\u0434\u0430\u0435\u0442 \u043D\u0430 \u043F\u043E\u0440\u043E\u0433\u0430\u0445.</p>`}var bi=[["BMW 525i E34","2.5 \xB7 \u0420\u044F\u0434\u043D\u0430\u044F \u0448\u0435\u0441\u0442\u0451\u0440\u043A\u0430",0,"#596373"],["\u0412\u0410\u0417-2101","1.2 \xB7 \u041B\u0451\u0433\u043A\u0438\u0439 \u043A\u0443\u0437\u043E\u0432",120,"#bf4822"],["Mercedes-Benz S 500 W140","5.0 \xB7 V8",480,"#191a22"],["\u0412\u0410\u0417-2109","1.5 \xB7 \u041F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u043F\u0440\u0438\u0432\u043E\u0434",90,"#794043"],["BMW M5 F10","4.4 \xB7 V8",620,"#204579"],["Mercedes-Benz 300 D W123","3.0 \xB7 \u0414\u0438\u0437\u0435\u043B\u044C",260,"#976539"],["Mercedes-Benz 300 SL","3.0 \xB7 \u0420\u044F\u0434\u043D\u0430\u044F \u0448\u0435\u0441\u0442\u0451\u0440\u043A\u0430",750,"#adb5c0"]],lo=50,ed=10080*60*1e3;function Kc(i,e,t,n,r,s){Wc(t);let o=t.garage??={};(!Number.isSafeInteger(o.coins)||o.coins<0)&&(o.coins=0),o.owned=bi.map((C,b)=>!b||o.owned?.[b]===!0),(!Number.isInteger(o.chosen)||!o.owned[o.chosen])&&(o.chosen=0),Number.isSafeInteger(o.until)||(o.until=0),o.colors=bi.map((C,b)=>/^#[0-9a-f]{6}$/i.test(o.colors?.[b])?o.colors[b]:b?C[3]:t.paint);let a=()=>o.until>Date.now(),c=o.chosen,l=-1,u=-1,h=0;function f(C){let b=++h;u=l=-1;let R=globalThis.__garageModel?.(C);if(!R){g(C);return}l=C,R.then(()=>{b!==h||!i.garage||(l=-1,g(C),r(),i.refreshGarage?.())},()=>{b!==h||!i.garage||(l=-1,u=C,i.refreshGarage?.())})}let m=()=>bi[o.chosen][0];function g(C){c=C,i.carView=C,i.enamel=o.colors[C]}function v(C){i.powder=C*.01,i.roadSnow=C*.003,t.coating=C}v(t.coating),g(c),e.tune(c);function d(C){!!i.garage!==C&&(h++,l=u=-1,i.garage=C,i.angle=2.43,g(o.chosen),r())}function p(C){let b=Math.max(1,Math.floor(C*(a()?1.5:1)/25));return o.coins+=b,n(),b}function _(C){/^#[0-9a-f]{6}$/i.test(C)&&(o.colors[c]=i.enamel=C,n(),r())}function T(C){let b=C.dataset;if(b.select!=null)f(+b.select);else if(b.rotate)i.angle=+b.rotate;else if(b.color)_(b.color);else if(b.cover!=null)v(+b.cover);else if(b.pass!=null)!a()&&o.coins>=lo&&(o.coins-=lo,o.until=Date.now()+ed);else if(b.equip!=null){let R=o.owned[c]?0:bi[c][2];l<0&&u<0&&c!==o.chosen&&R<=o.coins&&(o.coins-=R,o.owned[c]=!0,o.chosen=c,e.tune(c),s())}else return!1;return n(),r(),!0}function x(C){let[b,R,N]=bi[c],A=o.owned[c],E=c===o.chosen,U=N-o.coins,z=new Date(o.until).toLocaleString("ru-RU",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"});return'<div class="wallet"><strong>\u0413\u0430\u0440\u0430\u0436</strong><span>'+o.coins+' \u20B5</span></div><div class="modelList">'+bi.map(([L,G,ie],I)=>'<button data-select="'+I+'" aria-pressed="'+(I===c)+'"><i style="background:'+o.colors[I]+'"></i><strong>'+L+"</strong><em>"+(l===I?"\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430\u2026":u===I?"\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C":o.chosen===I?"\u041D\u0430 \u0434\u043E\u0440\u043E\u0433\u0435":o.owned[I]?"\u041A\u0443\u043F\u043B\u0435\u043D\u043E":ie+" \u20B5")+"</em></button>").join("")+"</div>"+(l>=0?'<p role="status">\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u0442\u0441\u044F '+bi[l][0]+"\u2026</p>":u>=0?'<p role="alert">\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C '+bi[u][0]+". \u0412\u044B\u0431\u0435\u0440\u0438 \u043C\u0430\u0448\u0438\u043D\u0443 \u0435\u0449\u0451 \u0440\u0430\u0437.</p>":"")+'<div class="line"><span>'+R+'</span><button class="equip" data-equip '+(l>=0||u>=0||E||!A&&U>0?"disabled":"")+">"+(E?"\u0412\u044B\u0431\u0440\u0430\u043D\u043E":A?"\u0412\u044B\u0431\u0440\u0430\u0442\u044C":U>0?"\u041D\u0443\u0436\u043D\u043E \u0435\u0449\u0451 "+U+" \u20B5":"\u041A\u0443\u043F\u0438\u0442\u044C \u0437\u0430 "+N+" \u20B5")+'</button></div><div class="club"><strong>\u041F\u043E\u0434\u043F\u0438\u0441\u043A\u0430 \xAB\u041A\u043B\u0443\u0431\xBB</strong><span>+50% \u043C\u043E\u043D\u0435\u0442 \u0437\u0430 \u0434\u0440\u0438\u0444\u0442</span><button data-pass '+(a()||o.coins<lo?"disabled":"")+">"+(a()?"\u0414\u043E "+z:"7 \u0434\u043D\u0435\u0439 \xB7 50 \u20B5")+"</button></div><p>\u0417\u0430\u0432\u0435\u0440\u0448\u0438 \u0437\u0430\u043D\u043E\u0441 \u0431\u0435\u0437 \u0443\u0434\u0430\u0440\u0430. \u041A\u0430\u0436\u0434\u044B\u0435 25 \u043E\u0447\u043A\u043E\u0432 \u043F\u0440\u0438\u043D\u043E\u0441\u044F\u0442 \u043C\u043E\u043D\u0435\u0442\u0443. \u041F\u043E\u0434\u043F\u0438\u0441\u043A\u0430 \u0431\u0435\u0437 \u0430\u0432\u0442\u043E\u043F\u0440\u043E\u0434\u043B\u0435\u043D\u0438\u044F. \u041F\u0440\u043E\u0433\u0440\u0435\u0441\u0441 \u0445\u0440\u0430\u043D\u0438\u0442\u0441\u044F \u0432 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435.</p>"+Yc(i,{...t,paint:i.enamel},C)}return{state:o,enter:d,reward:p,html:x,click:T,cover:v,paint:_,name:m}}var sr=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z);function td(i){let e=[],t=new Map,n=(o,a)=>{let c=sr(o,a);o.links.push([a,c]),a.links.push([o,c])};for(let o of i){let a,c;for(let l of o.a){let u={x:l.x,z:l.z,links:[],path:o};c&&n(c,u),a??=u,c=u;let h=Math.floor(u.x/4),f=Math.floor(u.z/4);for(let g=h-1;g<=h+1;g++)for(let v=f-1;v<=f+1;v++)for(let d of t.get(g+v*1024)||[])d.path!==o&&sr(d,u)<3.15&&n(u,d);let m=h+f*1024;t.has(m)||t.set(m,[]),t.get(m).push(u),e.push(u)}o.loop&&n(a,c)}function r(o){let a=1/0,c;for(let l of e){let u=(o.x-l.x)**2+(o.z-l.z)**2;u<a&&(a=u,c=l)}return c}function s(o){let a=r(o);for(let l of e)l.d=1/0,l.next=null;a.d=0;let c=[a];for(let l=0;l<c.length;l++){let u=c[l];for(let[h,f]of u.links)u.d+f<h.d-1e-6&&(h.d=u.d+f,h.next=u,c.push(h))}return a}return{nearest:r,route:s}}function Zc(i,e,t,n,r){let{road:s,town:o}=t,{nearest:a,route:c}=td(s.paths),l="#ffc58c",u="#eac9a5",h="#eef2f3",f=[["\u0421\u0442\u0430\u0440\u0442",0,105,"\u2302"],["\u041F\u0430\u0440\u043A\u043E\u0432\u043A\u0430",43,49,"P"],["\u041C\u043E\u0441\u0442",0,-5,"\u2261"],["\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439",77,-102,"\u0421"],["\u041B\u0435\u0441",-169.53,-42.37,"\u25B2"]],m=new Path2D;for(let S of s.paths)S.a.forEach((y,J)=>J?m.lineTo(y.x,y.z):m.moveTo(y.x,y.z)),S.loop&&m.closePath();m.rect(22,12,45,43);let g=document.createElement("button");g.id="mini",g.setAttribute("aria-label","\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043A\u0430\u0440\u0442\u0443");let v=document.createElement("canvas");v.width=v.height=428,g.append(v);let d=document.createElement("section");d.id="atlas",d.hidden=g.hidden=!0,d.setAttribute("role","dialog"),d.setAttribute("aria-label","\u041A\u0430\u0440\u0442\u0430 \u0440\u0430\u0439\u043E\u043D\u0430"),d.innerHTML='<div class="paperMap"><canvas width="1280" height="1280" aria-label="\u0421\u0435\u0442\u044C \u0434\u043E\u0440\u043E\u0433"></canvas></div><div class="navList"><small>\u041D\u041E\u0427\u041D\u0410\u042F \u041F\u042F\u0422\u0401\u0420\u041A\u0410\u3000 /\u3000 \u041D\u0410\u0412\u0418\u0413\u0410\u0426\u0418\u042F</small><h2>\u041A\u0430\u0440\u0442\u0430 \u0440\u0430\u0439\u043E\u043D\u0430</h2><p>\u0412\u044B\u0431\u0435\u0440\u0438 \u043C\u0435\u0441\u0442\u043E \u0438\u043B\u0438 \u043D\u0430\u0436\u043C\u0438 \u043D\u0430 \u0434\u043E\u0440\u043E\u0433\u0443.</p><div class="spots">'+f.map(([S,y,J,k],X)=>'<button data-spot="'+X+'"><i>'+k+"</i>"+S+"</button>").join("")+'</div><output></output><button id="clearPath">\u0423\u0431\u0440\u0430\u0442\u044C \u043C\u0430\u0440\u0448\u0440\u0443\u0442</button><button id="returnRoad">\u041A \u0440\u0443\u043B\u044E</button></div>',document.getElementById("game").after(g,d);let p=d.querySelector("canvas"),_=d.querySelector("output"),T=d.querySelector("#clearPath"),x=document.createElement("canvas");x.width=x.height=1792;let C=x.getContext("2d");C.fillStyle="#0a1a24",C.fillRect(0,0,1792,1792),C.scale(2.8,2.8),C.translate(320,380),C.fillStyle="#123334";for(let S of o.allTrees)C.beginPath(),C.arc(S.x,S.z,S.h*.39,0,Math.PI*2),C.fill();C.lineWidth=.25,C.strokeStyle="#7badbd35",C.beginPath();for(let S=-380;S<=340;S+=20)C.moveTo(-320,S),C.lineTo(320,S),C.moveTo(S,-380),C.lineTo(S,260);C.stroke();for(let[S,y,J,k,X]of o.instances)/^(Flat|Garage|Gable)/.test(S)&&(C.save(),C.translate(y,J),C.rotate(k),C.fillStyle=S.startsWith("Garage")?"#395157":"#2c4553",C.fillRect(-6*X,-5.7,12*X,11.4),C.restore());C.fillStyle="#496878",C.fillRect(22,12,45,43),C.lineJoin=C.lineCap="round";for(let S of[0,1,2])for(let y of s.paths){C.beginPath();for(let J of y.a)C.lineTo(J.x,J.z);y.loop&&C.closePath(),C.lineWidth=S===0?y.w+1.6:S===1?y.w*.86:1.04,C.strokeStyle=S===0?"#091620":S===1?y.kind==="forest"?"#557880":"#7893a3":"#eafaff88",C.setLineDash(S===2?[3.5,4]:[]),C.stroke()}C.setLineDash([]);for(let S of[-11,1])C.fillStyle="#0c2434",C.fillRect(-16,S-1.6,32,3.2),C.fillStyle="#8cbbcf",C.fillRect(-16,S-.65,32,1.3);let b=null,R=-1,N=-1,A=null,E=0;function U(S,y){R=S,b=y||{x:f[S][1],z:f[S][2]},b=c(b),A=a(e),E=0,ie()}function z(S,y,J,k,X,j=h,Z="#243f51"){S.beginPath(),S.arc(y,J,k,0,Math.PI*2),S.fillStyle=Z,S.fill(),S.strokeStyle=j,S.lineWidth=k*.11,S.stroke(),S.fillStyle=j,S.textAlign="center",S.textBaseline="middle",S.font="900 "+k*1.35+"px Arial",S.fillText(X,y,J+.05*k)}function L(S,y){S.beginPath(),S.moveTo(0,-y),S.lineTo(.79*y,.84*y),S.lineTo(0,.54*y),S.lineTo(-.79*y,.84*y),S.closePath(),S.fillStyle=h,S.lineWidth=y*.28,S.strokeStyle="#061115",S.lineJoin="round",S.stroke(),S.fill(),S.shadowColor=l,S.shadowBlur=10,S.fillStyle=l,S.beginPath(),S.moveTo(0,-y*.62),S.lineTo(.51*y,.5*y),S.lineTo(0,.27*y),S.lineTo(-.51*y,.5*y),S.fill(),S.shadowBlur=0}function G(S){if(S.drawImage(x,-320,-380,640,640),b&&A&&Number.isFinite(A.d)){S.lineJoin=S.lineCap="round",S.beginPath();for(let y=A;y;y=y.next)S.lineTo(y.x,y.z);S.strokeStyle="#093a41",S.lineWidth=6,S.stroke(),S.strokeStyle=l,S.lineWidth=3.7,S.stroke()}for(let y of o.traffic)y.route&&(S.beginPath(),S.arc(y.x,y.z,2.75,0,Math.PI*2),S.fillStyle=u,S.fill());S.font="bold 14px Arial",S.textAlign="center",S.fillStyle="#94b6bf",S.fillText("\u041E\u0411\u042A\u0415\u0417\u0414\u041D\u0410\u042F",-100,-257),S.fillText("\u0416\u0418\u041B\u041E\u0419 \u0420\u0410\u0419\u041E\u041D",31,187),S.fillText("\u0421\u0415\u0412\u0415\u0420\u041D\u042B\u0419",106,-145),f.forEach(([,y,J,k],X)=>{X!==R&&(S.save(),S.translate(y,J),z(S,0,0,11,k,X===1?u:h),S.restore())}),b&&(S.save(),S.translate(b.x,b.z),z(S,0,0,12,"\u25C6","#061721",l),S.restore())}function ie(){let S=p.getContext("2d");S.setTransform(2,0,0,2,640,760),G(S),S.save(),S.translate(e.x,e.z),S.rotate(e.yaw),L(S,14),S.restore(),z(S,276,-338,15,"\u0421",h,"#0b1720"),_.textContent=b?(R<0?"\u0422\u043E\u0447\u043A\u0430 \u043D\u0430 \u043A\u0430\u0440\u0442\u0435":f[R][0])+"\u3000\xB7\u3000"+(Number.isFinite(A.d)?Math.round(A.d+sr(e,A))+" \u043C":"\u0412\u043D\u0435 \u0441\u0435\u0442\u0438 \u0434\u043E\u0440\u043E\u0433"):"",T.hidden=!b;for(let y of d.querySelectorAll("[data-spot]"))y.setAttribute("aria-pressed",String(+y.dataset.spot===R))}function I(S){d.hidden=!S,S?(A=a(e),ie(),d.querySelector("#returnRoad").focus({preventScroll:!0})):N=-1}d.onclick=S=>{let y=S.target.closest("button");if(y?.dataset.spot!=null&&U(+y.dataset.spot),y===T&&(b=null,R=-1,ie()),y?.id==="returnRoad"&&r(!1),S.target===p){let J=p.getBoundingClientRect();U(-1,{x:(S.clientX-J.left)*640/J.width-320,z:(S.clientY-J.top)*640/J.height-380})}},g.onclick=()=>r(!0,7);function V(S,y){if(g.hidden=i.paused||i.deck||!n.mapVisible||y,g.hidden||(g.classList.toggle("cockpit",!S),N>=0&&i.time-N<.04&&i.time>=N))return;N=i.time,b&&(A=a(e),sr(e,b)<9&&(b=null,R=-1,E=i.time+3));let J=!!b||E>i.time;g.classList.toggle("guiding",J);let k=v.getContext("2d"),X=1.09-Math.min(.34,Math.abs(e.speed)*.011);k.setTransform(2,0,0,2,214,214),k.clearRect(-107,-107,214,214),k.save();let j=k.createRadialGradient(0,0,14,0,0,103);if(j.addColorStop(0,i.day?"#101e2aba":"#0a142184"),j.addColorStop(.52,i.day?"#101e2a8c":"#0814205a"),j.addColorStop(1,"#0a142100"),k.fillStyle=j,k.fillRect(-107,-107,214,214),k.save(),k.translate(0,11),k.scale(X,X),k.rotate(-e.yaw),k.translate(-e.x,-e.z),k.lineCap=k.lineJoin="round",k.strokeStyle="#09111e70",k.lineWidth=7/X,k.stroke(m),k.strokeStyle=J?"#dee6ed84":"#dee6edb8",k.lineWidth=3.1/X,k.stroke(m),b&&A&&Number.isFinite(A.d)){k.beginPath();for(let F=A;F;F=F.next)k.lineTo(F.x,F.z);k.strokeStyle=l,k.lineWidth=4.8/X,k.stroke(),k.beginPath(),k.arc(b.x,b.z,6/X,0,Math.PI*2),k.fillStyle=l,k.fill()}for(let F of o.traffic)F.route&&sr(F,e)<92&&(k.beginPath(),k.arc(F.x,F.z,2.7/X,0,2*Math.PI),k.fillStyle="#eee4d6",k.fill());k.restore();let Z=k.createRadialGradient(0,0,42,0,0,104);Z.addColorStop(0,"black"),Z.addColorStop(1,"transparent"),k.globalCompositeOperation="destination-in",k.fillStyle=Z,k.fillRect(-107,-107,214,214),k.restore(),k.save(),k.translate(0,11),k.beginPath(),k.moveTo(0,-12),k.lineTo(9,9),k.lineTo(0,5),k.lineTo(-9,9),k.closePath(),k.fillStyle=J?h:l,k.strokeStyle="#10212aeb",k.lineWidth=3,k.stroke(),k.fill(),k.restore(),k.save(),k.textBaseline="middle",k.textAlign="center",k.fillStyle=h,k.shadowColor="#030812",k.shadowBlur=6,k.shadowOffsetY=1,J?(k.font="500 18px Helvetica Neue, Arial",k.fillText(b?Number.isFinite(A.d)?Math.round(A.d+sr(e,A))+" \u043C":"\u0412\u043D\u0435 \u0441\u0435\u0442\u0438":"\u041D\u0430 \u043C\u0435\u0441\u0442\u0435",0,83)):(k.font="500 14px Helvetica Neue, Arial",k.fillText("\u0421",-79*Math.sin(e.yaw),-79*Math.cos(e.yaw))),k.restore()}return{open:I,update:V,get target(){return b},get metres(){return A?.d}}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var nd=0,$c=1,id=2;var su=1,nc=2,ai=3,Pi=0,tn=1,Vt=2,Ri=0,br=1,Ar=2,Jc=3,jc=4,ic=5,li=100,rd=101,sd=102,ad=103,od=104,rc=200,Oa=201,ld=202,cd=203,Go=204,ds=205,hd=206,ud=207,fd=208,dd=209,pd=210,md=211,gd=212,vd=213,xd=214,Wo=0,qo=1,Xo=2,Er=3,Yo=4,Ko=5,Zo=6,$o=7,sc=0,yd=1,_d=2,Ii=0,Md=1,bd=2,wd=3,Sd=4,Td=5,Ad=6,Ed=7;var au=300,Cr=301,Rr=302,ps=303,Jo=304,Ba=306,Yt=1e3,Zi=1001,jo=1002,gn=1003,Cd=1004;var Hs=1005;var qt=1006,co=1007;var Un=1008;var fi=1009,ou=1010,lu=1011,ms=1012,ac=1013,di=1014,Xn=1015,Es=1016,oc=1017,lc=1018,Ir=1020,cu=35902,hu=1021,uu=1022,wn=1023,fu=1024,du=1025,wr=1026,Pr=1027,cc=1028,hc=1029,Or=1030,uc=1031;var fc=1033,pa=33776,ma=33777,ga=33778,va=33779,Qo=35840,el=35841,tl=35842,nl=35843,il=36196,rl=37492,sl=37496,al=37808,ol=37809,ll=37810,cl=37811,hl=37812,ul=37813,fl=37814,dl=37815,pl=37816,ml=37817,gl=37818,vl=37819,xl=37820,yl=37821,xa=36492,_l=36494,Ml=36495,pu=36283,bl=36284,wl=36285,Sl=36286;var ya=2300,Tl=2301,ho=2302,Qc=2400,eh=2401,th=2402;var Rd=3200,Id=3201;var dc=0,Pd=1,qn="",sn="srgb",Br="srgb-linear",Va="linear",Lt="srgb";var ar=7680;var nh=519,Dd=512,Ld=513,Ud=514,Ha=515,Nd=516,zd=517,Fd=518,kd=519,Al=35044,Tn=35048;var ih="300 es",ci=2e3,_a=2001,Di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],rh=1234567,hs=Math.PI/180,gs=180/Math.PI;function hi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[t&63|128]+un[t>>8&255]+"-"+un[t>>16&255]+un[t>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function an(i,e,t){return Math.max(e,Math.min(t,i))}function pc(i,e){return(i%e+e)%e}function Od(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Bd(i,e,t){return i!==e?(t-i)/(e-i):0}function us(i,e,t){return(1-t)*i+t*e}function Vd(i,e,t,n){return us(i,e,1-Math.exp(-t*n))}function Hd(i,e=1){return e-Math.abs(pc(i,e*2)-e)}function Gd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Wd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function qd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Xd(i,e){return i+Math.random()*(e-i)}function Yd(i){return i*(.5-Math.random())}function Kd(i){i!==void 0&&(rh=i);let e=rh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Zd(i){return i*hs}function $d(i){return i*gs}function Jd(i){return(i&i-1)===0&&i!==0}function jd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Qd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ep(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+n)/2),u=o((e+n)/2),h=s((e-n)/2),f=o((e-n)/2),m=s((n-e)/2),g=o((n-e)/2);switch(r){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*m,a*l);break;case"YXY":i.set(c*m,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*m,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ln(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function It(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Zn={DEG2RAD:hs,RAD2DEG:gs,generateUUID:hi,clamp:an,euclideanModulo:pc,mapLinear:Od,inverseLerp:Bd,lerp:us,damp:Vd,pingpong:Hd,smoothstep:Gd,smootherstep:Wd,randInt:qd,randFloat:Xd,randFloatSpread:Yd,seededRandom:Kd,degToRad:Zd,radToDeg:$d,isPowerOfTwo:Jd,ceilPowerOfTwo:jd,floorPowerOfTwo:Qd,setQuaternionFromProperEuler:ep,normalize:It,denormalize:Ln},tt=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(an(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vt=class i{constructor(e,t,n,r,s,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l)}set(e,t,n,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],m=n[5],g=n[8],v=r[0],d=r[3],p=r[6],_=r[1],T=r[4],x=r[7],C=r[2],b=r[5],R=r[8];return s[0]=o*v+a*_+c*C,s[3]=o*d+a*T+c*b,s[6]=o*p+a*x+c*R,s[1]=l*v+u*_+h*C,s[4]=l*d+u*T+h*b,s[7]=l*p+u*x+h*R,s[2]=f*v+m*_+g*C,s[5]=f*d+m*T+g*b,s[8]=f*p+m*x+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*s*u+n*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*s,m=l*s-o*c,g=t*h+n*f+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=h*v,e[1]=(r*l-u*n)*v,e[2]=(a*n-r*o)*v,e[3]=f*v,e[4]=(u*t-r*c)*v,e[5]=(r*s-a*t)*v,e[6]=m*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(uo.makeScale(e,t)),this}rotate(e){return this.premultiply(uo.makeRotation(-e)),this}translate(e,t){return this.premultiply(uo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},uo=new vt;function mu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function vs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function tp(){let i=vs("canvas");return i.style.display="block",i}var sh={};function ls(i){i in sh||(sh[i]=!0,console.warn(i))}function np(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function ip(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function rp(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Tt={enabled:!0,workingColorSpace:Br,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Lt&&(i.r=ui(i.r),i.g=ui(i.g),i.b=ui(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Lt&&(i.r=Sr(i.r),i.g=Sr(i.g),i.b=Sr(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===qn?Va:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ah=[.64,.33,.3,.6,.15,.06],oh=[.2126,.7152,.0722],lh=[.3127,.329],ch=new vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hh=new vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Tt.define({[Br]:{primaries:ah,whitePoint:lh,transfer:Va,toXYZ:ch,fromXYZ:hh,luminanceCoefficients:oh,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:ah,whitePoint:lh,transfer:Lt,toXYZ:ch,fromXYZ:hh,luminanceCoefficients:oh,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}});var or,El=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{or===void 0&&(or=vs("canvas")),or.width=e.width,or.height=e.height;let n=or.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=or}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=vs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ui(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ui(t[n]/255)*255):t[n]=ui(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},sp=0,Ma=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=hi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(fo(r[o].image)):s.push(fo(r[o]))}else s=fo(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function fo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?El.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ap=0,Ht=class i extends Di{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Zi,r=Zi,s=qt,o=Un,a=wn,c=fi,l=i.DEFAULT_ANISOTROPY,u=qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=hi(),this.name="",this.source=new Ma(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==au)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yt:e.x=e.x-Math.floor(e.x);break;case Zi:e.x=e.x<0?0:1;break;case jo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Yt:e.y=e.y-Math.floor(e.y);break;case Zi:e.y=e.y<0?0:1;break;case jo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=au;Ht.DEFAULT_ANISOTROPY=1;var xt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],m=c[5],g=c[9],v=c[2],d=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(g-d)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(g+d)<.1&&Math.abs(l+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(l+1)/2,x=(m+1)/2,C=(p+1)/2,b=(u+f)/4,R=(h+v)/4,N=(g+d)/4;return T>x&&T>C?T<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(T),r=b/n,s=R/n):x>C?x<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),n=b/r,s=N/r):C<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(C),n=R/s,r=N/s),this.set(n,r,s,t),this}let _=Math.sqrt((d-g)*(d-g)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(d-g)/_,this.y=(h-v)/_,this.z=(f-u)/_,this.w=Math.acos((l+m+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cl=class extends Di{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Ht(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ma(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zt=class extends Cl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ba=class extends Ht{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=gn,this.minFilter=gn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rl=class extends Ht{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=gn,this.minFilter=gn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Nn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let c=n[r+0],l=n[r+1],u=n[r+2],h=n[r+3],f=s[o+0],m=s[o+1],g=s[o+2],v=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=m,e[t+2]=g,e[t+3]=v;return}if(h!==v||c!==f||l!==m||u!==g){let d=1-a,p=c*f+l*m+u*g+h*v,_=p>=0?1:-1,T=1-p*p;if(T>Number.EPSILON){let C=Math.sqrt(T),b=Math.atan2(C,p*_);d=Math.sin(d*b)/C,a=Math.sin(a*b)/C}let x=a*_;if(c=c*d+f*x,l=l*d+m*x,u=u*d+g*x,h=h*d+v*x,d===1-a){let C=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=C,l*=C,u*=C,h*=C}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],c=n[r+1],l=n[r+2],u=n[r+3],h=s[o],f=s[o+1],m=s[o+2],g=s[o+3];return e[t]=a*g+u*h+c*m-l*f,e[t+1]=c*g+u*f+l*h-a*m,e[t+2]=l*g+u*m+a*f-c*h,e[t+3]=u*g-a*h-c*f-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(r/2),h=a(s/2),f=c(n/2),m=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=f*u*h+l*m*g,this._y=l*m*h-f*u*g,this._z=l*u*g+f*m*h,this._w=l*u*h-f*m*g;break;case"YXZ":this._x=f*u*h+l*m*g,this._y=l*m*h-f*u*g,this._z=l*u*g-f*m*h,this._w=l*u*h+f*m*g;break;case"ZXY":this._x=f*u*h-l*m*g,this._y=l*m*h+f*u*g,this._z=l*u*g+f*m*h,this._w=l*u*h-f*m*g;break;case"ZYX":this._x=f*u*h-l*m*g,this._y=l*m*h+f*u*g,this._z=l*u*g-f*m*h,this._w=l*u*h+f*m*g;break;case"YZX":this._x=f*u*h+l*m*g,this._y=l*m*h+f*u*g,this._z=l*u*g-f*m*h,this._w=l*u*h-f*m*g;break;case"XZY":this._x=f*u*h-l*m*g,this._y=l*m*h-f*u*g,this._z=l*u*g+f*m*h,this._w=l*u*h+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-c)*m,this._y=(s-l)*m,this._z=(o-r)*m}else if(n>a&&n>h){let m=2*Math.sqrt(1+n-a-h);this._w=(u-c)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+l)/m}else if(a>h){let m=2*Math.sqrt(1+a-n-h);this._w=(s-l)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+h-n-a);this._w=(o-r)/m,this._x=(s+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(an(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-n*l,this._z=s*u+o*l+n*c-r*a,this._w=o*u-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Q=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(uh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(uh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*n),u=2*(a*t-s*r),h=2*(s*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-s*h,this.z=r+c*h+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return po.copy(this).projectOnVector(e),this.sub(po)}reflect(e){return this.sub(po.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(an(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},po=new Q,uh=new Nn,pi=class{constructor(e=new Q(1/0,1/0,1/0),t=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(In.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(In.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=In.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,In):In.fromBufferAttribute(s,o),In.applyMatrix4(e.matrixWorld),this.expandByPoint(In);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Gs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gs.copy(n.boundingBox)),Gs.applyMatrix4(e.matrixWorld),this.union(Gs)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,In),In.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ts),Ws.subVectors(this.max,ts),lr.subVectors(e.a,ts),cr.subVectors(e.b,ts),hr.subVectors(e.c,ts),wi.subVectors(cr,lr),Si.subVectors(hr,cr),Bi.subVectors(lr,hr);let t=[0,-wi.z,wi.y,0,-Si.z,Si.y,0,-Bi.z,Bi.y,wi.z,0,-wi.x,Si.z,0,-Si.x,Bi.z,0,-Bi.x,-wi.y,wi.x,0,-Si.y,Si.x,0,-Bi.y,Bi.x,0];return!mo(t,lr,cr,hr,Ws)||(t=[1,0,0,0,1,0,0,0,1],!mo(t,lr,cr,hr,Ws))?!1:(qs.crossVectors(wi,Si),t=[qs.x,qs.y,qs.z],mo(t,lr,cr,hr,Ws))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,In).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(In).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ti=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],In=new Q,Gs=new pi,lr=new Q,cr=new Q,hr=new Q,wi=new Q,Si=new Q,Bi=new Q,ts=new Q,Ws=new Q,qs=new Q,Vi=new Q;function mo(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Vi.fromArray(i,s);let a=r.x*Math.abs(Vi.x)+r.y*Math.abs(Vi.y)+r.z*Math.abs(Vi.z),c=e.dot(Vi),l=t.dot(Vi),u=n.dot(Vi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var op=new pi,ns=new Q,go=new Q,Li=class{constructor(e=new Q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):op.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ns.subVectors(e,this.center);let t=ns.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(ns,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(go.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ns.copy(e.center).add(go)),this.expandByPoint(ns.copy(e.center).sub(go))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ni=new Q,vo=new Q,Xs=new Q,Ti=new Q,xo=new Q,Ys=new Q,yo=new Q,xs=class{constructor(e=new Q,t=new Q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ni.copy(this.origin).addScaledVector(this.direction,t),ni.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){vo.copy(e).add(t).multiplyScalar(.5),Xs.copy(t).sub(e).normalize(),Ti.copy(this.origin).sub(vo);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Xs),a=Ti.dot(this.direction),c=-Ti.dot(Xs),l=Ti.lengthSq(),u=Math.abs(1-o*o),h,f,m,g;if(u>0)if(h=o*c-a,f=o*a-c,g=s*u,h>=0)if(f>=-g)if(f<=g){let v=1/u;h*=v,f*=v,m=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=s,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*c)+l;else f=-s,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-c),s),m=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-s,-c),s),m=f*(f+2*c)+l):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-c),s),m=-h*h+f*(f+2*c)+l);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(vo).addScaledVector(Xs,f),m}intersectSphere(e,t){ni.subVectors(e.center,this.origin);let n=ni.dot(this.direction),r=ni.dot(ni)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ni)!==null}intersectTriangle(e,t,n,r,s){xo.subVectors(t,e),Ys.subVectors(n,e),yo.crossVectors(xo,Ys);let o=this.direction.dot(yo),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ti.subVectors(this.origin,e);let c=a*this.direction.dot(Ys.crossVectors(Ti,Ys));if(c<0)return null;let l=a*this.direction.dot(xo.cross(Ti));if(l<0||c+l>o)return null;let u=-a*Ti.dot(yo);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yt=class i{constructor(e,t,n,r,s,o,a,c,l,u,h,f,m,g,v,d){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l,u,h,f,m,g,v,d)}set(e,t,n,r,s,o,a,c,l,u,h,f,m,g,v,d){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=m,p[7]=g,p[11]=v,p[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/ur.setFromMatrixColumn(e,0).length(),s=1/ur.setFromMatrixColumn(e,1).length(),o=1/ur.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=o*u,m=o*h,g=a*u,v=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=m+g*l,t[5]=f-v*l,t[9]=-a*c,t[2]=v-f*l,t[6]=g+m*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,m=c*h,g=l*u,v=l*h;t[0]=f+v*a,t[4]=g*a-m,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=m*a-g,t[6]=v+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,m=c*h,g=l*u,v=l*h;t[0]=f-v*a,t[4]=-o*h,t[8]=g+m*a,t[1]=m+g*a,t[5]=o*u,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,m=o*h,g=a*u,v=a*h;t[0]=c*u,t[4]=g*l-m,t[8]=f*l+v,t[1]=c*h,t[5]=v*l+f,t[9]=m*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,m=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=v-f*h,t[8]=g*h+m,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=m*h+g,t[10]=f-v*h}else if(e.order==="XZY"){let f=o*c,m=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+v,t[5]=o*u,t[9]=m*h-g,t[2]=g*h-m,t[6]=a*u,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lp,e,cp)}lookAt(e,t,n){let r=this.elements;return Mn.subVectors(e,t),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Ai.crossVectors(n,Mn),Ai.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Ai.crossVectors(n,Mn)),Ai.normalize(),Ks.crossVectors(Mn,Ai),r[0]=Ai.x,r[4]=Ks.x,r[8]=Mn.x,r[1]=Ai.y,r[5]=Ks.y,r[9]=Mn.y,r[2]=Ai.z,r[6]=Ks.z,r[10]=Mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],m=n[13],g=n[2],v=n[6],d=n[10],p=n[14],_=n[3],T=n[7],x=n[11],C=n[15],b=r[0],R=r[4],N=r[8],A=r[12],E=r[1],U=r[5],z=r[9],L=r[13],G=r[2],ie=r[6],I=r[10],V=r[14],S=r[3],y=r[7],J=r[11],k=r[15];return s[0]=o*b+a*E+c*G+l*S,s[4]=o*R+a*U+c*ie+l*y,s[8]=o*N+a*z+c*I+l*J,s[12]=o*A+a*L+c*V+l*k,s[1]=u*b+h*E+f*G+m*S,s[5]=u*R+h*U+f*ie+m*y,s[9]=u*N+h*z+f*I+m*J,s[13]=u*A+h*L+f*V+m*k,s[2]=g*b+v*E+d*G+p*S,s[6]=g*R+v*U+d*ie+p*y,s[10]=g*N+v*z+d*I+p*J,s[14]=g*A+v*L+d*V+p*k,s[3]=_*b+T*E+x*G+C*S,s[7]=_*R+T*U+x*ie+C*y,s[11]=_*N+T*z+x*I+C*J,s[15]=_*A+T*L+x*V+C*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],m=e[14],g=e[3],v=e[7],d=e[11],p=e[15];return g*(+s*c*h-r*l*h-s*a*f+n*l*f+r*a*m-n*c*m)+v*(+t*c*m-t*l*f+s*o*f-r*o*m+r*l*u-s*c*u)+d*(+t*l*h-t*a*m-s*o*h+n*o*m+s*a*u-n*l*u)+p*(-r*a*u-t*c*h+t*a*f+r*o*h-n*o*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],m=e[11],g=e[12],v=e[13],d=e[14],p=e[15],_=h*d*l-v*f*l+v*c*m-a*d*m-h*c*p+a*f*p,T=g*f*l-u*d*l-g*c*m+o*d*m+u*c*p-o*f*p,x=u*v*l-g*h*l+g*a*m-o*v*m-u*a*p+o*h*p,C=g*h*c-u*v*c-g*a*f+o*v*f+u*a*d-o*h*d,b=t*_+n*T+r*x+s*C;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/b;return e[0]=_*R,e[1]=(v*f*s-h*d*s-v*r*m+n*d*m+h*r*p-n*f*p)*R,e[2]=(a*d*s-v*c*s+v*r*l-n*d*l-a*r*p+n*c*p)*R,e[3]=(h*c*s-a*f*s-h*r*l+n*f*l+a*r*m-n*c*m)*R,e[4]=T*R,e[5]=(u*d*s-g*f*s+g*r*m-t*d*m-u*r*p+t*f*p)*R,e[6]=(g*c*s-o*d*s-g*r*l+t*d*l+o*r*p-t*c*p)*R,e[7]=(o*f*s-u*c*s+u*r*l-t*f*l-o*r*m+t*c*m)*R,e[8]=x*R,e[9]=(g*h*s-u*v*s-g*n*m+t*v*m+u*n*p-t*h*p)*R,e[10]=(o*v*s-g*a*s+g*n*l-t*v*l-o*n*p+t*a*p)*R,e[11]=(u*a*s-o*h*s-u*n*l+t*h*l+o*n*m-t*a*m)*R,e[12]=C*R,e[13]=(u*v*r-g*h*r+g*n*f-t*v*f-u*n*d+t*h*d)*R,e[14]=(g*a*r-o*v*r-g*n*c+t*v*c+o*n*d-t*a*d)*R,e[15]=(o*h*r-u*a*r+u*n*c-t*h*c-o*n*f+t*a*f)*R,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+n,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,h=a+a,f=s*l,m=s*u,g=s*h,v=o*u,d=o*h,p=a*h,_=c*l,T=c*u,x=c*h,C=n.x,b=n.y,R=n.z;return r[0]=(1-(v+p))*C,r[1]=(m+x)*C,r[2]=(g-T)*C,r[3]=0,r[4]=(m-x)*b,r[5]=(1-(f+p))*b,r[6]=(d+_)*b,r[7]=0,r[8]=(g+T)*R,r[9]=(d-_)*R,r[10]=(1-(f+v))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=ur.set(r[0],r[1],r[2]).length(),o=ur.set(r[4],r[5],r[6]).length(),a=ur.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Pn.copy(this);let l=1/s,u=1/o,h=1/a;return Pn.elements[0]*=l,Pn.elements[1]*=l,Pn.elements[2]*=l,Pn.elements[4]*=u,Pn.elements[5]*=u,Pn.elements[6]*=u,Pn.elements[8]*=h,Pn.elements[9]*=h,Pn.elements[10]*=h,t.setFromRotationMatrix(Pn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=ci){let c=this.elements,l=2*s/(t-e),u=2*s/(n-r),h=(t+e)/(t-e),f=(n+r)/(n-r),m,g;if(a===ci)m=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===_a)m=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=ci){let c=this.elements,l=1/(t-e),u=1/(n-r),h=1/(o-s),f=(t+e)*l,m=(n+r)*u,g,v;if(a===ci)g=(o+s)*h,v=-2*h;else if(a===_a)g=s*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ur=new Q,Pn=new yt,lp=new Q(0,0,0),cp=new Q(1,1,1),Ai=new Q,Ks=new Q,Mn=new Q,fh=new yt,dh=new Nn,Sn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],h=r[2],f=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(an(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-an(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(an(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-an(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(an(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-an(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dh.setFromEuler(this),this.setFromQuaternion(dh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";var ys=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},hp=0,ph=new Q,fr=new Nn,ii=new yt,Zs=new Q,is=new Q,up=new Q,fp=new Nn,mh=new Q(1,0,0),gh=new Q(0,1,0),vh=new Q(0,0,1),xh={type:"added"},dp={type:"removed"},dr={type:"childadded",child:null},_o={type:"childremoved",child:null},nn=class i extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new Q,t=new Sn,n=new Nn,r=new Q(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new yt},normalMatrix:{value:new vt}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ys,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fr.setFromAxisAngle(e,t),this.quaternion.multiply(fr),this}rotateOnWorldAxis(e,t){return fr.setFromAxisAngle(e,t),this.quaternion.premultiply(fr),this}rotateX(e){return this.rotateOnAxis(mh,e)}rotateY(e){return this.rotateOnAxis(gh,e)}rotateZ(e){return this.rotateOnAxis(vh,e)}translateOnAxis(e,t){return ph.copy(e).applyQuaternion(this.quaternion),this.position.add(ph.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mh,e)}translateY(e){return this.translateOnAxis(gh,e)}translateZ(e){return this.translateOnAxis(vh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Zs.copy(e):Zs.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(is,Zs,this.up):ii.lookAt(Zs,is,this.up),this.quaternion.setFromRotationMatrix(ii),r&&(ii.extractRotation(r.matrixWorld),fr.setFromRotationMatrix(ii),this.quaternion.premultiply(fr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xh),dr.child=e,this.dispatchEvent(dr),dr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(dp),_o.child=e,this.dispatchEvent(_o),_o.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xh),dr.child=e,this.dispatchEvent(dr),dr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(is,e,up),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(is,fp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};nn.DEFAULT_UP=new Q(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Dn=new Q,ri=new Q,Mo=new Q,si=new Q,pr=new Q,mr=new Q,yh=new Q,bo=new Q,wo=new Q,So=new Q,To=new xt,Ao=new xt,Eo=new xt,Yi=class i{constructor(e=new Q,t=new Q,n=new Q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Dn.subVectors(e,t),r.cross(Dn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Dn.subVectors(r,t),ri.subVectors(n,t),Mo.subVectors(e,t);let o=Dn.dot(Dn),a=Dn.dot(ri),c=Dn.dot(Mo),l=ri.dot(ri),u=ri.dot(Mo),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;let f=1/h,m=(l*c-a*u)*f,g=(o*u-a*c)*f;return s.set(1-m-g,g,m)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(e,t,n,r,s,o,a,c){return this.getBarycoord(e,t,n,r,si)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,si.x),c.addScaledVector(o,si.y),c.addScaledVector(a,si.z),c)}static getInterpolatedAttribute(e,t,n,r,s,o){return To.setScalar(0),Ao.setScalar(0),Eo.setScalar(0),To.fromBufferAttribute(e,t),Ao.fromBufferAttribute(e,n),Eo.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(To,s.x),o.addScaledVector(Ao,s.y),o.addScaledVector(Eo,s.z),o}static isFrontFacing(e,t,n,r){return Dn.subVectors(n,t),ri.subVectors(e,t),Dn.cross(ri).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Dn.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Dn.cross(ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;pr.subVectors(r,n),mr.subVectors(s,n),bo.subVectors(e,n);let c=pr.dot(bo),l=mr.dot(bo);if(c<=0&&l<=0)return t.copy(n);wo.subVectors(e,r);let u=pr.dot(wo),h=mr.dot(wo);if(u>=0&&h<=u)return t.copy(r);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(pr,o);So.subVectors(e,s);let m=pr.dot(So),g=mr.dot(So);if(g>=0&&m<=g)return t.copy(s);let v=m*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(mr,a);let d=u*g-m*h;if(d<=0&&h-u>=0&&m-g>=0)return yh.subVectors(s,r),a=(h-u)/(h-u+(m-g)),t.copy(r).addScaledVector(yh,a);let p=1/(d+v+f);return o=v*p,a=f*p,t.copy(n).addScaledVector(pr,o).addScaledVector(mr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},$s={h:0,s:0,l:0};function Co(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var at=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Tt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=Tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Tt.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=Tt.workingColorSpace){if(e=pc(e,1),t=an(t,0,1),n=an(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Co(o,s,e+1/3),this.g=Co(o,s,e),this.b=Co(o,s,e-1/3)}return Tt.toWorkingColorSpace(this,r),this}setStyle(e,t=sn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=sn){let n=gu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ui(e.r),this.g=ui(e.g),this.b=ui(e.b),this}copyLinearToSRGB(e){return this.r=Sr(e.r),this.g=Sr(e.g),this.b=Sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=sn){return Tt.fromWorkingColorSpace(fn.copy(this),e),Math.round(an(fn.r*255,0,255))*65536+Math.round(an(fn.g*255,0,255))*256+Math.round(an(fn.b*255,0,255))}getHexString(e=sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Tt.workingColorSpace){Tt.fromWorkingColorSpace(fn.copy(this),t);let n=fn.r,r=fn.g,s=fn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-n)/h+2;break;case s:c=(n-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Tt.workingColorSpace){return Tt.fromWorkingColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=sn){Tt.fromWorkingColorSpace(fn.copy(this),e);let t=fn.r,n=fn.g,r=fn.b;return e!==sn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Ei),this.setHSL(Ei.h+e,Ei.s+t,Ei.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ei),e.getHSL($s);let n=us(Ei.h,$s.h,t),r=us(Ei.s,$s.s,t),s=us(Ei.l,$s.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new at;at.NAMES=gu;var pp=0,mi=class extends Di{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=hi(),this.name="",this.blending=br,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Go,this.blendDst=ds,this.blendEquation=li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new at(0,0,0),this.blendAlpha=0,this.depthFunc=Er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ar,this.stencilZFail=ar,this.stencilZPass=ar,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==br&&(n.blending=this.blending),this.side!==Pi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Go&&(n.blendSrc=this.blendSrc),this.blendDst!==ds&&(n.blendDst=this.blendDst),this.blendEquation!==li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Er&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ar&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ar&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ar&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},xn=class extends mi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Wt=new Q,Js=new tt,ht=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Al,this.updateRanges=[],this.gpuType=Xn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Js.fromBufferAttribute(this,t),Js.applyMatrix3(e),this.setXY(t,Js.x,Js.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=It(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ln(t,this.array)),t}setX(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ln(t,this.array)),t}setY(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ln(t,this.array)),t}setZ(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ln(t,this.array)),t}setW(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),n=It(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),n=It(n,this.array),r=It(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),n=It(n,this.array),r=It(r,this.array),s=It(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Al&&(e.usage=this.usage),e}};var wa=class extends ht{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Sa=class extends ht{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Pt=class extends ht{constructor(e,t,n){super(new Float32Array(e),t,n)}},mp=0,Rn=new yt,Ro=new nn,gr=new Q,bn=new pi,rs=new pi,en=new Q,Et=class i extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mu(e)?Sa:wa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new vt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Rn.makeRotationFromQuaternion(e),this.applyMatrix4(Rn),this}rotateX(e){return Rn.makeRotationX(e),this.applyMatrix4(Rn),this}rotateY(e){return Rn.makeRotationY(e),this.applyMatrix4(Rn),this}rotateZ(e){return Rn.makeRotationZ(e),this.applyMatrix4(Rn),this}translate(e,t,n){return Rn.makeTranslation(e,t,n),this.applyMatrix4(Rn),this}scale(e,t,n){return Rn.makeScale(e,t,n),this.applyMatrix4(Rn),this}lookAt(e){return Ro.lookAt(e),Ro.updateMatrix(),this.applyMatrix4(Ro.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gr).negate(),this.translate(gr.x,gr.y,gr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Pt(n,3))}else{for(let n=0,r=t.count;n<r;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];bn.setFromBufferAttribute(s),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(e){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];rs.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(bn.min,rs.min),bn.expandByPoint(en),en.addVectors(bn.max,rs.max),bn.expandByPoint(en)):(bn.expandByPoint(rs.min),bn.expandByPoint(rs.max))}bn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)en.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(en));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)en.fromBufferAttribute(a,l),c&&(gr.fromBufferAttribute(e,l),en.add(gr)),r=Math.max(r,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ht(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let N=0;N<n.count;N++)a[N]=new Q,c[N]=new Q;let l=new Q,u=new Q,h=new Q,f=new tt,m=new tt,g=new tt,v=new Q,d=new Q;function p(N,A,E){l.fromBufferAttribute(n,N),u.fromBufferAttribute(n,A),h.fromBufferAttribute(n,E),f.fromBufferAttribute(s,N),m.fromBufferAttribute(s,A),g.fromBufferAttribute(s,E),u.sub(l),h.sub(l),m.sub(f),g.sub(f);let U=1/(m.x*g.y-g.x*m.y);isFinite(U)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-m.y).multiplyScalar(U),d.copy(h).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(U),a[N].add(v),a[A].add(v),a[E].add(v),c[N].add(d),c[A].add(d),c[E].add(d))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let N=0,A=_.length;N<A;++N){let E=_[N],U=E.start,z=E.count;for(let L=U,G=U+z;L<G;L+=3)p(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let T=new Q,x=new Q,C=new Q,b=new Q;function R(N){C.fromBufferAttribute(r,N),b.copy(C);let A=a[N];T.copy(A),T.sub(C.multiplyScalar(C.dot(A))).normalize(),x.crossVectors(b,A);let U=x.dot(c[N])<0?-1:1;o.setXYZW(N,T.x,T.y,T.z,U)}for(let N=0,A=_.length;N<A;++N){let E=_[N],U=E.start,z=E.count;for(let L=U,G=U+z;L<G;L+=3)R(e.getX(L+0)),R(e.getX(L+1)),R(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ht(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let r=new Q,s=new Q,o=new Q,a=new Q,c=new Q,l=new Q,u=new Q,h=new Q;if(e)for(let f=0,m=e.count;f<m;f+=3){let g=e.getX(f+0),v=e.getX(f+1),d=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,d),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,d),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(d,l.x,l.y,l.z)}else for(let f=0,m=t.count;f<m;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),m=0,g=0;for(let v=0,d=c.length;v<d;v++){a.isInterleavedBufferAttribute?m=c[v]*a.data.stride+a.offset:m=c[v]*u;for(let p=0;p<u;p++)f[g++]=l[m++]}return new ht(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],m=e(f,n);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let m=l[h];u.push(m.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],h=s[l];for(let f=0,m=h.length;f<m;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},_h=new yt,Hi=new xs,js=new Li,Mh=new Q,Qs=new Q,ea=new Q,ta=new Q,Io=new Q,na=new Q,bh=new Q,ia=new Q,ct=class extends nn{constructor(e=new Et,t=new xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){na.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],h=s[c];u!==0&&(Io.fromBufferAttribute(h,e),o?na.addScaledVector(Io,u):na.addScaledVector(Io.sub(t),u))}t.add(na)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),js.copy(n.boundingSphere),js.applyMatrix4(s),Hi.copy(e.ray).recast(e.near),!(js.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(js,Mh)===null||Hi.origin.distanceToSquared(Mh)>(e.far-e.near)**2))&&(_h.copy(s).invert(),Hi.copy(e.ray).applyMatrix4(_h),!(n.boundingBox!==null&&Hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Hi)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let d=f[g],p=o[d.materialIndex],_=Math.max(d.start,m.start),T=Math.min(a.count,Math.min(d.start+d.count,m.start+m.count));for(let x=_,C=T;x<C;x+=3){let b=a.getX(x),R=a.getX(x+1),N=a.getX(x+2);r=ra(this,p,e,n,l,u,h,b,R,N),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=d.materialIndex,t.push(r))}}else{let g=Math.max(0,m.start),v=Math.min(a.count,m.start+m.count);for(let d=g,p=v;d<p;d+=3){let _=a.getX(d),T=a.getX(d+1),x=a.getX(d+2);r=ra(this,o,e,n,l,u,h,_,T,x),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let d=f[g],p=o[d.materialIndex],_=Math.max(d.start,m.start),T=Math.min(c.count,Math.min(d.start+d.count,m.start+m.count));for(let x=_,C=T;x<C;x+=3){let b=x,R=x+1,N=x+2;r=ra(this,p,e,n,l,u,h,b,R,N),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=d.materialIndex,t.push(r))}}else{let g=Math.max(0,m.start),v=Math.min(c.count,m.start+m.count);for(let d=g,p=v;d<p;d+=3){let _=d,T=d+1,x=d+2;r=ra(this,o,e,n,l,u,h,_,T,x),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}};function gp(i,e,t,n,r,s,o,a){let c;if(e.side===tn?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,e.side===Pi,a),c===null)return null;ia.copy(a),ia.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ia);return l<t.near||l>t.far?null:{distance:l,point:ia.clone(),object:i}}function ra(i,e,t,n,r,s,o,a,c,l){i.getVertexPosition(a,Qs),i.getVertexPosition(c,ea),i.getVertexPosition(l,ta);let u=gp(i,e,t,n,Qs,ea,ta,bh);if(u){let h=new Q;Yi.getBarycoord(bh,Qs,ea,ta,h),r&&(u.uv=Yi.getInterpolatedAttribute(r,a,c,l,h,new tt)),s&&(u.uv1=Yi.getInterpolatedAttribute(s,a,c,l,h,new tt)),o&&(u.normal=Yi.getInterpolatedAttribute(o,a,c,l,h,new Q),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new Q,materialIndex:0};Yi.getNormal(Qs,ea,ta,f.normal),u.face=f,u.barycoord=h}return u}var Ui=class i extends Et{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,m=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Pt(l,3)),this.setAttribute("normal",new Pt(u,3)),this.setAttribute("uv",new Pt(h,2));function g(v,d,p,_,T,x,C,b,R,N,A){let E=x/R,U=C/N,z=x/2,L=C/2,G=b/2,ie=R+1,I=N+1,V=0,S=0,y=new Q;for(let J=0;J<I;J++){let k=J*U-L;for(let X=0;X<ie;X++){let j=X*E-z;y[v]=j*_,y[d]=k*T,y[p]=G,l.push(y.x,y.y,y.z),y[v]=0,y[d]=0,y[p]=b>0?1:-1,u.push(y.x,y.y,y.z),h.push(X/R),h.push(1-J/N),V+=1}}for(let J=0;J<N;J++)for(let k=0;k<R;k++){let X=f+k+ie*J,j=f+k+ie*(J+1),Z=f+(k+1)+ie*(J+1),F=f+(k+1)+ie*J;c.push(X,j,F),c.push(j,Z,F),S+=6}a.addGroup(m,S,A),m+=S,f+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Dr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function mn(i){let e={};for(let t=0;t<i.length;t++){let n=Dr(i[t]);for(let r in n)e[r]=n[r]}return e}function vp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function vu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Tt.workingColorSpace}var xp={clone:Dr,merge:mn},yp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_p=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_t=class extends mi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yp,this.fragmentShader=_p,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Dr(e.uniforms),this.uniformsGroups=vp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Lr=class extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=ci}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ci=new Q,wh=new tt,Sh=new tt,kt=class extends Lr{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=gs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(hs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gs*2*Math.atan(Math.tan(hs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z)}getViewSize(e,t){return this.getViewBounds(e,wh,Sh),t.subVectors(Sh,wh)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(hs*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},vr=-90,xr=1,_s=class extends nn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new kt(vr,xr,e,t);r.layers=this.layers,this.add(r);let s=new kt(vr,xr,e,t);s.layers=this.layers,this.add(s);let o=new kt(vr,xr,e,t);o.layers=this.layers,this.add(o);let a=new kt(vr,xr,e,t);a.layers=this.layers,this.add(a);let c=new kt(vr,xr,e,t);c.layers=this.layers,this.add(c);let l=new kt(vr,xr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===ci)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===_a)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(h,f,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ta=class extends Ht{constructor(e,t,n,r,s,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:Cr,super(e,t,n,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ms=class extends Zt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ta(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:qt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ui(5,5,5),s=new _t({name:"CubemapFromEquirect",uniforms:Dr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:Ri});s.uniforms.tEquirect.value=t;let o=new ct(r,s),a=t.minFilter;return t.minFilter===Un&&(t.minFilter=qt),new _s(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},Po=new Q,Mp=new Q,bp=new vt,oi=class{constructor(e=new Q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Po.subVectors(n,t).cross(Mp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Po),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||bp.getNormalMatrix(e),r=this.coplanarPoint(Po).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gi=new Li,sa=new Q,bs=class{constructor(e=new oi,t=new oi,n=new oi,r=new oi,s=new oi,o=new oi){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ci){let n=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],c=r[3],l=r[4],u=r[5],h=r[6],f=r[7],m=r[8],g=r[9],v=r[10],d=r[11],p=r[12],_=r[13],T=r[14],x=r[15];if(n[0].setComponents(c-s,f-l,d-m,x-p).normalize(),n[1].setComponents(c+s,f+l,d+m,x+p).normalize(),n[2].setComponents(c+o,f+u,d+g,x+_).normalize(),n[3].setComponents(c-o,f-u,d-g,x-_).normalize(),n[4].setComponents(c-a,f-h,d-v,x-T).normalize(),t===ci)n[5].setComponents(c+a,f+h,d+v,x+T).normalize();else if(t===_a)n[5].setComponents(a,h,v,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(e){return Gi.center.set(0,0,0),Gi.radius=.7071067811865476,Gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(sa.x=r.normal.x>0?e.max.x:e.min.x,sa.y=r.normal.y>0?e.max.y:e.min.y,sa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(sa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function xu(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function wp(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<h.length;m++){let g=h[f],v=h[m];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,h[f]=v)}h.length=f+1;for(let m=0,g=h.length;m<g;m++){let v=h[m];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var yn=class i extends Et{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(r),l=a+1,u=c+1,h=e/a,f=t/c,m=[],g=[],v=[],d=[];for(let p=0;p<u;p++){let _=p*f-o;for(let T=0;T<l;T++){let x=T*h-s;g.push(x,-_,0),v.push(0,0,1),d.push(T/a),d.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){let T=_+l*p,x=_+l*(p+1),C=_+1+l*(p+1),b=_+1+l*p;m.push(T,x,b),m.push(x,C,b)}this.setIndex(m),this.setAttribute("position",new Pt(g,3)),this.setAttribute("normal",new Pt(v,3)),this.setAttribute("uv",new Pt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Sp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tp=`#ifdef USE_ALPHAHASH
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
#endif`,Ap=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ep=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ip=`#ifdef USE_AOMAP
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
#endif`,Pp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dp=`#ifdef USE_BATCHING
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
#endif`,Lp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Up=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Np=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fp=`#ifdef USE_IRIDESCENCE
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
#endif`,kp=`#ifdef USE_BUMPMAP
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
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Xp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Yp=`#define PI 3.141592653589793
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
} // validated`,Kp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zp=`vec3 transformedNormal = objectNormal;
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
#endif`,$p=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,em="gl_FragColor = linearToOutputTexel( gl_FragColor );",tm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nm=`#ifdef USE_ENVMAP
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
#endif`,im=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,rm=`#ifdef USE_ENVMAP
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
#endif`,sm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,am=`#ifdef USE_ENVMAP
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
#endif`,om=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,um=`#ifdef USE_GRADIENTMAP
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
}`,fm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mm=`uniform bool receiveShadow;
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
#endif`,gm=`#ifdef USE_ENVMAP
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
#endif`,vm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ym=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mm=`PhysicalMaterial material;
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
#endif`,bm=`struct PhysicalMaterial {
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
}`,wm=`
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
#endif`,Sm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Am=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Em=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Im=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lm=`#if defined( USE_POINTS_UV )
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
#endif`,Um=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,km=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Om=`#ifdef USE_MORPHTARGETS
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
#endif`,Bm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xm=`#ifdef USE_NORMALMAP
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
#endif`,Ym=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Km=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$m=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,e0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,t0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,n0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,i0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,r0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,s0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,l0=`float getShadowMask() {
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
}`,c0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,h0=`#ifdef USE_SKINNING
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
#endif`,u0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,f0=`#ifdef USE_SKINNING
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
#endif`,d0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,p0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,m0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,g0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,v0=`#ifdef USE_TRANSMISSION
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
#endif`,x0=`#ifdef USE_TRANSMISSION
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
#endif`,y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,w0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,S0=`uniform sampler2D t2D;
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
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,E0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R0=`#include <common>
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
}`,I0=`#if DEPTH_PACKING == 3200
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
}`,P0=`#define DISTANCE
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
}`,D0=`#define DISTANCE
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
}`,L0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,U0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N0=`uniform float scale;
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
}`,z0=`uniform vec3 diffuse;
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
}`,F0=`#include <common>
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
}`,k0=`uniform vec3 diffuse;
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
}`,O0=`#define LAMBERT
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
}`,B0=`#define LAMBERT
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
}`,V0=`#define MATCAP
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
}`,H0=`#define MATCAP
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
}`,G0=`#define NORMAL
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
}`,W0=`#define NORMAL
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
}`,q0=`#define PHONG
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
}`,X0=`#define PHONG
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
}`,Y0=`#define STANDARD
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
}`,K0=`#define STANDARD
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
}`,Z0=`#define TOON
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
}`,$0=`#define TOON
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
}`,J0=`uniform float size;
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
}`,j0=`uniform vec3 diffuse;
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
}`,Q0=`#include <common>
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
}`,eg=`uniform vec3 color;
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
}`,tg=`uniform float rotation;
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
}`,ng=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:Sp,alphahash_pars_fragment:Tp,alphamap_fragment:Ap,alphamap_pars_fragment:Ep,alphatest_fragment:Cp,alphatest_pars_fragment:Rp,aomap_fragment:Ip,aomap_pars_fragment:Pp,batching_pars_vertex:Dp,batching_vertex:Lp,begin_vertex:Up,beginnormal_vertex:Np,bsdfs:zp,iridescence_fragment:Fp,bumpmap_pars_fragment:kp,clipping_planes_fragment:Op,clipping_planes_pars_fragment:Bp,clipping_planes_pars_vertex:Vp,clipping_planes_vertex:Hp,color_fragment:Gp,color_pars_fragment:Wp,color_pars_vertex:qp,color_vertex:Xp,common:Yp,cube_uv_reflection_fragment:Kp,defaultnormal_vertex:Zp,displacementmap_pars_vertex:$p,displacementmap_vertex:Jp,emissivemap_fragment:jp,emissivemap_pars_fragment:Qp,colorspace_fragment:em,colorspace_pars_fragment:tm,envmap_fragment:nm,envmap_common_pars_fragment:im,envmap_pars_fragment:rm,envmap_pars_vertex:sm,envmap_physical_pars_fragment:gm,envmap_vertex:am,fog_vertex:om,fog_pars_vertex:lm,fog_fragment:cm,fog_pars_fragment:hm,gradientmap_pars_fragment:um,lightmap_pars_fragment:fm,lights_lambert_fragment:dm,lights_lambert_pars_fragment:pm,lights_pars_begin:mm,lights_toon_fragment:vm,lights_toon_pars_fragment:xm,lights_phong_fragment:ym,lights_phong_pars_fragment:_m,lights_physical_fragment:Mm,lights_physical_pars_fragment:bm,lights_fragment_begin:wm,lights_fragment_maps:Sm,lights_fragment_end:Tm,logdepthbuf_fragment:Am,logdepthbuf_pars_fragment:Em,logdepthbuf_pars_vertex:Cm,logdepthbuf_vertex:Rm,map_fragment:Im,map_pars_fragment:Pm,map_particle_fragment:Dm,map_particle_pars_fragment:Lm,metalnessmap_fragment:Um,metalnessmap_pars_fragment:Nm,morphinstance_vertex:zm,morphcolor_vertex:Fm,morphnormal_vertex:km,morphtarget_pars_vertex:Om,morphtarget_vertex:Bm,normal_fragment_begin:Vm,normal_fragment_maps:Hm,normal_pars_fragment:Gm,normal_pars_vertex:Wm,normal_vertex:qm,normalmap_pars_fragment:Xm,clearcoat_normal_fragment_begin:Ym,clearcoat_normal_fragment_maps:Km,clearcoat_pars_fragment:Zm,iridescence_pars_fragment:$m,opaque_fragment:Jm,packing:jm,premultiplied_alpha_fragment:Qm,project_vertex:e0,dithering_fragment:t0,dithering_pars_fragment:n0,roughnessmap_fragment:i0,roughnessmap_pars_fragment:r0,shadowmap_pars_fragment:s0,shadowmap_pars_vertex:a0,shadowmap_vertex:o0,shadowmask_pars_fragment:l0,skinbase_vertex:c0,skinning_pars_vertex:h0,skinning_vertex:u0,skinnormal_vertex:f0,specularmap_fragment:d0,specularmap_pars_fragment:p0,tonemapping_fragment:m0,tonemapping_pars_fragment:g0,transmission_fragment:v0,transmission_pars_fragment:x0,uv_pars_fragment:y0,uv_pars_vertex:_0,uv_vertex:M0,worldpos_vertex:b0,background_vert:w0,background_frag:S0,backgroundCube_vert:T0,backgroundCube_frag:A0,cube_vert:E0,cube_frag:C0,depth_vert:R0,depth_frag:I0,distanceRGBA_vert:P0,distanceRGBA_frag:D0,equirect_vert:L0,equirect_frag:U0,linedashed_vert:N0,linedashed_frag:z0,meshbasic_vert:F0,meshbasic_frag:k0,meshlambert_vert:O0,meshlambert_frag:B0,meshmatcap_vert:V0,meshmatcap_frag:H0,meshnormal_vert:G0,meshnormal_frag:W0,meshphong_vert:q0,meshphong_frag:X0,meshphysical_vert:Y0,meshphysical_frag:K0,meshtoon_vert:Z0,meshtoon_frag:$0,points_vert:J0,points_frag:j0,shadow_vert:Q0,shadow_frag:eg,sprite_vert:tg,sprite_frag:ng},Ge={common:{diffuse:{value:new at(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new at(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new at(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new at(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},Wn={basic:{uniforms:mn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:mn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new at(0)}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:mn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new at(0)},specular:{value:new at(1118481)},shininess:{value:30}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:mn([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new at(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:mn([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new at(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:mn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:mn([Ge.points,Ge.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:mn([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:mn([Ge.common,Ge.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:mn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:mn([Ge.sprite,Ge.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distanceRGBA:{uniforms:mn([Ge.common,Ge.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distanceRGBA_vert,fragmentShader:ut.distanceRGBA_frag},shadow:{uniforms:mn([Ge.lights,Ge.fog,{color:{value:new at(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};Wn.physical={uniforms:mn([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new at(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new at(0)},specularColor:{value:new at(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};var aa={r:0,b:0,g:0},Wi=new Sn,ig=new yt;function rg(i,e,t,n,r,s,o){let a=new at(0),c=s===!0?0:1,l,u,h=null,f=0,m=null;function g(_){let T=_.isScene===!0?_.background:null;return T&&T.isTexture&&(T=(_.backgroundBlurriness>0?t:e).get(T)),T}function v(_){let T=!1,x=g(_);x===null?p(a,c):x&&x.isColor&&(p(x,1),T=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||T)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function d(_,T){let x=g(T);x&&(x.isCubeTexture||x.mapping===Ba)?(u===void 0&&(u=new ct(new Ui(1,1,1),new _t({name:"BackgroundCubeMaterial",uniforms:Dr(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,b,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Wi.copy(T.backgroundRotation),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ig.makeRotationFromEuler(Wi)),u.material.toneMapped=Tt.getTransfer(x.colorSpace)!==Lt,(h!==x||f!==x.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,h=x,f=x.version,m=i.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ct(new yn(2,2),new _t({name:"BackgroundMaterial",uniforms:Dr(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Tt.getTransfer(x.colorSpace)!==Lt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,m=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,T){_.getRGB(aa,vu(i)),n.buffers.color.setClear(aa.r,aa.g,aa.b,T,o)}return{getClearColor:function(){return a},setClearColor:function(_,T=1){a.set(_),c=T,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(a,c)},render:v,addToRenderList:d}}function sg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,o=!1;function a(E,U,z,L,G){let ie=!1,I=h(L,z,U);s!==I&&(s=I,l(s.object)),ie=m(E,L,z,G),ie&&g(E,L,z,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(ie||o)&&(o=!1,x(E,U,z,L),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function c(){return i.createVertexArray()}function l(E){return i.bindVertexArray(E)}function u(E){return i.deleteVertexArray(E)}function h(E,U,z){let L=z.wireframe===!0,G=n[E.id];G===void 0&&(G={},n[E.id]=G);let ie=G[U.id];ie===void 0&&(ie={},G[U.id]=ie);let I=ie[L];return I===void 0&&(I=f(c()),ie[L]=I),I}function f(E){let U=[],z=[],L=[];for(let G=0;G<t;G++)U[G]=0,z[G]=0,L[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:z,attributeDivisors:L,object:E,attributes:{},index:null}}function m(E,U,z,L){let G=s.attributes,ie=U.attributes,I=0,V=z.getAttributes();for(let S in V)if(V[S].location>=0){let J=G[S],k=ie[S];if(k===void 0&&(S==="instanceMatrix"&&E.instanceMatrix&&(k=E.instanceMatrix),S==="instanceColor"&&E.instanceColor&&(k=E.instanceColor)),J===void 0||J.attribute!==k||k&&J.data!==k.data)return!0;I++}return s.attributesNum!==I||s.index!==L}function g(E,U,z,L){let G={},ie=U.attributes,I=0,V=z.getAttributes();for(let S in V)if(V[S].location>=0){let J=ie[S];J===void 0&&(S==="instanceMatrix"&&E.instanceMatrix&&(J=E.instanceMatrix),S==="instanceColor"&&E.instanceColor&&(J=E.instanceColor));let k={};k.attribute=J,J&&J.data&&(k.data=J.data),G[S]=k,I++}s.attributes=G,s.attributesNum=I,s.index=L}function v(){let E=s.newAttributes;for(let U=0,z=E.length;U<z;U++)E[U]=0}function d(E){p(E,0)}function p(E,U){let z=s.newAttributes,L=s.enabledAttributes,G=s.attributeDivisors;z[E]=1,L[E]===0&&(i.enableVertexAttribArray(E),L[E]=1),G[E]!==U&&(i.vertexAttribDivisor(E,U),G[E]=U)}function _(){let E=s.newAttributes,U=s.enabledAttributes;for(let z=0,L=U.length;z<L;z++)U[z]!==E[z]&&(i.disableVertexAttribArray(z),U[z]=0)}function T(E,U,z,L,G,ie,I){I===!0?i.vertexAttribIPointer(E,U,z,G,ie):i.vertexAttribPointer(E,U,z,L,G,ie)}function x(E,U,z,L){v();let G=L.attributes,ie=z.getAttributes(),I=U.defaultAttributeValues;for(let V in ie){let S=ie[V];if(S.location>=0){let y=G[V];if(y===void 0&&(V==="instanceMatrix"&&E.instanceMatrix&&(y=E.instanceMatrix),V==="instanceColor"&&E.instanceColor&&(y=E.instanceColor)),y!==void 0){let J=y.normalized,k=y.itemSize,X=e.get(y);if(X===void 0)continue;let j=X.buffer,Z=X.type,F=X.bytesPerElement,Y=Z===i.INT||Z===i.UNSIGNED_INT||y.gpuType===ac;if(y.isInterleavedBufferAttribute){let B=y.data,D=B.stride,q=y.offset;if(B.isInstancedInterleavedBuffer){for(let re=0;re<S.locationSize;re++)p(S.location+re,B.meshPerAttribute);E.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let re=0;re<S.locationSize;re++)d(S.location+re);i.bindBuffer(i.ARRAY_BUFFER,j);for(let re=0;re<S.locationSize;re++)T(S.location+re,k/S.locationSize,Z,J,D*F,(q+k/S.locationSize*re)*F,Y)}else{if(y.isInstancedBufferAttribute){for(let B=0;B<S.locationSize;B++)p(S.location+B,y.meshPerAttribute);E.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=y.meshPerAttribute*y.count)}else for(let B=0;B<S.locationSize;B++)d(S.location+B);i.bindBuffer(i.ARRAY_BUFFER,j);for(let B=0;B<S.locationSize;B++)T(S.location+B,k/S.locationSize,Z,J,k*F,k/S.locationSize*B*F,Y)}}else if(I!==void 0){let J=I[V];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(S.location,J);break;case 3:i.vertexAttrib3fv(S.location,J);break;case 4:i.vertexAttrib4fv(S.location,J);break;default:i.vertexAttrib1fv(S.location,J)}}}}_()}function C(){N();for(let E in n){let U=n[E];for(let z in U){let L=U[z];for(let G in L)u(L[G].object),delete L[G];delete U[z]}delete n[E]}}function b(E){if(n[E.id]===void 0)return;let U=n[E.id];for(let z in U){let L=U[z];for(let G in L)u(L[G].object),delete L[G];delete U[z]}delete n[E.id]}function R(E){for(let U in n){let z=n[U];if(z[E.id]===void 0)continue;let L=z[E.id];for(let G in L)u(L[G].object),delete L[G];delete z[E.id]}}function N(){A(),o=!0,s!==r&&(s=r,l(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:N,resetDefaultState:A,dispose:C,releaseStatesOfGeometry:b,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:d,disableUnusedAttributes:_}}function ag(i,e,t){let n;function r(l){n=l}function s(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let m=0;for(let g=0;g<h;g++)m+=u[g];t.update(m,n,1)}function c(l,u,h,f){if(h===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<l.length;g++)o(l[g],u[g],f[g]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*f[v];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function og(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(R){return!(R!==wn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let N=R===Es&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==fi&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Xn&&!N)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:d,maxAttributes:p,maxVertexUniforms:_,maxVaryings:T,maxFragmentUniforms:x,vertexTextures:C,maxSamples:b}}function lg(i){let e=this,t=null,n=0,r=!1,s=!1,o=new oi,a=new vt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let m=h.length!==0||f||n!==0||r;return r=f,n=h.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,m){let g=h.clippingPlanes,v=h.clipIntersection,d=h.clipShadows,p=i.get(h);if(!r||g===null||g.length===0||s&&!d)s?u(null):l();else{let _=s?0:n,T=_*4,x=p.clippingState||null;c.value=x,x=u(g,f,T,m);for(let C=0;C!==T;++C)x[C]=t[C];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,m,g){let v=h!==null?h.length:0,d=null;if(v!==0){if(d=c.value,g!==!0||d===null){let p=m+v*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(d===null||d.length<p)&&(d=new Float32Array(p));for(let T=0,x=m;T!==v;++T,x+=4)o.copy(h[T]).applyMatrix4(_,a),o.normal.toArray(d,x),d[x+3]=o.constant}c.value=d,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,d}}function cg(i){let e=new WeakMap;function t(o,a){return a===ps?o.mapping=Cr:a===Jo&&(o.mapping=Rr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ps||a===Jo)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ms(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Ni=class extends Lr{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Mr=4,Th=[.125,.215,.35,.446,.526,.582],Ki=20,Do=new Ni,Ah=new at,Lo=null,Uo=0,No=0,zo=!1,Xi=(1+Math.sqrt(5))/2,yr=1/Xi,Eh=[new Q(-Xi,yr,0),new Q(Xi,yr,0),new Q(-yr,0,Xi),new Q(yr,0,Xi),new Q(0,Xi,-yr),new Q(0,Xi,yr),new Q(-1,1,-1),new Q(1,1,-1),new Q(-1,1,1),new Q(1,1,1)],Ur=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Lo=this._renderer.getRenderTarget(),Uo=this._renderer.getActiveCubeFace(),No=this._renderer.getActiveMipmapLevel(),zo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ih(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Lo,Uo,No),this._renderer.xr.enabled=zo,e.scissorTest=!1,oa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Cr||e.mapping===Rr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Lo=this._renderer.getRenderTarget(),Uo=this._renderer.getActiveCubeFace(),No=this._renderer.getActiveMipmapLevel(),zo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:qt,minFilter:qt,generateMipmaps:!1,type:Es,format:wn,colorSpace:Br,depthBuffer:!1},r=Ch(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ch(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hg(s)),this._blurMaterial=ug(s,e,t)}return r}_compileMaterial(e){let t=new ct(this._lodPlanes[0],e);this._renderer.compile(t,Do)}_sceneToCubeUV(e,t,n,r){let a=new kt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(Ah),u.toneMapping=Ii,u.autoClear=!1;let m=new xn({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),g=new ct(new Ui,m),v=!1,d=e.background;d?d.isColor&&(m.color.copy(d),e.background=null,v=!0):(m.color.copy(Ah),v=!0);for(let p=0;p<6;p++){let _=p%3;_===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):_===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let T=this._cubeSize;oa(r,_*T,p>2?T:0,T,T),u.setRenderTarget(r),v&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=d}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Cr||e.mapping===Rr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ih()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rh());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new ct(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;oa(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Do)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Eh[(r-s-1)%Eh.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new ct(this._lodPlanes[r],l),f=l.uniforms,m=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*Ki-1),v=s/g,d=isFinite(s)?1+Math.floor(u*v):Ki;d>Ki&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${Ki}`);let p=[],_=0;for(let R=0;R<Ki;++R){let N=R/v,A=Math.exp(-N*N/2);p.push(A),R===0?_+=A:R<d&&(_+=2*A)}for(let R=0;R<p.length;R++)p[R]=p[R]/_;f.envMap.value=e.texture,f.samples.value=d,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:T}=this;f.dTheta.value=g,f.mipInt.value=T-n;let x=this._sizeLods[r],C=3*x*(r>T-Mr?r-T+Mr:0),b=4*(this._cubeSize-x);oa(t,C,b,3*x,2*x),c.setRenderTarget(t),c.render(h,Do)}};function hg(i){let e=[],t=[],n=[],r=i,s=i-Mr+1+Th.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>i-Mr?c=Th[o-i+Mr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,g=6,v=3,d=2,p=1,_=new Float32Array(v*g*m),T=new Float32Array(d*g*m),x=new Float32Array(p*g*m);for(let b=0;b<m;b++){let R=b%3*2/3-1,N=b>2?0:-1,A=[R,N,0,R+2/3,N,0,R+2/3,N+1,0,R,N,0,R+2/3,N+1,0,R,N+1,0];_.set(A,v*g*b),T.set(f,d*g*b);let E=[b,b,b,b,b,b];x.set(E,p*g*b)}let C=new Et;C.setAttribute("position",new ht(_,v)),C.setAttribute("uv",new ht(T,d)),C.setAttribute("faceIndex",new ht(x,p)),e.push(C),r>Mr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ch(i,e,t){let n=new Zt(i,e,t);return n.texture.mapping=Ba,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function oa(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function ug(i,e,t){let n=new Float32Array(Ki),r=new Q(0,1,0);return new _t({name:"SphericalGaussianBlur",defines:{n:Ki,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:mc(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function Rh(){return new _t({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mc(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function Ih(){return new _t({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mc(),fragmentShader:`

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
	`}function fg(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===ps||c===Jo,u=c===Cr||c===Rr;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Ur(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let m=a.image;return l&&m&&m.height>0||u&&m&&r(m)?(t===null&&(t=new Ur(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function dg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&ls("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function pg(i,e,t,n){let r={},s=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let v=f.morphAttributes[g];for(let d=0,p=v.length;d<p;d++)e.remove(v[d])}f.removeEventListener("dispose",o),delete r[f.id];let m=s.get(f);m&&(e.remove(m),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let m=h.morphAttributes;for(let g in m){let v=m[g];for(let d=0,p=v.length;d<p;d++)e.update(v[d],i.ARRAY_BUFFER)}}function l(h){let f=[],m=h.index,g=h.attributes.position,v=0;if(m!==null){let _=m.array;v=m.version;for(let T=0,x=_.length;T<x;T+=3){let C=_[T+0],b=_[T+1],R=_[T+2];f.push(C,b,b,R,R,C)}}else if(g!==void 0){let _=g.array;v=g.version;for(let T=0,x=_.length/3-1;T<x;T+=3){let C=T+0,b=T+1,R=T+2;f.push(C,b,b,R,R,C)}}else return;let d=new(mu(f)?Sa:wa)(f,1);d.version=v;let p=s.get(h);p&&e.remove(p),s.set(h,d)}function u(h){let f=s.get(h);if(f){let m=h.index;m!==null&&f.version<m.version&&l(h)}else l(h);return s.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function mg(i,e,t){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,m){i.drawElements(n,m,s,f*o),t.update(m,n,1)}function l(f,m,g){g!==0&&(i.drawElementsInstanced(n,m,s,f*o,g),t.update(m,n,g))}function u(f,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,s,f,0,g);let d=0;for(let p=0;p<g;p++)d+=m[p];t.update(d,n,1)}function h(f,m,g,v){if(g===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<f.length;p++)l(f[p]/o,m[p],v[p]);else{d.multiDrawElementsInstancedWEBGL(n,m,0,s,f,0,v,0,g);let p=0;for(let _=0;_<g;_++)p+=m[_]*v[_];t.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function gg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function vg(i,e,t){let n=new WeakMap,r=new xt;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let A=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],T=0;m===!0&&(T=1),g===!0&&(T=2),v===!0&&(T=3);let x=a.attributes.position.count*T,C=1;x>e.maxTextureSize&&(C=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let b=new Float32Array(x*C*4*h),R=new ba(b,x,C,h);R.type=Xn,R.needsUpdate=!0;let N=T*4;for(let E=0;E<h;E++){let U=d[E],z=p[E],L=_[E],G=x*C*4*E;for(let ie=0;ie<U.count;ie++){let I=ie*N;m===!0&&(r.fromBufferAttribute(U,ie),b[G+I+0]=r.x,b[G+I+1]=r.y,b[G+I+2]=r.z,b[G+I+3]=0),g===!0&&(r.fromBufferAttribute(z,ie),b[G+I+4]=r.x,b[G+I+5]=r.y,b[G+I+6]=r.z,b[G+I+7]=0),v===!0&&(r.fromBufferAttribute(L,ie),b[G+I+8]=r.x,b[G+I+9]=r.y,b[G+I+10]=r.z,b[G+I+11]=L.itemSize===4?r.w:1)}}f={count:h,texture:R,size:new tt(x,C)},n.set(a,f),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let m=0;for(let v=0;v<l.length;v++)m+=l[v];let g=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function xg(i,e,t,n){let r=new WeakMap;function s(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return h}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var Yn=class extends Ht{constructor(e,t,n,r,s,o,a,c,l,u=wr){if(u!==wr&&u!==Pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===wr&&(n=di),n===void 0&&u===Pr&&(n=Ir),super(null,r,s,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:gn,this.minFilter=c!==void 0?c:gn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},yu=new Ht,Ph=new Yn(1,1),_u=new ba,Mu=new Rl,bu=new Ta,Dh=[],Lh=[],Uh=new Float32Array(16),Nh=new Float32Array(9),zh=new Float32Array(4);function Vr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Dh[r];if(s===void 0&&(s=new Float32Array(r),Dh[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function $t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ga(i,e){let t=Lh[e];t===void 0&&(t=new Int32Array(e),Lh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function yg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function _g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2fv(this.addr,e),Jt(t,e)}}function Mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;i.uniform3fv(this.addr,e),Jt(t,e)}}function bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4fv(this.addr,e),Jt(t,e)}}function wg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if($t(t,n))return;zh.set(n),i.uniformMatrix2fv(this.addr,!1,zh),Jt(t,n)}}function Sg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if($t(t,n))return;Nh.set(n),i.uniformMatrix3fv(this.addr,!1,Nh),Jt(t,n)}}function Tg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if($t(t,n))return;Uh.set(n),i.uniformMatrix4fv(this.addr,!1,Uh),Jt(t,n)}}function Ag(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2iv(this.addr,e),Jt(t,e)}}function Cg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3iv(this.addr,e),Jt(t,e)}}function Rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4iv(this.addr,e),Jt(t,e)}}function Ig(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2uiv(this.addr,e),Jt(t,e)}}function Dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3uiv(this.addr,e),Jt(t,e)}}function Lg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4uiv(this.addr,e),Jt(t,e)}}function Ug(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Ph.compareFunction=Ha,s=Ph):s=yu,t.setTexture2D(e||s,r)}function Ng(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Mu,r)}function zg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||bu,r)}function Fg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||_u,r)}function kg(i){switch(i){case 5126:return yg;case 35664:return _g;case 35665:return Mg;case 35666:return bg;case 35674:return wg;case 35675:return Sg;case 35676:return Tg;case 5124:case 35670:return Ag;case 35667:case 35671:return Eg;case 35668:case 35672:return Cg;case 35669:case 35673:return Rg;case 5125:return Ig;case 36294:return Pg;case 36295:return Dg;case 36296:return Lg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ug;case 35679:case 36299:case 36307:return Ng;case 35680:case 36300:case 36308:case 36293:return zg;case 36289:case 36303:case 36311:case 36292:return Fg}}function Og(i,e){i.uniform1fv(this.addr,e)}function Bg(i,e){let t=Vr(e,this.size,2);i.uniform2fv(this.addr,t)}function Vg(i,e){let t=Vr(e,this.size,3);i.uniform3fv(this.addr,t)}function Hg(i,e){let t=Vr(e,this.size,4);i.uniform4fv(this.addr,t)}function Gg(i,e){let t=Vr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Wg(i,e){let t=Vr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function qg(i,e){let t=Vr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Xg(i,e){i.uniform1iv(this.addr,e)}function Yg(i,e){i.uniform2iv(this.addr,e)}function Kg(i,e){i.uniform3iv(this.addr,e)}function Zg(i,e){i.uniform4iv(this.addr,e)}function $g(i,e){i.uniform1uiv(this.addr,e)}function Jg(i,e){i.uniform2uiv(this.addr,e)}function jg(i,e){i.uniform3uiv(this.addr,e)}function Qg(i,e){i.uniform4uiv(this.addr,e)}function e1(i,e,t){let n=this.cache,r=e.length,s=Ga(t,r);$t(n,s)||(i.uniform1iv(this.addr,s),Jt(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||yu,s[o])}function t1(i,e,t){let n=this.cache,r=e.length,s=Ga(t,r);$t(n,s)||(i.uniform1iv(this.addr,s),Jt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Mu,s[o])}function n1(i,e,t){let n=this.cache,r=e.length,s=Ga(t,r);$t(n,s)||(i.uniform1iv(this.addr,s),Jt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||bu,s[o])}function i1(i,e,t){let n=this.cache,r=e.length,s=Ga(t,r);$t(n,s)||(i.uniform1iv(this.addr,s),Jt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||_u,s[o])}function r1(i){switch(i){case 5126:return Og;case 35664:return Bg;case 35665:return Vg;case 35666:return Hg;case 35674:return Gg;case 35675:return Wg;case 35676:return qg;case 5124:case 35670:return Xg;case 35667:case 35671:return Yg;case 35668:case 35672:return Kg;case 35669:case 35673:return Zg;case 5125:return $g;case 36294:return Jg;case 36295:return jg;case 36296:return Qg;case 35678:case 36198:case 36298:case 36306:case 35682:return e1;case 35679:case 36299:case 36307:return t1;case 35680:case 36300:case 36308:case 36293:return n1;case 36289:case 36303:case 36311:case 36292:return i1}}var Il=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=kg(t.type)}},Pl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=r1(t.type)}},Dl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},Fo=/(\w+)(\])?(\[|\.)?/g;function Fh(i,e){i.seq.push(e),i.map[e.id]=e}function s1(i,e,t){let n=i.name,r=n.length;for(Fo.lastIndex=0;;){let s=Fo.exec(n),o=Fo.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Fh(t,l===void 0?new Il(a,i,e):new Pl(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Dl(a),Fh(t,h)),t=h}}}var Tr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);s1(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function kh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var a1=37297,o1=0;function l1(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Oh=new vt;function c1(i){Tt._getMatrix(Oh,Tt.workingColorSpace,i);let e=`mat3( ${Oh.elements.map(t=>t.toFixed(4))} )`;switch(Tt.getTransfer(i)){case Va:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Bh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+l1(i.getShaderSource(e),o)}else return r}function h1(i,e){let t=c1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function u1(i,e){let t;switch(e){case Md:t="Linear";break;case bd:t="Reinhard";break;case wd:t="Cineon";break;case Sd:t="ACESFilmic";break;case Ad:t="AgX";break;case Ed:t="Neutral";break;case Td:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var la=new Q;function f1(){Tt.getLuminanceCoefficients(la);let i=la.x.toFixed(4),e=la.y.toFixed(4),t=la.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function d1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cs).join(`
`)}function p1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function m1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function cs(i){return i!==""}function Vh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Hh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var g1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ll(i){return i.replace(g1,x1)}var v1=new Map;function x1(i,e){let t=ut[e];if(t===void 0){let n=v1.get(e);if(n!==void 0)t=ut[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ll(t)}var y1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gh(i){return i.replace(y1,_1)}function _1(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Wh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function M1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===su?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===nc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ai&&(e="SHADOWMAP_TYPE_VSM"),e}function b1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Cr:case Rr:e="ENVMAP_TYPE_CUBE";break;case Ba:e="ENVMAP_TYPE_CUBE_UV";break}return e}function w1(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Rr:e="ENVMAP_MODE_REFRACTION";break}return e}function S1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case sc:e="ENVMAP_BLENDING_MULTIPLY";break;case yd:e="ENVMAP_BLENDING_MIX";break;case _d:e="ENVMAP_BLENDING_ADD";break}return e}function T1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function A1(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=M1(t),l=b1(t),u=w1(t),h=S1(t),f=T1(t),m=d1(t),g=p1(s),v=r.createProgram(),d,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(cs).join(`
`),d.length>0&&(d+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(cs).join(`
`),p.length>0&&(p+=`
`)):(d=[Wh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cs).join(`
`),p=[Wh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ii?"#define TONE_MAPPING":"",t.toneMapping!==Ii?ut.tonemapping_pars_fragment:"",t.toneMapping!==Ii?u1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,h1("linearToOutputTexel",t.outputColorSpace),f1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(cs).join(`
`)),o=Ll(o),o=Vh(o,t),o=Hh(o,t),a=Ll(a),a=Vh(a,t),a=Hh(a,t),o=Gh(o),a=Gh(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,d=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,p=["#define varying in",t.glslVersion===ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let T=_+d+o,x=_+p+a,C=kh(r,r.VERTEX_SHADER,T),b=kh(r,r.FRAGMENT_SHADER,x);r.attachShader(v,C),r.attachShader(v,b),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function R(U){if(i.debug.checkShaderErrors){let z=r.getProgramInfoLog(v).trim(),L=r.getShaderInfoLog(C).trim(),G=r.getShaderInfoLog(b).trim(),ie=!0,I=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(ie=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,C,b);else{let V=Bh(r,C,"vertex"),S=Bh(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+z+`
`+V+`
`+S)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(L===""||G==="")&&(I=!1);I&&(U.diagnostics={runnable:ie,programLog:z,vertexShader:{log:L,prefix:d},fragmentShader:{log:G,prefix:p}})}r.deleteShader(C),r.deleteShader(b),N=new Tr(r,v),A=m1(r,v)}let N;this.getUniforms=function(){return N===void 0&&R(this),N};let A;this.getAttributes=function(){return A===void 0&&R(this),A};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=r.getProgramParameter(v,a1)),E},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=o1++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=b,this}var E1=0,Ul=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Nl(e),t.set(e,n)),n}},Nl=class{constructor(e){this.id=E1++,this.code=e,this.usedTimes=0}};function C1(i,e,t,n,r,s,o){let a=new ys,c=new Ul,l=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures,m=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(A){return l.add(A),A===0?"uv":`uv${A}`}function d(A,E,U,z,L){let G=z.fog,ie=L.geometry,I=A.isMeshStandardMaterial?z.environment:null,V=(A.isMeshStandardMaterial?t:e).get(A.envMap||I),S=V&&V.mapping===Ba?V.image.height:null,y=g[A.type];A.precision!==null&&(m=r.getMaxPrecision(A.precision),m!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",m,"instead."));let J=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,k=J!==void 0?J.length:0,X=0;ie.morphAttributes.position!==void 0&&(X=1),ie.morphAttributes.normal!==void 0&&(X=2),ie.morphAttributes.color!==void 0&&(X=3);let j,Z,F,Y;if(y){let _e=Wn[y];j=_e.vertexShader,Z=_e.fragmentShader}else j=A.vertexShader,Z=A.fragmentShader,c.update(A),F=c.getVertexShaderID(A),Y=c.getFragmentShaderID(A);let B=i.getRenderTarget(),D=i.state.buffers.depth.getReversed(),q=L.isInstancedMesh===!0,re=L.isBatchedMesh===!0,me=!!A.map,te=!!A.matcap,Me=!!V,O=!!A.aoMap,Ee=!!A.lightMap,ye=!!A.bumpMap,ve=!!A.normalMap,fe=!!A.displacementMap,Se=!!A.emissiveMap,he=!!A.metalnessMap,P=!!A.roughnessMap,w=A.anisotropy>0,K=A.clearcoat>0,$=A.dispersion>0,ce=A.iridescence>0,oe=A.sheen>0,Ie=A.transmission>0,we=w&&!!A.anisotropyMap,Te=K&&!!A.clearcoatMap,We=K&&!!A.clearcoatNormalMap,Ae=K&&!!A.clearcoatRoughnessMap,Le=ce&&!!A.iridescenceMap,ke=ce&&!!A.iridescenceThicknessMap,He=oe&&!!A.sheenColorMap,Fe=oe&&!!A.sheenRoughnessMap,nt=!!A.specularMap,je=!!A.specularColorMap,st=!!A.specularIntensityMap,ne=Ie&&!!A.transmissionMap,Re=Ie&&!!A.thicknessMap,pe=!!A.gradientMap,ge=!!A.alphaMap,ze=A.alphaTest>0,Ne=!!A.alphaHash,it=!!A.extensions,gt=Ii;A.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(gt=i.toneMapping);let Qe={shaderID:y,shaderType:A.type,shaderName:A.name,vertexShader:j,fragmentShader:Z,defines:A.defines,customVertexShaderID:F,customFragmentShaderID:Y,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:m,batching:re,batchingColor:re&&L._colorsTexture!==null,instancing:q,instancingColor:q&&L.instanceColor!==null,instancingMorph:q&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:B===null?i.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Br,alphaToCoverage:!!A.alphaToCoverage,map:me,matcap:te,envMap:Me,envMapMode:Me&&V.mapping,envMapCubeUVHeight:S,aoMap:O,lightMap:Ee,bumpMap:ye,normalMap:ve,displacementMap:f&&fe,emissiveMap:Se,normalMapObjectSpace:ve&&A.normalMapType===Pd,normalMapTangentSpace:ve&&A.normalMapType===dc,metalnessMap:he,roughnessMap:P,anisotropy:w,anisotropyMap:we,clearcoat:K,clearcoatMap:Te,clearcoatNormalMap:We,clearcoatRoughnessMap:Ae,dispersion:$,iridescence:ce,iridescenceMap:Le,iridescenceThicknessMap:ke,sheen:oe,sheenColorMap:He,sheenRoughnessMap:Fe,specularMap:nt,specularColorMap:je,specularIntensityMap:st,transmission:Ie,transmissionMap:ne,thicknessMap:Re,gradientMap:pe,opaque:A.transparent===!1&&A.blending===br&&A.alphaToCoverage===!1,alphaMap:ge,alphaTest:ze,alphaHash:Ne,combine:A.combine,mapUv:me&&v(A.map.channel),aoMapUv:O&&v(A.aoMap.channel),lightMapUv:Ee&&v(A.lightMap.channel),bumpMapUv:ye&&v(A.bumpMap.channel),normalMapUv:ve&&v(A.normalMap.channel),displacementMapUv:fe&&v(A.displacementMap.channel),emissiveMapUv:Se&&v(A.emissiveMap.channel),metalnessMapUv:he&&v(A.metalnessMap.channel),roughnessMapUv:P&&v(A.roughnessMap.channel),anisotropyMapUv:we&&v(A.anisotropyMap.channel),clearcoatMapUv:Te&&v(A.clearcoatMap.channel),clearcoatNormalMapUv:We&&v(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&v(A.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&v(A.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&v(A.iridescenceThicknessMap.channel),sheenColorMapUv:He&&v(A.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&v(A.sheenRoughnessMap.channel),specularMapUv:nt&&v(A.specularMap.channel),specularColorMapUv:je&&v(A.specularColorMap.channel),specularIntensityMapUv:st&&v(A.specularIntensityMap.channel),transmissionMapUv:ne&&v(A.transmissionMap.channel),thicknessMapUv:Re&&v(A.thicknessMap.channel),alphaMapUv:ge&&v(A.alphaMap.channel),vertexTangents:!!ie.attributes.tangent&&(ve||w),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!ie.attributes.uv&&(me||ge),fog:!!G,useFog:A.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:D,skinning:L.isSkinnedMesh===!0,morphTargets:ie.morphAttributes.position!==void 0,morphNormals:ie.morphAttributes.normal!==void 0,morphColors:ie.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:X,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:gt,decodeVideoTexture:me&&A.map.isVideoTexture===!0&&Tt.getTransfer(A.map.colorSpace)===Lt,decodeVideoTextureEmissive:Se&&A.emissiveMap.isVideoTexture===!0&&Tt.getTransfer(A.emissiveMap.colorSpace)===Lt,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Vt,flipSided:A.side===tn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:it&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&A.extensions.multiDraw===!0||re)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Qe.vertexUv1s=l.has(1),Qe.vertexUv2s=l.has(2),Qe.vertexUv3s=l.has(3),l.clear(),Qe}function p(A){let E=[];if(A.shaderID?E.push(A.shaderID):(E.push(A.customVertexShaderID),E.push(A.customFragmentShaderID)),A.defines!==void 0)for(let U in A.defines)E.push(U),E.push(A.defines[U]);return A.isRawShaderMaterial===!1&&(_(E,A),T(E,A),E.push(i.outputColorSpace)),E.push(A.customProgramCacheKey),E.join()}function _(A,E){A.push(E.precision),A.push(E.outputColorSpace),A.push(E.envMapMode),A.push(E.envMapCubeUVHeight),A.push(E.mapUv),A.push(E.alphaMapUv),A.push(E.lightMapUv),A.push(E.aoMapUv),A.push(E.bumpMapUv),A.push(E.normalMapUv),A.push(E.displacementMapUv),A.push(E.emissiveMapUv),A.push(E.metalnessMapUv),A.push(E.roughnessMapUv),A.push(E.anisotropyMapUv),A.push(E.clearcoatMapUv),A.push(E.clearcoatNormalMapUv),A.push(E.clearcoatRoughnessMapUv),A.push(E.iridescenceMapUv),A.push(E.iridescenceThicknessMapUv),A.push(E.sheenColorMapUv),A.push(E.sheenRoughnessMapUv),A.push(E.specularMapUv),A.push(E.specularColorMapUv),A.push(E.specularIntensityMapUv),A.push(E.transmissionMapUv),A.push(E.thicknessMapUv),A.push(E.combine),A.push(E.fogExp2),A.push(E.sizeAttenuation),A.push(E.morphTargetsCount),A.push(E.morphAttributeCount),A.push(E.numDirLights),A.push(E.numPointLights),A.push(E.numSpotLights),A.push(E.numSpotLightMaps),A.push(E.numHemiLights),A.push(E.numRectAreaLights),A.push(E.numDirLightShadows),A.push(E.numPointLightShadows),A.push(E.numSpotLightShadows),A.push(E.numSpotLightShadowsWithMaps),A.push(E.numLightProbes),A.push(E.shadowMapType),A.push(E.toneMapping),A.push(E.numClippingPlanes),A.push(E.numClipIntersection),A.push(E.depthPacking)}function T(A,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),A.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reverseDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),A.push(a.mask)}function x(A){let E=g[A.type],U;if(E){let z=Wn[E];U=xp.clone(z.uniforms)}else U=A.uniforms;return U}function C(A,E){let U;for(let z=0,L=u.length;z<L;z++){let G=u[z];if(G.cacheKey===E){U=G,++U.usedTimes;break}}return U===void 0&&(U=new A1(i,E,A,s),u.push(U)),U}function b(A){if(--A.usedTimes===0){let E=u.indexOf(A);u[E]=u[u.length-1],u.pop(),A.destroy()}}function R(A){c.remove(A)}function N(){c.dispose()}return{getParameters:d,getProgramCacheKey:p,getUniforms:x,acquireProgram:C,releaseProgram:b,releaseShaderCache:R,programs:u,dispose:N}}function R1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function I1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function qh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Xh(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h,f,m,g,v,d){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:m,groupOrder:g,renderOrder:h.renderOrder,z:v,group:d},i[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=m,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=v,p.group=d),e++,p}function a(h,f,m,g,v,d){let p=o(h,f,m,g,v,d);m.transmission>0?n.push(p):m.transparent===!0?r.push(p):t.push(p)}function c(h,f,m,g,v,d){let p=o(h,f,m,g,v,d);m.transmission>0?n.unshift(p):m.transparent===!0?r.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||I1),n.length>1&&n.sort(f||qh),r.length>1&&r.sort(f||qh)}function u(){for(let h=e,f=i.length;h<f;h++){let m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function P1(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new Xh,i.set(n,[o])):r>=s.length?(o=new Xh,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function D1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Q,color:new at};break;case"SpotLight":t={position:new Q,direction:new Q,color:new at,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Q,color:new at,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Q,skyColor:new at,groundColor:new at};break;case"RectAreaLight":t={color:new at,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return i[e.id]=t,t}}}function L1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var U1=0;function N1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function z1(i){let e=new D1,t=L1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new Q);let r=new Q,s=new yt,o=new yt;function a(l){let u=0,h=0,f=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let m=0,g=0,v=0,d=0,p=0,_=0,T=0,x=0,C=0,b=0,R=0;l.sort(N1);for(let A=0,E=l.length;A<E;A++){let U=l[A],z=U.color,L=U.intensity,G=U.distance,ie=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)u+=z.r*L,h+=z.g*L,f+=z.b*L;else if(U.isLightProbe){for(let I=0;I<9;I++)n.probe[I].addScaledVector(U.sh.coefficients[I],L);R++}else if(U.isDirectionalLight){let I=e.get(U);if(I.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let V=U.shadow,S=t.get(U);S.shadowIntensity=V.intensity,S.shadowBias=V.bias,S.shadowNormalBias=V.normalBias,S.shadowRadius=V.radius,S.shadowMapSize=V.mapSize,n.directionalShadow[m]=S,n.directionalShadowMap[m]=ie,n.directionalShadowMatrix[m]=U.shadow.matrix,_++}n.directional[m]=I,m++}else if(U.isSpotLight){let I=e.get(U);I.position.setFromMatrixPosition(U.matrixWorld),I.color.copy(z).multiplyScalar(L),I.distance=G,I.coneCos=Math.cos(U.angle),I.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),I.decay=U.decay,n.spot[v]=I;let V=U.shadow;if(U.map&&(n.spotLightMap[C]=U.map,C++,V.updateMatrices(U),U.castShadow&&b++),n.spotLightMatrix[v]=V.matrix,U.castShadow){let S=t.get(U);S.shadowIntensity=V.intensity,S.shadowBias=V.bias,S.shadowNormalBias=V.normalBias,S.shadowRadius=V.radius,S.shadowMapSize=V.mapSize,n.spotShadow[v]=S,n.spotShadowMap[v]=ie,x++}v++}else if(U.isRectAreaLight){let I=e.get(U);I.color.copy(z).multiplyScalar(L),I.halfWidth.set(U.width*.5,0,0),I.halfHeight.set(0,U.height*.5,0),n.rectArea[d]=I,d++}else if(U.isPointLight){let I=e.get(U);if(I.color.copy(U.color).multiplyScalar(U.intensity),I.distance=U.distance,I.decay=U.decay,U.castShadow){let V=U.shadow,S=t.get(U);S.shadowIntensity=V.intensity,S.shadowBias=V.bias,S.shadowNormalBias=V.normalBias,S.shadowRadius=V.radius,S.shadowMapSize=V.mapSize,S.shadowCameraNear=V.camera.near,S.shadowCameraFar=V.camera.far,n.pointShadow[g]=S,n.pointShadowMap[g]=ie,n.pointShadowMatrix[g]=U.shadow.matrix,T++}n.point[g]=I,g++}else if(U.isHemisphereLight){let I=e.get(U);I.skyColor.copy(U.color).multiplyScalar(L),I.groundColor.copy(U.groundColor).multiplyScalar(L),n.hemi[p]=I,p++}}d>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ge.LTC_FLOAT_1,n.rectAreaLTC2=Ge.LTC_FLOAT_2):(n.rectAreaLTC1=Ge.LTC_HALF_1,n.rectAreaLTC2=Ge.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let N=n.hash;(N.directionalLength!==m||N.pointLength!==g||N.spotLength!==v||N.rectAreaLength!==d||N.hemiLength!==p||N.numDirectionalShadows!==_||N.numPointShadows!==T||N.numSpotShadows!==x||N.numSpotMaps!==C||N.numLightProbes!==R)&&(n.directional.length=m,n.spot.length=v,n.rectArea.length=d,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=x+C-b,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=R,N.directionalLength=m,N.pointLength=g,N.spotLength=v,N.rectAreaLength=d,N.hemiLength=p,N.numDirectionalShadows=_,N.numPointShadows=T,N.numSpotShadows=x,N.numSpotMaps=C,N.numLightProbes=R,n.version=U1++)}function c(l,u){let h=0,f=0,m=0,g=0,v=0,d=u.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){let T=l[p];if(T.isDirectionalLight){let x=n.directional[h];x.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(d),h++}else if(T.isSpotLight){let x=n.spot[m];x.position.setFromMatrixPosition(T.matrixWorld),x.position.applyMatrix4(d),x.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(d),m++}else if(T.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(T.matrixWorld),x.position.applyMatrix4(d),o.identity(),s.copy(T.matrixWorld),s.premultiply(d),o.extractRotation(s),x.halfWidth.set(T.width*.5,0,0),x.halfHeight.set(0,T.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(T.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(T.matrixWorld),x.position.applyMatrix4(d),f++}else if(T.isHemisphereLight){let x=n.hemi[v];x.direction.setFromMatrixPosition(T.matrixWorld),x.direction.transformDirection(d),v++}}}return{setup:a,setupView:c,state:n}}function Yh(i){let e=new z1(i),t=[],n=[];function r(u){l.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function F1(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Yh(i),e.set(r,[a])):s>=o.length?(a=new Yh(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var ws=class extends mi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Rd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},zl=class extends mi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},k1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,O1=`uniform sampler2D shadow_pass;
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
}`;function B1(i,e,t){let n=new bs,r=new tt,s=new tt,o=new xt,a=new ws({depthPacking:Id}),c=new zl,l={},u=t.maxTextureSize,h={[Pi]:tn,[tn]:Pi,[Vt]:Vt},f=new _t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:k1,fragmentShader:O1}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let g=new Et;g.setAttribute("position",new ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ct(g,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=su;let p=this.type;this.render=function(b,R,N){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||b.length===0)return;let A=i.getRenderTarget(),E=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Ri),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let L=p!==ai&&this.type===ai,G=p===ai&&this.type!==ai;for(let ie=0,I=b.length;ie<I;ie++){let V=b[ie],S=V.shadow;if(S===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(S.autoUpdate===!1&&S.needsUpdate===!1)continue;r.copy(S.mapSize);let y=S.getFrameExtents();if(r.multiply(y),s.copy(S.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/y.x),r.x=s.x*y.x,S.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/y.y),r.y=s.y*y.y,S.mapSize.y=s.y)),S.map===null||L===!0||G===!0){let k=this.type!==ai?{minFilter:gn,magFilter:gn}:{};S.map!==null&&S.map.dispose(),S.map=new Zt(r.x,r.y,k),S.map.texture.name=V.name+".shadowMap",S.camera.updateProjectionMatrix()}i.setRenderTarget(S.map),i.clear();let J=S.getViewportCount();for(let k=0;k<J;k++){let X=S.getViewport(k);o.set(s.x*X.x,s.y*X.y,s.x*X.z,s.y*X.w),z.viewport(o),S.updateMatrices(V,k),n=S.getFrustum(),x(R,N,S.camera,V,this.type)}S.isPointLightShadow!==!0&&this.type===ai&&_(S,N),S.needsUpdate=!1}p=this.type,d.needsUpdate=!1,i.setRenderTarget(A,E,U)};function _(b,R){let N=e.update(v);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Zt(r.x,r.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(R,null,N,f,v,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value=b.mapSize,m.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(R,null,N,m,v,null)}function T(b,R,N,A){let E=null,U=N.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(U!==void 0)E=U;else if(E=N.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let z=E.uuid,L=R.uuid,G=l[z];G===void 0&&(G={},l[z]=G);let ie=G[L];ie===void 0&&(ie=E.clone(),G[L]=ie,R.addEventListener("dispose",C)),E=ie}if(E.visible=R.visible,E.wireframe=R.wireframe,A===ai?E.side=R.shadowSide!==null?R.shadowSide:R.side:E.side=R.shadowSide!==null?R.shadowSide:h[R.side],E.alphaMap=R.alphaMap,E.alphaTest=R.alphaTest,E.map=R.map,E.clipShadows=R.clipShadows,E.clippingPlanes=R.clippingPlanes,E.clipIntersection=R.clipIntersection,E.displacementMap=R.displacementMap,E.displacementScale=R.displacementScale,E.displacementBias=R.displacementBias,E.wireframeLinewidth=R.wireframeLinewidth,E.linewidth=R.linewidth,N.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let z=i.properties.get(E);z.light=N}return E}function x(b,R,N,A,E){if(b.visible===!1)return;if(b.layers.test(R.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&E===ai)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,b.matrixWorld);let L=e.update(b),G=b.material;if(Array.isArray(G)){let ie=L.groups;for(let I=0,V=ie.length;I<V;I++){let S=ie[I],y=G[S.materialIndex];if(y&&y.visible){let J=T(b,y,A,E);b.onBeforeShadow(i,b,R,N,L,J,S),i.renderBufferDirect(N,null,L,J,b,S),b.onAfterShadow(i,b,R,N,L,J,S)}}}else if(G.visible){let ie=T(b,G,A,E);b.onBeforeShadow(i,b,R,N,L,ie,null),i.renderBufferDirect(N,null,L,ie,b,null),b.onAfterShadow(i,b,R,N,L,ie,null)}}let z=b.children;for(let L=0,G=z.length;L<G;L++)x(z[L],R,N,A,E)}function C(b){b.target.removeEventListener("dispose",C);for(let N in l){let A=l[N],E=b.target.uuid;E in A&&(A[E].dispose(),delete A[E])}}}var V1={[Wo]:qo,[Xo]:Zo,[Yo]:$o,[Er]:Ko,[qo]:Wo,[Zo]:Xo,[$o]:Yo,[Ko]:Er};function H1(i,e){function t(){let ne=!1,Re=new xt,pe=null,ge=new xt(0,0,0,0);return{setMask:function(ze){pe!==ze&&!ne&&(i.colorMask(ze,ze,ze,ze),pe=ze)},setLocked:function(ze){ne=ze},setClear:function(ze,Ne,it,gt,Qe){Qe===!0&&(ze*=gt,Ne*=gt,it*=gt),Re.set(ze,Ne,it,gt),ge.equals(Re)===!1&&(i.clearColor(ze,Ne,it,gt),ge.copy(Re))},reset:function(){ne=!1,pe=null,ge.set(-1,0,0,0)}}}function n(){let ne=!1,Re=!1,pe=null,ge=null,ze=null;return{setReversed:function(Ne){if(Re!==Ne){let it=e.get("EXT_clip_control");Re?it.clipControlEXT(it.LOWER_LEFT_EXT,it.ZERO_TO_ONE_EXT):it.clipControlEXT(it.LOWER_LEFT_EXT,it.NEGATIVE_ONE_TO_ONE_EXT);let gt=ze;ze=null,this.setClear(gt)}Re=Ne},getReversed:function(){return Re},setTest:function(Ne){Ne?B(i.DEPTH_TEST):D(i.DEPTH_TEST)},setMask:function(Ne){pe!==Ne&&!ne&&(i.depthMask(Ne),pe=Ne)},setFunc:function(Ne){if(Re&&(Ne=V1[Ne]),ge!==Ne){switch(Ne){case Wo:i.depthFunc(i.NEVER);break;case qo:i.depthFunc(i.ALWAYS);break;case Xo:i.depthFunc(i.LESS);break;case Er:i.depthFunc(i.LEQUAL);break;case Yo:i.depthFunc(i.EQUAL);break;case Ko:i.depthFunc(i.GEQUAL);break;case Zo:i.depthFunc(i.GREATER);break;case $o:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ge=Ne}},setLocked:function(Ne){ne=Ne},setClear:function(Ne){ze!==Ne&&(Re&&(Ne=1-Ne),i.clearDepth(Ne),ze=Ne)},reset:function(){ne=!1,pe=null,ge=null,ze=null,Re=!1}}}function r(){let ne=!1,Re=null,pe=null,ge=null,ze=null,Ne=null,it=null,gt=null,Qe=null;return{setTest:function(_e){ne||(_e?B(i.STENCIL_TEST):D(i.STENCIL_TEST))},setMask:function(_e){Re!==_e&&!ne&&(i.stencilMask(_e),Re=_e)},setFunc:function(_e,be,$e){(pe!==_e||ge!==be||ze!==$e)&&(i.stencilFunc(_e,be,$e),pe=_e,ge=be,ze=$e)},setOp:function(_e,be,$e){(Ne!==_e||it!==be||gt!==$e)&&(i.stencilOp(_e,be,$e),Ne=_e,it=be,gt=$e)},setLocked:function(_e){ne=_e},setClear:function(_e){Qe!==_e&&(i.clearStencil(_e),Qe=_e)},reset:function(){ne=!1,Re=null,pe=null,ge=null,ze=null,Ne=null,it=null,gt=null,Qe=null}}}let s=new t,o=new n,a=new r,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,m=[],g=null,v=!1,d=null,p=null,_=null,T=null,x=null,C=null,b=null,R=new at(0,0,0),N=0,A=!1,E=null,U=null,z=null,L=null,G=null,ie=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,V=0,S=i.getParameter(i.VERSION);S.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(S)[1]),I=V>=1):S.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(S)[1]),I=V>=2);let y=null,J={},k=i.getParameter(i.SCISSOR_BOX),X=i.getParameter(i.VIEWPORT),j=new xt().fromArray(k),Z=new xt().fromArray(X);function F(ne,Re,pe,ge){let ze=new Uint8Array(4),Ne=i.createTexture();i.bindTexture(ne,Ne),i.texParameteri(ne,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(ne,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let it=0;it<pe;it++)ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?i.texImage3D(Re,0,i.RGBA,1,1,ge,0,i.RGBA,i.UNSIGNED_BYTE,ze):i.texImage2D(Re+it,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ze);return Ne}let Y={};Y[i.TEXTURE_2D]=F(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=F(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=F(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=F(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),B(i.DEPTH_TEST),o.setFunc(Er),ye(!1),ve($c),B(i.CULL_FACE),O(Ri);function B(ne){u[ne]!==!0&&(i.enable(ne),u[ne]=!0)}function D(ne){u[ne]!==!1&&(i.disable(ne),u[ne]=!1)}function q(ne,Re){return h[ne]!==Re?(i.bindFramebuffer(ne,Re),h[ne]=Re,ne===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Re),ne===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Re),!0):!1}function re(ne,Re){let pe=m,ge=!1;if(ne){pe=f.get(Re),pe===void 0&&(pe=[],f.set(Re,pe));let ze=ne.textures;if(pe.length!==ze.length||pe[0]!==i.COLOR_ATTACHMENT0){for(let Ne=0,it=ze.length;Ne<it;Ne++)pe[Ne]=i.COLOR_ATTACHMENT0+Ne;pe.length=ze.length,ge=!0}}else pe[0]!==i.BACK&&(pe[0]=i.BACK,ge=!0);ge&&i.drawBuffers(pe)}function me(ne){return g!==ne?(i.useProgram(ne),g=ne,!0):!1}let te={[li]:i.FUNC_ADD,[rd]:i.FUNC_SUBTRACT,[sd]:i.FUNC_REVERSE_SUBTRACT};te[ad]=i.MIN,te[od]=i.MAX;let Me={[rc]:i.ZERO,[Oa]:i.ONE,[ld]:i.SRC_COLOR,[Go]:i.SRC_ALPHA,[pd]:i.SRC_ALPHA_SATURATE,[fd]:i.DST_COLOR,[hd]:i.DST_ALPHA,[cd]:i.ONE_MINUS_SRC_COLOR,[ds]:i.ONE_MINUS_SRC_ALPHA,[dd]:i.ONE_MINUS_DST_COLOR,[ud]:i.ONE_MINUS_DST_ALPHA,[md]:i.CONSTANT_COLOR,[gd]:i.ONE_MINUS_CONSTANT_COLOR,[vd]:i.CONSTANT_ALPHA,[xd]:i.ONE_MINUS_CONSTANT_ALPHA};function O(ne,Re,pe,ge,ze,Ne,it,gt,Qe,_e){if(ne===Ri){v===!0&&(D(i.BLEND),v=!1);return}if(v===!1&&(B(i.BLEND),v=!0),ne!==ic){if(ne!==d||_e!==A){if((p!==li||x!==li)&&(i.blendEquation(i.FUNC_ADD),p=li,x=li),_e)switch(ne){case br:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ar:i.blendFunc(i.ONE,i.ONE);break;case Jc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",ne);break}else switch(ne){case br:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ar:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Jc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",ne);break}_=null,T=null,C=null,b=null,R.set(0,0,0),N=0,d=ne,A=_e}return}ze=ze||Re,Ne=Ne||pe,it=it||ge,(Re!==p||ze!==x)&&(i.blendEquationSeparate(te[Re],te[ze]),p=Re,x=ze),(pe!==_||ge!==T||Ne!==C||it!==b)&&(i.blendFuncSeparate(Me[pe],Me[ge],Me[Ne],Me[it]),_=pe,T=ge,C=Ne,b=it),(gt.equals(R)===!1||Qe!==N)&&(i.blendColor(gt.r,gt.g,gt.b,Qe),R.copy(gt),N=Qe),d=ne,A=!1}function Ee(ne,Re){ne.side===Vt?D(i.CULL_FACE):B(i.CULL_FACE);let pe=ne.side===tn;Re&&(pe=!pe),ye(pe),ne.blending===br&&ne.transparent===!1?O(Ri):O(ne.blending,ne.blendEquation,ne.blendSrc,ne.blendDst,ne.blendEquationAlpha,ne.blendSrcAlpha,ne.blendDstAlpha,ne.blendColor,ne.blendAlpha,ne.premultipliedAlpha),o.setFunc(ne.depthFunc),o.setTest(ne.depthTest),o.setMask(ne.depthWrite),s.setMask(ne.colorWrite);let ge=ne.stencilWrite;a.setTest(ge),ge&&(a.setMask(ne.stencilWriteMask),a.setFunc(ne.stencilFunc,ne.stencilRef,ne.stencilFuncMask),a.setOp(ne.stencilFail,ne.stencilZFail,ne.stencilZPass)),Se(ne.polygonOffset,ne.polygonOffsetFactor,ne.polygonOffsetUnits),ne.alphaToCoverage===!0?B(i.SAMPLE_ALPHA_TO_COVERAGE):D(i.SAMPLE_ALPHA_TO_COVERAGE)}function ye(ne){E!==ne&&(ne?i.frontFace(i.CW):i.frontFace(i.CCW),E=ne)}function ve(ne){ne!==nd?(B(i.CULL_FACE),ne!==U&&(ne===$c?i.cullFace(i.BACK):ne===id?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):D(i.CULL_FACE),U=ne}function fe(ne){ne!==z&&(I&&i.lineWidth(ne),z=ne)}function Se(ne,Re,pe){ne?(B(i.POLYGON_OFFSET_FILL),(L!==Re||G!==pe)&&(i.polygonOffset(Re,pe),L=Re,G=pe)):D(i.POLYGON_OFFSET_FILL)}function he(ne){ne?B(i.SCISSOR_TEST):D(i.SCISSOR_TEST)}function P(ne){ne===void 0&&(ne=i.TEXTURE0+ie-1),y!==ne&&(i.activeTexture(ne),y=ne)}function w(ne,Re,pe){pe===void 0&&(y===null?pe=i.TEXTURE0+ie-1:pe=y);let ge=J[pe];ge===void 0&&(ge={type:void 0,texture:void 0},J[pe]=ge),(ge.type!==ne||ge.texture!==Re)&&(y!==pe&&(i.activeTexture(pe),y=pe),i.bindTexture(ne,Re||Y[ne]),ge.type=ne,ge.texture=Re)}function K(){let ne=J[y];ne!==void 0&&ne.type!==void 0&&(i.bindTexture(ne.type,null),ne.type=void 0,ne.texture=void 0)}function $(){try{i.compressedTexImage2D.apply(i,arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function ce(){try{i.compressedTexImage3D.apply(i,arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function oe(){try{i.texSubImage2D.apply(i,arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function Ie(){try{i.texSubImage3D.apply(i,arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function we(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function Te(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function We(){try{i.texStorage2D.apply(i,arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function Ae(){try{i.texStorage3D.apply(i,arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function Le(){try{i.texImage2D.apply(i,arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function ke(){try{i.texImage3D.apply(i,arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function He(ne){j.equals(ne)===!1&&(i.scissor(ne.x,ne.y,ne.z,ne.w),j.copy(ne))}function Fe(ne){Z.equals(ne)===!1&&(i.viewport(ne.x,ne.y,ne.z,ne.w),Z.copy(ne))}function nt(ne,Re){let pe=l.get(Re);pe===void 0&&(pe=new WeakMap,l.set(Re,pe));let ge=pe.get(ne);ge===void 0&&(ge=i.getUniformBlockIndex(Re,ne.name),pe.set(ne,ge))}function je(ne,Re){let ge=l.get(Re).get(ne);c.get(Re)!==ge&&(i.uniformBlockBinding(Re,ge,ne.__bindingPointIndex),c.set(Re,ge))}function st(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},y=null,J={},h={},f=new WeakMap,m=[],g=null,v=!1,d=null,p=null,_=null,T=null,x=null,C=null,b=null,R=new at(0,0,0),N=0,A=!1,E=null,U=null,z=null,L=null,G=null,j.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:B,disable:D,bindFramebuffer:q,drawBuffers:re,useProgram:me,setBlending:O,setMaterial:Ee,setFlipSided:ye,setCullFace:ve,setLineWidth:fe,setPolygonOffset:Se,setScissorTest:he,activeTexture:P,bindTexture:w,unbindTexture:K,compressedTexImage2D:$,compressedTexImage3D:ce,texImage2D:Le,texImage3D:ke,updateUBOMapping:nt,uniformBlockBinding:je,texStorage2D:We,texStorage3D:Ae,texSubImage2D:oe,texSubImage3D:Ie,compressedTexSubImage2D:we,compressedTexSubImage3D:Te,scissor:He,viewport:Fe,reset:st}}function Kh(i,e,t,n){let r=G1(n);switch(t){case hu:return i*e;case fu:return i*e;case du:return i*e*2;case cc:return i*e/r.components*r.byteLength;case hc:return i*e/r.components*r.byteLength;case Or:return i*e*2/r.components*r.byteLength;case uc:return i*e*2/r.components*r.byteLength;case uu:return i*e*3/r.components*r.byteLength;case wn:return i*e*4/r.components*r.byteLength;case fc:return i*e*4/r.components*r.byteLength;case pa:case ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ga:case va:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case el:case nl:return Math.max(i,16)*Math.max(e,8)/4;case Qo:case tl:return Math.max(i,8)*Math.max(e,8)/2;case il:case rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ol:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ll:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case cl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case hl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ul:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case fl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case dl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case pl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ml:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case gl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case vl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case xl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case yl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case xa:case _l:case Ml:return Math.ceil(i/4)*Math.ceil(e/4)*16;case pu:case bl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case wl:case Sl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function G1(i){switch(i){case fi:case ou:return{byteLength:1,components:1};case ms:case lu:case Es:return{byteLength:2,components:1};case oc:case lc:return{byteLength:2,components:4};case di:case ac:case Xn:return{byteLength:4,components:1};case cu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function W1(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new tt,u=new WeakMap,h,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,w){return m?new OffscreenCanvas(P,w):vs("canvas")}function v(P,w,K){let $=1,ce=he(P);if((ce.width>K||ce.height>K)&&($=K/Math.max(ce.width,ce.height)),$<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let oe=Math.floor($*ce.width),Ie=Math.floor($*ce.height);h===void 0&&(h=g(oe,Ie));let we=w?g(oe,Ie):h;return we.width=oe,we.height=Ie,we.getContext("2d").drawImage(P,0,0,oe,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+oe+"x"+Ie+")."),we}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),P;return P}function d(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(P,w,K,$,ce=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let oe=w;if(w===i.RED&&(K===i.FLOAT&&(oe=i.R32F),K===i.HALF_FLOAT&&(oe=i.R16F),K===i.UNSIGNED_BYTE&&(oe=i.R8)),w===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(oe=i.R8UI),K===i.UNSIGNED_SHORT&&(oe=i.R16UI),K===i.UNSIGNED_INT&&(oe=i.R32UI),K===i.BYTE&&(oe=i.R8I),K===i.SHORT&&(oe=i.R16I),K===i.INT&&(oe=i.R32I)),w===i.RG&&(K===i.FLOAT&&(oe=i.RG32F),K===i.HALF_FLOAT&&(oe=i.RG16F),K===i.UNSIGNED_BYTE&&(oe=i.RG8)),w===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(oe=i.RG8UI),K===i.UNSIGNED_SHORT&&(oe=i.RG16UI),K===i.UNSIGNED_INT&&(oe=i.RG32UI),K===i.BYTE&&(oe=i.RG8I),K===i.SHORT&&(oe=i.RG16I),K===i.INT&&(oe=i.RG32I)),w===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(oe=i.RGB8UI),K===i.UNSIGNED_SHORT&&(oe=i.RGB16UI),K===i.UNSIGNED_INT&&(oe=i.RGB32UI),K===i.BYTE&&(oe=i.RGB8I),K===i.SHORT&&(oe=i.RGB16I),K===i.INT&&(oe=i.RGB32I)),w===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(oe=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(oe=i.RGBA16UI),K===i.UNSIGNED_INT&&(oe=i.RGBA32UI),K===i.BYTE&&(oe=i.RGBA8I),K===i.SHORT&&(oe=i.RGBA16I),K===i.INT&&(oe=i.RGBA32I)),w===i.RGB&&K===i.UNSIGNED_INT_5_9_9_9_REV&&(oe=i.RGB9_E5),w===i.RGBA){let Ie=ce?Va:Tt.getTransfer($);K===i.FLOAT&&(oe=i.RGBA32F),K===i.HALF_FLOAT&&(oe=i.RGBA16F),K===i.UNSIGNED_BYTE&&(oe=Ie===Lt?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT_4_4_4_4&&(oe=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(oe=i.RGB5_A1)}return(oe===i.R16F||oe===i.R32F||oe===i.RG16F||oe===i.RG32F||oe===i.RGBA16F||oe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function x(P,w){let K;return P?w===null||w===di||w===Ir?K=i.DEPTH24_STENCIL8:w===Xn?K=i.DEPTH32F_STENCIL8:w===ms&&(K=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===di||w===Ir?K=i.DEPTH_COMPONENT24:w===Xn?K=i.DEPTH_COMPONENT32F:w===ms&&(K=i.DEPTH_COMPONENT16),K}function C(P,w){return d(P)===!0||P.isFramebufferTexture&&P.minFilter!==gn&&P.minFilter!==qt?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function b(P){let w=P.target;w.removeEventListener("dispose",b),N(w),w.isVideoTexture&&u.delete(w)}function R(P){let w=P.target;w.removeEventListener("dispose",R),E(w)}function N(P){let w=n.get(P);if(w.__webglInit===void 0)return;let K=P.source,$=f.get(K);if($){let ce=$[w.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&A(P),Object.keys($).length===0&&f.delete(K)}n.remove(P)}function A(P){let w=n.get(P);i.deleteTexture(w.__webglTexture);let K=P.source,$=f.get(K);delete $[w.__cacheKey],o.memory.textures--}function E(P){let w=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(w.__webglFramebuffer[$]))for(let ce=0;ce<w.__webglFramebuffer[$].length;ce++)i.deleteFramebuffer(w.__webglFramebuffer[$][ce]);else i.deleteFramebuffer(w.__webglFramebuffer[$]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[$])}else{if(Array.isArray(w.__webglFramebuffer))for(let $=0;$<w.__webglFramebuffer.length;$++)i.deleteFramebuffer(w.__webglFramebuffer[$]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let $=0;$<w.__webglColorRenderbuffer.length;$++)w.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[$]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let K=P.textures;for(let $=0,ce=K.length;$<ce;$++){let oe=n.get(K[$]);oe.__webglTexture&&(i.deleteTexture(oe.__webglTexture),o.memory.textures--),n.remove(K[$])}n.remove(P)}let U=0;function z(){U=0}function L(){let P=U;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),U+=1,P}function G(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function ie(P,w){let K=n.get(P);if(P.isVideoTexture&&fe(P),P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){let $=P.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(K,P,w);return}}t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+w)}function I(P,w){let K=n.get(P);if(P.version>0&&K.__version!==P.version){Z(K,P,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+w)}function V(P,w){let K=n.get(P);if(P.version>0&&K.__version!==P.version){Z(K,P,w);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+w)}function S(P,w){let K=n.get(P);if(P.version>0&&K.__version!==P.version){F(K,P,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+w)}let y={[Yt]:i.REPEAT,[Zi]:i.CLAMP_TO_EDGE,[jo]:i.MIRRORED_REPEAT},J={[gn]:i.NEAREST,[Cd]:i.NEAREST_MIPMAP_NEAREST,[Hs]:i.NEAREST_MIPMAP_LINEAR,[qt]:i.LINEAR,[co]:i.LINEAR_MIPMAP_NEAREST,[Un]:i.LINEAR_MIPMAP_LINEAR},k={[Dd]:i.NEVER,[kd]:i.ALWAYS,[Ld]:i.LESS,[Ha]:i.LEQUAL,[Ud]:i.EQUAL,[Fd]:i.GEQUAL,[Nd]:i.GREATER,[zd]:i.NOTEQUAL};function X(P,w){if(w.type===Xn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===qt||w.magFilter===co||w.magFilter===Hs||w.magFilter===Un||w.minFilter===qt||w.minFilter===co||w.minFilter===Hs||w.minFilter===Un)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,y[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,y[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,y[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,J[w.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,J[w.minFilter]),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,k[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===gn||w.minFilter!==Hs&&w.minFilter!==Un||w.type===Xn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function j(P,w){let K=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",b));let $=w.source,ce=f.get($);ce===void 0&&(ce={},f.set($,ce));let oe=G(w);if(oe!==P.__cacheKey){ce[oe]===void 0&&(ce[oe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),ce[oe].usedTimes++;let Ie=ce[P.__cacheKey];Ie!==void 0&&(ce[P.__cacheKey].usedTimes--,Ie.usedTimes===0&&A(w)),P.__cacheKey=oe,P.__webglTexture=ce[oe].texture}return K}function Z(P,w,K){let $=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&($=i.TEXTURE_3D);let ce=j(P,w),oe=w.source;t.bindTexture($,P.__webglTexture,i.TEXTURE0+K);let Ie=n.get(oe);if(oe.version!==Ie.__version||ce===!0){t.activeTexture(i.TEXTURE0+K);let we=Tt.getPrimaries(Tt.workingColorSpace),Te=w.colorSpace===qn?null:Tt.getPrimaries(w.colorSpace),We=w.colorSpace===qn||we===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let Ae=v(w.image,!1,r.maxTextureSize);Ae=Se(w,Ae);let Le=s.convert(w.format,w.colorSpace),ke=s.convert(w.type),He=T(w.internalFormat,Le,ke,w.colorSpace,w.isVideoTexture);X($,w);let Fe,nt=w.mipmaps,je=w.isVideoTexture!==!0,st=Ie.__version===void 0||ce===!0,ne=oe.dataReady,Re=C(w,Ae);if(w.isDepthTexture)He=x(w.format===Pr,w.type),st&&(je?t.texStorage2D(i.TEXTURE_2D,1,He,Ae.width,Ae.height):t.texImage2D(i.TEXTURE_2D,0,He,Ae.width,Ae.height,0,Le,ke,null));else if(w.isDataTexture)if(nt.length>0){je&&st&&t.texStorage2D(i.TEXTURE_2D,Re,He,nt[0].width,nt[0].height);for(let pe=0,ge=nt.length;pe<ge;pe++)Fe=nt[pe],je?ne&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,Fe.width,Fe.height,Le,ke,Fe.data):t.texImage2D(i.TEXTURE_2D,pe,He,Fe.width,Fe.height,0,Le,ke,Fe.data);w.generateMipmaps=!1}else je?(st&&t.texStorage2D(i.TEXTURE_2D,Re,He,Ae.width,Ae.height),ne&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae.width,Ae.height,Le,ke,Ae.data)):t.texImage2D(i.TEXTURE_2D,0,He,Ae.width,Ae.height,0,Le,ke,Ae.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){je&&st&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,He,nt[0].width,nt[0].height,Ae.depth);for(let pe=0,ge=nt.length;pe<ge;pe++)if(Fe=nt[pe],w.format!==wn)if(Le!==null)if(je){if(ne)if(w.layerUpdates.size>0){let ze=Kh(Fe.width,Fe.height,w.format,w.type);for(let Ne of w.layerUpdates){let it=Fe.data.subarray(Ne*ze/Fe.data.BYTES_PER_ELEMENT,(Ne+1)*ze/Fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,Ne,Fe.width,Fe.height,1,Le,it)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,Fe.width,Fe.height,Ae.depth,Le,Fe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pe,He,Fe.width,Fe.height,Ae.depth,0,Fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else je?ne&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,Fe.width,Fe.height,Ae.depth,Le,ke,Fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,pe,He,Fe.width,Fe.height,Ae.depth,0,Le,ke,Fe.data)}else{je&&st&&t.texStorage2D(i.TEXTURE_2D,Re,He,nt[0].width,nt[0].height);for(let pe=0,ge=nt.length;pe<ge;pe++)Fe=nt[pe],w.format!==wn?Le!==null?je?ne&&t.compressedTexSubImage2D(i.TEXTURE_2D,pe,0,0,Fe.width,Fe.height,Le,Fe.data):t.compressedTexImage2D(i.TEXTURE_2D,pe,He,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?ne&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,Fe.width,Fe.height,Le,ke,Fe.data):t.texImage2D(i.TEXTURE_2D,pe,He,Fe.width,Fe.height,0,Le,ke,Fe.data)}else if(w.isDataArrayTexture)if(je){if(st&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,He,Ae.width,Ae.height,Ae.depth),ne)if(w.layerUpdates.size>0){let pe=Kh(Ae.width,Ae.height,w.format,w.type);for(let ge of w.layerUpdates){let ze=Ae.data.subarray(ge*pe/Ae.data.BYTES_PER_ELEMENT,(ge+1)*pe/Ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ge,Ae.width,Ae.height,1,Le,ke,ze)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ae.width,Ae.height,Ae.depth,Le,ke,Ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,He,Ae.width,Ae.height,Ae.depth,0,Le,ke,Ae.data);else if(w.isData3DTexture)je?(st&&t.texStorage3D(i.TEXTURE_3D,Re,He,Ae.width,Ae.height,Ae.depth),ne&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ae.width,Ae.height,Ae.depth,Le,ke,Ae.data)):t.texImage3D(i.TEXTURE_3D,0,He,Ae.width,Ae.height,Ae.depth,0,Le,ke,Ae.data);else if(w.isFramebufferTexture){if(st)if(je)t.texStorage2D(i.TEXTURE_2D,Re,He,Ae.width,Ae.height);else{let pe=Ae.width,ge=Ae.height;for(let ze=0;ze<Re;ze++)t.texImage2D(i.TEXTURE_2D,ze,He,pe,ge,0,Le,ke,null),pe>>=1,ge>>=1}}else if(nt.length>0){if(je&&st){let pe=he(nt[0]);t.texStorage2D(i.TEXTURE_2D,Re,He,pe.width,pe.height)}for(let pe=0,ge=nt.length;pe<ge;pe++)Fe=nt[pe],je?ne&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,Le,ke,Fe):t.texImage2D(i.TEXTURE_2D,pe,He,Le,ke,Fe);w.generateMipmaps=!1}else if(je){if(st){let pe=he(Ae);t.texStorage2D(i.TEXTURE_2D,Re,He,pe.width,pe.height)}ne&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Le,ke,Ae)}else t.texImage2D(i.TEXTURE_2D,0,He,Le,ke,Ae);d(w)&&p($),Ie.__version=oe.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function F(P,w,K){if(w.image.length!==6)return;let $=j(P,w),ce=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+K);let oe=n.get(ce);if(ce.version!==oe.__version||$===!0){t.activeTexture(i.TEXTURE0+K);let Ie=Tt.getPrimaries(Tt.workingColorSpace),we=w.colorSpace===qn?null:Tt.getPrimaries(w.colorSpace),Te=w.colorSpace===qn||Ie===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let We=w.isCompressedTexture||w.image[0].isCompressedTexture,Ae=w.image[0]&&w.image[0].isDataTexture,Le=[];for(let ge=0;ge<6;ge++)!We&&!Ae?Le[ge]=v(w.image[ge],!0,r.maxCubemapSize):Le[ge]=Ae?w.image[ge].image:w.image[ge],Le[ge]=Se(w,Le[ge]);let ke=Le[0],He=s.convert(w.format,w.colorSpace),Fe=s.convert(w.type),nt=T(w.internalFormat,He,Fe,w.colorSpace),je=w.isVideoTexture!==!0,st=oe.__version===void 0||$===!0,ne=ce.dataReady,Re=C(w,ke);X(i.TEXTURE_CUBE_MAP,w);let pe;if(We){je&&st&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,nt,ke.width,ke.height);for(let ge=0;ge<6;ge++){pe=Le[ge].mipmaps;for(let ze=0;ze<pe.length;ze++){let Ne=pe[ze];w.format!==wn?He!==null?je?ne&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ze,0,0,Ne.width,Ne.height,He,Ne.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ze,nt,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ze,0,0,Ne.width,Ne.height,He,Fe,Ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ze,nt,Ne.width,Ne.height,0,He,Fe,Ne.data)}}}else{if(pe=w.mipmaps,je&&st){pe.length>0&&Re++;let ge=he(Le[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,nt,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(Ae){je?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Le[ge].width,Le[ge].height,He,Fe,Le[ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,nt,Le[ge].width,Le[ge].height,0,He,Fe,Le[ge].data);for(let ze=0;ze<pe.length;ze++){let it=pe[ze].image[ge].image;je?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ze+1,0,0,it.width,it.height,He,Fe,it.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ze+1,nt,it.width,it.height,0,He,Fe,it.data)}}else{je?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,He,Fe,Le[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,nt,He,Fe,Le[ge]);for(let ze=0;ze<pe.length;ze++){let Ne=pe[ze];je?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ze+1,0,0,He,Fe,Ne.image[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ze+1,nt,He,Fe,Ne.image[ge])}}}d(w)&&p(i.TEXTURE_CUBE_MAP),oe.__version=ce.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Y(P,w,K,$,ce,oe){let Ie=s.convert(K.format,K.colorSpace),we=s.convert(K.type),Te=T(K.internalFormat,Ie,we,K.colorSpace),We=n.get(w),Ae=n.get(K);if(Ae.__renderTarget=w,!We.__hasExternalTextures){let Le=Math.max(1,w.width>>oe),ke=Math.max(1,w.height>>oe);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,oe,Te,Le,ke,w.depth,0,Ie,we,null):t.texImage2D(ce,oe,Te,Le,ke,0,Ie,we,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),ve(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,ce,Ae.__webglTexture,0,ye(w)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,ce,Ae.__webglTexture,oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function B(P,w,K){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer){let $=w.depthTexture,ce=$&&$.isDepthTexture?$.type:null,oe=x(w.stencilBuffer,ce),Ie=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=ye(w);ve(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we,oe,w.width,w.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,we,oe,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,oe,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ie,i.RENDERBUFFER,P)}else{let $=w.textures;for(let ce=0;ce<$.length;ce++){let oe=$[ce],Ie=s.convert(oe.format,oe.colorSpace),we=s.convert(oe.type),Te=T(oe.internalFormat,Ie,we,oe.colorSpace),We=ye(w);K&&ve(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,We,Te,w.width,w.height):ve(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,We,Te,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Te,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function D(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(w.depthTexture);$.__renderTarget=w,(!$.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),ie(w.depthTexture,0);let ce=$.__webglTexture,oe=ye(w);if(w.depthTexture.format===wr)ve(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0);else if(w.depthTexture.format===Pr)ve(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function q(P){let w=n.get(P),K=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let $=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),$){let ce=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,$.removeEventListener("dispose",ce)};$.addEventListener("dispose",ce),w.__depthDisposeCallback=ce}w.__boundDepthTexture=$}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");D(w.__webglFramebuffer,P)}else if(K){w.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[$]),w.__webglDepthbuffer[$]===void 0)w.__webglDepthbuffer[$]=i.createRenderbuffer(),B(w.__webglDepthbuffer[$],P,!1);else{let ce=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=w.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,oe)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),B(w.__webglDepthbuffer,P,!1);else{let $=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ce)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function re(P,w,K){let $=n.get(P);w!==void 0&&Y($.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&q(P)}function me(P){let w=P.texture,K=n.get(P),$=n.get(w);P.addEventListener("dispose",R);let ce=P.textures,oe=P.isWebGLCubeRenderTarget===!0,Ie=ce.length>1;if(Ie||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=w.version,o.memory.textures++),oe){K.__webglFramebuffer=[];for(let we=0;we<6;we++)if(w.mipmaps&&w.mipmaps.length>0){K.__webglFramebuffer[we]=[];for(let Te=0;Te<w.mipmaps.length;Te++)K.__webglFramebuffer[we][Te]=i.createFramebuffer()}else K.__webglFramebuffer[we]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){K.__webglFramebuffer=[];for(let we=0;we<w.mipmaps.length;we++)K.__webglFramebuffer[we]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Ie)for(let we=0,Te=ce.length;we<Te;we++){let We=n.get(ce[we]);We.__webglTexture===void 0&&(We.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&ve(P)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let we=0;we<ce.length;we++){let Te=ce[we];K.__webglColorRenderbuffer[we]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[we]);let We=s.convert(Te.format,Te.colorSpace),Ae=s.convert(Te.type),Le=T(Te.internalFormat,We,Ae,Te.colorSpace,P.isXRRenderTarget===!0),ke=ye(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,Le,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,K.__webglColorRenderbuffer[we])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),B(K.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(oe){t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),X(i.TEXTURE_CUBE_MAP,w);for(let we=0;we<6;we++)if(w.mipmaps&&w.mipmaps.length>0)for(let Te=0;Te<w.mipmaps.length;Te++)Y(K.__webglFramebuffer[we][Te],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Te);else Y(K.__webglFramebuffer[we],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0);d(w)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let we=0,Te=ce.length;we<Te;we++){let We=ce[we],Ae=n.get(We);t.bindTexture(i.TEXTURE_2D,Ae.__webglTexture),X(i.TEXTURE_2D,We),Y(K.__webglFramebuffer,P,We,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,0),d(We)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let we=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(we=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(we,$.__webglTexture),X(we,w),w.mipmaps&&w.mipmaps.length>0)for(let Te=0;Te<w.mipmaps.length;Te++)Y(K.__webglFramebuffer[Te],P,w,i.COLOR_ATTACHMENT0,we,Te);else Y(K.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,we,0);d(w)&&p(we),t.unbindTexture()}P.depthBuffer&&q(P)}function te(P){let w=P.textures;for(let K=0,$=w.length;K<$;K++){let ce=w[K];if(d(ce)){let oe=_(P),Ie=n.get(ce).__webglTexture;t.bindTexture(oe,Ie),p(oe),t.unbindTexture()}}}let Me=[],O=[];function Ee(P){if(P.samples>0){if(ve(P)===!1){let w=P.textures,K=P.width,$=P.height,ce=i.COLOR_BUFFER_BIT,oe=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=n.get(P),we=w.length>1;if(we)for(let Te=0;Te<w.length;Te++)t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Te=0;Te<w.length;Te++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),we){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Te]);let We=n.get(w[Te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,We,0)}i.blitFramebuffer(0,0,K,$,0,0,K,$,ce,i.NEAREST),c===!0&&(Me.length=0,O.length=0,Me.push(i.COLOR_ATTACHMENT0+Te),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Me.push(oe),O.push(oe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Me))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),we)for(let Te=0;Te<w.length;Te++){t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Te]);let We=n.get(w[Te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,We,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let w=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function ye(P){return Math.min(r.maxSamples,P.samples)}function ve(P){let w=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function fe(P){let w=o.render.frame;u.get(P)!==w&&(u.set(P,w),P.update())}function Se(P,w){let K=P.colorSpace,$=P.format,ce=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||K!==Br&&K!==qn&&(Tt.getTransfer(K)===Lt?($!==wn||ce!==fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),w}function he(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=z,this.setTexture2D=ie,this.setTexture2DArray=I,this.setTexture3D=V,this.setTextureCube=S,this.rebindTextures=re,this.setupRenderTarget=me,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=q,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=ve}function q1(i,e){function t(n,r=qn){let s,o=Tt.getTransfer(r);if(n===fi)return i.UNSIGNED_BYTE;if(n===oc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===lc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===cu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ou)return i.BYTE;if(n===lu)return i.SHORT;if(n===ms)return i.UNSIGNED_SHORT;if(n===ac)return i.INT;if(n===di)return i.UNSIGNED_INT;if(n===Xn)return i.FLOAT;if(n===Es)return i.HALF_FLOAT;if(n===hu)return i.ALPHA;if(n===uu)return i.RGB;if(n===wn)return i.RGBA;if(n===fu)return i.LUMINANCE;if(n===du)return i.LUMINANCE_ALPHA;if(n===wr)return i.DEPTH_COMPONENT;if(n===Pr)return i.DEPTH_STENCIL;if(n===cc)return i.RED;if(n===hc)return i.RED_INTEGER;if(n===Or)return i.RG;if(n===uc)return i.RG_INTEGER;if(n===fc)return i.RGBA_INTEGER;if(n===pa||n===ma||n===ga||n===va)if(o===Lt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===pa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ma)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ga)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===va)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===pa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ma)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ga)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===va)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qo||n===el||n===tl||n===nl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Qo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===el)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===tl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===nl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===il||n===rl||n===sl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===il||n===rl)return o===Lt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===sl)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===al||n===ol||n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===vl||n===xl||n===yl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===al)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ol)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ll)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===cl)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hl)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ul)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fl)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===dl)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pl)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ml)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gl)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vl)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xl)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yl)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xa||n===_l||n===Ml)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===xa)return o===Lt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_l)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ml)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pu||n===bl||n===wl||n===Sl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===xa)return s.COMPRESSED_RED_RGTC1_EXT;if(n===bl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ir?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Fl=class extends kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Xt=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},X1={type:"move"},fs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let d=t.getJointPose(v,n),p=this._getHandJoint(l,v);d!==null&&(p.matrix.fromArray(d.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=d.radius),p.visible=d!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),m=.02,g=.005;l.inputState.pinching&&f>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(X1)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Xt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Y1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,K1=`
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

}`,kl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new Ht,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new _t({vertexShader:Y1,fragmentShader:K1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ct(new yn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ol=class extends Di{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,m=null,g=null,v=new kl,d=t.getContextAttributes(),p=null,_=null,T=[],x=[],C=new tt,b=null,R=new kt;R.viewport=new xt;let N=new kt;N.viewport=new xt;let A=[R,N],E=new Fl,U=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let F=T[Z];return F===void 0&&(F=new fs,T[Z]=F),F.getTargetRaySpace()},this.getControllerGrip=function(Z){let F=T[Z];return F===void 0&&(F=new fs,T[Z]=F),F.getGripSpace()},this.getHand=function(Z){let F=T[Z];return F===void 0&&(F=new fs,T[Z]=F),F.getHandSpace()};function L(Z){let F=x.indexOf(Z.inputSource);if(F===-1)return;let Y=T[F];Y!==void 0&&(Y.update(Z.inputSource,Z.frame,l||o),Y.dispatchEvent({type:Z.type,data:Z.inputSource}))}function G(){r.removeEventListener("select",L),r.removeEventListener("selectstart",L),r.removeEventListener("selectend",L),r.removeEventListener("squeeze",L),r.removeEventListener("squeezestart",L),r.removeEventListener("squeezeend",L),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",ie);for(let Z=0;Z<T.length;Z++){let F=x[Z];F!==null&&(x[Z]=null,T[Z].disconnect(F))}U=null,z=null,v.reset(),e.setRenderTarget(p),m=null,f=null,h=null,r=null,_=null,j.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",L),r.addEventListener("selectstart",L),r.addEventListener("selectend",L),r.addEventListener("squeeze",L),r.addEventListener("squeezestart",L),r.addEventListener("squeezeend",L),r.addEventListener("end",G),r.addEventListener("inputsourceschange",ie),d.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(C),r.renderState.layers===void 0){let F={antialias:d.antialias,alpha:!0,depth:d.depth,stencil:d.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,F),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),_=new Zt(m.framebufferWidth,m.framebufferHeight,{format:wn,type:fi,colorSpace:e.outputColorSpace,stencilBuffer:d.stencil})}else{let F=null,Y=null,B=null;d.depth&&(B=d.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,F=d.stencil?Pr:wr,Y=d.stencil?Ir:di);let D={colorFormat:t.RGBA8,depthFormat:B,scaleFactor:s};h=new XRWebGLBinding(r,t),f=h.createProjectionLayer(D),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Zt(f.textureWidth,f.textureHeight,{format:wn,type:fi,depthTexture:new Yn(f.textureWidth,f.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,F),stencilBuffer:d.stencil,colorSpace:e.outputColorSpace,samples:d.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),j.setContext(r),j.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function ie(Z){for(let F=0;F<Z.removed.length;F++){let Y=Z.removed[F],B=x.indexOf(Y);B>=0&&(x[B]=null,T[B].disconnect(Y))}for(let F=0;F<Z.added.length;F++){let Y=Z.added[F],B=x.indexOf(Y);if(B===-1){for(let q=0;q<T.length;q++)if(q>=x.length){x.push(Y),B=q;break}else if(x[q]===null){x[q]=Y,B=q;break}if(B===-1)break}let D=T[B];D&&D.connect(Y)}}let I=new Q,V=new Q;function S(Z,F,Y){I.setFromMatrixPosition(F.matrixWorld),V.setFromMatrixPosition(Y.matrixWorld);let B=I.distanceTo(V),D=F.projectionMatrix.elements,q=Y.projectionMatrix.elements,re=D[14]/(D[10]-1),me=D[14]/(D[10]+1),te=(D[9]+1)/D[5],Me=(D[9]-1)/D[5],O=(D[8]-1)/D[0],Ee=(q[8]+1)/q[0],ye=re*O,ve=re*Ee,fe=B/(-O+Ee),Se=fe*-O;if(F.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Se),Z.translateZ(fe),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),D[10]===-1)Z.projectionMatrix.copy(F.projectionMatrix),Z.projectionMatrixInverse.copy(F.projectionMatrixInverse);else{let he=re+fe,P=me+fe,w=ye-Se,K=ve+(B-Se),$=te*me/P*he,ce=Me*me/P*he;Z.projectionMatrix.makePerspective(w,K,$,ce,he,P),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function y(Z,F){F===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(F.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let F=Z.near,Y=Z.far;v.texture!==null&&(v.depthNear>0&&(F=v.depthNear),v.depthFar>0&&(Y=v.depthFar)),E.near=N.near=R.near=F,E.far=N.far=R.far=Y,(U!==E.near||z!==E.far)&&(r.updateRenderState({depthNear:E.near,depthFar:E.far}),U=E.near,z=E.far),R.layers.mask=Z.layers.mask|2,N.layers.mask=Z.layers.mask|4,E.layers.mask=R.layers.mask|N.layers.mask;let B=Z.parent,D=E.cameras;y(E,B);for(let q=0;q<D.length;q++)y(D[q],B);D.length===2?S(E,R,N):E.projectionMatrix.copy(R.projectionMatrix),J(Z,E,B)};function J(Z,F,Y){Y===null?Z.matrix.copy(F.matrixWorld):(Z.matrix.copy(Y.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(F.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(F.projectionMatrix),Z.projectionMatrixInverse.copy(F.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=gs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(Z){c=Z,f!==null&&(f.fixedFoveation=Z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(E)};let k=null;function X(Z,F){if(u=F.getViewerPose(l||o),g=F,u!==null){let Y=u.views;m!==null&&(e.setRenderTargetFramebuffer(_,m.framebuffer),e.setRenderTarget(_));let B=!1;Y.length!==E.cameras.length&&(E.cameras.length=0,B=!0);for(let q=0;q<Y.length;q++){let re=Y[q],me=null;if(m!==null)me=m.getViewport(re);else{let Me=h.getViewSubImage(f,re);me=Me.viewport,q===0&&(e.setRenderTargetTextures(_,Me.colorTexture,f.ignoreDepthValues?void 0:Me.depthStencilTexture),e.setRenderTarget(_))}let te=A[q];te===void 0&&(te=new kt,te.layers.enable(q),te.viewport=new xt,A[q]=te),te.matrix.fromArray(re.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(re.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(me.x,me.y,me.width,me.height),q===0&&(E.matrix.copy(te.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),B===!0&&E.cameras.push(te)}let D=r.enabledFeatures;if(D&&D.includes("depth-sensing")){let q=h.getDepthInformation(Y[0]);q&&q.isValid&&q.texture&&v.init(e,q,r.renderState)}}for(let Y=0;Y<T.length;Y++){let B=x[Y],D=T[Y];B!==null&&D!==void 0&&D.update(B,F,l||o)}k&&k(Z,F),F.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:F}),g=null}let j=new xu;j.setAnimationLoop(X),this.setAnimationLoop=function(Z){k=Z},this.dispose=function(){}}},qi=new Sn,Z1=new yt;function $1(i,e){function t(d,p){d.matrixAutoUpdate===!0&&d.updateMatrix(),p.value.copy(d.matrix)}function n(d,p){p.color.getRGB(d.fogColor.value,vu(i)),p.isFog?(d.fogNear.value=p.near,d.fogFar.value=p.far):p.isFogExp2&&(d.fogDensity.value=p.density)}function r(d,p,_,T,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(d,p):p.isMeshToonMaterial?(s(d,p),h(d,p)):p.isMeshPhongMaterial?(s(d,p),u(d,p)):p.isMeshStandardMaterial?(s(d,p),f(d,p),p.isMeshPhysicalMaterial&&m(d,p,x)):p.isMeshMatcapMaterial?(s(d,p),g(d,p)):p.isMeshDepthMaterial?s(d,p):p.isMeshDistanceMaterial?(s(d,p),v(d,p)):p.isMeshNormalMaterial?s(d,p):p.isLineBasicMaterial?(o(d,p),p.isLineDashedMaterial&&a(d,p)):p.isPointsMaterial?c(d,p,_,T):p.isSpriteMaterial?l(d,p):p.isShadowMaterial?(d.color.value.copy(p.color),d.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(d,p){d.opacity.value=p.opacity,p.color&&d.diffuse.value.copy(p.color),p.emissive&&d.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(d.map.value=p.map,t(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.bumpMap&&(d.bumpMap.value=p.bumpMap,t(p.bumpMap,d.bumpMapTransform),d.bumpScale.value=p.bumpScale,p.side===tn&&(d.bumpScale.value*=-1)),p.normalMap&&(d.normalMap.value=p.normalMap,t(p.normalMap,d.normalMapTransform),d.normalScale.value.copy(p.normalScale),p.side===tn&&d.normalScale.value.negate()),p.displacementMap&&(d.displacementMap.value=p.displacementMap,t(p.displacementMap,d.displacementMapTransform),d.displacementScale.value=p.displacementScale,d.displacementBias.value=p.displacementBias),p.emissiveMap&&(d.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,d.emissiveMapTransform)),p.specularMap&&(d.specularMap.value=p.specularMap,t(p.specularMap,d.specularMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest);let _=e.get(p),T=_.envMap,x=_.envMapRotation;T&&(d.envMap.value=T,qi.copy(x),qi.x*=-1,qi.y*=-1,qi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),d.envMapRotation.value.setFromMatrix4(Z1.makeRotationFromEuler(qi)),d.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=p.reflectivity,d.ior.value=p.ior,d.refractionRatio.value=p.refractionRatio),p.lightMap&&(d.lightMap.value=p.lightMap,d.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,d.lightMapTransform)),p.aoMap&&(d.aoMap.value=p.aoMap,d.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,d.aoMapTransform))}function o(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,p.map&&(d.map.value=p.map,t(p.map,d.mapTransform))}function a(d,p){d.dashSize.value=p.dashSize,d.totalSize.value=p.dashSize+p.gapSize,d.scale.value=p.scale}function c(d,p,_,T){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.size.value=p.size*_,d.scale.value=T*.5,p.map&&(d.map.value=p.map,t(p.map,d.uvTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function l(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.rotation.value=p.rotation,p.map&&(d.map.value=p.map,t(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function u(d,p){d.specular.value.copy(p.specular),d.shininess.value=Math.max(p.shininess,1e-4)}function h(d,p){p.gradientMap&&(d.gradientMap.value=p.gradientMap)}function f(d,p){d.metalness.value=p.metalness,p.metalnessMap&&(d.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,d.metalnessMapTransform)),d.roughness.value=p.roughness,p.roughnessMap&&(d.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,d.roughnessMapTransform)),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)}function m(d,p,_){d.ior.value=p.ior,p.sheen>0&&(d.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),d.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(d.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,d.sheenColorMapTransform)),p.sheenRoughnessMap&&(d.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,d.sheenRoughnessMapTransform))),p.clearcoat>0&&(d.clearcoat.value=p.clearcoat,d.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(d.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,d.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(d.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn&&d.clearcoatNormalScale.value.negate())),p.dispersion>0&&(d.dispersion.value=p.dispersion),p.iridescence>0&&(d.iridescence.value=p.iridescence,d.iridescenceIOR.value=p.iridescenceIOR,d.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(d.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,d.iridescenceMapTransform)),p.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),p.transmission>0&&(d.transmission.value=p.transmission,d.transmissionSamplerMap.value=_.texture,d.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(d.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,d.transmissionMapTransform)),d.thickness.value=p.thickness,p.thicknessMap&&(d.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=p.attenuationDistance,d.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(d.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(d.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=p.specularIntensity,d.specularColor.value.copy(p.specularColor),p.specularColorMap&&(d.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,d.specularColorMapTransform)),p.specularIntensityMap&&(d.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,p){p.matcap&&(d.matcap.value=p.matcap)}function v(d,p){let _=e.get(p).light;d.referencePosition.value.setFromMatrixPosition(_.matrixWorld),d.nearDistance.value=_.shadow.camera.near,d.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function J1(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,T){let x=T.program;n.uniformBlockBinding(_,x)}function l(_,T){let x=r[_.id];x===void 0&&(g(_),x=u(_),r[_.id]=x,_.addEventListener("dispose",d));let C=T.program;n.updateUBOMapping(_,C);let b=e.render.frame;s[_.id]!==b&&(f(_),s[_.id]=b)}function u(_){let T=h();_.__bindingPointIndex=T;let x=i.createBuffer(),C=_.__size,b=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,C,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,x),x}function h(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let T=r[_.id],x=_.uniforms,C=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let b=0,R=x.length;b<R;b++){let N=Array.isArray(x[b])?x[b]:[x[b]];for(let A=0,E=N.length;A<E;A++){let U=N[A];if(m(U,b,A,C)===!0){let z=U.__offset,L=Array.isArray(U.value)?U.value:[U.value],G=0;for(let ie=0;ie<L.length;ie++){let I=L[ie],V=v(I);typeof I=="number"||typeof I=="boolean"?(U.__data[0]=I,i.bufferSubData(i.UNIFORM_BUFFER,z+G,U.__data)):I.isMatrix3?(U.__data[0]=I.elements[0],U.__data[1]=I.elements[1],U.__data[2]=I.elements[2],U.__data[3]=0,U.__data[4]=I.elements[3],U.__data[5]=I.elements[4],U.__data[6]=I.elements[5],U.__data[7]=0,U.__data[8]=I.elements[6],U.__data[9]=I.elements[7],U.__data[10]=I.elements[8],U.__data[11]=0):(I.toArray(U.__data,G),G+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,U.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(_,T,x,C){let b=_.value,R=T+"_"+x;if(C[R]===void 0)return typeof b=="number"||typeof b=="boolean"?C[R]=b:C[R]=b.clone(),!0;{let N=C[R];if(typeof b=="number"||typeof b=="boolean"){if(N!==b)return C[R]=b,!0}else if(N.equals(b)===!1)return N.copy(b),!0}return!1}function g(_){let T=_.uniforms,x=0,C=16;for(let R=0,N=T.length;R<N;R++){let A=Array.isArray(T[R])?T[R]:[T[R]];for(let E=0,U=A.length;E<U;E++){let z=A[E],L=Array.isArray(z.value)?z.value:[z.value];for(let G=0,ie=L.length;G<ie;G++){let I=L[G],V=v(I),S=x%C,y=S%V.boundary,J=S+y;x+=y,J!==0&&C-J<V.storage&&(x+=C-J),z.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=x,x+=V.storage}}}let b=x%C;return b>0&&(x+=C-b),_.__size=x,_.__cache={},this}function v(_){let T={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(T.boundary=4,T.storage=4):_.isVector2?(T.boundary=8,T.storage=8):_.isVector3||_.isColor?(T.boundary=16,T.storage=12):_.isVector4?(T.boundary=16,T.storage=16):_.isMatrix3?(T.boundary=48,T.storage=48):_.isMatrix4?(T.boundary=64,T.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),T}function d(_){let T=_.target;T.removeEventListener("dispose",d);let x=o.indexOf(T.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(r[T.id]),delete r[T.id],delete s[T.id]}function p(){for(let _ in r)i.deleteBuffer(r[_]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}var Aa=class{constructor(e={}){let{canvas:t=tp(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let g=new Uint32Array(4),v=new Int32Array(4),d=null,p=null,_=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=sn,this.toneMapping=Ii,this.toneMappingExposure=1;let x=this,C=!1,b=0,R=0,N=null,A=-1,E=null,U=new xt,z=new xt,L=null,G=new at(0),ie=0,I=t.width,V=t.height,S=1,y=null,J=null,k=new xt(0,0,I,V),X=new xt(0,0,I,V),j=!1,Z=new bs,F=!1,Y=!1,B=new yt,D=new yt,q=new Q,re=new xt,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},te=!1;function Me(){return N===null?S:1}let O=n;function Ee(M,W){return t.getContext(M,W)}try{let M={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),O===null){let W="webgl2";if(O=Ee(W,M),O===null)throw Ee(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let ye,ve,fe,Se,he,P,w,K,$,ce,oe,Ie,we,Te,We,Ae,Le,ke,He,Fe,nt,je,st,ne;function Re(){ye=new dg(O),ye.init(),je=new q1(O,ye),ve=new og(O,ye,e,je),fe=new H1(O,ye),ve.reverseDepthBuffer&&f&&fe.buffers.depth.setReversed(!0),Se=new gg(O),he=new R1,P=new W1(O,ye,fe,he,ve,je,Se),w=new cg(x),K=new fg(x),$=new wp(O),st=new sg(O,$),ce=new pg(O,$,Se,st),oe=new xg(O,ce,$,Se),He=new vg(O,ve,P),Ae=new lg(he),Ie=new C1(x,w,K,ye,ve,st,Ae),we=new $1(x,he),Te=new P1,We=new F1(ye),ke=new rg(x,w,K,fe,oe,m,c),Le=new B1(x,oe,ve),ne=new J1(O,Se,ve,fe),Fe=new ag(O,ye,Se),nt=new mg(O,ye,Se),Se.programs=Ie.programs,x.capabilities=ve,x.extensions=ye,x.properties=he,x.renderLists=Te,x.shadowMap=Le,x.state=fe,x.info=Se}Re();let pe=new Ol(x,O);this.xr=pe,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let M=ye.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=ye.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return S},this.setPixelRatio=function(M){M!==void 0&&(S=M,this.setSize(I,V,!1))},this.getSize=function(M){return M.set(I,V)},this.setSize=function(M,W,se=!0){if(pe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=M,V=W,t.width=Math.floor(M*S),t.height=Math.floor(W*S),se===!0&&(t.style.width=M+"px",t.style.height=W+"px"),this.setViewport(0,0,M,W)},this.getDrawingBufferSize=function(M){return M.set(I*S,V*S).floor()},this.setDrawingBufferSize=function(M,W,se){I=M,V=W,S=se,t.width=Math.floor(M*se),t.height=Math.floor(W*se),this.setViewport(0,0,M,W)},this.getCurrentViewport=function(M){return M.copy(U)},this.getViewport=function(M){return M.copy(k)},this.setViewport=function(M,W,se,ae){M.isVector4?k.set(M.x,M.y,M.z,M.w):k.set(M,W,se,ae),fe.viewport(U.copy(k).multiplyScalar(S).round())},this.getScissor=function(M){return M.copy(X)},this.setScissor=function(M,W,se,ae){M.isVector4?X.set(M.x,M.y,M.z,M.w):X.set(M,W,se,ae),fe.scissor(z.copy(X).multiplyScalar(S).round())},this.getScissorTest=function(){return j},this.setScissorTest=function(M){fe.setScissorTest(j=M)},this.setOpaqueSort=function(M){y=M},this.setTransparentSort=function(M){J=M},this.getClearColor=function(M){return M.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor.apply(ke,arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha.apply(ke,arguments)},this.clear=function(M=!0,W=!0,se=!0){let ae=0;if(M){let ee=!1;if(N!==null){let Ce=N.texture.format;ee=Ce===fc||Ce===uc||Ce===hc}if(ee){let Ce=N.texture.type,De=Ce===fi||Ce===di||Ce===ms||Ce===Ir||Ce===oc||Ce===lc,Oe=ke.getClearColor(),Xe=ke.getClearAlpha(),Ye=Oe.r,Pe=Oe.g,Be=Oe.b;De?(g[0]=Ye,g[1]=Pe,g[2]=Be,g[3]=Xe,O.clearBufferuiv(O.COLOR,0,g)):(v[0]=Ye,v[1]=Pe,v[2]=Be,v[3]=Xe,O.clearBufferiv(O.COLOR,0,v))}else ae|=O.COLOR_BUFFER_BIT}W&&(ae|=O.DEPTH_BUFFER_BIT),se&&(ae|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),Te.dispose(),We.dispose(),he.dispose(),w.dispose(),K.dispose(),oe.dispose(),st.dispose(),ne.dispose(),Ie.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",Dt),pe.removeEventListener("sessionend",At),wt.stop()};function ge(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function ze(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let M=Se.autoReset,W=Le.enabled,se=Le.autoUpdate,ae=Le.needsUpdate,ee=Le.type;Re(),Se.autoReset=M,Le.enabled=W,Le.autoUpdate=se,Le.needsUpdate=ae,Le.type=ee}function Ne(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function it(M){let W=M.target;W.removeEventListener("dispose",it),gt(W)}function gt(M){Qe(M),he.remove(M)}function Qe(M){let W=he.get(M).programs;W!==void 0&&(W.forEach(function(se){Ie.releaseProgram(se)}),M.isShaderMaterial&&Ie.releaseShaderCache(M))}this.renderBufferDirect=function(M,W,se,ae,ee,Ce){W===null&&(W=me);let De=ee.isMesh&&ee.matrixWorld.determinant()<0,Oe=Gt(M,W,se,ae,ee);fe.setMaterial(ae,De);let Xe=se.index,Ye=1;if(ae.wireframe===!0){if(Xe=ce.getWireframeAttribute(se),Xe===void 0)return;Ye=2}let Pe=se.drawRange,Be=se.attributes.position,Je=Pe.start*Ye,lt=(Pe.start+Pe.count)*Ye;Ce!==null&&(Je=Math.max(Je,Ce.start*Ye),lt=Math.min(lt,(Ce.start+Ce.count)*Ye)),Xe!==null?(Je=Math.max(Je,0),lt=Math.min(lt,Xe.count)):Be!=null&&(Je=Math.max(Je,0),lt=Math.min(lt,Be.count));let rt=lt-Je;if(rt<0||rt===1/0)return;st.setup(ee,ae,Oe,se,Xe);let bt,ft=Fe;if(Xe!==null&&(bt=$.get(Xe),ft=nt,ft.setIndex(bt)),ee.isMesh)ae.wireframe===!0?(fe.setLineWidth(ae.wireframeLinewidth*Me()),ft.setMode(O.LINES)):ft.setMode(O.TRIANGLES);else if(ee.isLine){let Ve=ae.linewidth;Ve===void 0&&(Ve=1),fe.setLineWidth(Ve*Me()),ee.isLineSegments?ft.setMode(O.LINES):ee.isLineLoop?ft.setMode(O.LINE_LOOP):ft.setMode(O.LINE_STRIP)}else ee.isPoints?ft.setMode(O.POINTS):ee.isSprite&&ft.setMode(O.TRIANGLES);if(ee.isBatchedMesh)if(ee._multiDrawInstances!==null)ft.renderMultiDrawInstances(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount,ee._multiDrawInstances);else if(ye.get("WEBGL_multi_draw"))ft.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let Ve=ee._multiDrawStarts,Ot=ee._multiDrawCounts,dt=ee._multiDrawCount,le=Xe?$.get(Xe).bytesPerElement:1,ue=he.get(ae).currentProgram.getUniforms();for(let de=0;de<dt;de++)ue.setValue(O,"_gl_DrawID",de),ft.render(Ve[de]/le,Ot[de])}else if(ee.isInstancedMesh)ft.renderInstances(Je,rt,ee.count);else if(se.isInstancedBufferGeometry){let Ve=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Ot=Math.min(se.instanceCount,Ve);ft.renderInstances(Je,rt,Ot)}else ft.render(Je,rt)};function _e(M,W,se){M.transparent===!0&&M.side===Vt&&M.forceSinglePass===!1?(M.side=tn,M.needsUpdate=!0,Rt(M,W,se),M.side=Pi,M.needsUpdate=!0,Rt(M,W,se),M.side=Vt):Rt(M,W,se)}this.compile=function(M,W,se=null){se===null&&(se=M),p=We.get(se),p.init(W),T.push(p),se.traverseVisible(function(ee){ee.isLight&&ee.layers.test(W.layers)&&(p.pushLight(ee),ee.castShadow&&p.pushShadow(ee))}),M!==se&&M.traverseVisible(function(ee){ee.isLight&&ee.layers.test(W.layers)&&(p.pushLight(ee),ee.castShadow&&p.pushShadow(ee))}),p.setupLights();let ae=new Set;return M.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let Ce=ee.material;if(Ce)if(Array.isArray(Ce))for(let De=0;De<Ce.length;De++){let Oe=Ce[De];_e(Oe,se,ee),ae.add(Oe)}else _e(Ce,se,ee),ae.add(Ce)}),T.pop(),p=null,ae},this.compileAsync=function(M,W,se=null){let ae=this.compile(M,W,se);return new Promise(ee=>{function Ce(){if(ae.forEach(function(De){he.get(De).currentProgram.isReady()&&ae.delete(De)}),ae.size===0){ee(M);return}setTimeout(Ce,10)}ye.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let be=null;function $e(M){be&&be(M)}function Dt(){wt.stop()}function At(){wt.start()}let wt=new xu;wt.setAnimationLoop($e),typeof self<"u"&&wt.setContext(self),this.setAnimationLoop=function(M){be=M,pe.setAnimationLoop(M),M===null?wt.stop():wt.start()},pe.addEventListener("sessionstart",Dt),pe.addEventListener("sessionend",At),this.render=function(M,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(W),W=pe.getCamera()),M.isScene===!0&&M.onBeforeRender(x,M,W,N),p=We.get(M,T.length),p.init(W),T.push(p),D.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),Z.setFromProjectionMatrix(D),Y=this.localClippingEnabled,F=Ae.init(this.clippingPlanes,Y),d=Te.get(M,_.length),d.init(),_.push(d),pe.enabled===!0&&pe.isPresenting===!0){let Ce=x.xr.getDepthSensingMesh();Ce!==null&&Nt(Ce,W,-1/0,x.sortObjects)}Nt(M,W,0,x.sortObjects),d.finish(),x.sortObjects===!0&&d.sort(y,J),te=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,te&&ke.addToRenderList(d,M),this.info.render.frame++,F===!0&&Ae.beginShadows();let se=p.state.shadowsArray;Le.render(se,M,W),F===!0&&Ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let ae=d.opaque,ee=d.transmissive;if(p.setupLights(),W.isArrayCamera){let Ce=W.cameras;if(ee.length>0)for(let De=0,Oe=Ce.length;De<Oe;De++){let Xe=Ce[De];Ut(ae,ee,M,Xe)}te&&ke.render(M);for(let De=0,Oe=Ce.length;De<Oe;De++){let Xe=Ce[De];rn(d,M,Xe,Xe.viewport)}}else ee.length>0&&Ut(ae,ee,M,W),te&&ke.render(M),rn(d,M,W);N!==null&&(P.updateMultisampleRenderTarget(N),P.updateRenderTargetMipmap(N)),M.isScene===!0&&M.onAfterRender(x,M,W),st.resetDefaultState(),A=-1,E=null,T.pop(),T.length>0?(p=T[T.length-1],F===!0&&Ae.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?d=_[_.length-1]:d=null};function Nt(M,W,se,ae){if(M.visible===!1)return;if(M.layers.test(W.layers)){if(M.isGroup)se=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(W);else if(M.isLight)p.pushLight(M),M.castShadow&&p.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||Z.intersectsSprite(M)){ae&&re.setFromMatrixPosition(M.matrixWorld).applyMatrix4(D);let De=oe.update(M),Oe=M.material;Oe.visible&&d.push(M,De,Oe,se,re.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||Z.intersectsObject(M))){let De=oe.update(M),Oe=M.material;if(ae&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),re.copy(M.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),re.copy(De.boundingSphere.center)),re.applyMatrix4(M.matrixWorld).applyMatrix4(D)),Array.isArray(Oe)){let Xe=De.groups;for(let Ye=0,Pe=Xe.length;Ye<Pe;Ye++){let Be=Xe[Ye],Je=Oe[Be.materialIndex];Je&&Je.visible&&d.push(M,De,Je,se,re.z,Be)}}else Oe.visible&&d.push(M,De,Oe,se,re.z,null)}}let Ce=M.children;for(let De=0,Oe=Ce.length;De<Oe;De++)Nt(Ce[De],W,se,ae)}function rn(M,W,se,ae){let ee=M.opaque,Ce=M.transmissive,De=M.transparent;p.setupLightsView(se),F===!0&&Ae.setGlobalState(x.clippingPlanes,se),ae&&fe.viewport(U.copy(ae)),ee.length>0&&cn(ee,W,se),Ce.length>0&&cn(Ce,W,se),De.length>0&&cn(De,W,se),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Ut(M,W,se,ae){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ae.id]===void 0&&(p.state.transmissionRenderTarget[ae.id]=new Zt(1,1,{generateMipmaps:!0,type:ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float")?Es:fi,minFilter:Un,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Tt.workingColorSpace}));let Ce=p.state.transmissionRenderTarget[ae.id],De=ae.viewport||U;Ce.setSize(De.z,De.w);let Oe=x.getRenderTarget();x.setRenderTarget(Ce),x.getClearColor(G),ie=x.getClearAlpha(),ie<1&&x.setClearColor(16777215,.5),x.clear(),te&&ke.render(se);let Xe=x.toneMapping;x.toneMapping=Ii;let Ye=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),p.setupLightsView(ae),F===!0&&Ae.setGlobalState(x.clippingPlanes,ae),cn(M,se,ae),P.updateMultisampleRenderTarget(Ce),P.updateRenderTargetMipmap(Ce),ye.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let Be=0,Je=W.length;Be<Je;Be++){let lt=W[Be],rt=lt.object,bt=lt.geometry,ft=lt.material,Ve=lt.group;if(ft.side===Vt&&rt.layers.test(ae.layers)){let Ot=ft.side;ft.side=tn,ft.needsUpdate=!0,vn(rt,se,ae,bt,ft,Ve),ft.side=Ot,ft.needsUpdate=!0,Pe=!0}}Pe===!0&&(P.updateMultisampleRenderTarget(Ce),P.updateRenderTargetMipmap(Ce))}x.setRenderTarget(Oe),x.setClearColor(G,ie),Ye!==void 0&&(ae.viewport=Ye),x.toneMapping=Xe}function cn(M,W,se){let ae=W.isScene===!0?W.overrideMaterial:null;for(let ee=0,Ce=M.length;ee<Ce;ee++){let De=M[ee],Oe=De.object,Xe=De.geometry,Ye=ae===null?De.material:ae,Pe=De.group;Oe.layers.test(se.layers)&&vn(Oe,W,se,Xe,Ye,Pe)}}function vn(M,W,se,ae,ee,Ce){M.onBeforeRender(x,W,se,ae,ee,Ce),M.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),ee.onBeforeRender(x,W,se,ae,M,Ce),ee.transparent===!0&&ee.side===Vt&&ee.forceSinglePass===!1?(ee.side=tn,ee.needsUpdate=!0,x.renderBufferDirect(se,W,ae,ee,M,Ce),ee.side=Pi,ee.needsUpdate=!0,x.renderBufferDirect(se,W,ae,ee,M,Ce),ee.side=Vt):x.renderBufferDirect(se,W,ae,ee,M,Ce),M.onAfterRender(x,W,se,ae,ee,Ce)}function Rt(M,W,se){W.isScene!==!0&&(W=me);let ae=he.get(M),ee=p.state.lights,Ce=p.state.shadowsArray,De=ee.state.version,Oe=Ie.getParameters(M,ee.state,Ce,W,se),Xe=Ie.getProgramCacheKey(Oe),Ye=ae.programs;ae.environment=M.isMeshStandardMaterial?W.environment:null,ae.fog=W.fog,ae.envMap=(M.isMeshStandardMaterial?K:w).get(M.envMap||ae.environment),ae.envMapRotation=ae.environment!==null&&M.envMap===null?W.environmentRotation:M.envMapRotation,Ye===void 0&&(M.addEventListener("dispose",it),Ye=new Map,ae.programs=Ye);let Pe=Ye.get(Xe);if(Pe!==void 0){if(ae.currentProgram===Pe&&ae.lightsStateVersion===De)return dn(M,Oe),Pe}else Oe.uniforms=Ie.getUniforms(M),M.onBeforeCompile(Oe,x),Pe=Ie.acquireProgram(Oe,Xe),Ye.set(Xe,Pe),ae.uniforms=Oe.uniforms;let Be=ae.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Be.clippingPlanes=Ae.uniform),dn(M,Oe),ae.needsLights=H(M),ae.lightsStateVersion=De,ae.needsLights&&(Be.ambientLightColor.value=ee.state.ambient,Be.lightProbe.value=ee.state.probe,Be.directionalLights.value=ee.state.directional,Be.directionalLightShadows.value=ee.state.directionalShadow,Be.spotLights.value=ee.state.spot,Be.spotLightShadows.value=ee.state.spotShadow,Be.rectAreaLights.value=ee.state.rectArea,Be.ltc_1.value=ee.state.rectAreaLTC1,Be.ltc_2.value=ee.state.rectAreaLTC2,Be.pointLights.value=ee.state.point,Be.pointLightShadows.value=ee.state.pointShadow,Be.hemisphereLights.value=ee.state.hemi,Be.directionalShadowMap.value=ee.state.directionalShadowMap,Be.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Be.spotShadowMap.value=ee.state.spotShadowMap,Be.spotLightMatrix.value=ee.state.spotLightMatrix,Be.spotLightMap.value=ee.state.spotLightMap,Be.pointShadowMap.value=ee.state.pointShadowMap,Be.pointShadowMatrix.value=ee.state.pointShadowMatrix),ae.currentProgram=Pe,ae.uniformsList=null,Pe}function jt(M){if(M.uniformsList===null){let W=M.currentProgram.getUniforms();M.uniformsList=Tr.seqWithValue(W.seq,M.uniforms)}return M.uniformsList}function dn(M,W){let se=he.get(M);se.outputColorSpace=W.outputColorSpace,se.batching=W.batching,se.batchingColor=W.batchingColor,se.instancing=W.instancing,se.instancingColor=W.instancingColor,se.instancingMorph=W.instancingMorph,se.skinning=W.skinning,se.morphTargets=W.morphTargets,se.morphNormals=W.morphNormals,se.morphColors=W.morphColors,se.morphTargetsCount=W.morphTargetsCount,se.numClippingPlanes=W.numClippingPlanes,se.numIntersection=W.numClipIntersection,se.vertexAlphas=W.vertexAlphas,se.vertexTangents=W.vertexTangents,se.toneMapping=W.toneMapping}function Gt(M,W,se,ae,ee){W.isScene!==!0&&(W=me),P.resetTextureUnits();let Ce=W.fog,De=ae.isMeshStandardMaterial?W.environment:null,Oe=N===null?x.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Br,Xe=(ae.isMeshStandardMaterial?K:w).get(ae.envMap||De),Ye=ae.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,Pe=!!se.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),Be=!!se.morphAttributes.position,Je=!!se.morphAttributes.normal,lt=!!se.morphAttributes.color,rt=Ii;ae.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(rt=x.toneMapping);let bt=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,ft=bt!==void 0?bt.length:0,Ve=he.get(ae),Ot=p.state.lights;if(F===!0&&(Y===!0||M!==E)){let Ze=M===E&&ae.id===A;Ae.setState(ae,M,Ze)}let dt=!1;ae.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==Ot.state.version||Ve.outputColorSpace!==Oe||ee.isBatchedMesh&&Ve.batching===!1||!ee.isBatchedMesh&&Ve.batching===!0||ee.isBatchedMesh&&Ve.batchingColor===!0&&ee.colorTexture===null||ee.isBatchedMesh&&Ve.batchingColor===!1&&ee.colorTexture!==null||ee.isInstancedMesh&&Ve.instancing===!1||!ee.isInstancedMesh&&Ve.instancing===!0||ee.isSkinnedMesh&&Ve.skinning===!1||!ee.isSkinnedMesh&&Ve.skinning===!0||ee.isInstancedMesh&&Ve.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&Ve.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&Ve.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&Ve.instancingMorph===!1&&ee.morphTexture!==null||Ve.envMap!==Xe||ae.fog===!0&&Ve.fog!==Ce||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==Ae.numPlanes||Ve.numIntersection!==Ae.numIntersection)||Ve.vertexAlphas!==Ye||Ve.vertexTangents!==Pe||Ve.morphTargets!==Be||Ve.morphNormals!==Je||Ve.morphColors!==lt||Ve.toneMapping!==rt||Ve.morphTargetsCount!==ft)&&(dt=!0):(dt=!0,Ve.__version=ae.version);let le=Ve.currentProgram;dt===!0&&(le=Rt(ae,W,ee));let ue=!1,de=!1,Ue=!1,xe=le.getUniforms(),qe=Ve.uniforms;if(fe.useProgram(le.program)&&(ue=!0,de=!0,Ue=!0),ae.id!==A&&(A=ae.id,de=!0),ue||E!==M){fe.buffers.depth.getReversed()?(B.copy(M.projectionMatrix),ip(B),rp(B),xe.setValue(O,"projectionMatrix",B)):xe.setValue(O,"projectionMatrix",M.projectionMatrix),xe.setValue(O,"viewMatrix",M.matrixWorldInverse);let mt=xe.map.cameraPosition;mt!==void 0&&mt.setValue(O,q.setFromMatrixPosition(M.matrixWorld)),ve.logarithmicDepthBuffer&&xe.setValue(O,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&xe.setValue(O,"isOrthographic",M.isOrthographicCamera===!0),E!==M&&(E=M,de=!0,Ue=!0)}if(ee.isSkinnedMesh){xe.setOptional(O,ee,"bindMatrix"),xe.setOptional(O,ee,"bindMatrixInverse");let Ze=ee.skeleton;Ze&&(Ze.boneTexture===null&&Ze.computeBoneTexture(),xe.setValue(O,"boneTexture",Ze.boneTexture,P))}ee.isBatchedMesh&&(xe.setOptional(O,ee,"batchingTexture"),xe.setValue(O,"batchingTexture",ee._matricesTexture,P),xe.setOptional(O,ee,"batchingIdTexture"),xe.setValue(O,"batchingIdTexture",ee._indirectTexture,P),xe.setOptional(O,ee,"batchingColorTexture"),ee._colorsTexture!==null&&xe.setValue(O,"batchingColorTexture",ee._colorsTexture,P));let Ke=se.morphAttributes;if((Ke.position!==void 0||Ke.normal!==void 0||Ke.color!==void 0)&&He.update(ee,se,le),(de||Ve.receiveShadow!==ee.receiveShadow)&&(Ve.receiveShadow=ee.receiveShadow,xe.setValue(O,"receiveShadow",ee.receiveShadow)),ae.isMeshGouraudMaterial&&ae.envMap!==null&&(qe.envMap.value=Xe,qe.flipEnvMap.value=Xe.isCubeTexture&&Xe.isRenderTargetTexture===!1?-1:1),ae.isMeshStandardMaterial&&ae.envMap===null&&W.environment!==null&&(qe.envMapIntensity.value=W.environmentIntensity),de&&(xe.setValue(O,"toneMappingExposure",x.toneMappingExposure),Ve.needsLights&&et(qe,Ue),Ce&&ae.fog===!0&&we.refreshFogUniforms(qe,Ce),we.refreshMaterialUniforms(qe,ae,S,V,p.state.transmissionRenderTarget[M.id]),Tr.upload(O,jt(Ve),qe,P)),ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(Tr.upload(O,jt(Ve),qe,P),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&xe.setValue(O,"center",ee.center),xe.setValue(O,"modelViewMatrix",ee.modelViewMatrix),xe.setValue(O,"normalMatrix",ee.normalMatrix),xe.setValue(O,"modelMatrix",ee.matrixWorld),ae.isShaderMaterial||ae.isRawShaderMaterial){let Ze=ae.uniformsGroups;for(let mt=0,pt=Ze.length;mt<pt;mt++){let Bt=Ze[mt];ne.update(Bt,le),ne.bind(Bt,le)}}return le}function et(M,W){M.ambientLightColor.needsUpdate=W,M.lightProbe.needsUpdate=W,M.directionalLights.needsUpdate=W,M.directionalLightShadows.needsUpdate=W,M.pointLights.needsUpdate=W,M.pointLightShadows.needsUpdate=W,M.spotLights.needsUpdate=W,M.spotLightShadows.needsUpdate=W,M.rectAreaLights.needsUpdate=W,M.hemisphereLights.needsUpdate=W}function H(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(M,W,se){he.get(M.texture).__webglTexture=W,he.get(M.depthTexture).__webglTexture=se;let ae=he.get(M);ae.__hasExternalTextures=!0,ae.__autoAllocateDepthBuffer=se===void 0,ae.__autoAllocateDepthBuffer||ye.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ae.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,W){let se=he.get(M);se.__webglFramebuffer=W,se.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(M,W=0,se=0){N=M,b=W,R=se;let ae=!0,ee=null,Ce=!1,De=!1;if(M){let Xe=he.get(M);if(Xe.__useDefaultFramebuffer!==void 0)fe.bindFramebuffer(O.FRAMEBUFFER,null),ae=!1;else if(Xe.__webglFramebuffer===void 0)P.setupRenderTarget(M);else if(Xe.__hasExternalTextures)P.rebindTextures(M,he.get(M.texture).__webglTexture,he.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Be=M.depthTexture;if(Xe.__boundDepthTexture!==Be){if(Be!==null&&he.has(Be)&&(M.width!==Be.image.width||M.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(M)}}let Ye=M.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(De=!0);let Pe=he.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Pe[W])?ee=Pe[W][se]:ee=Pe[W],Ce=!0):M.samples>0&&P.useMultisampledRTT(M)===!1?ee=he.get(M).__webglMultisampledFramebuffer:Array.isArray(Pe)?ee=Pe[se]:ee=Pe,U.copy(M.viewport),z.copy(M.scissor),L=M.scissorTest}else U.copy(k).multiplyScalar(S).floor(),z.copy(X).multiplyScalar(S).floor(),L=j;if(fe.bindFramebuffer(O.FRAMEBUFFER,ee)&&ae&&fe.drawBuffers(M,ee),fe.viewport(U),fe.scissor(z),fe.setScissorTest(L),Ce){let Xe=he.get(M.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+W,Xe.__webglTexture,se)}else if(De){let Xe=he.get(M.texture),Ye=W||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Xe.__webglTexture,se||0,Ye)}A=-1},this.readRenderTargetPixels=function(M,W,se,ae,ee,Ce,De){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=he.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&De!==void 0&&(Oe=Oe[De]),Oe){fe.bindFramebuffer(O.FRAMEBUFFER,Oe);try{let Xe=M.texture,Ye=Xe.format,Pe=Xe.type;if(!ve.textureFormatReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ve.textureTypeReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=M.width-ae&&se>=0&&se<=M.height-ee&&O.readPixels(W,se,ae,ee,je.convert(Ye),je.convert(Pe),Ce)}finally{let Xe=N!==null?he.get(N).__webglFramebuffer:null;fe.bindFramebuffer(O.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(M,W,se,ae,ee,Ce,De){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=he.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&De!==void 0&&(Oe=Oe[De]),Oe){let Xe=M.texture,Ye=Xe.format,Pe=Xe.type;if(!ve.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ve.textureTypeReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=M.width-ae&&se>=0&&se<=M.height-ee){fe.bindFramebuffer(O.FRAMEBUFFER,Oe);let Be=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Be),O.bufferData(O.PIXEL_PACK_BUFFER,Ce.byteLength,O.STREAM_READ),O.readPixels(W,se,ae,ee,je.convert(Ye),je.convert(Pe),0);let Je=N!==null?he.get(N).__webglFramebuffer:null;fe.bindFramebuffer(O.FRAMEBUFFER,Je);let lt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await np(O,lt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Be),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Ce),O.deleteBuffer(Be),O.deleteSync(lt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,W=null,se=0){M.isTexture!==!0&&(ls("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,M=arguments[1]);let ae=Math.pow(2,-se),ee=Math.floor(M.image.width*ae),Ce=Math.floor(M.image.height*ae),De=W!==null?W.x:0,Oe=W!==null?W.y:0;P.setTexture2D(M,0),O.copyTexSubImage2D(O.TEXTURE_2D,se,0,0,De,Oe,ee,Ce),fe.unbindTexture()},this.copyTextureToTexture=function(M,W,se=null,ae=null,ee=0){M.isTexture!==!0&&(ls("WebGLRenderer: copyTextureToTexture function signature has changed."),ae=arguments[0]||null,M=arguments[1],W=arguments[2],ee=arguments[3]||0,se=null);let Ce,De,Oe,Xe,Ye,Pe,Be,Je,lt,rt=M.isCompressedTexture?M.mipmaps[ee]:M.image;se!==null?(Ce=se.max.x-se.min.x,De=se.max.y-se.min.y,Oe=se.isBox3?se.max.z-se.min.z:1,Xe=se.min.x,Ye=se.min.y,Pe=se.isBox3?se.min.z:0):(Ce=rt.width,De=rt.height,Oe=rt.depth||1,Xe=0,Ye=0,Pe=0),ae!==null?(Be=ae.x,Je=ae.y,lt=ae.z):(Be=0,Je=0,lt=0);let bt=je.convert(W.format),ft=je.convert(W.type),Ve;W.isData3DTexture?(P.setTexture3D(W,0),Ve=O.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(P.setTexture2DArray(W,0),Ve=O.TEXTURE_2D_ARRAY):(P.setTexture2D(W,0),Ve=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,W.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,W.unpackAlignment);let Ot=O.getParameter(O.UNPACK_ROW_LENGTH),dt=O.getParameter(O.UNPACK_IMAGE_HEIGHT),le=O.getParameter(O.UNPACK_SKIP_PIXELS),ue=O.getParameter(O.UNPACK_SKIP_ROWS),de=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,rt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,rt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Xe),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ye),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Pe);let Ue=M.isDataArrayTexture||M.isData3DTexture,xe=W.isDataArrayTexture||W.isData3DTexture;if(M.isRenderTargetTexture||M.isDepthTexture){let qe=he.get(M),Ke=he.get(W),Ze=he.get(qe.__renderTarget),mt=he.get(Ke.__renderTarget);fe.bindFramebuffer(O.READ_FRAMEBUFFER,Ze.__webglFramebuffer),fe.bindFramebuffer(O.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let pt=0;pt<Oe;pt++)Ue&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,he.get(M).__webglTexture,ee,Pe+pt),M.isDepthTexture?(xe&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,he.get(W).__webglTexture,ee,lt+pt),O.blitFramebuffer(Xe,Ye,Ce,De,Be,Je,Ce,De,O.DEPTH_BUFFER_BIT,O.NEAREST)):xe?O.copyTexSubImage3D(Ve,ee,Be,Je,lt+pt,Xe,Ye,Ce,De):O.copyTexSubImage2D(Ve,ee,Be,Je,lt+pt,Xe,Ye,Ce,De);fe.bindFramebuffer(O.READ_FRAMEBUFFER,null),fe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else xe?M.isDataTexture||M.isData3DTexture?O.texSubImage3D(Ve,ee,Be,Je,lt,Ce,De,Oe,bt,ft,rt.data):W.isCompressedArrayTexture?O.compressedTexSubImage3D(Ve,ee,Be,Je,lt,Ce,De,Oe,bt,rt.data):O.texSubImage3D(Ve,ee,Be,Je,lt,Ce,De,Oe,bt,ft,rt):M.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ee,Be,Je,Ce,De,bt,ft,rt.data):M.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ee,Be,Je,rt.width,rt.height,bt,rt.data):O.texSubImage2D(O.TEXTURE_2D,ee,Be,Je,Ce,De,bt,ft,rt);O.pixelStorei(O.UNPACK_ROW_LENGTH,Ot),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,dt),O.pixelStorei(O.UNPACK_SKIP_PIXELS,le),O.pixelStorei(O.UNPACK_SKIP_ROWS,ue),O.pixelStorei(O.UNPACK_SKIP_IMAGES,de),ee===0&&W.generateMipmaps&&O.generateMipmap(Ve),fe.unbindTexture()},this.copyTextureToTexture3D=function(M,W,se=null,ae=null,ee=0){return M.isTexture!==!0&&(ls("WebGLRenderer: copyTextureToTexture3D function signature has changed."),se=arguments[0]||null,ae=arguments[1]||null,M=arguments[2],W=arguments[3],ee=arguments[4]||0),ls('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,W,se,ae,ee)},this.initRenderTarget=function(M){he.get(M).__webglFramebuffer===void 0&&P.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?P.setTextureCube(M,0):M.isData3DTexture?P.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?P.setTexture2DArray(M,0):P.setTexture2D(M,0),fe.unbindTexture()},this.resetState=function(){b=0,R=0,N=null,fe.reset(),st.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Tt._getUnpackColorSpace()}};var zn=class extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ea=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Al,this.updateRanges=[],this.version=0,this.uuid=hi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},pn=new Q,Ca=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=It(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=It(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=It(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=It(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=It(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ln(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ln(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ln(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ln(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=It(t,this.array),n=It(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=It(t,this.array),n=It(n,this.array),r=It(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=It(t,this.array),n=It(n,this.array),r=It(r,this.array),s=It(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new ht(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Fn=class extends Ht{constructor(e=null,t=1,n=1,r,s,o,a,c,l=gn,u=gn,h,f){super(null,o,a,c,l,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Kn=class extends ht{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_r=new yt,Zh=new yt,ca=[],$h=new pi,j1=new yt,ss=new ct,as=new Li,Nr=class extends ct{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Kn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,j1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_r),$h.copy(e.boundingBox).applyMatrix4(_r),this.boundingBox.union($h)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Li),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_r),as.copy(e.boundingSphere).applyMatrix4(_r),this.boundingSphere.union(as)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ss.geometry=this.geometry,ss.material=this.material,ss.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),as.copy(this.boundingSphere),as.applyMatrix4(n),e.ray.intersectsSphere(as)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,_r),Zh.multiplyMatrices(n,_r),ss.matrixWorld=Zh,ss.raycast(e,ca);for(let o=0,a=ca.length;o<a;o++){let c=ca[o];c.instanceId=s,c.object=this,t.push(c)}ca.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Kn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fn(new Float32Array(r*this.count),r,this.count,cc,Xn));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Bl=class extends mi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new at(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Jh=new yt,Vl=new xs,ha=new Li,ua=new Q,zr=class extends nn{constructor(e=new Et,t=new Bl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ha.copy(n.boundingSphere),ha.applyMatrix4(r),ha.radius+=s,e.ray.intersectsSphere(ha)===!1)return;Jh.copy(r).invert(),Vl.copy(e.ray).applyMatrix4(Jh);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let g=f,v=m;g<v;g++){let d=l.getX(g);ua.fromBufferAttribute(h,d),jh(ua,d,c,r,e,t,this)}}else{let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let g=f,v=m;g<v;g++)ua.fromBufferAttribute(h,g),jh(ua,g,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function jh(i,e,t,n,r,s,o){let a=Vl.distanceSqToPoint(i);if(a<t){let c=new Q;Vl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var on=class extends Ht{constructor(e,t,n,r,s,o,a,c,l){super(e,t,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Hl=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);let u=n[r],f=n[r+1]-u,m=(o-u)/f;return(r+m)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new tt:new Q);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new Q,r=[],s=[],o=[],a=new Q,c=new yt;for(let m=0;m<=e;m++){let g=m/e;r[m]=this.getTangentAt(g,new Q)}s[0]=new Q,o[0]=new Q;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let m=1;m<=e;m++){if(s[m]=s[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(r[m-1],r[m]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(an(r[m-1].dot(r[m]),-1,1));s[m].applyMatrix4(c.makeRotationAxis(a,g))}o[m].crossVectors(r[m],s[m])}if(t===!0){let m=Math.acos(an(s[0].dot(s[e]),-1,1));m/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(m=-m);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],m*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function gc(){let i=0,e=0,t=0,n=0;function r(s,o,a,c){i=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,h){let f=(o-s)/l-(a-s)/(l+u)+(a-o)/u,m=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,m*=u,r(o,a,f,m)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var fa=new Q,ko=new gc,Oo=new gc,Bo=new gc,Ra=class extends Hl{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new Q){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(fa.subVectors(r[0],r[1]).add(r[0]),l=fa);let h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(fa.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=fa),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),m),v=Math.pow(h.distanceToSquared(f),m),d=Math.pow(f.distanceToSquared(u),m);v<1e-4&&(v=1),g<1e-4&&(g=v),d<1e-4&&(d=v),ko.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,g,v,d),Oo.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,g,v,d),Bo.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,g,v,d)}else this.curveType==="catmullrom"&&(ko.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Oo.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Bo.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(ko.calc(c),Oo.calc(c),Bo.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Q().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Ia=class i extends Et{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],c=[],l=new Q,u=new tt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let m=n+h/t*r;l.x=e*Math.cos(m),l.y=e*Math.sin(m),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Pt(o,3)),this.setAttribute("normal",new Pt(a,3)),this.setAttribute("uv",new Pt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var Pa=class i extends Et{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new Q,f=new Q,m=[],g=[],v=[],d=[];for(let p=0;p<=n;p++){let _=[],T=p/n,x=0;p===0&&o===0?x=.5/t:p===n&&c===Math.PI&&(x=-.5/t);for(let C=0;C<=t;C++){let b=C/t;h.x=-e*Math.cos(r+b*s)*Math.sin(o+T*a),h.y=e*Math.cos(o+T*a),h.z=e*Math.sin(r+b*s)*Math.sin(o+T*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),d.push(b+x,1-T),_.push(l++)}u.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){let T=u[p][_+1],x=u[p][_],C=u[p+1][_],b=u[p+1][_+1];(p!==0||o>0)&&m.push(T,x,b),(p!==n-1||c<Math.PI)&&m.push(x,C,b)}this.setIndex(m),this.setAttribute("position",new Pt(g,3)),this.setAttribute("normal",new Pt(v,3)),this.setAttribute("uv",new Pt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var kn=class extends mi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new at(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new at(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dc,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Da=class extends mi{static get type(){return"MeshPhongMaterial"}constructor(e){super(),this.isMeshPhongMaterial=!0,this.color=new at(16777215),this.specular=new at(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new at(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dc,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function da(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Q1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Fr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Gl=class extends Fr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qc,endingEnd:Qc}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case eh:s=e,a=2*t-n;break;case th:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case eh:o=e,c=2*n-t;break;case th:o=1,c=n+r[1]-r[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,m=this._weightNext,g=(n-t)/(r-t),v=g*g,d=v*g,p=-f*d+2*f*v-f*g,_=(1+f)*d+(-1.5-2*f)*v+(-.5+f)*g+1,T=(-1-m)*d+(1.5+m)*v+.5*g,x=m*d-m*v;for(let C=0;C!==a;++C)s[C]=p*o[u+C]+_*o[l+C]+T*o[c+C]+x*o[h+C];return s}},Wl=class extends Fr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(r-t),h=1-u;for(let f=0;f!==a;++f)s[f]=o[l+f]*h+o[c+f]*u;return s}},ql=class extends Fr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},On=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=da(t,this.TimeBufferType),this.values=da(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:da(e.times,Array),values:da(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ql(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Gl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ya:t=this.InterpolantFactoryMethodDiscrete;break;case Tl:t=this.InterpolantFactoryMethodLinear;break;case ho:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ya;case this.InterpolantFactoryMethodLinear:return Tl;case this.InterpolantFactoryMethodSmooth:return ho}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&Q1(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ho,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let h=a*n,f=h-n,m=h+n;for(let g=0;g!==n;++g){let v=t[h+g];if(v!==t[f+g]||v!==t[m+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let m=0;m!==n;++m)t[f+m]=t[h+m]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=Tl;var $i=class extends On{constructor(e,t,n){super(e,t,n)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=ya;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Xl=class extends On{};Xl.prototype.ValueTypeName="color";var Yl=class extends On{};Yl.prototype.ValueTypeName="number";var Kl=class extends Fr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)Nn.slerpFlat(s,0,o,l-a,o,l,c);return s}},La=class extends On{InterpolantFactoryMethodLinear(e){return new Kl(this.times,this.values,this.getValueSize(),e)}};La.prototype.ValueTypeName="quaternion";La.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends On{constructor(e,t,n){super(e,t,n)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=ya;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Zl=class extends On{};Zl.prototype.ValueTypeName="vector";var Qh={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},$l=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let m=l[h],g=l[h+1];if(m.global&&(m.lastIndex=0),m.test(u))return g}return null}}},ev=new $l,Ss=class{constructor(e){this.manager=e!==void 0?e:ev,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ss.DEFAULT_MATERIAL_NAME="__DEFAULT";var Jl=class extends Ss{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Qh.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a=vs("img");function c(){u(),Qh.add(e,this),t&&t(this),s.manager.itemEnd(e)}function l(h){u(),r&&r(h),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}};var Ts=class extends Ss{constructor(e){super(e)}load(e,t,n,r){let s=new Ht,o=new Jl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},As=class extends nn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new at(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ua=class extends As{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new at(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Vo=new yt,eu=new Q,tu=new Q,Na=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.map=null,this.mapPass=null,this.matrix=new yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bs,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;eu.setFromMatrixPosition(e.matrixWorld),t.position.copy(eu),tu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tu),t.updateMatrixWorld(),Vo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Vo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var nu=new yt,os=new Q,Ho=new Q,jl=class extends Na{constructor(){super(new kt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new tt(4,2),this._viewportCount=6,this._viewports=[new xt(2,1,1,1),new xt(0,1,1,1),new xt(3,1,1,1),new xt(1,1,1,1),new xt(3,0,1,1),new xt(1,0,1,1)],this._cubeDirections=[new Q(1,0,0),new Q(-1,0,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,1,0),new Q(0,-1,0)],this._cubeUps=[new Q(0,1,0),new Q(0,1,0),new Q(0,1,0),new Q(0,1,0),new Q(0,0,1),new Q(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),os.setFromMatrixPosition(e.matrixWorld),n.position.copy(os),Ho.copy(n.position),Ho.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ho),n.updateMatrixWorld(),r.makeTranslation(-os.x,-os.y,-os.z),nu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nu)}},za=class extends As{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new jl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ql=class extends Na{constructor(){super(new Ni(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fa=class extends As{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new Ql}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var kr=class extends Et{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var vc="\\[\\]\\.:\\/",tv=new RegExp("["+vc+"]","g"),xc="[^"+vc+"]",nv="[^"+vc.replace("\\.","")+"]",iv=/((?:WC+[\/:])*)/.source.replace("WC",xc),rv=/(WCOD+)?/.source.replace("WCOD",nv),sv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xc),av=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xc),ov=new RegExp("^"+iv+rv+sv+av+"$"),lv=["material","materials","bones","map"],ec=class{constructor(e,t,n){let r=n||zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},zt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(tv,"")}static parseTrackName(e){let t=ov.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);lv.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zt.Composite=ec;zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zt.prototype.GetterByBindingType=[zt.prototype._getValue_direct,zt.prototype._getValue_array,zt.prototype._getValue_arrayElement,zt.prototype._getValue_toArray];zt.prototype.SetterByBindingTypeAndVersioning=[[zt.prototype._setValue_direct,zt.prototype._setValue_direct_setNeedsUpdate,zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_array,zt.prototype._setValue_array_setNeedsUpdate,zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_arrayElement,zt.prototype._setValue_arrayElement_setNeedsUpdate,zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_fromArray,zt.prototype._setValue_fromArray_setNeedsUpdate,zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Kv=new Float32Array(1);var iu=new yt,ka=class{constructor(e,t,n=0,r=1/0){this.ray=new xs(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ys,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return iu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(iu),this}intersectObject(e,t=!0,n=[]){return tc(e,this,n,t),n.sort(ru),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)tc(e[r],this,n,t);return n.sort(ru),n}};function ru(i,e){return i.distance-e.distance}function tc(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let o=0,a=s.length;o<a;o++)tc(s[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var ji=(i,e,t)=>Math.max(e,Math.min(i,t)),Hr=i=>(i=ji(i,0,1),i*i*(3-2*i)),cv=new Intl.NumberFormat("ru-RU",{maximumFractionDigits:0}),Gr=i=>cv.format(Math.floor(i)),wu="#f2f5f4",Su="#ced9df",Wa="#ffc18c",Tu='"Helvetica Neue",Arial,sans-serif';function Wr(i,e,t,n,r,s,o=500,a="center"){i.textAlign=a,i.fillStyle=s,i.font=o+" "+r+"px "+Tu,i.fillText(n,e,t)}function Au(i,e,t,n,r,s){i.save(),i.translate(e,t),i.scale(n,r);let o=i.createRadialGradient(0,0,0,0,0,1);o.addColorStop(0,"rgba(9,17,27,"+s+")"),o.addColorStop(.52,"rgba(9,17,27,"+s*.64+")"),o.addColorStop(1,"rgba(9,17,27,0)"),i.fillStyle=o,i.fillRect(-1,-1,2,2),i.restore()}function hv(i,e,t,n,r,s){i.clearRect(0,0,232,134),Au(i,123,76,120,67,r?.68:.34),i.save(),i.shadowColor="#080e18",i.shadowBlur=6,i.shadowOffsetY=1,Wr(i,143,84,String(t),s?59:66,wu,300,"right"),Wr(i,159,57,String(n),21,Wa,500,"left"),Wr(i,158,82,"\u043A\u043C/\u0447",15,Su,400,"left"),i.shadowBlur=2;let o=53,a=140,c=ji(e.rpm/7e3,0,1),l=c>.865;i.fillStyle="#dae5e85e",i.fillRect(o,100,a,1.3),i.fillStyle=l?"#ff8b67":Wa,i.fillRect(o,99.5,c*a,2);for(let u=0;u<=7;u++)i.fillStyle=u>5?"#ffad88c2":"#eef4f69c",i.fillRect(o+u*20,94,1.25,3);i.fillStyle="#d2e3edb0",i.fillRect(o,106,e.throttle*64,1.25),i.fillStyle="#ff9979",i.fillRect(o+a,106,-Math.max(e.hand,e.brake)*64,1.25),i.restore()}function uv(i,e,t){i.clearRect(0,0,362,99);let n=e.pot>0;if(!n&&!e.result)return;let r=Hr(n?e.time/.24:e.result/.66),s=Gr(n?e.pot:e.last),o=n?"\xD7"+e.mult:e.busted?"\u0421\u0440\u044B\u0432":"+"+Gr(e.coins)+" \u20B5",a=n?Math.round(e.angle)+"\xB0":e.busted?"\u0417\u0430\u043D\u043E\u0441":"\u0418\u0442\u043E\u0433";i.save(),i.globalAlpha=r,Au(i,181,49,180,50,t?.63:.36),i.shadowColor="#080e17",i.shadowBlur=6,i.shadowOffsetY=1;let c=s.length>7?26:33;i.font="500 "+c+"px "+Tu;let l=Math.max(22,i.measureText(s).width/2);Wr(i,181,59,s,c,wu),Wr(i,181-l-15,57,a,17,Su,400,"right"),Wr(i,181+l+15,57,o,19,e.busted?"#ff9b80":Wa,500,"left");let u=n?e.left/1.5:e.result/2.2,h=l+55;i.fillStyle="#ecf2fa47",i.fillRect(181-h,73,h*2,1.5),i.fillStyle=n?"#e1ebefd2":Wa,i.fillRect(181-h*u,73,h*u*2,1.5),i.restore()}function Eu(i,e,t,n,r){let s=document.createElement("div");s.id="telemetry",s.hidden=!0,document.getElementById("game").after(s);function o(d,p,_){let T=document.createElement("canvas"),x=T.getContext("2d");return T.width=d*2,T.height=p*2,T.className=_,x.scale(2,2),s.appendChild(T),x}let a=o(232,134,"rpm"),c=o(362,99,"combo"),l=document.createElement("div");l.id="balance",s.append(l);let u=e.wheels.map((d,p)=>{let _=document.createElement("div");return _.className="wheelScore",_.dataset.tyre=p,_.hidden=!0,_.innerHTML="<i></i><b></b>",s.appendChild(_),{el:_,v:new Q,idx:p,ready:!1,dir:1}}),h="",f="",m="",g=-1,v="";return(d,p,_,T)=>{if(s.hidden=i.paused||!t.instruments||i.deck||_,s.hidden){g=-1;return}let x=innerWidth,C=innerHeight,b=ji(Math.min(x/1230,C/754),.76,1.26),R=[x,C,p,i.day].join(),N=h!==R||g<0||i.time-g>.22||g>i.time,A=ji(i.time-g,0,.1);g=i.time,h!==R&&(h=R,s.classList.toggle("interior",!p),s.classList.toggle("day",i.day),s.style.setProperty("--pin",b));let E=Math.round(Math.hypot(e.speed,e.lateral)*3.6),U=e.gear<0?"R":e.gear||"N",z=[E,U,p,i.day,e.rpm/35|0,e.throttle*30|0,e.brake*30|0,e.hand*30|0].join();z!==f&&(hv(a,e,E,U,i.day,!p),f=z);let L=[i.day,n.pot|0,n.mult,n.left*70|0,n.last,n.result*60|0,n.busted,n.coins,Math.round(n.angle),Math.min(16,n.time*65|0)].join();L!==m&&(uv(c,n,i.day),m=L);let G=T+"|"+n.total;v!==G&&(l.textContent=(n.total?Gr(n.total)+" \u043E\u0447\u043A.    ":"")+Gr(T)+" \u20B5",v=G),l.style.opacity=String(n.result&&!n.busted?Hr((2.2-n.result)/.24)*Hr(n.result/.74):0);let ie=n.pot>0,I=Hr(ie?n.time/.21:(n.result-1.1)/.82),V=p&&I>0,S=0,y=0;for(let k of u){if(!V){k.el.hidden=!0,k.ready=!1;continue}k.v.setFromMatrixPosition(r[k.idx].matrixWorld).project(d),k.x=(1+k.v.x)*x*.5,k.y=(1-k.v.y)*C*.5,S+=k.x*.25,y+=k.y*.25,k.el.hidden=k.v.z>=1||k.v.z<0||k.x<0||k.x>x||k.y<0||k.y>C,k.el.hidden&&(k.ready=!1)}if(!V)return;let J=ie?n.points:n.lastPoints;for(let k of u){if(k.el.hidden)continue;let X=k.idx,j=k.x-S,Z=k.y-y,F=N||!k.ready||Math.hypot(k.hx-k.x,k.hy-k.y)>x*.14;(F||Math.abs(j)>12*b)&&(k.dir=j>=0?1:-1);let B=k.dir*(42+Math.min(12,Math.abs(j)*.08))*b,D=ji(Z/(32*b),-1,1)*24*b,q=F?1:1-Math.exp(-14*A);k.u=F?B:k.u+(B-k.u)*q,k.vy=F?D:k.vy+(D-k.vy)*q,k.hx=k.x,k.hy=k.y,k.ready=!0;let re=ji(k.x+k.u,34*b,x-34*b),me=ji(k.y+k.vy,18,C-20),te=Gr(J[X]),Me=(11+te.length*4)*b;for(let Se=0;Se<X;Se++){let he=u[Se];he.el.hidden||Math.abs(re-he.tx)>Me+he.half+10*b||Math.abs(me-he.ty)<23*b&&(me=he.ty+23*b*(k.y<he.y?-1:1))}k.tx=re,k.ty=me,k.half=Me;let O=re-k.x,Ee=me-k.y,ye=O-Math.sign(O)*Math.min(Me,Math.abs(O)),ve=k.el.firstChild,fe=k.el.lastChild;k.el.style.transform="translate3d("+k.x+"px,"+k.y+"px,0)",ve.style.width=Math.max(0,Math.hypot(ye,Ee)-5*b)+"px",ve.style.transform="rotate("+Math.atan2(Ee,ye)+"rad) translateX("+5*b+"px)",fe.style.transform="translate("+O+"px,"+Ee+"px) translate(-50%,-50%) scale(var(--pin))",fe.textContent!=="+"+te&&(fe.textContent="+"+te),k.el.style.opacity=String(I*.94)}}}/*!
fflate - fast JavaScript compression/decompression
<https://101arrowz.github.io/fflate>
Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
version 0.8.2
*/var En=Uint8Array,qr=Uint16Array,fv=Int32Array,Cu=new En([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Ru=new En([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),dv=new En([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Iu=function(i,e){for(var t=new qr(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var r=new fv(t[30]),n=1;n<30;++n)for(var s=t[n];s<t[n+1];++s)r[s]=s-t[n]<<5|n;return{b:t,r}},Pu=Iu(Cu,2),Du=Pu.b,pv=Pu.r;Du[28]=258,pv[258]=28;var Lu=Iu(Ru,0),mv=Lu.b,$v=Lu.r,Mc=new qr(32768);for(Ct=0;Ct<32768;++Ct)gi=(Ct&43690)>>1|(Ct&21845)<<1,gi=(gi&52428)>>2|(gi&13107)<<2,gi=(gi&61680)>>4|(gi&3855)<<4,Mc[Ct]=((gi&65280)>>8|(gi&255)<<8)>>1;var gi,Ct,Cs=(function(i,e,t){for(var n=i.length,r=0,s=new qr(e);r<n;++r)i[r]&&++s[i[r]-1];var o=new qr(e);for(r=1;r<e;++r)o[r]=o[r-1]+s[r-1]<<1;var a;if(t){a=new qr(1<<e);var c=15-e;for(r=0;r<n;++r)if(i[r])for(var l=r<<4|i[r],u=e-i[r],h=o[i[r]-1]++<<u,f=h|(1<<u)-1;h<=f;++h)a[Mc[h]>>c]=l}else for(a=new qr(n),r=0;r<n;++r)i[r]&&(a[r]=Mc[o[i[r]-1]++]>>15-i[r]);return a}),Rs=new En(288);for(Ct=0;Ct<144;++Ct)Rs[Ct]=8;var Ct;for(Ct=144;Ct<256;++Ct)Rs[Ct]=9;var Ct;for(Ct=256;Ct<280;++Ct)Rs[Ct]=7;var Ct;for(Ct=280;Ct<288;++Ct)Rs[Ct]=8;var Ct,Uu=new En(32);for(Ct=0;Ct<32;++Ct)Uu[Ct]=5;var Ct;var gv=Cs(Rs,9,1);var vv=Cs(Uu,5,1),yc=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},Bn=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},_c=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},xv=function(i){return(i+7)/8|0},yv=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new En(i.subarray(e,t))};var _v=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],An=function(i,e,t){var n=new Error(e||_v[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,An),!t)throw n;return n},Nu=function(i,e,t,n){var r=i.length,s=n?n.length:0;if(!r||e.f&&!e.l)return t||new En(0);var o=!t,a=o||e.i!=2,c=e.i;o&&(t=new En(r*3));var l=function(me){var te=t.length;if(me>te){var Me=new En(Math.max(te*2,me));Me.set(t),t=Me}},u=e.f||0,h=e.p||0,f=e.b||0,m=e.l,g=e.d,v=e.m,d=e.n,p=r*8;do{if(!m){u=Bn(i,h,1);var _=Bn(i,h+1,3);if(h+=3,_)if(_==1)m=gv,g=vv,v=9,d=5;else if(_==2){var b=Bn(i,h,31)+257,R=Bn(i,h+10,15)+4,N=b+Bn(i,h+5,31)+1;h+=14;for(var A=new En(N),E=new En(19),U=0;U<R;++U)E[dv[U]]=Bn(i,h+U*3,7);h+=R*3;for(var z=yc(E),L=(1<<z)-1,G=Cs(E,z,1),U=0;U<N;){var ie=G[Bn(i,h,L)];h+=ie&15;var T=ie>>4;if(T<16)A[U++]=T;else{var I=0,V=0;for(T==16?(V=3+Bn(i,h,3),h+=2,I=A[U-1]):T==17?(V=3+Bn(i,h,7),h+=3):T==18&&(V=11+Bn(i,h,127),h+=7);V--;)A[U++]=I}}var S=A.subarray(0,b),y=A.subarray(b);v=yc(S),d=yc(y),m=Cs(S,v,1),g=Cs(y,d,1)}else An(1);else{var T=xv(h)+4,x=i[T-4]|i[T-3]<<8,C=T+x;if(C>r){c&&An(0);break}a&&l(f+x),t.set(i.subarray(T,C),f),e.b=f+=x,e.p=h=C*8,e.f=u;continue}if(h>p){c&&An(0);break}}a&&l(f+131072);for(var J=(1<<v)-1,k=(1<<d)-1,X=h;;X=h){var I=m[_c(i,h)&J],j=I>>4;if(h+=I&15,h>p){c&&An(0);break}if(I||An(2),j<256)t[f++]=j;else if(j==256){X=h,m=null;break}else{var Z=j-254;if(j>264){var U=j-257,F=Cu[U];Z=Bn(i,h,(1<<F)-1)+Du[U],h+=F}var Y=g[_c(i,h)&k],B=Y>>4;Y||An(3),h+=Y&15;var y=mv[B];if(B>3){var F=Ru[B];y+=_c(i,h)&(1<<F)-1,h+=F}if(h>p){c&&An(0);break}a&&l(f+131072);var D=f+Z;if(f<y){var q=s-y,re=Math.min(y,D);for(q+f<0&&An(3);f<re;++f)t[f]=n[q+f]}for(;f<D;++f)t[f]=t[f-y]}}e.l=m,e.p=X,e.b=f,e.f=u,m&&(u=1,e.m=v,e.d=g,e.n=d)}while(!u);return f!=t.length&&o?yv(t,0,f):t.subarray(0,f)};var Mv=new En(0);var bv=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&An(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},wv=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0};var Sv=function(i,e){return((i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31)&&An(6,"invalid zlib data"),(i[1]>>5&1)==+!e&&An(6,"invalid zlib data: "+(i[1]&32?"need":"unexpected")+" dictionary"),(i[1]>>3&4)+2};function zu(i,e){var t=bv(i);return t+8>i.length&&An(6,"invalid gzip data"),Nu(i.subarray(t,-8),{i:2},e&&e.out||new En(wv(i)),e&&e.dictionary)}function $n(i,e){return Nu(i.subarray(Sv(i,e&&e.dictionary),-4),{i:2},e&&e.out,e&&e.dictionary)}var Tv=typeof TextDecoder<"u"&&new TextDecoder,Av=0;try{Tv.decode(Mv,{stream:!0}),Av=1}catch{}var bc=globalThis.__data.designs;var Qi={interior:["\u041E\u0431\u0438\u0432\u043A\u0430 \u0441\u0430\u043B\u043E\u043D\u0430",["\u0413\u0440\u0430\u0444\u0438\u0442","#38383a"],["\u041A\u043E\u043D\u044C\u044F\u043A","#a45a2e"],["\u0411\u043E\u0440\u0434\u043E\u0432\u0430\u044F","#762531"],["\u041F\u0435\u0441\u043E\u0447\u043D\u0430\u044F","#ccae8a"],["\u041E\u043A\u0435\u0430\u043D","#2e4e6a"],["\u041E\u043B\u0438\u0432\u0430","#566149"]],inserts:["\u0412\u0441\u0442\u0430\u0432\u043A\u0438",["\u041E\u0440\u0435\u0445","#824530"],["\u0427\u0451\u0440\u043D\u044B\u0439 \u044F\u0441\u0435\u043D\u044C","#312e2e"],["\u0410\u043B\u044E\u043C\u0438\u043D\u0438\u0439","#b6c0c6"],["\u041A\u0430\u0440\u0431\u043E\u043D","#4b535c"]],wrap:["\u041A\u043E\u0436\u0430 \u0440\u0443\u043B\u044F",["\u0427\u0451\u0440\u043D\u0430\u044F","#2b292a"],["\u0428\u043E\u043A\u043E\u043B\u0430\u0434","#693921"],["\u0411\u043E\u0440\u0434\u043E\u0432\u0430\u044F","#862031"],["\u0414\u044B\u043C\u0447\u0430\u0442\u0430\u044F","#636873"],["\u0421\u043B\u043E\u043D\u043E\u0432\u0430\u044F \u043A\u043E\u0441\u0442\u044C","#d4c3a6"]],seam:["\u0421\u0442\u0440\u043E\u0447\u043A\u0430",["\u041B\u044C\u043D\u044F\u043D\u0430\u044F","#998777"],["\u041A\u0440\u0430\u0441\u043D\u0430\u044F","#eb3535"],["\u0417\u043E\u043B\u043E\u0442\u0430\u044F","#e29948"],["\u0413\u043E\u043B\u0443\u0431\u0430\u044F","#419cc5"],["\u0411\u0435\u043B\u0430\u044F","#ece2d5"]],gloves:["\u041F\u0435\u0440\u0447\u0430\u0442\u043A\u0438",["\u0413\u0440\u0430\u0444\u0438\u0442","#484445"],["\u041E\u0440\u0435\u0445\u043E\u0432\u044B\u0435","#ae5a2c"],["\u041A\u0440\u0430\u0441\u043D\u044B\u0435","#bf1c29"],["\u0427\u0451\u0440\u043D\u044B\u0435","#201f24"],["\u041A\u0440\u0435\u043C\u043E\u0432\u044B\u0435","#d6c6a9"],["\u0421\u0438\u043D\u0438\u0435","#274e98"]],texture:["\u0424\u0430\u043A\u0442\u0443\u0440\u0430 \u043F\u0435\u0440\u0447\u0430\u0442\u043E\u043A",["\u0413\u043B\u0430\u0434\u043A\u0430\u044F \u043A\u043E\u0436\u0430","\u041A\u043E\u0436\u0430"],["\u041F\u0435\u0440\u0444\u043E\u0440\u0430\u0446\u0438\u044F","\u041F\u0435\u0440\u0444\u043E\u0440\u0430\u0446\u0438\u044F"],["\u0417\u0430\u043C\u0448\u0430","\u0417\u0430\u043C\u0448\u0430"]],jacket:["\u0420\u0443\u043A\u0430\u0432\u0430",["\u0422\u0451\u043C\u043D\u043E-\u0441\u0438\u043D\u0438\u0435","#303540"],["\u0427\u0451\u0440\u043D\u044B\u0435","#191a1e"],["\u0425\u0430\u043A\u0438","#56604a"],["\u0421\u0432\u0435\u0442\u043B\u044B\u0435","#a59d90"],["\u0412\u0438\u043D\u043D\u044B\u0435","#692437"]],fresh:["\u0410\u0440\u043E\u043C\u0430\u0442\u0438\u0437\u0430\u0442\u043E\u0440",["\u0425\u0432\u043E\u044F","\u0401\u043B\u043E\u0447\u043A\u0430"],["\u0412\u0438\u0448\u043D\u044F","\u0412\u0438\u0448\u043D\u0438"],["\u041D\u043E\u0447\u043D\u043E\u0439 \u0434\u0436\u0430\u0437","\u0412\u0438\u043D\u0438\u043B"],["\u041A\u0435\u0434\u0440","\u0424\u043B\u0430\u043A\u043E\u043D"],["\u0426\u0438\u0442\u0440\u0443\u0441","\u041A\u0430\u0441\u0441\u0435\u0442\u0430"],["\u0411\u0435\u0437 \u043F\u043E\u0434\u0432\u0435\u0441\u043A\u0438","\u0421\u043D\u044F\u0442\u044C"]]},Xa=Object.fromEntries(Object.keys(Qi).map(i=>[i,0]));function Fu(i){for(let e in Qi)(!Number.isInteger(i[e])||i[e]<0||i[e]>=Qi[e].length-1)&&(i[e]=0)}function wc(i,e){return new at(Qi[i][1+e][1])}function Ev(i,e){let t=$n(Uint8Array.from(atob(e),a=>a.charCodeAt(0))),n=new DataView(t.buffer,t.byteOffset,t.byteLength),r=new Et,s=new Float32Array(3*i),o=new Int8Array(3*i);for(let a=0;a<i;a++)for(let c=0;c<3;c++)s[3*a+c]=n.getInt16(9*a+2*c,!0)/1e5,o[3*a+c]=n.getInt8(9*a+6+c);return r.setAttribute("position",new ht(s,3)),r.setAttribute("normal",new ht(o,3,!0)),r.setIndex(new ht(new Uint16Array(t.slice(9*i+i%2).buffer),1)),r}var Cv=[];function Sc(i,e=!1){let t=i.children.filter(o=>!o.userData.code),n={},r=-1,s;return(o,a)=>{if(o!==r){if(s&&(s.visible=!1),!e){i.visible=o!==5;for(let c of t)c.visible=o===0||c.name.endsWith("\u2022 thread")}if(r=o,s=n[o],!s&&bc[o-1]){s=n[o]=new Xt,s.name="\u0410\u0440\u043E\u043C\u0430\u0442\u0438\u0437\u0430\u0442\u043E\u0440 \u2022 "+Qi.fresh[o+1][1],i.add(s);let c=Cv[o]??=[];bc[o-1].forEach(([l,u,h,f,m,g],v)=>{let d=c[v]??=Ev(m,g),p=e?new xn({color:u}):new kn({color:u,roughness:h,metalness:f,envMapIntensity:.35,emissive:u,emissiveIntensity:.047}),_=new ct(d,p);_.castShadow=_.receiveShadow=!e,_.name=l,_.userData.color=u,s.add(_)})}s&&(s.visible=!0)}if(e&&s&&s.userData.day!==a){for(let c of s.children)c.material.color.setHex(c.userData.color).multiplyScalar(a?.68:.17);s.userData.day=a}}}function Rv(i){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d"),n=t.createImageData(512,512),r=8;for(let o=0;o<512;o++)for(let a=0;a<512;a++){let c=(o*512+a)*4;r=Math.imul(r,1664525)+1013904223>>>0;let l=r/4294967296,u=a+o+512>>3,h=o-a+512>>3,f=(u+h*3)%4<2,m=(f?a+o+512:o-a+512)%8,g=i?88+(f?38:4)+57*Math.sin(Math.PI*m/8)+13*(m%2)+l*7:174+14*Math.sin(o*4.4)+9*Math.sin(o*17.64)+17*l+9*Math.sin(a*.027+o*7.3);n.data[c]=n.data[c+1]=n.data[c+2]=g,n.data[c+3]=255}t.putImageData(n,0,0);let s=new on(e);return s.wrapS=s.wrapT=Yt,s.anisotropy=6,s.repeat.set(i?3:1,i?3:1),s}function ku(i,e,t){let n=Sc(t),r=Object.fromEntries(Object.keys(i).map(h=>[h,i[h].color.clone()])),s=i.wood.map,o=i.wood.normalMap,a=[],c=(h,f)=>{let m=wc(h,f),g=wc(h,0);return m.setRGB(m.r/g.r,m.g/g.g,m.b/g.b)},l=(h,f,m=1)=>i[h].color.copy(r[h]).multiply(f.clone().lerp(new at(1,1,1),1-m)),u="";return(h,f)=>{if(!f)return;let m=f,g=[m.interior,m.inserts,m.wrap,m.seam,m.gloves,m.texture,m.jacket,m.fresh].join("/");if(g===u)return;u=g;let v=c("interior",m.interior);for(let C of["card","seat","saddle","leather"])l(C,v);for(let C of["matte","plastic","carpet"])l(C,v,C==="matte"?.52:C==="plastic"?.14:.3);for(let C of["rim","pad"])l(C,c("wrap",m.wrap),C==="rim"?1:.71);l("stitch",c("seam",m.seam));let d=i.wood,p=m.inserts;d.map=p<2?s:a[p]??=Rv(p===3),d.normalMap=o,d.normalScale.setScalar([.64,.52,.085,.16][p]),d.metalness=[0,.05,.67,.29][p],d.roughness=[.263,.29,.315,.225][p],d.envMapIntensity=p===2?.94:.49,d.color.copy(p===0?r.wood:wc("inserts",p)).multiplyScalar([1,1.39,1.85,.94][p]);let[_,T,x]=e;_.color.copy(c("gloves",m.gloves)),_.userData.finish.value=m.texture,_.normalScale.setScalar(m.texture===2?.32:.74),_.roughness=m.texture===2?1:[.93,.77,.71,.89,.76,.82][m.gloves],T.color.copy(c("jacket",m.jacket)),x.color.copy(c("seam",m.seam)),n(m.fresh,h.day)}}function Ou(i,e){let t=new Ms(256,{generateMipmaps:!0,minFilter:Un}),n=new _s(.32,298,t),r=[0,5,1,4,2,3],{root:s,uniforms:o}=e,a=i.u,c=new Q,l=new Q,u=[];i.scene.traverse(_=>{(_.isPoints||_.renderOrder===5)&&u.push(_)});let h=-1,f=-1,m=-1,g=0,v=0,d=Array.from({length:6},()=>new Q);o.facePos.value=d;function p(_,T,x,C){if(!C||!x.quality){o.live.value=0,f=-1;return}c.set(T.x,1.08,T.z);let b=x.time,R=c.distanceTo(l),N=h!==x.day||f<0||R>7||Math.abs(m-b)>2,A=x.light+(T.brake>.1?10:0);if(!N&&!(A!==f)&&b>=m&&b-m<(R<.022?.32:x.quality===1?.066:.018))return;v||(n.coordinateSystem=_.coordinateSystem,n.updateCoordinateSystem());let U=_.getRenderTarget(),z=a.wetActive.value;s.visible=!1;for(let G of u)G.userData.oldState=G.visible,G.visible=!1;a.wetActive.value=0,n.position.copy(c),n.updateMatrixWorld(!0);let L=N?6:1;try{for(let G=0;G<L;G++){let ie=r[g++%6],I=n.children[ie];d[ie].copy(c),i.draw(I,!0,0),t.texture.generateMipmaps=G===L-1,_.setRenderTarget(t,ie),_.clear(),_.render(i.scene,I)}}finally{_.setRenderTarget(U),s.visible=!0;for(let G of u)G.visible=G.userData.oldState;a.wetActive.value=z}o.live.value=1,o.street.value=t.texture,l.copy(c),h=x.day,f=A,m=b,v+=L}return p}var Vn=(i,e,t)=>Math.min(t,Math.max(e,i)),Ya=i=>Math.atan2(Math.sin(i),Math.cos(i)),Bu=Math.PI/180;function Vu(i){let e=null,t=0,n=0,r=0,s=0,o=!1;function a(){e=null,n=t=r=0,o=!1,s=0}function c(u,h){let f=Vn(h.speed*.24,0,1),m=h.yaw+Vn(h.drift,-1,1)*.52*f;e==null&&(e=m);let g=10.4;t+=u*(Ya(m-e)*g**2-t*(g*1.76)),e+=u*t,e=h.yaw+Vn(Ya(e-h.yaw),-1.08,1.08)}function l(u,h,f,m,g,v,d,p,_,T){e===null&&(e=h.yaw);let x=Math.hypot(h.speed,h.lateral),C=Vn(x/27,0,1),b=Vn(x/5,0,1),R=v+(p?Math.PI:0),N=e+R,A=-Math.sin(N),E=Math.cos(N),U=f.chaseDist+.48*C+.21*Math.min(.84,Math.abs(h.drift)),z=Vn(Math.atan2(f.chaseLift-.88,U)+d,-.036,1.05),L=Math.min(U,U*Math.cos(z)*1.045),G=L,ie=i(h.x,h.z);for(let D of ie){let q=D.x-h.x,re=D.z-h.z,me=A*q+E*re,te=D.r+(D.kind==="tree"?.51:.32),Me=Math.abs(A*re-E*q);if(me<=0||me>L+te||Me>=te)continue;let O=me-Math.sqrt(te*te-Me*Me);D.kind==="car"&&O>1.45&&1.46+Math.tan(z)*O>1.87||(G=Math.min(G,Math.max(.36,O)))}let V=p!==o||!n||!g?1:1-Math.exp(-g*5.4);n=n>=G?G:n+(G-n)*V;let S=Vn((3.93-n)/2.16,0,1);r=S>=r?S:r+(S-r)*V;let J=Math.abs(h.x+A*n)<32&&Math.abs(h.z+E*n+5)<7.8?5.33:9.55,k=Vn(.88+Math.tan(z)*n+r*2.88+.34*h.heave+.088*C+.11*_*Math.sin(T*46),.83,J),X=Vn(Math.abs(Ya(R)),0,Math.PI),j=1.22+.24*C+.095*b+r*.05-.21*Math.sin(X),Z=48.5+(f.fov-66)*.6+6.6*C+r*12+Math.max(0,1.44-u.aspect)*14,F=2*Math.atan((1.66+1.47*Math.sin(X))/(Math.hypot(n,k-1)*u.aspect))/Bu,Y=Vn(Math.max(Z,F),40,102);u.fov=Y,u.position.set(h.x+A*n,k,h.z+E*n),u.rotation.set(-Math.atan2(k-j,n+.67)-.012*f.motion*Vn(h.az*.15,-1,1),-N,m.bank*Bu*f.bank*.42*Math.cos(R)+_*.019*Math.sin(T*60),"YXZ"),u.updateProjectionMatrix(),u.updateMatrixWorld();let B=p!==o||Math.abs(Ya(N-s))>.47;return s=N,o=p,B}return{tick:c,update:l,reset:a}}var Hu=globalThis.__data.vaz;var Gu=globalThis.__data.w140;var Wu=globalThis.__data.samara;var qu=globalThis.__data.m5;var Xu=globalThis.__data.w123;var Yu=globalThis.__data.gullwing;var er=new Q(-.395,.496,-.865).normalize(),Ka=`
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
`;function Ku(i,e,t,n,r,s){let o=new Ni(-66,66,44,-44,.5,232),a=new Q,c=new Q,l=new Q,u=new Q,h=new Q,f=new Q;u.crossVectors(new Q(0,1,0),er).normalize(),h.crossVectors(er,u);let m=132/s.width,g=-10;return(v,d,p)=>{let _=e.pose.value;a.set(_.x,3,_.y);let T=a.distanceToSquared(l)>16,x=d.quality===0?.19:d.quality===1?.11:.075;if(!p&&!T&&d.time-g<x)return;l.copy(a),g=d.time;for(let b of[u,h]){let R=a.dot(b);a.addScaledVector(b,Math.round(R/m)*m-R)}c.copy(a).addScaledVector(er,115),o.position.copy(c),o.lookAt(a),o.updateMatrixWorld(!0),e.sunProject.value.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),s.viewport.set(0,0,s.width,s.height),s.scissor.copy(s.viewport);let C=v.getRenderTarget();try{v.setRenderTarget(s),v.clear(),o.layers.set(1),i.overrideMaterial=n,v.render(i,o),t.draw(o,!0,0,a),o.layers.set(3),i.overrideMaterial=r,v.render(i,o)}finally{i.overrideMaterial=null,v.setRenderTarget(C)}}}var Zu=globalThis.__data.model;var $u=globalThis.__data.maps;var Iv=[Hu,Gu,Wu,qu,Xu,Yu];function Ju([i,e],t=!1){let n=atob(e),r=new Uint8Array(n.length);for(let f=0;f<r.length;f++)r[f]=n.charCodeAt(f);let s=t?$n(r).slice():r,o=new DataView(s.buffer),a=new Float32Array(i*3),c=new Int8Array(i*3),l=new Uint8Array(i*4),u=new Uint16Array(i*2);for(let f=0,m=0;f<i;f++,m+=17){for(let g=0;g<3;g++)a[f*3+g]=o.getInt16(m+2*g,!0)*1e-4,c[f*3+g]=o.getInt8(m+6+g);for(let g=0;g<4;g++)l[f*4+g]=s[m+9+g];s[m+9]===179&&s[m+10]===173&&s[m+11]===162&&s[m+12]===0&&(l[4*f+3]=27),u[f*2]=o.getUint16(m+13,!0),u[f*2+1]=o.getUint16(m+15,!0)}let h=new Et;return h.setAttribute("position",new ht(a,3)),h.setAttribute("normal",new ht(c,3,!0)),h.setAttribute("pigment",new ht(l,4)),h.setAttribute("uv",new ht(u,2,!0)),h.setIndex(new ht(new(i>65535?Uint32Array:Uint16Array)(s.buffer.slice(i*17)),1)),h}function tr(i){let e=document.createElement("canvas");e.width=1024,e.height=512;let t=e.getContext("2d");t.fillStyle="#eeeedd",t.fillRect(0,0,1024,228),t.fillStyle="#0c1012",t.strokeStyle=t.fillStyle,t.lineWidth=7,t.beginPath(),t.roundRect(7,7,1010,214,13),t.stroke(),t.fillRect(772,7,6,214),t.textAlign="center";function n(s,o,a,c,l){t.save(),t.translate(o,a),t.font="bold 100px Arial",t.scale(c/t.measureText(s).width,l/70),t.fillText(s,0,0),t.restore()}n("\u041A",106,188,86,118);for(let[s,o]of[...i].entries())n(o,237+s*116,188,111,155);n("\u0415",570,188,90,118),n("\u0410",683,188,100,118),n("82",893,126,150,102),n("RUS",846,191,96,39);for(let[s,o]of["#fffeef","#194287","#d51d1e"].entries())t.fillStyle=o,t.fillRect(909,148+s*14,71,14);t.lineWidth=2,t.strokeRect(909,148,71,42),t.translate(134,375),t.fillStyle="#090c0f",t.fillRect(-134,-134,268,268);for(let s=0;s<4;s++)t.beginPath(),t.moveTo(0,0),t.arc(0,0,88,s*Math.PI/2,(s+1)*Math.PI/2),t.closePath(),t.lineWidth=2,t.strokeStyle="#ddd",t.stroke(),t.fillStyle=s%2?"#f5f4ed":"#1481d9",t.fill();t.fillStyle="#fff";for(let s=0;s<3;s++)t.save(),t.rotate((s-1)*.719),n("BMW"[s],0,-94,32,27),t.restore();let r=new on(e);return r.anisotropy=4,r}var Pv=`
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
 }`,Dv=Ka+`
 uniform sampler2D salt,probeMap,marks,prisms,badge,airFreshener,headNormal,rimLabel;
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
  #ifdef WHEEL
   if(m==2||m==19)col=col/(.95+.42*max(col,vec3(0.)));
  #endif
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
   if(m==10&&local.z<0.){
    float x=abs(local.x),y=local.y;
    if(seriesId==4.){
     float d=min(length(vec2((x-.531)*.93,y-.696)),length(vec2((x-.669)*.83,y-.704)));
     float ring=1.-smoothstep(.002,.011,abs(d-.047));
     float eyebrow=1.-smoothstep(.002,.011,abs(y-.751-.019*(x-.54)));
     float lensEdge=1.-smoothstep(.046,.068,d);
     col=col*(.144+.135*lensEdge)+vec3(.62,.67,.71)*(ring*.61+eyebrow*.57)+shine*.12;
     radiant=vec3(.89,.94,1.)*beam*(.17+.54*lensEdge+ring*1.52+eyebrow+.56*exp(-d*d*2800.));
    }else if(seriesId>0.){
     float x0=seriesId==2.?.596:seriesId==3.?.52:.642;
     float y0=seriesId==2.?.69:seriesId==3.?.574:.61;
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
 }`;function ju(i,e){let t=new Xt,n=new Xt;t.name="BMW \u2022 525i",t.visible=!1,i.add(t),t.add(n);let r=e;r||i.traverse(x=>{x.material?.uniforms?.probeMap&&(r=x.material.uniforms)});let s=[],o=[tr("525"),tr("001"),tr("500"),tr("009"),tr("005"),tr("123"),tr("300")],a={...Object.fromEntries(["dayMode","solar","brightness","sunMap","sunProject","lampDepth"].map(x=>[x,r[x]])),...Object.fromEntries(["prisms","badge","airFreshener","headNormal","rimLabel"].map((x,C)=>{let b=new Ht,R=new Image;return R.src=$u[C],s.push(R.decode().then(()=>{b.image=R,b.needsUpdate=!0})),b.anisotropy=4,[x,{value:b}]})),enamelColor:{value:new at},powderLevel:{value:0},roadSnow:{value:0},seriesId:{value:0},aroma:{value:0},street:{value:null},live:{value:0},facePos:{value:Array.from({length:6},()=>new Q)},salt:r?.salt??{value:null},probeMap:r?.probeMap??{value:null},lamps:r?.lamps??{value:Array.from({length:12},()=>new xt)},beamPower:{value:new Q},signals:{value:new xt},run:{value:new xt},drivetrain:{value:new xt},marks:{value:o[0]},pane:{value:0},country:{value:0},dentL:{value:new Q},dentR:{value:new Q}},c=new Xt;n.add(c),Lv(c,a);let l=Zu.map(x=>Ju(x)),u=[],h=[l],f=[[.745,1.346,1.414,.32,1,1],[.678,1.212,1.212,.302,.96,.926],[.8,1.52,1.52,.349,1.043,1.13],[.699,1.23,1.23,.295,.927,.877],[.814,1.484,1.484,.344,1.062,1.052],[.72,1.4,1.4,.325,1,1.015],[.703,1.207,1.207,.343,.906,.963]],m=-1,g=[],v=[];for(let x=0;x<4;x++){let C=new _t({vertexShader:Pv,fragmentShader:Dv,uniforms:a,defines:x>=2?{WHEEL:1}:{},side:Vt,transparent:x===1,depthWrite:x!==1,forceSinglePass:!0});for(let b=0;b<(x>=2?4:1);b++){let R=new ct(l[x],C);R.layers.enable(2),x>=2?(t.add(R),(x===2?g:v).push(R),R.scale.x=b%2?1:-1):(u.push(R),n.add(R))}}let d=new ct(new yn(3.2,6.1),new _t({transparent:!0,depthWrite:!1,vertexShader:`varying vec2 q;
   void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 q;
   void main(){
    vec2 d=abs(q);
    float t=1.-smoothstep(.067,.321,length((d-vec2(.748,1.38))*vec2(1.235,.89)));
    float a=1.-smoothstep(.01,.71,length(max(vec2(.0),d-vec2(.49,1.799))));
    gl_FragColor=vec4(.008,.012,.02,max(a*.83,t*.939));
   }`}));d.position.set(0,.034,.044),d.rotation.x=-Math.PI*.5,d.renderOrder=-2,t.add(d);let p=new Xt;p.position.set(0,1.281,-.211),n.add(p);let _=Sc(p,!0);function T(x,C,b,R,N){if(t.visible=!!R,!R)return;let A=b.carView||0,[E,U,z,L,G,ie]=f[A];if(m!==A){let V=h[A]??=Iv[A-1].map(S=>Ju(S,!0));u.forEach((S,y)=>S.geometry=V[y]),g.forEach(S=>S.geometry=V[2]),v.forEach(S=>S.visible=A===0),c.scale.set(G,[1,.93,1,.928,1.05,.993,.86][A],ie),c.position.z=[0,.121,-.045,0,.135,.115,.235][A],d.scale.set(G,ie,1),a.seriesId.value=A,a.marks.value=o[A],m=A}a.enamelColor.value.set(b.enamel||"#596373").convertLinearToSRGB(),a.powderLevel.value=b.powder??.55,a.roadSnow.value=b.roadSnow??.1,a.aroma.value=N?.fresh||0,_(a.aroma.value,b.day),t.position.set(C.x,.002,C.z),t.rotation.y=-C.yaw,n.position.y=C.heave??0,n.rotation.set(C.pitch,0,-C.roll,"ZXY");for(let V=0;V<g.length;V++){let S=g[V],y=C.wheels[V];S.position.set((V%2?1:-1)*(E+(!A&&V>=2?.003:0)),L+(y.travel||0)*.43,V>=2?z:-U);let J=V<2?-C.steer:0,k=(.026+(y.damage||0)*.17)*(V%2?1:-1);S.rotation.set(-(y.phase||0),J,k,"YZX"),v[V].position.copy(S.position),v[V].rotation.set(0,J,k,"YZX")}a.drivetrain.value.set(b.time||0,C.speed,C.lateral,C.rpm);let I=C.dent;a.dentL.value.set(I[0],I[2],I[4]),a.dentR.value.set(I[1],I[3],I[5]),a.run.value.set(b.light?1:0,C.brake,C.gear<0?1:0,C.running?1:0),a.signals.value.set(b.blink&&(b.turn<0||b.turn===2)?1:0,b.blink&&(b.turn>0||b.turn===2)?1:0,0,0),a.beamPower.value.set(b.light?C.leftLight:0,b.light?C.rightLight:0,b.light===2?1:0),a.pane.value=b.window||0,a.country.value=Math.min(1,Math.max(0,(Math.hypot(C.x,C.z)-124)/62))}return{root:t,update:T,uniforms:a,wheels:g,brakes:v,ready:Promise.all(s)}}function Lv(i,e){let t=[];for(let u of[-1,1])t.push([u*.582,.597,-2.041,0],[u*.407,.597,-2.077,1],[u*.699,.597,-2.012,2]),t.push([u*.67,.728,2.413,3],[u*.696,.843,2.399,4],[u*.411,.774,2.422,5]);t.push([0,1.04,1.65,6]);for(let u=0;u<32;u++)t.push([u%2?-.546:-.628,.31,2.435,7+u]);let n=new Et,r=[],s=[],o=[];for(let[u,h,f,m]of t)for(let[g,v]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])r.push(u,h,f),o.push(g,v),s.push(m);n.setAttribute("position",new Pt(r,3)),n.setAttribute("uv",new Pt(o,2)),n.setAttribute("variant",new Pt(s,1));let a=new _t({transparent:!0,blending:Ar,depthWrite:!1,uniforms:e,vertexShader:`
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
  }`}),c=new _t({vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,uniforms:e,transparent:!0,depthWrite:!1});n.addGroup(0,78,0),n.addGroup(78,192,1);let l=new ct(n,[a,c]);l.frustumCulled=!1,l.renderOrder=2,l.layers.enable(2),i.add(l)}function Qu(){let i=Array.from({length:8},()=>({x:0,v:0})),e={side:0,lift:0,surge:0,nod:0,bank:0,look:0,focus:0,breath:0},t=(o,a=-1,c=1)=>Math.min(c,Math.max(a,o));function n(){for(let o of i)o.x=o.v=0;for(let o of Object.keys(e))e[o]=0}function r(o,a,c,l,u){let h=i[o];return h.v+=((a-h.x)*c*c-2*l*c*h.v)*u,h.x+=h.v*u,h.x}function s(o,a,c){let l=Math.hypot(a.speed,a.lateral),u=t((l-.25)/5,0,1),h=t(a.speed*.28,0,1),f=t(a.ax*.154),m=t(a.az*.146),g=t(a.yawRate*1.61),v=t(a.drift,-.89,.89)*h,d=Math.tanh(a.steer*6.25)*h,p=(f*.87+g*.41)*u,_=Math.tanh(p*1.17);e.side=r(0,-.062*_+.012*d,10.5,.76,o),e.surge=r(1,.069*m-.009*_*_,11.7,.77,o),e.lift=r(2,-.012*_*_-.008*m*m-a.heave*.535,13,.73,o),e.nod=r(3,-.054*m-.37*a.pitch-.008*Math.abs(p),11.2,.79,o),e.bank=r(4,_,10.8,.716,o);let T=t((.174*a.yawRate+.036*d)*h+.745*v,-.572,.572);e.look=r(5,T,12.8,.865,o),e.focus=r(6,t((l-3.4)/22,0,1)*4.64+Math.min(1.36,Math.abs(v)*2.4),6.4,.91,o);let x=c.time,C=a.running?23e-5*Math.sin(x*75):0;e.breath=C+.00143*Math.sin(x*1.43)+42e-5*Math.sin(x*2.87)}return{pose:e,tick:s,reset:n}}function ef(i){let e=new Lr,t=new zn,n={value:0},r={value:new tt},s={value:1},o=17014,a=()=>(o=Math.imul(o,1664525)+1013904223>>>0)>>>24,c=new Uint8Array(256*256*2);for(let g=0;g<c.length;g++)c[g]=a();let l=new Fn(c,256,256,Or);l.minFilter=l.magFilter=gn,l.wrapS=l.wrapT=Yt,l.needsUpdate=!0;let u=new _t({uniforms:{noise:{value:l},strength:n,offset:r,scale:s},transparent:!0,depthWrite:!1,depthTest:!1,blending:ic,blendEquation:li,blendSrc:Oa,blendDst:ds,blendSrcAlpha:rc,blendDstAlpha:Oa,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
    }`}),h=new Et;h.setAttribute("position",new Pt([-1,-1,0,3,-1,0,-1,3,0],3));let f=new ct(h,u);f.frustumCulled=!1,t.add(f);let m=-1;return(g,v)=>{if(v<=0)return;let d=Math.floor(g.time*24);d!==m&&(r.value.set(a(),a()),m=d),s.value=Math.min(1.25,1e3/i.domElement.height),n.value=v*(g.day?.32:1),i.render(t,e)}}function tf(i){let e=[1152,1600,2240],t=[2240,1888,1584,1360,1200],n=2240,r=2240,s=0,o=!1,a=2,c=[],l=0,u=0,h=0;function f(){let v=Math.min(n,r);v!==s&&(s=v,i(s))}function m(v,d){let p=!!d.adaptive&&d.quality!==0,_=Math.min(v,e[d.quality]);(r!==_||o!==p||a!==d.quality)&&(r=_,o=p,a=d.quality,n=2240,h=.5,u=0,c=[],l=0),s=0,f()}function g(v){if(!o||!(v>0))return;if(h>0){h-=v;return}if(l+=v,c.push(Math.min(.15,v)),l<.84||c.length<9)return;c.sort((T,x)=>T-x);let d=c[Math.floor(.5*c.length)],p=c[Math.floor(.75*c.length)],_=l;if(l=0,c.length=0,d>.0368||d>.031&&p>.045){let T=s*(d>.062?.69:d>.048?.82:.94),x=t.find(C=>C<T)??1200;x<s&&(n=x,h=.48,f()),u=0}else p<.025&&s<r?(u+=_,u>3.7&&(n=t.filter(T=>T>s*1.055).at(-1)??2240,h=.57,u=0,f())):u=0}return{configure:m,count:g,value:()=>s}}function nf(i){let e=new tt,t=new zn,n=new ct(new yn(2,2)),r=new Ni(-1,1,1,-1,0,1);n.frustumCulled=!1,t.add(n);let s=new Zt(2,2,{samples:2,depthBuffer:!0,depthTexture:new Yn(2,2)}),o=new Zt(2,2,{depthBuffer:!1}),a=o.clone(),c=new zn,l=null;function u(x,C){x.updateMatrixWorld(!0),l=C;let b=[],R=[];if(x.traverse(U=>{if(!U.isMesh||!U.visible||U.parent.name!=="shell"||!/^shell • (matte|dark|plastic|carpet|wood|card|case|metal|black|leather|seat)$/.test(U.name))return;let z=U.material,L=U.geometry;if(z.transparent||z.alphaTest||z.side===tn||!L.index)return;let G=L.attributes.position,ie=new Q,I=b.length/3;for(let V=0;V<G.count;V++)ie.fromBufferAttribute(G,V).applyMatrix4(U.matrixWorld),b.push(ie.x,ie.y,ie.z);for(let V of L.index.array)R.push(I+V)}),!R.length)return;let N=new Et;N.setAttribute("position",new Pt(b,3)),N.setIndex(R);let A=new _t({colorWrite:!1,depthTest:!0,depthWrite:!0,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"void main(){gl_FragDepth=0.;gl_FragColor=vec4(0.);}"}),E=new ct(N,A);E.frustumCulled=!1,c.add(E)}let h=new yt,f=new yt,m=!1,g={dayMode:{value:0},previous:{value:new yt},shutter:{value:0},plate:{value:s.texture},depthMap:{value:s.depthTexture},glow:{value:o.texture},pixel:{value:new tt(1,1)},dir:{value:new tt},t:{value:0},pass:{value:0}};function v(x){return new _t({depthWrite:!1,depthTest:!1,uniforms:g,vertexShader:"varying vec2 tc;void main(){gl_Position=vec4(position.xy,0.,1.);tc=uv;}",fragmentShader:`
  uniform sampler2D plate,depthMap,glow;uniform vec2 pixel,dir;
  uniform float t,pass,shutter,dayMode;uniform mat4 previous;
  varying vec2 tc;
  `+x})}let d=v(`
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
 }`),p=v(`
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
 }`);function _(x,C){i.setRenderTarget(C),i.clear(),n.material=x,i.render(t,r)}return Object.assign((x,C,b,R=0,N=0,A=b.exterior)=>{if(i.getDrawingBufferSize(e),b.quality===0){m=!1,i.setRenderTarget(null),i.clear(),i.render(x,C);return}let E=e.x,U=e.y;(s.width!==E||s.height!==U)&&(s.setSize(E,U),o.setSize(Math.ceil(E/4),Math.ceil(U/4)),a.setSize(o.width,o.height),g.pixel.value.set(1/E,1/U)),i.setRenderTarget(s),i.clear(),l&&!A&&i.render(c,l),i.render(x,C),f.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),g.shutter.value=m&&R>0&&R<.15&&!b.paused?Math.min(.68,N*.011/R):0,g.shutter.value>0&&g.previous.value.copy(f).invert().premultiply(h),h.copy(f),m=!0,g.dayMode.value=b.day?1:0,g.t.value=b.time,g.plate.value=s.texture,g.pass.value=0,g.dir.value.set(2.8/U,0),_(d,a),g.plate.value=a.texture,g.pass.value=1,g.dir.value.set(0,3.45/U),_(d,o),g.plate.value=s.texture,_(p,null)},{cover:u,depthOnly:c,plate:{value:s.texture},bloom:{value:o.texture},px:g.pixel})}function rf(i,e){let t=document.createElement("canvas");t.width=1024,t.height=512;let n=t.getContext("2d");n.fillStyle="#101218",n.fillRect(0,0,1024,512);function r(c,l,u,h,f,m=15){n.fillStyle=f,n.shadowColor=f,n.shadowBlur=m,n.fillRect(c,l,u,h)}r(-20,159,198,123,"#253242"),r(245,192,162,96,"#273346"),r(452,192,130,91,"#1e2736"),r(658,159,209,123,"#2b3946"),r(892,159,172,123,"#293544"),r(616,248,239,22,"#536372",23),r(259,242,125,20,"#626267",27);for(let c of[2,299,542,731,894,961])r(c,203,41,3,c===299?"#99b6cd":"#dab284",45),r(c+13,206,5,72,"#79624765",28);r(346,302,70,2,"#d15216",17),r(648,292,162,3,"#f07323",18),n.shadowBlur=0,n.fillStyle="#11141a";for(let c of[84,288,473,802])n.save(),n.translate(c,180),n.rotate(.3),n.fillRect(0,-20,24,130),n.restore();let s=new on(t);s.mapping=ps,s.colorSpace=sn;let o=new Ur(i),a=o.fromEquirectangular(s);return e.environment=a.texture,o.dispose(),s.dispose(),c=>{e.environmentIntensity=(c.day?6.85:1.04+(c.lamp||0)*1.82+(c.traffic||0)*.34)*(c.brightness??1)**1.8,e.environmentRotation.y=.39*Math.sin((c.lampZ||0)*.15)}}var sf=globalThis.__data.parts,af=globalThis.__data.payload;var Za={};function Jn(i){if(!Za[i])throw Error("\u041C\u043E\u0434\u0435\u043B\u044C "+i);return Za[i]}async function of(){let i=atob(af),e=new Uint8Array(i.length);for(let n=0;n<i.length;n++)e[n]=i.charCodeAt(n);let t=$n(e).slice().buffer;for(let[n,[r,s,o]]of Object.entries(sf)){let a=Za[n]=new Et;n.endsWith("L1")&&(Za[n.replace("L1","L0")]??=a);let c=new Float32Array(t,r,s*5),l=new Int16Array(t,r,s*10),u=new Float32Array(s*3),h=new Float32Array(s*3),f=new Float32Array(s*2),m=new Uint8Array(s),g=new Float32Array(s*3),v=[5718325,2176041,3756355,16316401,11115400,4667699,12241114,7895414,14934743,789776,16011563,2110537,1853306,2171945,4999752,4478311].map(d=>new at(d));for(let d=0;d<s;d++){let p=l[d*10+9];p>=32&&(f[d*2]=(p-32)%101/100,f[d*2+1]=Math.floor((p-32)/101)/100,p=16),m[d]=p;for(let _=0;_<3;_++)u[d*3+_]=c[d*5+_],h[d*3+_]=l[d*10+_+6]/32767;(v[p]||v[3]).toArray(g,d*3)}a.setAttribute("position",new ht(u,3)),a.setAttribute("normal",new ht(h,3)),a.setAttribute("uv",new ht(f,2)),a.setAttribute("bark",new ht(m,1)),a.setAttribute("color",new ht(g,3)),a.setIndex(new ht(new Uint32Array(t,r+s*20,o),1)),a.computeBoundingSphere()}}function lf(i,e,t){let n=[],r=new nn,s=new Q,o=new Q;for(let m=0;m<7;m++)for(let g=0;g<3;g++){let v=new Nr(Jn((m<3?"Spruce"+m:m<5?"Birch"+(m-3):"Thicket"+(m-5))+"L"+g),t,[190,740,3600][g]);v.frustumCulled=!1,v.instanceMatrix.setUsage(Tn),v.count=0,v.userData.trees=!0,n.push(v),i.add(v)}let a=e.map(({x:m,z:g,h:v,evergreen:d,shrub:p,variant:_},T)=>{let x=d?T%3:3+T%2,C=v/(d?12:10);return p&&(x=5+_,C=v),r.position.set(m,p?.17:-.24,g),r.scale.set(C,C,C),r.rotation.set(.016*Math.sin(m*5.7),m*12.86,.013*Math.sin(g*12.2)),r.updateMatrix(),{m:r.matrix.clone(),x:m,z:g,t:x*3}}),c=[],l=118;function u(m,g=118){l=g+4,c=a.filter(v=>(v.x-m.x)**2+(v.z-m.z)**2<(l+13)**2)}function h(m,g,v){let d=n[m.t+g];d.count>=d.instanceMatrix.count||(d.setMatrixAt(d.count,m.m),d.instanceMatrix.array[16*d.count+3]=v,d.count++)}function f(m,g,v,d){m.getWorldDirection(s);let p=m.matrixWorld.elements[12],_=m.matrixWorld.elements[14],T=Math.cos(Math.min(3.12,Math.atan(Math.tan(Math.abs(m.fov)*Math.PI/360)*m.aspect)+.19+Math.abs(Math.asin(Math.max(-1,Math.min(1,s.y))))));d&&(p=d.x,_=d.z,T=-2);let x=d?85:g?Math.min(l,135):l;for(let C of n)C.count=0;for(let C of c){let b=C.x-p,R=C.z-_,N=Math.hypot(b,R),A=C.t>=15;if(N>x||N>5&&b*s.x+R*s.z<T*N-6)continue;if(g){h(C,N<(d?36:20)?1:2,1);continue}let E=A?16:[14,21,26][v],U=A?49:[48,64,78][v],z=A?Math.min(x,108):x;if(N>=z)continue;if(N>z-23&&A){h(C,2,1-Zn.smoothstep(N,z-23,z));continue}if(N<E){h(C,0,1);continue}if(N>=U+18){h(C,2,1);continue}if(N>=E+9&&N<U){h(C,1,1);continue}let L=N<U?0:1,G=L?U:E,ie=1-Zn.smoothstep(N,G,G+(L?18:9));ie>0&&h(C,L,ie),ie<1&&h(C,L+1,ie===0?1:-ie)}for(let C of n)C.visible=C.count>0,C.visible&&(C.instanceMatrix.clearUpdateRanges(),C.instanceMatrix.addUpdateRange(0,16*C.count),C.instanceMatrix.needsUpdate=!0)}return{draw:f,gather:u}}var Mt=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Tc=31794;function ot(){return Tc=Math.imul(Tc,1664525)+1013904223>>>0,Tc/4294967296}var Is=640,cf=-60;function Xr(i,e=i){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function $a(i){let e=new on(i);return e.wrapS=e.wrapT=Yt,e}function hf(){let i=[];function e(v,d=11,p=!1,_="street"){let T=new Ra(v.map(([R,N])=>new Q(R,0,N)),p);T.arcLengthDivisions=1200;let x=T.getLength();function C(R,N=0){let A=p?(R/x%1+1)%1:Mt(R/x),E=T.getPointAt(A),U=T.getTangentAt(A);return{x:E.x-U.z*N,z:E.z+U.x*N,yaw:Math.atan2(U.x,-U.z)}}let b=Array.from({length:Math.ceil(x/2)+1},(R,N)=>C(N*2));return i.push({a:b,at:C,len:x,w:d,loop:p,kind:_}),i.at(-1)}let t=e([[0,105],[0,60],[0,-15],[0,-79],[-7,-135],[11,-204],[2,-263],[-60,-303],[-126,-287],[-172,-229],[-222,-206],[-259,-145],[-236,-81],[-173,-47],[-154,16],[-202,98],[-190,155],[-133,194],[-61,188],[-11,157],[0,132]],11.8,!0,"forest"),n=e([[0,48],[0,1],[0,-46],[17,-91],[76,-102],[144,-85],[177,-40],[179,42],[160,110],[95,139],[31,141],[0,128],[0,97]],13.5,!0);e([[-112,50],[-58,50],[0,50],[69,50],[114,43],[180,25]],11),e([[-112,50],[-137,16],[-137,-28],[-109,-77],[-60,-87],[0,-79],[46,-60],[77,-18],[80,50],[91,139]],11),e([[-66,50],[-69,8],[-64,-55],[-56,-86]],8),e([[-80,50],[-84,88],[-70,128],[-25,143],[-2,134]],9),e([[80,0],[131,-10],[178,-16]],9),e([[0,1],[37,1],[80,0]],9),e([[80,87],[121,87],[163,96]],9);let r=globalThis.__compact?1536:3200,s=Xr(r),o=s.getContext("2d",{willReadFrequently:!0});o.fillStyle="rgb(0,255,0)",o.fillRect(0,0,r,r),o.setTransform(r/Is,0,0,r/Is,r/2,r*(.5-cf/Is)),o.lineJoin=o.lineCap="round";function a(v,d,p,_=0,T=0){o.beginPath();for(let{x,z:C,yaw:b}of v){let R=_+(T?(ot()-.5)*T:0);o.lineTo(x+R*Math.cos(b),C+R*Math.sin(b))}o.strokeStyle=p,o.lineWidth=d,o.stroke()}for(let[v,d]of[[6,15],[3.2,34],[1.3,48],[0,105]]){for(let{a:p,w:_}of i)a(p,_+v,"rgb("+d+",255,0)",0,v?.55:.28);o.fillStyle="rgb("+d+",255,0)",o.fillRect(22-v/2,12-v/2,45+v,43+v)}for(let[v,d,p,_]of[[[[0,35],[0,-26]],0,12,239],[[[91,47],[122,40],[135,36]],0,9,230],[[[-67,11],[-65,-30]],0,6,176]])a(v.map(([T,x])=>({x:T,z:x,yaw:0})),p,"rgb("+_+",255,0)",0,.65);for(let v of[t,n]){let d=v.a.filter(({x:p,z:_})=>v===t?_<-237&&p<0&&p>-150:_>27&&_<105&&p>152);a(d,v.w-.7,"rgb(173,255,0)",0,.42)}let c=o.getImageData(0,0,r,r).data;for(let{a:v,w:d}of i)for(let p of[-1,1])for(let _ of[-1,1]){let T=p*d*.185+_*.756;for(let x=0;x<4;x++)a(v,[.87,.46,.29,.16][x],"rgba(115,255,240,.19)",T,[.46,.21,.06,.04][x])}function l(v,d){let p=Math.floor((.5+v/Is)*r),_=Math.floor((.5+(d-cf)/Is)*r);return p<0||p>=r||_<0||_>=r?0:c[(p+_*r)*4]}let u=[];function h(v,d,p,_,T){u.push({x:v,z:d,axisX:p,axisZ:_,half:T}),o.save(),o.translate(v,d),o.rotate(Math.atan2(-p,_)),o.globalCompositeOperation="lighten";let x=Math.sin(47*v+23*d)*.26;function C(b,R,N,A,E){for(let[U,z]of[[.88,36],[.47,58],[.22,87],[0,102]])o.lineWidth=E+U,o.strokeStyle="rgb("+z+",0,"+Math.floor(z*.86)+")",o.beginPath(),o.moveTo(b,R),o.quadraticCurveTo(.5*(b+N)+x,.5*(R+A)+x*.56,N,A),o.stroke()}C(-T,.04,T,.04,1.85),C(0,-.8,2.26*x,4.18,1.64),o.restore()}function f(v,d){let p=l(v,d);if(p<77&&v>-166&&v<252&&d>-159)for(let _ of u){let T=v-_.x,x=d-_.z;if(T*T+x*x>64)continue;let C=T*_.axisZ-x*_.axisX,b=T*_.axisX+x*_.axisZ;if(Math.abs(C)<.87&&b<4.4&&b>-.85||Math.abs(b)<.92&&Math.abs(C)<_.half)return"packed"}return p<18?"loose":p<77?"slush":p>123?Math.abs(v)<8&&d<44&&d>-34||v>80&&v<144&&d>26&&d<56?p>164?"wet":"packed":"ice":"packed"}function m(v,d,p,_=p,T=.7,x=0){o.save(),o.translate(v,d),o.rotate(x),o.scale(p,_);let C=o.createRadialGradient(0,0,0,0,0,1);C.addColorStop(0,"rgba(255,0,255,"+T+")"),C.addColorStop(.45,"rgba(255,0,255,"+T*.75+")"),C.addColorStop(1,"rgba(255,0,255,0)"),o.globalCompositeOperation="multiply",o.fillStyle=C,o.fillRect(-1,-1,2,2),o.restore()}let g=$a(s);return g.flipY=!1,g.anisotropy=4,{paths:i,ring:n,bypass:t,read:l,surface:f,ao:m,map:g,clearWalk:h}}function uf(i){let e=[],t=[0,0,0,0,0,0];for(let r=0;r<6;r+=2){let s=r===0,o=r===2,a=Jn("Panel"+r/2).clone(),c=new Da({color:2898244,specular:10464173,shininess:34,side:Vt,vertexColors:!0,emissive:395789}),l=a.attributes.position,u=l.array.slice(),h=new ht(new Float32Array(l.count*3),3);a.setAttribute("color",h);let f=new ct(a,c);f.frustumCulled=!1,i.add(f),e.push((m,g,v)=>{if(c.color.set(v?.enamel||"#596373").multiplyScalar(.64),s&&c.color.lerp(new at(13096416),.48*(v?.powder||0)),!(!g&&t[r]===m.dent[r]&&t[r+1]===m.dent[r+1])){t[r]=m.dent[r],t[r+1]=m.dent[r+1];for(let d=0;d<l.count;d++){let p=u[3*d]-.335,_=o?(1.82-u[3*d+2])/3.7:s?(-u[3*d+2]-1.014)/1.38:(u[3*d+2]-1.555)/1.38,T=0,x=1,C=0;if(o){let b=p<0?t[2]:t[3],R=Math.exp(-((_-.53)**2)*34);l.setXYZ(d,.335+p*(1-b*R*.24),-.91+Math.abs(p)*.19+.036*R*b,1.82-_*3.7)}else{for(let b of[-1,1]){let R=t[r+(b===1?1:0)],N=p-b*.608,A=Math.exp(-N*N*8.4),E=Math.exp(-((_-.75-.23*N)**2)*26);T+=R*(.364*A+.065)*_*_*_;let U=1-Math.abs(Math.sin(44*_-15*N+Math.cos(p*17)*.65));C+=R*(A+.21)*E*(.218+.046*U-.043*Math.sin(N*12)),R>.01&&Math.abs(_-.845+.058*Math.cos(p*8))<.012&&A>.7&&(x=4.1)}l.setXYZ(d,u[3*d],u[3*d+1]+C,u[3*d+2]+(s?T:-T))}h.setXYZ(d,x,x,x)}l.needsUpdate=h.needsUpdate=!0,a.computeVertexNormals()}})}let n=!0;return(r,s)=>{for(let o of e)o(r,n,s);n=!1}}function ff(i,e){let n=new kr,r=new Kn(new Float32Array(896),4).setUsage(Tn),s=new Kn(new Float32Array(896),4).setUsage(Tn);n.setAttribute("position",new Pt([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),n.setIndex([0,1,2,1,3,2]),n.setAttribute("centerSize",r),n.setAttribute("phase",s),n.instanceCount=0;let o=new _t({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:`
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
   }`}),a=new ct(n,o);a.name="\u0421\u043D\u0435\u0436\u043D\u0430\u044F \u0432\u0437\u0432\u0435\u0441\u044C",a.frustumCulled=!1,a.renderOrder=3.7,i.add(a);let c=Array.from({length:224},()=>({})),l=[0,0,0,0],u=0,h=75441,f=()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296;function m(g,v,d,p){p&&(u=0,l.fill(0));let _=Math.sin(v.yaw),T=Math.cos(v.yaw),x=Math.hypot(v.speed,v.lateral);for(let C=0;C<4;C++){let b=v.wheels[C],R=b.side>0?1:-1,N=C>=2,A=b.surface;if(A==="wet"||A==="ice"||b.spray<.005)continue;let E=A==="loose"||A==="slush",U=v.lateral+b.fwd*v.yawRate,z=b.spin*.317-v.speed,L=Mt(Math.abs(U)*.158+b.slip*.36),G=Mt((Math.abs(z)*.092+L*.81)*(N?1:.57)),ie=Mt((x-.92)/9.65+.32*G),I=Mt(b.spray*1.05+.15*(1-b.rut));if(ie<.025)continue;let V=Mt((.18+I*.34+G*.61+.16*L+(E?.18:0))*(N?1.14:.77)),S=d.quality===0?.55:1;l[C]+=g*ie*(N?22:11)*(1+.51*V)*S;let y=Math.floor(l[C]);l[C]-=y;for(let J=0;J<y&&u<224;J++){let k=c[u++],X=g*(J+f())/y,j=f(),Z=f(),F=-Math.sign(v.speed)*(.77+1.46*f())-.181*Mt(z,-18,18)+.058*v.speed,Y=R*(.61+1.54*f()+V*.44)+.75*U;k.vx=T*Y+_*F,k.vz=_*Y-T*F,k.x=b.x-(T*U+_*v.speed)*X+R*.095*T,k.z=b.z-(_*U-T*v.speed)*X+R*.095*_,k.y=.057+f()*.105,k.vy=(.72+1.78*Z+2.27*G)*(N?1:.82),k.time=0,k.life=(.89+f()*.61+.79*V)*(N?1:.82),k.radius=.124+.16*j,k.alpha=ie*(.167+.305*V)*(.89+.39*f())*(N?1:.81)/Math.sqrt(S),k.angle=f(),k.power=V}}for(let C=0;C<u;){let b=c[C];b.time+=g;let R=b.time/b.life;if(R>=1){c[C]=c[--u],c[u]=b;continue}let N=Math.exp(-2.61*g);b.vx*=N,b.vz*=N,b.x+=g*(b.vx+.42*R),b.z+=g*b.vz,b.vy=b.vy*N-.74*g,b.y+=b.vy*g;let A=b.radius+(.87+.79*b.power)*(1-Math.exp(-1.41*b.time));r.setXYZW(C,b.x,b.y,b.z,A),s.setXYZW(C,R,b.alpha*(1-R)**1.58*Mt(.23+b.time*13),b.angle,b.power),C++}n.instanceCount=u,a.visible=u>0,u&&(r.needsUpdate=!0,s.needsUpdate=!0)}return m}function df(i,e){let t=ff(i,e),n=2070,r=new Et,s=new Float32Array(n*3),o=new Float32Array(n*4),a=new ht(s,3).setUsage(Tn),c=new ht(o,4).setUsage(Tn);r.setAttribute("position",a),r.setAttribute("particle",c);let l=new _t({uniforms:e,depthWrite:!1,transparent:!0,vertexShader:`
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
 `}),u=new zr(r,l);u.name="\u0412\u044B\u0431\u0440\u043E\u0441 \u0438\u0437-\u043F\u043E\u0434 \u043A\u043E\u043B\u0451\u0441",i.add(u),u.frustumCulled=!1,u.renderOrder=4;let h=new tt;u.onBeforeRender=T=>{let x=T.getRenderTarget();e.pixels.value=x?x.height:T.getDrawingBufferSize(h).y};let f=Array.from({length:n},()=>({})),m=[0,0,0,0],g,v,d=0,p=202702,_=()=>(p=Math.imul(p,1664525)+1013904223>>>0)/4294967296;return(T,x,C)=>{let b=Math.hypot(g-x.x,v-x.z)>Math.max(4.7,T*Math.hypot(x.speed,x.lateral)*1.42);t(T,x,C,b),b&&(d=0),g=x.x,v=x.z;let R=Math.cos(x.yaw),N=Math.sin(x.yaw),A=Math.hypot(x.speed,x.lateral),E=Mt((A-1.65)/13);if(E>.001)for(let U=0;U<4;U++){let z=x.wheels[U],L=U%2?1:-1,G=z.plume||0,ie=Mt(z.spray+G),I=Mt(z.slip+Math.abs(x.drift)*.83);if(z.surface==="wet"||z.surface==="ice"||ie<.018)continue;let V=z.surface==="slush"||z.surface==="loose",S=Mt((.25+.72*ie+.5*I)*(U>=2?1.12:.69));m[U]+=T*E*S*(296+I*485+G*860)*(C.quality===0?.38:1);let y=Math.floor(m[U]);m[U]-=y;for(let J=0;J<y&&d<n;J++){let k=f[d++],X=_()<.067,j=z.spin*.318,Z=_()-.5,F=-Math.sign(x.speed)*(_()*2.81+.64)+x.speed*(X?.07:.21)-.39*Mt(j-x.speed,-21,21),Y=L*(.52+1.5*_()+.79*S)+.62*(x.lateral+x.yawRate*z.fwd)+.74*Z,B=_()*T;k.x=z.x+(_()-.5)*.215-(N*x.speed+R*x.lateral)*B,k.z=z.z+(_()-.5)*.215+(R*x.speed-N*x.lateral)*B;let D=G>.04&&_()<.74;if(D){let q=U<2?.74:-.78;k.x+=R*L*.17+N*q,k.z+=N*L*.17-R*q,Y+=L*G*(1.6+3*_()),F+=x.speed*.22}k.y=(D?.31+G*.22:V?.14:.057)+_()*.043,k.vx=R*Y+N*F,k.vz=N*Y-R*F,k.vy=(X?.56+_()*.91:.46+_()*2.73)*(.62+S*.71+I*.79),k.age=0,k.duration=X?.58+_()*.83:.42+_()*.46,k.radius=(X?.22+.34*_():.005+_()**2*.058)*(D?1+G*.93:1),k.alpha=X?.17+.27*S:.48+.44*_(),k.flake=+X,k.random=_(),k.stuck=!1}}for(let U=0;U<d;){let z=f[U];if(z.age+=T,z.age>=z.duration||z.y<-.015||z.stuck){f[U]=f[--d],f[d]=z;continue}let L=z.flake,G=1-z.age/z.duration,ie=1/(1+T*(L?2.86:.86));z.vx*=ie,z.vz*=ie,z.x+=T*(z.vx+(L?.47:0)),z.z+=T*z.vz,z.vy=(z.vy-(L?.58:9.81)*T)*ie,z.y+=z.vy*T,z.y<.013&&z.vy<0&&(z.age<.45&&!L&&z.vy<-1.1?(z.vy*=-.24,z.y=.014,z.vx*=.51,z.vz*=.51):z.stuck=!0),a.setXYZ(U,z.x,z.y,z.z),c.setXYZW(U,z.radius+(L?1.94*z.age:0),z.alpha*G*(L?G:1),L,z.random),U++}r.setDrawRange(0,d),u.visible=d>0,d&&(a.clearUpdateRanges(),a.addUpdateRange(0,d*3),a.needsUpdate=!0,c.clearUpdateRanges(),c.addUpdateRange(0,d*4),c.needsUpdate=!0)}}var zi=768,Ps=3,Ec=2,Ac=Ps*Ec;function pf(i,e,t,n,r,s){let o=new kt(146,1,.22,22);o.rotation.set(-Math.PI/2,0,0);let a=new Yn(zi*Ps,zi*Ec,di);a.compareFunction=Ha,a.minFilter=a.magFilter=qt;let c=new Zt(zi*Ps,zi*Ec,{depthTexture:a});c.scissorTest=!0,e.lampDepth={value:a};let l=Array.from({length:12},()=>new Q);e.lampTile={value:l};let u=Array.from({length:Ac},(d,p)=>({i:p,x:p%Ps,y:p/Ps|0,source:null,stamp:0})),h=[];function f(d,p,_,T){p.source=_,p.stamp=T,o.position.set(_.x,_.y,_.z),o.updateMatrixWorld(),c.viewport.set(p.x*zi,p.y*zi,zi,zi),c.scissor.copy(c.viewport),d.setRenderTarget(c),d.clear(),o.layers.set(1),i.overrideMaterial=r,d.render(i,o),n.draw(o,!0,0),o.layers.set(3),i.overrideMaterial=s,d.render(i,o),i.overrideMaterial=null,d.setRenderTarget(null)}let m=Ku(i,e,n,r,s,c),g=!1,v=!1;return(d,p,_)=>{if(e.sunMap.value=Number(p.day),p.day){m(d,p,!v),v=!0;return}if(v){for(let R of u)R.source=null;v=g=!1}let T=p.quality===2?6:p.quality===1?4:0;for(let R of l)R.set(0,0,0);if(!T&&g)return;let x=t.lamps;h.length=0;for(let R of t.traffic)if(!(!R.route&&!R.free)&&(R.mesh.visible&&(h.push(R.mesh),R.mesh.visible=!1),R.free&&!R.route&&!R.invalidated)){for(let N of u)N.source&&(N.source.x-R.x)**2+(N.source.z-R.z)**2<576&&(N.source=null);R.invalidated=!0}let C=x.slice(0,12).filter(R=>R.d<(R.y<4?361:2025)).sort((R,N)=>{let A=E=>(E.d+1)/Math.abs(E.k)**1.48;return A(R)-A(N)}).slice(0,T),b=g?1:Ac;for(let R of C){if(!b||u.some(A=>A.source===R))continue;let N=u.find(A=>!A.source);N||(N=u.filter(A=>!C.includes(A.source)).sort((A,E)=>A.stamp-E.stamp)[0]),N&&(f(d,N,R,p.time),b--)}!g&&b===Ac&&(d.setRenderTarget(c),d.clear(),d.setRenderTarget(null));for(let R of u){let N=R.source,A=x.indexOf(N);if(!N||A<0||A>11)continue;let E=Math.min(1,Math.max(0,((N.y<4?19:45)-Math.sqrt(N.d))/6));g&&_>5&&R.stamp>.25&&(E*=Math.min(1,(p.time-R.stamp)*6+Math.abs(N.d<100?.25:0))),l[A].set(R.x,R.y,E)}for(let R of h)R.visible=!0;g=!0}}var mf=`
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
 }`;var Yr=32,vi=128,Ds=16,Ja=vi*Ds,gf=vi*vi*4,Kr=(i,e)=>i+e*2048,vf={packed:.069,loose:.166,slush:.114,wet:0,ice:0},Hn=i=>i<=0?0:i>=1?1:i*i*(3-2*i);function xf(i,e,t){let n=new Uint8Array(2048);function r(F,Y){let B=new Fn(Y,F,F,Or);return B.wrapS=B.wrapT=Yt,B.magFilter=B.minFilter=qt,B.needsUpdate=!0,B}let s=r(512,new Uint8Array(512*512*2)),o=r(32,n);e.bankField={value:s};let a=new Map,c=new Array(Ds*Ds).fill(null),l=new Fn(new Uint8Array(Ja*Ja*4),Ja,Ja);l.wrapS=l.wrapT=Yt,l.magFilter=l.minFilter=qt,l.generateMipmaps=!1,l.needsUpdate=!0,e.packedSnow={value:l};let u=new Uint8Array(gf),h=new Fn(u,vi,vi),f=new tt,m=1/0,g=1/0,v=!0,d=[],p=[],_=[],T=0;function x(F,Y){let B=Kr(F,Y),D=a.get(B);if(!D){if(a.size>=1730){let q=a.keys().next().value;a.delete(q)}D={key:B,x:F,z:Y,pixels:new Uint8Array(gf),dirty:!0},a.set(B,D),v=!0}return D.dirty||(a.delete(B),a.set(B,D),D.dirty=!0),D}function C(F,Y,B=0){let D=Math.floor(F*.25),q=Math.floor(Y*.25),re=a.get(Kr(D,q));if(!re)return 0;let me=Math.floor(F*Yr)&127,te=Math.floor(Y*Yr)&127;return re.pixels[(te*vi+me)*4+B]/255}function b(F,Y){return C(F,Y,1)*.08-C(F,Y)*.19}function R(F,Y,B,D,q,re,me,te,Me,O){let Ee=Math.min(1,te*6.88),ye=0,ve=F*Yr-.5,fe=Y*Yr-.5,Se=Math.floor(ve),he=Math.floor(fe),P=.112+.012*re+.021*me,w=1/0,K,$=q*255/.19;for(let ce=he-8;ce<=he+8;ce++){let oe=(ce-fe)/Yr;for(let Ie=Se-8;Ie<=Se+8;Ie++){let we=(Ie-ve)/Yr,Te=D*we-B*oe;if(Math.abs(Te)>.127)continue;let We=B*we+D*oe,Ae=Math.abs(We);if(Ae>P+.119)continue;let Le=Kr(Ie>>7,ce>>7);Le!==w&&(w=Le,K=x(Ie>>7,ce>>7).pixels);let ke=((Ie&127)+vi*(ce&127))*4,He=((Ie*1597334677^ce*3812015801)>>>23)/512,Fe=(((Ie>>1)*374761393^(ce>>1)*668265263)>>>23)/512,nt=P+.017*(Fe-.47)+.008*He,je=Hn((.123-Math.abs(Te))*14.87),st=je*Hn((nt-Ae)*26.4),ne=K[ke];if(st>.001){let pe=(Me+Te-.84*Ae+.022*Math.sign(We))*7.93,ge=1-Hn((Math.abs(pe-Math.round(pe))-.061)/.205),ze=(1-Hn(Math.abs(Ae-.052)*53))*.76,Ne=Math.max(ze*.91,ge)*(.95-.82*me),it=st*(.88+.083*re+.054*He)*(.98-.156*Ne),gt=$*it,Qe=Math.max(ne,Math.max(gt*.34,ne+(gt-ne)*.609*Ee)),_e=Math.max(0,Math.round(Qe)-ne);_e>0&&(K[ke]=Qe+.5,K[ke+1]*=1-.95*st,K[ke+2]=Mt(st*(.05+.94*Ne)+.03*He)*255,K[ke+3]=Math.max(K[ke+3],Math.min(255,Math.round(251*Qe/$))),ye+=_e)}let Re=Ae-nt-.009-.047*He-.018*Fe;if(Math.abs(Re)<.106&&st<.5){let ge=(1-Hn(Math.abs(Re)*10.43))*je*(.21+.69*He+.22*Fe)*(.56+.42*me+.26*re),ze=Math.min(250,q*(O?992:1430)*ge);K[ke+1]=Math.max(K[ke+1],ze*(1-Hn(ne/$*1.52)))}}}return ye/255}let N=NaN,A=NaN,E=0;function U(F,Y,B=0){let D=a.get(Kr(Math.floor(F*.25),Math.floor(Y*.25)));return D?.bank?D.bank[2*((Math.floor(F*8)&31)+32*(Math.floor(Y*8)&31))+B]/255:0}function z(F,Y){if(!t)return 0;let B=t.read(F,Y);if(B>85)return 0;let D=Hn((88-B)/74);return B<77&&t.surface(F,Y)==="packed"?0:D*(.84+.16*Math.cos(.89*F+1.23*Y))}function L(F,Y){return z(F,Y)*(1-U(F,Y))+.36*U(F,Y,1)}function G(F,Y){let B=Math.cos(F.yaw),D=Math.sin(F.yaw),q=F.speed>=0?1:-1,re=F.lateral>0?1:-1,me=Math.hypot(F.speed,F.lateral),te=0,Me=0,O=0;for(let[he,P]of F.wheels.entries()){let w=z(P.x,P.z),K=P.fwd*q>0,$=P.side*re>0,ce=K?q*2.39:P.fwd,oe=$?re*1.04:P.side,Ie=K?L(F.x+B*P.side+D*ce,F.z+D*P.side-B*ce):0,we=$?L(F.x+B*oe+D*P.fwd,F.z+D*oe-B*P.fwd):0,Te=Math.min(1,(Ie*Math.abs(F.speed)+we*Math.abs(F.lateral))/Math.max(.5,me));P.bank+=(w*.24+Te*.76-P.bank)*Math.min(1,Y*14),P.plume=Math.max(P.plume*Math.exp(-Y*9),Te*Math.min(1,me*.32)),Me+=P.bank*.25,O+=w*.25,te+=Te}F.bankDrag+=(Math.min(1,O*.21+Me*.28+te*.374)-F.bankDrag)*Math.min(1,Y*10),F.bankLoad=O;let Ee=Math.hypot(F.x-N,F.z-A);if(!(Ee<1.6)){N=F.x,A=F.z,E=F.yaw;return}if(Ee+2*Math.abs(F.yaw-E)<.095||(N=F.x,A=F.z,E=F.yaw,O<.001&&te<.001))return;let ye=Math.ceil((1.45*Math.abs(B)+2.42*Math.abs(D))*8),ve=Math.ceil((1.45*Math.abs(D)+2.42*Math.abs(B))*8),fe=Math.floor(F.x*8),Se=Math.floor(F.z*8);for(let he=Se-ve;he<=Se+ve;he++)for(let P=fe-ye;P<=fe+ye;P++){let w=(P+.5)*.125,K=(he+.5)*.125,$=w-F.x,ce=K-F.z,oe=Math.abs(B*$+D*ce),Ie=Math.abs(D*$-B*ce);if(oe>1.41||Ie>2.42)continue;let we=z(w,K);if(!we)continue;let Te=((P*374761393^he*668265263)>>>23)/512,We=oe-.91+.057*(Te-.5),Ae=Math.max(We,Ie-2.19)+.2*Hn((oe-.65)*4)*Hn((Ie-1.89)*3),Le=Hn((.149-Ae)*4.67),ke=(1-Hn(Math.abs(Ae-.222)*4.1))*we;if(Le+ke<.003)continue;let He=x(P>>5,he>>5),Fe=He.bank??=new Uint8Array(2048),nt=((P&31)+(he&31)*32)*2;Fe[nt]=Math.max(Fe[nt],Math.round(Le*(241+Te*14))),Fe[nt+1]=Math.max(Fe[nt+1],ke*(86+149*Te)*Math.min(1,.15+.76*te))*(1-Le)}}function ie(F,Y){G(F,Y);for(let B=0;B<4;B++){let D=F.wheels[B],q=d[B]??={x:D.x,z:D.z,dir:F.yaw,phase:0},re=F.yaw+(B<2?F.steer:0),me=D.x-q.x,te=D.z-q.z,Me=Math.sqrt(me*me+te*te),O=vf[D.surface]||0,Ee=Math.cos(re),ye=Math.sin(re),ve=Math.max(-.17,Math.min(.055,b(D.x,D.z))),fe=F.speed<-.08?-1:1,Se=C(D.x+fe*ye*.124,D.z-fe*Ee*.124,3);if(D.rut=(D.rut||0)+((O?Se:0)-(D.rut||0))*Math.min(1,Y*26),D.bed=(D.bed||0)+((O?ve*.49+.121*z(D.x,D.z):0)-(D.bed||0))*Math.min(1,Y*16),D.spray=(D.spray||0)*Math.exp(-Y*11),!(Me<.019)){if(Me<1.8&&O){let he=Math.ceil(Me/.044),P=Me/he,w=(me*ye-te*Ee)/he,K=Mt(D.load/3690,.37,1.91),$=Mt(D.slip+Math.abs(F.drift)*.57+(D.locked?.5:0)),ce=0;for(let oe=1;oe<=he;oe++)q.phase+=w,ce+=R(q.x+me*oe/he,q.z+te*oe/he,Ee,ye,O,K,$,P,q.phase,D.surface==="slush");T+=ce,D.spray=Math.min(1.6,D.spray+ce*.018+.012*$)}q.x=D.x,q.z=D.z}}}let I=new WeakMap;function V(F,Y,B){for(let D of Y){if(!(D.route||D.free))continue;if((D.x-F.x)**2+(D.z-F.z)**2>2304){I.delete(D);continue}let re=I.get(D);re||I.set(D,re=[]);let me=Math.cos(D.yaw),te=Math.sin(D.yaw);for(let Me=0;Me<4;Me++){let O=Me%2?.756:-.756,Ee=Me<2?1.317:-1.343,ye=D.x+O*me+Ee*te,ve=D.z+O*te-Ee*me,fe=re[Me]??={x:ye,z:ve,phase:0},Se=ye-fe.x,he=ve-fe.z,P=Math.hypot(Se,he);if(P<.032)continue;let w=B(ye,ve),K=vf[w]||0;if(K&&P<1.75){let $=Math.ceil(P/.062),ce=P/$;for(let oe=1;oe<=$;oe++)fe.phase+=(Se*te-he*me)/$,T+=R(fe.x+Se*oe/$,fe.z+he*oe/$,me,te,K,.91,D.free?.49:0,ce,fe.phase,w==="slush")}fe.x=ye,fe.z=ve}}}function S(F,Y){let B=Math.round(Y.x/4)-8,D=Math.round(Y.z/4)-8;if(m!==B||g!==D||v){m=B,g=D,v=!1;for(let q=D;q<D+Ds;q++)for(let re=B;re<B+Ds;re++){let me=(re&15)+16*(q&15),te=a.get(Kr(re,q))||null;c[me]!==te&&(te?(c[me]=te,te.dirty=!0):c[me]=!1)}}for(let q=0;q<c.length;q++){let re=c[q];re===null||re&&!re.dirty||(h.image.data=re?re.pixels:u,f.set((q&15)*vi,(q>>4)*vi),F.copyTextureToTexture(h,l,null,f),o.image.data=re?.bank||n,f.set((q&15)*32,(q>>4)*32),F.copyTextureToTexture(o,s,null,f),re?re.dirty=!1:c[q]=null)}}let y=new yt,J=new Q;function k(F){for(let[Y,B]of[["Road1",300],["Road0",90],["Drift0",600],["Drift1",240],["Drift2",96],["Horizon",680]]){let D=Y==="Horizon"?new yn(20.1,20.1,17,17).rotateX(-Math.PI/2):Jn(Y),q=new Nr(D,F,B);q.frustumCulled=!1,q.instanceMatrix.setUsage(Tn),q.count=0,i.add(q),p.push(q)}}let X=140;function j(F,Y,B=118){X=B+14;let D=Math.ceil((X+16)/20);_.length=0;let q=Math.floor(F.x/20),re=Math.floor(F.z/20);for(let me=re-D;me<=re+D;me++)for(let te=q-D;te<=q+D;te++){if(te<-16||te>=16||me<-19||me>=13)continue;let Me=te*20+10,O=me*20+10,Ee=Math.hypot(Me-F.x,O-F.z);if(!(Ee>X+16)){if(Ee>115){_.push({x:Me,z:O,group:5,s:15});continue}if(Ee>41){_.push({x:Me,z:O,group:Ee<65?1:0,s:15});continue}for(let ye=me*5;ye<me*5+5;ye++)for(let ve=te*5;ve<te*5+5;ve++){let fe=ve*4+2,Se=ye*4+2,he=Math.hypot(fe-F.x,Se-F.z),w=a.has(Kr(ve,ye))&&he<30?he<(Y===2?13:8)&&Y?4:3:2;_.push({x:fe,z:Se,group:w,s:3})}}}}function Z(F,Y,B){F.getWorldDirection(J);let D=F.matrixWorld.elements[12],q=F.matrixWorld.elements[14],re=Math.cos(Math.min(2.62,Math.atan(Math.tan(Math.abs(F.fov)*Math.PI/360)*F.aspect)+Math.abs(Math.asin(Mt(J.y,-1,1)))+.08));for(let me of p)me.count=0;for(let me=0;me<_.length;me++){let te=_[me],Me=te.x-D,O=te.z-q,Ee=Math.sqrt(Me*Me+O*O);if(Ee>te.s*1.9&&Me*J.x+O*J.z<Ee*re-te.s*1.54||Ee>(Y?Math.min(138,X):X)+te.s)continue;let ye=p[te.group];ye.count<ye.instanceMatrix.count&&ye.setMatrixAt(ye.count++,y.makeTranslation(te.x,0,te.z))}for(let me of p)me.visible=me.count>0,me.visible&&(me.instanceMatrix.clearUpdateRanges(),me.instanceMatrix.addUpdateRange(0,16*me.count),me.instanceMatrix.needsUpdate=!0)}return{tick:ie,convoy:V,upload:S,terrain:k,gather:j,draw:Z,height:b,depth:C,readBank:U,fresh:L,shoulder:z,stats:()=>[a.size,T,p.map(F=>F.count)]}}function yf(i,e,t,n,r){let s=[],o=[],a=new xn({vertexColors:!0,side:Vt,color:4409942});function c(u,h,f,m){let g=new ct(Jn(u),a);return g.position.set(h,0,f),g.rotation.y=-m,g.userData.fixture=!0,i.add(g),o.push(g),g}function l(u,h,f,m,g){let v=Xr(512,234),d=v.getContext("2d");d.fillStyle="#184387",d.fillRect(0,0,512,234),d.lineWidth=7,d.strokeStyle="#dfebed",d.strokeRect(8,8,496,218),d.fillStyle="#f6f4ea",d.textAlign="left",d.textBaseline="middle";for(let[T,x]of[m,g].entries())d.font="bold 68px Arial",d.fillText(x[0],35,56+T*110),d.font="bold 49px Arial",d.fillText(x.slice(1),118,64+T*108,358);d.lineWidth=3,d.beginPath(),d.moveTo(15,116),d.lineTo(496,116),d.stroke();let p=new on(v);p.colorSpace=qn,p.anisotropy=4;let _=new ct(new yn(3.15,1.44),new xn({map:p}));_.rotation.y=-f,_.position.set(u-Math.sin(f)*.159,2.69,h+Math.cos(f)*.159),i.add(_),c("Wayfinding",u,h,f),t(u,h,.091,"pole"),s.push(_)}l(7.85,61,0,"\u2191\u041E\u0411\u042A\u0415\u0417\u0414\u041D\u0410\u042F","\u2192\u041F\u0410\u0420\u041A\u041E\u0412\u041A\u0410"),l(7.64,-33,0,"\u2191\u041B\u0415\u0421","\u2192\u0421\u0415\u0412\u0415\u0420\u041D\u042B\u0419"),l(16.7,56,Math.PI/2,"\u2191\u0421\u0415\u0412\u0415\u0420\u041D\u042B\u0419","\u2190\u041F\u0410\u0420\u041A\u041E\u0412\u041A\u0410"),l(-17,155,1.08,"\u2191\u0416\u0418\u041B\u041E\u0419 \u0420\u0410\u0419\u041E\u041D","\u2190\u0413\u0410\u0420\u0410\u0416\u0418");for(let u=229;u<1206;u+=21)for(let h of[-1,1]){let{x:f,z:m,yaw:g}=n.bypass.at(u,6.36*h);n.read(f,m)>78||c("Marker",f,m,g)}return(u,h)=>{for(let f of o)f.visible=(f.position.x-u.x)**2+(f.position.z-u.z)**2<(h.day?160:99)**2;a.color.setScalar((h.day?.873:h.light?.34:.15)*(h.brightness??1));for(let f of s){let m=f.position.x-u.x,g=f.position.z-u.z,v=Math.hypot(m,g);f.visible=v<(h.day?160:88);let d=(m*Math.sin(u.yaw)-g*Math.cos(u.yaw))/v;f.material.color.setScalar((h.day?.89:.211+.633*(h.light?1:0)*Zn.smoothstep(d,.74,.98))*(h.brightness??1)),f.material.transparent=!0,f.material.opacity=1-Zn.smoothstep(v,h.day?102:57,h.day?160:88)}}}var _f=globalThis.__data.town;var Mf=globalThis.__data.images;var bf=globalThis.__data.labels,wf=globalThis.__data.plates;var Sf=globalThis.__data.skins,Tf=globalThis.__data.rooms;var Af=globalThis.__data.reflections;var nr=[...Mf,bf,Tf,wf,Af].map(i=>{let e=new Image,t=new Ht(e);return t.wrapS=t.wrapT=Yt,t.anisotropy=4,e.onload=()=>{t.needsUpdate=!0},e.src=i,t});async function ja(){await Promise.all(nr.map(i=>i.image.decode()))}var Ef=()=>({townRock:{value:nr[0]},townBump:{value:nr[1]},townLabels:{value:nr[2]},roomsMap:{value:nr[3]},plateMap:{value:nr[4]},probeMap:{value:nr[5]},probeActive:{value:1}}),Cf=`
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
`,Rf=`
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
`;async function Uv(){let i=atob(_f),e=new Uint8Array(i.length);for(let o=0;o<e.length;o++)e[o]=i.charCodeAt(o);let t=zu(e).slice().buffer,n={},r=new TextDecoder,s=0;for(;s<t.byteLength;){let o=r.decode(new Uint8Array(t,s,16)).split("\0")[0],[a,c]=new Uint32Array(t,s+16,2);s+=24;let l=new Float32Array(t,s,a*9);s+=l.byteLength;let u=new(a<65536?Uint16Array:Uint32Array)(t,s,c);if(s+=u.byteLength,o.startsWith("Auto")){let g=16*(1+Number(o.slice(4,6)));for(let v=8;v<l.length;v+=9)l[v]+=g}let h=new Int8Array(t,s,a*3);s+=h.byteLength,s=s+3&-4;let f=new Et,m=new Ea(l,9);for(let[g,v,d]of[["position",3,0],["tint",3,3],["uv",2,6],["mode",1,8]])f.setAttribute(g,new Ca(m,v,d));f.setAttribute("normal",new ht(h,3,!0)),f.setIndex(new ht(u,1)),f.computeBoundingSphere(),f.computeBoundingBox(),f.name=o,n[o]=f,o.endsWith("Far")&&(n[o.slice(0,-3)]??=f),o.startsWith("FlatFar")&&(n[o.replace("Far","")]??=f)}return n}async function If(i,e,t,n){let[r]=await Promise.all([Uv(),ja()]),s=[],o=[];function a(){return new _t({uniforms:{...t.uniforms,lodCoverage:{value:1}},side:t.side,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})}function c(I,V,S,y){let{mesh:J,near:k,far:X,wheels:j}=I;if(!X||X===k){if(j)for(let F of j)F.visible=!1;return}let Z=1-Zn.smoothstep(V,S,S+y);if(Z<=0||Z>=1){if(I.ghost&&(I.ghost.visible=!1),J.geometry=Z===1?k:X,J.material=t,j)for(let F of j)F.visible=Z===1,F.material=t;return}if(I.ghost||(I.ghost=new ct(X,a()),I.ghost.name=J.name+" \xB7 distance",I.ghost.layers.mask=J.layers.mask,I.blendMat=a(),J.add(I.ghost)),J.geometry=k,J.material=I.blendMat,I.blendMat.uniforms.lodCoverage.value=Z,I.ghost.visible=!0,I.ghost.material.uniforms.lodCoverage.value=-Z,j)for(let F of j)F.visible=!0,F.material=I.blendMat}function l(I,V,S,y=0,J=1,k=null){let X=new ct(r[I],t);X.scale.x=J,X.position.set(V,0,S),X.rotation.y=-y,X.updateMatrix(),X.matrixAutoUpdate=!1,X.name=I,i.add(X),s.push([I,V,S,y,J]);let j=r[I].boundingSphere.radius;return o.push({mesh:X,radius:j,near:r[I],far:k&&r[k],x:V,z:S,lod:I.startsWith("Flat")?48:39}),X}let u=new Map,h=[],f=[],m=[],g=(I,V,S=12)=>Math.floor(I/S)*1e4+Math.floor(V/S),v=(I,V)=>{let S=u.get(g(I,V))||[];for(let y of m)(y.x-I)**2+(y.z-V)**2<75&&(S=S.concat(y.parts));return S};function d(I,V,S,y="wall"){let J={x:I,z:V,r:S,kind:y};for(let k=-1;k<=1;k++)for(let X=-1;X<=1;X++){let j=g(I+k*12,V+X*12);u.has(j)||u.set(j,[]),u.get(j).push(J)}return J}function p(I,V,S,y=1,J=1){h.push({x:I,y:V,z:S,k:y,d:0}),n(I,V,S,y,J)}let _=[],T=[];function x(I,V,S,y=0){let J=Math.cos(y),k=Math.sin(y),X=(B,D,q)=>[I+B*J-k*q,D,V+B*k+J*q],j=S*.5,Z=~~(ot()*4),F=Math.round(S/12),Y=S/F;for(let B=0;B<F;B++){let D=Z%2?F-B-1:B,[q,,re]=X(-j+(B+.5)*Y,0,0);l("Flat"+D,q,re,y,Y/12,"FlatFar"+D)}_.push([I,V,J,k,j+1,7]);for(let B of[-1,1]){let[D,,q]=X(j*B,0,0);l("Gable",D,q,y);for(let re=0;re<F;re++){let me=B===1||re<4&&ot()<.4,[te,Me,O]=X(-j+(re+.5)*Y,2.546,B*6.88);T.push({x:te,z:O,ax:-k*B,az:J*B}),e.clearWalk(te,O,-k*B,J*B,Y*.5),me?p(te,Me,O,.39,.23):h.push({x:te,y:Me,z:O,k:.22,d:0})}if(B<0)for(let re=F;re<4;re++)ot();for(let re=0;re<32;re++)ot();for(let re=-j;re<j;re+=1.6){let[me,,te]=X(re,0,5.65*B);d(me,te,.88)}for(let re=-6;re<=6;re+=1.6){let[me,,te]=X((j-.37)*B,0,re);d(me,te,.79)}}e.ao(I,V,S*.655,8.85,.82,y)}function C(I,V,S){for(let y=0;y<S;y++){let J=I+y*3.45;l("Garage"+y,J,V,0,1,"GarageFar"+y);for(let k of[-1.7,0,1.7])d(J,V+k,1.48);e.ao(J,V,3.13,4.88,.69)}_.push([I+1.7*(S-1),V,1,0,S*1.72,3])}x(-17,91,57,Math.PI/2),x(24,92,54,Math.PI/2),x(-36,33,44),x(51,61.9,36),x(-51,93,48,Math.PI/2),x(-58,157,42),x(47,96,49,Math.PI/2),x(124,108,51),x(110,25,39),x(157,61,45,Math.PI/2),x(103,-34,51),x(145,-49,45,Math.PI/2),x(35,-22,42),x(32,-44,42),x(-35,-19,45,Math.PI/2),x(-93,-27,54,Math.PI/2),x(-92,25,39),x(-35,-65,36),x(74,-123,66),x(199,42,59,Math.PI/2),C(-54,63,8),C(97,63,13),C(-49,10,10),C(11,123,6);function b(I,V,S,y=!1){let J=Math.cos(S),k=Math.sin(S);l(y?"Mercury":"Sodium",I,V,S,1,y?"MercuryFar":"SodiumFar"),p(I+1.95*J,6.955,V+1.95*k,y?-.86:1),d(I,V,.145,"pole"),e.ao(I,V,1.55)}b(5.25,85,Math.PI),b(-5.37,65,0,!0),b(7.47,39,Math.PI),b(-7.68,15,0),b(7.7,-15,Math.PI,!0),b(-7.53,-45,0),b(-6.8,108.8,0);for(let[I,{at:V,len:S,w:y}]of e.paths.entries())for(let J=17;J<S-7;J+=I===0?41:I===1?30:35){let k=ot()>.68?-1:1,{x:X,z:j,yaw:Z}=V(J,k*(y/2+.75));Math.abs(X)<10&&j<126&&j>-65||I===1&&X<8&&j<132||e.read(X,j)>77||b(X,j,Z+(k>0?Math.PI:0),ot()<.27)}for(let[I,V,S,y]of[[-6.8,108.8,-5.37,65],[5.25,85,7.47,39],[-5.37,65,-7.68,15]])l("Catenary",I,V,Math.atan2(y-V,S-I),Math.hypot(S-I,y-V)/20);l("Bridge",0,-5);for(let I of[-23,-9,9,23])for(let V of[-4,2.4])d(I,V-5,.94),e.ao(I,V-5,3),Math.abs(I)<10&&p(I*.72,5.4,V-5,.4,.42);function R(I,V,S,y=!0){for(let k of T){let X=I-k.x,j=V-k.z,Z=k.az,F=-k.ax;if(X*X+j*j>35)continue;let Y=X*k.ax+j*k.az,B=X*Z+j*F;if(Y>-.31&&Y<4.61&&Math.abs(B)<1.41){let D=(B<0?-1:1)*(1.94-Math.abs(B));I+=Z*D,V+=F*D}}f.push({x:I,z:V,h:S,evergreen:y});let J=S*(y?.344:.473);ot(),ot(),d(I,V,S*.018,"tree"),e.ao(I,V,J*.89,J*.9,.73)}for(let I of[[8.7,79,11],[-7.5,69,10.5],[-10,59,13],[12.4,68,12],[10,100,14],[-8.23,94.19,12],[15,61,12],[-8,106,11]])R(...I,ot()<.55);for(let I=0;I<11030;I++){let V=ot()*630-315,S=ot()*606-360,y=V>-145&&V<206&&S>-118&&S<163;y&&ot()<.62||e.read(V,S)>5||V>-12&&V<17&&S>61&&S<116||_.some(([J,k,X,j,Z,F])=>Math.abs((V-J)*X+(S-k)*j)<Z+1&&Math.abs((S-k)*X-(V-J)*j)<F+1)||v(V,S).some(J=>(V-J.x)**2+(S-J.z)**2<6)||R(V,S,(y?5:7)+ot()*10,ot()>(y?.48:.07))}let N=51526,A=()=>(N=N*16807%2147483647)/2147483647;function E(I,V,S,y){e.read(I,V)>48||T.some(J=>Math.abs((I-J.x)*J.az-(V-J.z)*J.ax)<1.44&&Math.hypot(I-J.x,V-J.z)<4.84)||_.some(([J,k,X,j,Z,F])=>Math.abs((I-J)*X+(V-k)*j)<Z&&Math.abs((V-k)*X-(I-J)*j)<F-.38)||v(I,V).some(J=>(I-J.x)**2+(V-J.z)**2<(J.r+.51)**2)||(f.push({x:I,z:V,h:S,shrub:!0,variant:y}),e.ao(I,V,S*1.18,S,.37))}for(let{at:I,w:V,len:S}of e.paths)for(let y=2.2;y<S;y+=6.7+A()*21.3){let J=A()>.5?-1:1,k=1+Math.floor(A()*4.3);for(let X=0;X<k;X++){let j=y+X*(1.14+.58*A()),Z=I(j,J*(V*.5+1.13+2.22*A()));E(Z.x,Z.z,.68+.61*A(),+(A()<.33))}}for(let[I,V,S,y]of[[-7.03,86,1,0],[-7.38,87.8,.96,1],[-8.35,104,.88,0],[7.41,82,1.13,1],[8.09,88.74,1.08,0],[8.41,90.19,1.2,1],[7.62,95.6,.89,0],[10.9,95.1,1.06,1],[-7.31,73.5,.84,1],[7.36,69.56,.91,0],[-7.32,98.82,.98,1]])E(I,V,S,y);function U(I,V,S,y,J=0,k=0){let X=!!y,j="Auto"+String(m.length).padStart(2,"0"),Z=new ct(r[j],t);Z.name=j;let F=[];for(let D of[-1,1])for(let q of[-1.317,1.343]){let re=new ct(r["Wheel"+m.length%3],t);re.name=j+" \u2022 "+(D<0?"L":"R")+(q<0?"F":"R"),re.position.set(D*.756,.311,q),re.scale.x=D,Z.add(re),F.push(re)}ot(),X||e.ao(I,V,1.55,3.19,.67,S);let Y={x:I,z:V,yaw:S,route:y,d:J,speed:k,mesh:Z,wheels:F,near:r[j],far:r[j+"Far"],parts:[],vx:0,vz:0,damage:0,free:!1};i.add(Z);function B(D,q,re,me){let te=Math.cos(Y.yaw),Me=Math.sin(Y.yaw),O=Math.max(.001,Math.hypot(D,q)),Ee=(D*te+q*Me)/O,ye=(-D*Me+q*te)/O;if(Y.free=!0,Y.vx+=D,Y.vz+=q,Y.spin=Mt((Y.spin||0)+Ee*O*me*.28,-4,4),re<.018)return;let ve=Math.min(.14*re+1.19*re*re,1-Y.damage);if(Y.damage+=ve,ve<=0)return;Z.geometry=Y.near;let{position:fe,tint:Se}=Y.near.attributes;for(let he=0;he<fe.count;he++){let P=fe.getX(he),w=fe.getZ(he),K=fe.getY(he),$=(P+.9*Ee)**2+(w+me+.9*ye)**2+1.4*(K-.6)**2,ce=ve*Math.exp(-$*1.2);ce<.001||(fe.setXYZ(he,P+.55*Ee*ce,K+.075*ce*Math.sin(11*w+7*P),w+.55*ye*ce),Se.setXYZ(he,Se.getX(he)*(1-.45*ce),Se.getY(he)*(1-.45*ce),Se.getZ(he)*(1-.45*ce)))}fe.needsUpdate=!0}for(let D of[-1.27,0,1.27])Y.parts.push({x:I,z:V,r:.9,kind:"car",offset:D,hit:(q,re,me)=>B(q,re,me,D)});if(m.push(Y),X)for(let D of[-1,1])n(.6*D,.67,-2.38,1,.42,Z);z(Y,0),s.push([j,Y.x,Y.z,Y.yaw,1])}function z(I,V){I.free?(I.x+=I.vx*V,I.z+=I.vz*V,I.yaw+=I.spin*V,I.vx*=Math.exp(-1.43*V),I.vz*=Math.exp(-1.43*V),I.spin*=Math.exp(-1.8*V)):I.route&&(I.d+=V*I.speed,Object.assign(I,I.route.at(I.d,I.speed<0?-2.72:2.35)),I.speed<0&&(I.yaw+=Math.PI),I.vx=Math.abs(I.speed)*Math.sin(I.yaw),I.vz=-Math.abs(I.speed)*Math.cos(I.yaw));let S=I.vx*Math.sin(I.yaw)-I.vz*Math.cos(I.yaw);for(let y of I.wheels)y.rotation.x-=S*V/.323;I.mesh.position.set(I.x,0,I.z),I.mesh.rotation.y=-I.yaw;for(let y of I.parts)Object.assign(y,{x:I.x+Math.sin(I.yaw)*y.offset,z:I.z-Math.cos(I.yaw)*y.offset,vx:I.vx,vz:I.vz})}for(let[I,V,S]of[[-5.4,80,0],[5.58,72,3.19],[-5.2,97,3.09],[5.44,109,0],[-5.4,119,.18],[-28,43,1.57],[-35,43,1.6],[90,57,1.5],[139,53,-1.6],[68,-97,0],[-118,10,3.14],[68,134,-1.5],[98,82,0]])U(I,V,S);U(0,0,0,e.ring,143,-9.1),U(0,0,0,e.ring,280,7.4),U(0,0,0,e.bypass,470,10.7);let L=yf(i,null,d,e);function G(I){for(let V of m)(V.free||V.route)&&z(V,I)}function ie(I,V,S){L(I,V);for(let F of o){let Y=(F.x-I.x)**2+(F.z-I.z)**2,B=F.mesh;B.visible=Y<(S.drawRange.value+14+F.radius)**2,B.visible&&F.far&&c(F,Math.sqrt(Y),F.lod*[.92,1.13,1.44][V.quality],V.day?24:16)}let y=1e8,J=null;for(let F of m){let Y=(F.x-I.x)**2+(F.z-I.z)**2;F.mesh.visible=Y<(S.drawRange.value+17)**2,F.mesh.visible&&c(F,F.damage>.001?0:Math.sqrt(Y),[31,44,55][V.quality],18),F.route&&Y<y&&(y=Y,J=F)}let k=0;for(let F of T)if(!((F.x-I.x)**2+(F.z-I.z)**2>169)&&(S.approaches.value[k++].set(F.x,F.z,F.ax,F.az),k===4))break;for(;k<4;)S.approaches.value[k++].set(999,999,1,0);m.slice().sort((F,Y)=>(F.x-I.x)**2+(F.z-I.z)**2-(Y.x-I.x)**2-(Y.z-I.z)**2).slice(0,6).forEach((F,Y)=>S.contactCars.value[Y].set(F.x,F.z,Math.cos(F.yaw),Math.sin(F.yaw))),J&&S.rush.value.set(J.x,J.z,Math.sin(J.yaw),-Math.cos(J.yaw)),V.city=I.x>-145&&I.x<206&&I.z>-118&&I.z<163,V.traffic=Mt(1-Math.sqrt(y)/48),J&&V.traffic>.08?V.passSide=Mt(((J.x-I.x)*Math.cos(I.yaw)+(J.z-I.z)*Math.sin(I.yaw))/Math.max(3,Math.sqrt(y)),-.95,.95):V.passSide=void 0;for(let F of h)F.d=((F.x-I.x)**2+(F.z-I.z)**2)*(Math.abs(F.k)<.4?3.3:1);h.sort((F,Y)=>F.d-Y.d);let j=Math.max(1,Math.min(7396,h[12].d)),Z=0;for(let F=0;F<12;F++){let Y=h[F],B=Mt((j-Y.d)/(.54*j)),D=V.day?0:Y.k*B*B*(3-2*B);if(S.lamps.value[F].set(Y.x,Y.y,Y.z,D),F<8){let re=me=>{let te=Mt((h[me].d-Y.d)/Math.max(5,.32*h[me].d));return te*te*(3-2*te)};S.ranks.value[F].set(re(3),re(6),re(8))}let q=Mt(1-Math.sqrt(Y.d)/14)**1.55*Math.abs(D);q>Z&&(Z=q,V.cold=Y.k<0,V.lampX=(Y.x-I.x)*Math.cos(I.yaw)+(Y.z-I.z)*Math.sin(I.yaw),V.lampZ=(Y.z-I.z)*Math.cos(I.yaw)-(Y.x-I.x)*Math.sin(I.yaw))}V.lamp=Z}return{nearby:v,tick:G,update:ie,lamps:h,traffic:m,allTrees:f,instances:s}}var Pf=globalThis.__data.bark;var Df=globalThis.__data.branch;var Lf=globalThis.__data.scan;function Uf(){let i=Xr(2048),e=i.getContext("2d");function t(s,o,a,c,l){e.fillStyle=l,e.fillRect(s,o,a,c)}function n(s,o,a,c,l,u){e.strokeStyle=u,e.lineWidth=l,e.beginPath(),e.moveTo(s,o),e.lineTo(a,c),e.stroke()}for(let s=0;s<4;s++){e.save(),e.translate(0,s*384),t(0,0,2048,384,["#706b60","#696762","#6d655d","#7a7771"][s]);for(let o=0;o<5;o++)for(let a=0;a<25;a++){let c=a*82,l=10+o*71;t(c,l,81,70,"rgba(20,20,24,"+ot()*.22+")"),t(c,l,81,1,"#948777"),t(c,l+1,1,69,"#3a3936");let u=a%6===3;u&&(t(c+20,l,41,71,"#484947"),l+=22);let h=u?29:ot()<.7?39:52,f=c+(82-h)*.5,m=l+12,g=ot()<(u?.69:.193),v=.55+ot()*.45;t(f-4,m-3,h+8,45,"#292823"),t(f,m,h,39,"#89857d");let d=g?u?"#ffb147":["#ffd18d","#ffe3ad","#ff9a47","#fcbe71","#cfdde4"][Math.floor(ot()*5)]:["#151923","#222733","#2c333c","#161824"][Math.floor(ot()*4)];if(t(f+2,m+2,h-4,35,d),g){let p=e.createRadialGradient(f+h/2,m+14,0,f+h/2,m+14,63);p.addColorStop(0,"#ffca723b"),p.addColorStop(.44,"#ffab412b"),p.addColorStop(1,"#ff8a2200"),t(f-36,m-36,h+72,104,p),t(f+2,m+2,h-4,35,"rgba(70,30,0,"+(1-v)+")")}for(let p=0;p<7;p++)t(f+2+ot()*(h-5),m+2,1+ot()*4,35,"rgba(25,23,21,"+ot()*.22+")");if(t(f+2,m+2,h-4,ot()*9,"#18171c60"),t(f+2,m+30+ot()*3,ot()*(h-4),5,"#1b161591"),t(f+h*.6,m,2,39,"#554f45"),t(f+2,m+9,h*.6,1.8,"#504b45"),t(f-5,m+40,h+10,4,"#b9b5ab"),a%6===1||a%6===5){t(c+4,l+3,76,65,"#141621b0"),t(c+4,l+41,76,23,["#675448","#51595b","#716f6a"][Math.floor(ot()*3)]);for(let p=0;p<6;p++)t(c+4+p*14.8,l+4,2,38,"#988e7d");t(c+3,l+2,78,4,"#b8b6b3"),t(c+4,l+40,76,2,"#cecec3")}}t(0,361,2048,23,"#454342");for(let o=0;o<2048;o+=9)t(o,0,2,384,"#100c0808");t(0,0,2048,8,"#bebdb6"),e.restore()}for(let s=0;s<6;s++){if(e.save(),e.translate(s*340+170,2045),e.lineCap="round",s<4){n(0,0,0,-490,7,"#372e2a");for(let o=0;o<62;o++){let a=o/62,c=-77-a*417,l=(1-a)**.77*150+2;for(let u of[-1,1]){let h=l*(.35+.65*ot()),f=.1+ot()*.55,m=v=>c+h*(v*f+.16*Math.sin(v*3));n(0,c,u*h,m(1),4,"#191e1e");let g=95+Math.floor(ot()*80);for(let v=0;v<45;v++){let d=ot(),p=u*d*h,_=m(d),T=(.3+ot())*(1-d*.6)*(l*.17+6);n(p,_,p+u*T*.66,_+T,T*.5+2,"#1b2423"),n(p,_+2,p+u*T*.54,_-T*.25,3+ot()*5,"#384040"),ot()>.23&&n(p,_-2,p+u*T*.42,_-4-ot()*4,1+ot()*4,"rgb("+g+","+(g+3)+","+(g+7)+")")}}}}else{let o=function(a,c,l,u,h,f){for(let m=0;m<4;m++){let g=a+Math.sin(u)*l*.24,v=c-Math.cos(u)*l*.24;n(a,c,g,v,h,"#443e3c"),h>1.3&&n(a-1,c-1,g-1,v-1,h*.35,"#a69e96"),a=g,c=v,u+=ot()*.39-.195,h*=.94,f>0&&m>0&&o(a,c,l*(.48+ot()*.24),u+(ot()>.5?1:-1)*(.2+ot()*.86),h*.5,f-1)}};n(0,0,0,-109,10,"#423535");for(let a=-2;a<=2;a++)o(0,-92,155+ot()*40,a*.26,6,5)}e.restore()}let r=$a(i);return r.flipY=!1,r.anisotropy=4,r}function Nf(){let i=Xr(512),e=i.getContext("2d"),t=e.createImageData(512,512);for(let r=0;r<t.data.length;r+=4)t.data[r]=ot()*255,t.data[r+1]=ot()*255,t.data[r+2]=ot()*255,t.data[r+3]=255;e.putImageData(t,0,0);let n=$a(i);return n.anisotropy=4,n}async function zf(i){let e={};await Promise.all([ja(),...Object.entries({...Lf,...Pf,branch:Df}).map(async([u,h])=>{let f=new Image;f.src=h,await f.decode();let m=new Ht(f);m.wrapS=m.wrapT=Yt,m.anisotropy=6,m.needsUpdate=!0,e[u]={value:m}})]);let t={drawRange:{value:232},lodCoverage:{value:1},solar:{value:er},dayMode:{value:0},sunMap:{value:0},sunProject:{value:new yt},brightness:{value:1},approaches:{value:Array.from({length:4},()=>new xt)},contactCars:{value:Array.from({length:6},()=>new xt)},ranks:{value:Array.from({length:8},()=>new Q)},...e,...Ef(),wetImage:{value:null},wetProject:{value:new yt},wetActive:{value:0},shadowDepth:{value:null},shadowTransform:{value:new yt},shadowsOn:{value:0},road:{value:i.map},salt:{value:Nf()},book:{value:Uf()},lamps:{value:Array.from({length:12},()=>new xt)},pose:{value:new xt},beam:{value:new xt},tail:{value:new tt},rush:{value:new xt},sky:{value:new Q(.112,.137,.167)},time:{value:0}},n=Ka+`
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
 `+mf+`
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
 `,s=`
 uniform sampler2D packedSnow;
 float compression(vec4 s){return s.g*.08-s.r*.19;}
 float weightAt(vec2 pos){return 1.-smoothstep(21.,28.,distance(pos,pose.xy));}
 `,o=new _t({uniforms:t,defines:{GROUND:1},vertexShader:n+s+`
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
 }`}),a=new _t({uniforms:t,side:Vt,vertexShader:`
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
 `+Cf+`
 void main(){
  transitionMask(lodCoverage);
  vec3 base=col;vec3 emissive=vec3(0.);
  if(kind>.5&&kind<2.5){vec4 t=texture2D(book,tc);if(t.a<.39)discard;base*=t.rgb;if(kind<1.5)emissive=t.rgb*smoothstep(.58,.865,t.r+.11*(t.r-t.b));}
  if(kind>2.5&&kind<3.5)emissive=col;
  vec3 E=normalize(cameraPosition-p);
  vec3 N=normalize(worldNormal);
  if(dot(N,E)<0.)N=-N;
  `+Rf+`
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
 }`}),c=new _t({uniforms:t,side:Vt,vertexShader:`
 attribute float bark;varying float lodWeight;varying vec2 leaf;varying vec3 p,col,N;varying float type;
 attribute vec3 color;
 void main(){
  vec4 m=instanceMatrix*vec4(position,1.);
  lodWeight=instanceMatrix[0].w;m.w=1.;
  p=m.xyz;col=color;type=bark;leaf=uv;
  N=normalize(mat3(instanceMatrix)*normal);
  gl_Position=projectionMatrix*viewMatrix*m;
 }`,fragmentShader:n+r+`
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
 }`}),l=new _t({uniforms:t,side:tn,depthWrite:!1,vertexShader:`varying vec3 d;
 void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:n+`
 varying vec3 d;void main(){
 vec3 ray=normalize(d);
 gl_FragColor=vec4(cameraGrade(night(ray)+mist(ray,176.)),1.);
 }`});return{u:t,ground:o,prop:a,trees:c,sky:l}}function Nv(i,e){let t=new Et,n=[];for(let c=0;c<9800;c++)n.push(ot(),ot(),ot());t.setAttribute("position",new Pt(n,3)),e.pixels={value:820},e.exposureHeight={value:820},e.velocity={value:new Q};let r=new _t({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:`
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
 `}),s=new zr(t,r);s.frustumCulled=!1,s.renderOrder=5,i.add(s);let o=new tt;s.onBeforeRender=c=>{let l=c.getRenderTarget();e.exposureHeight.value=l?l.height:c.getDrawingBufferSize(o).y};let a=df(i,e);return(c,l,u)=>{s.geometry.setDrawRange(0,u.quality==0?3860:9800);let h=Math.cos(l.yaw),f=Math.sin(l.yaw);e.velocity.value.set(l.lateral*h+l.speed*f,0,l.lateral*f-l.speed*h),a(c,l,u)}}async function Ff(){let i=of(),e=new zn,t=hf(),n=await zf(t),r=n.u;await i;let s=new ct(new Pa(274,48,20),n.sky);s.renderOrder=100,e.add(s);let o=xf(e,r,t);o.terrain(n.ground);let a=[],c=new yn(1,1),l={};function u(z,L,G,ie,I,V=e){let S=[ie,I].join(),y=l[S]??=new _t({uniforms:{k:{value:ie},rad:{value:I},dayMode:r.dayMode},transparent:!0,depthWrite:!1,blending:Ar,vertexShader:`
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
    }`}),J=new ct(c,y);J.position.set(z,L,G),J.frustumCulled=!1,J.renderOrder=3,V.add(J),V===e&&a.push(J)}let h=await If(e,t,n.prop,u),f=Nv(e,r),m=lf(e,h.allTrees||[],n.trees),g=new kt(53,2,.38,62),v=new Zt(1024,512,{depthTexture:new Yn(1024,512)}),d=new ws({colorWrite:!1,side:Vt}),p=new _t({uniforms:{branch:r.branch},side:Vt,colorWrite:!1,vertexShader:`attribute float bark;varying vec3 cutout;
  void main(){
   cutout=vec3(uv,bark);
   vec4 localPosition=instanceMatrix*vec4(position,1.);
   gl_Position=projectionMatrix*modelViewMatrix*vec4(localPosition.xyz,1.);
  }`,fragmentShader:`varying vec3 cutout;uniform sampler2D branch;
  void main(){
   if(cutout.z>15.5&&texture2D(branch,cutout.xy).a<.39)discard;
   gl_FragColor=vec4(1.);
  }`});e.traverse(z=>{z.material===n.trees?z.layers.enable(3):(z.material===n.prop||z.userData.fixture)&&z.layers.enable(1)}),g.layers.set(1);let _=pf(e,r,h,m,d,p),T=null;function x(z,L,G,ie){if(_(z,G,ie),r.shadowsOn.value=+(G.light>0&&G.quality>0),!r.shadowsOn.value){T=null;return}let I=T;I&&Math.hypot(I.x-L.x,I.z-L.z)<.008&&Math.abs(I.yaw-L.yaw)<36e-5&&Math.abs(I.pitch-L.pitch)<38e-5&&G.time-I.time<.36&&!h.traffic.some(S=>(S.route||S.free)&&Math.hypot(L.x-S.x,L.z-S.z)<64&&Math.hypot(S.vx,S.vz)>.018)||(T={x:L.x,z:L.z,yaw:L.yaw,pitch:L.pitch,time:G.time},g.position.set(L.x+Math.sin(L.yaw)*1.68,.662,L.z-Math.cos(L.yaw)*1.68),g.rotation.set(-.086+L.pitch,-L.yaw,0,"YXZ"),g.updateMatrixWorld(),m.draw(g,!0,0),e.overrideMaterial=d,r.shadowDepth.value=null,z.setRenderTarget(v),z.clear(),z.render(e,g),g.layers.set(3),e.overrideMaterial=p,z.render(e,g),z.setRenderTarget(null),g.layers.set(1),e.overrideMaterial=null,r.shadowDepth.value=v.depthTexture,r.shadowTransform.value.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse))}function C(z,L,G){r.dayMode.value=G.day?1:0,r.brightness.value=G.brightness??1;let ie=G.day?[176,206,232][G.quality]:118;r.drawRange.value=ie,h.update(L,G,r),m.gather(L,ie);for(let I of a)I.visible=!G.day&&(I.position.x-L.x)**2+(I.position.z-L.z)**2<11e3;o.gather(L,G.quality,ie),s.position.set(L.x,0,L.z),r.time.value=G.time,r.pixels.value=innerHeight,r.pose.value.set(L.x,L.z,Math.cos(L.yaw),Math.sin(L.yaw)),r.beam.value.set(G.light?L.leftLight:0,G.light?L.rightLight:0,G.light===2?1:0,L.pitch),r.tail.value.set(L.brake+(G.light?.14:0),L.gear<0?1:0),f(z,L,G)}let b=new kt,R=new Zt(576,344);e.traverse(z=>{(z.material===n.prop||z.material===n.trees||z.userData.fixture||z.renderOrder===3||z===s)&&z.layers.enable(2)});let N=new Q,A=new Q;function E(z,L,G,ie,I){let V=G.z<-188||G.x>110&&G.z>0,S=Math.abs(G.x)<78&&G.z>-85&&G.z<88,y=G.x>37&&G.x<207&&G.z>-17&&G.z<105;if(ie.quality===0||!(V||S||y)){r.wetActive.value=0;return}b.copy(L,!1),b.layers.set(2),b.position.y=-L.position.y,L.getWorldDirection(N),N.y=-N.y,A.set(0,1,0).applyQuaternion(L.quaternion),A.y*=-1,b.up.copy(A),b.lookAt(N.add(b.position)),b.updateMatrixWorld(),r.wetProject.value.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse),m.draw(b,!0,0),z.setRenderTarget(R),z.clear(),r.wetActive.value=0,r.wetImage.value=null,z.render(e,b),z.setRenderTarget(null),r.wetImage.value=R.texture,r.wetActive.value=1}function U(z,L,G){m.draw(z,L,G),o.draw(z,L,G)}return{scene:e,road:t,town:h,update:C,shadows:x,reflect:E,draw:U,pack:o,u:r}}var Zr=globalThis.__data.cabin;var Ls=globalThis.__data.hands;function Of(i){let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return $n(t)}function Cc(i,e){let t=new Fn(i,e,e,wn);return t.wrapS=t.wrapT=Yt,t.anisotropy=3,t.generateMipmaps=!0,t.minFilter=Un,t.magFilter=qt,t.needsUpdate=!0,t}function kf([i,e]){let t=Of(e),n=new Uint8Array(t.length),r=new Uint8Array(t.length),s=new Uint8Array(t.length);for(let o=0;o<t.length;o+=4){n[o]=n[o+1]=n[o+2]=t[o],s[o]=s[o+1]=s[o+2]=t[o+1];let a=(r[o]=t[o+2])/127.5-1,c=(r[o+1]=t[o+3])/127.5-1;r[o+2]=Math.round(127.5*(1+Math.sqrt(Math.max(0,1-a*a-c*c)))),n[o+3]=r[o+3]=s[o+3]=255}return{map:Cc(n,i),normalMap:Cc(r,i),roughnessMap:Cc(s,i)}}function zv({n:i,data:e,pose:t}){let n=Of(e),r=new DataView(n.buffer,n.byteOffset,n.byteLength),s=0;function o(c,l,u=!1){let h=new Float32Array(i*c);for(let f=0;f<h.length;f++)l===127?h[f]=r.getInt8(s++)/127:(h[f]=(u?r.getUint16(s,!0):r.getInt16(s,!0))/l,s+=2);return new ht(h,c)}let a=new Et;if(a.setAttribute("position",o(3,64e3)),a.setAttribute("normal",o(3,127)),t){a.morphAttributes.position=[],a.morphAttributes.normal=[];for(let c=0;c<t;c++)a.morphAttributes.position.push(o(3,64e3)),a.morphAttributes.normal.push(o(3,127))}return a.setAttribute("uv",o(2,4e3)),a.setAttribute("color",o(3,1023,!0)),a.setIndex(new ht(new Uint16Array(n.buffer.slice(n.byteOffset+s,n.byteOffset+n.length)),1)),a}async function Bf(i,e={value:new Q},t){let n=[new kn({...kf(Ls.maps[0]),vertexColors:!0,roughness:.93,normalScale:new tt(.74,.74)}),new kn({...kf(Ls.maps[1]),vertexColors:!0,roughness:1,normalScale:new tt(.57,.57)}),new kn({vertexColors:!0,roughness:.71}),new kn({vertexColors:!0,roughness:.37,metalness:.67})],r={value:0};n[0].userData.finish=r;for(let c of n){let l=c===n[0],u=c===n[1];c.customProgramCacheKey=()=>l?"leather-hand":u?"weave-sleeve":"glove-trim",c.onBeforeCompile=h=>{if(l||u){h.uniforms.fibre={value:l?t.pores:t.weave},h.uniforms.fabric={value:l?t.hide:t.weave};let f=l?"vec2 pore=texture2D(fibre, vNormalMapUv*.49).rg*2.-vec2(.948,.993);mapN.xy=mapN.xy*normalScale*.73+1.62*pore;":"vec2 pore=texture2D(fibre, vNormalMapUv*.69).rg*2.-1.;mapN.xy=mapN.xy*normalScale*.66+1.12*pore;",m=ut.normal_fragment_maps.replace("mapN.xy *= normalScale;",f);h.fragmentShader=`uniform sampler2D fibre,fabric;
`+h.fragmentShader.replace("#include <normal_fragment_maps>",m),l&&(h.uniforms.finish=r,h.fragmentShader=`uniform float finish;
`+h.fragmentShader.replace("#include <map_fragment>",ut.map_fragment+`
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
        #include <opaque_fragment>`)}}let s=Ls.meshes.map(zv),o=c=>c<=0?0:c>=1?1:c*c*(3-2*c),a=[];for(let c of[-1,1]){let l=new Xt,u=new Xt,h=[];l.scale.x=u.scale.x=c,i.add(l,u),Ls.meshes.forEach(({name:m,mat:g,arm:v,pose:d},p)=>{let _=new ct(s[p],n[g]);_.name=m,_.castShadow=_.receiveShadow=!0,(v?u:l).add(_),d&&h.push(_)});let f=(m,g,v,{release:d=0,shifting:p=0,radio:_=0})=>{let T=c===1?Math.max(p,_):0,x=c===1?o((_-.26)/.57):0,C=Math.max(o(d*1.72)*.812,o(T/.142)*(1-o((T-.55)/.4))*.93),b=Math.sin(Math.PI*Math.min(1,Math.pow(C/.634,.72)));for(let R of h)R.morphTargetInfluences[0]=C*(1-x),R.morphTargetInfluences[1]=x,R.morphTargetInfluences[2]=b*(1-x)};a.push({hand:l,sleeve:u,d:c,offset:0,grip:0,theta:0,update:f})}return a.materials=n,a}var{sin:jn,cos:Qa,PI:Pc,abs:Fi,min:Kt,max:ln}=Math,Rc=Pc/180,eo=(...i)=>new Q(...i);function $r(i,e){let t=document.createElement("canvas");t.width=i,t.height=e;let n=new on(t);return n.colorSpace=sn,n.anisotropy=4,n}function Cn(i,e,t,n,r,s="#ff8236",o="500",a="Arial"){i.fillStyle=s,i.font=o+" "+r+"px "+a,i.textAlign="center",i.textBaseline="middle",i.fillText(e,t,n)}var Dc=["BracketLeft","KeyK","BracketRight","KeyL","Minus","Equal"];function Fv(i){let e=i.image.getContext("2d"),t="Menlo, Courier New, monospace",n=118,r=493,s="",o=0,a="",c=0,l=0;return(u,h)=>{let f=!!u.ym,m=!f&&u.playing,g=String(u.track||""),v=g.match(/^(\d+)\s+/),d=Number.isInteger(u.trackIndex)?u.trackIndex+1:Number(v?.[1]||1),p=f?"--":String(d).padStart(2,"0"),_=f?"\u042F\u041D\u0414\u0415\u041A\u0421 \u041C\u0423\u0417\u042B\u041A\u0410":String(u.trackTitle||g.slice(v?.[0].length||0)||"\u041D\u041E\u0427\u041D\u041E\u0419 \u042D\u0424\u0418\u0420").trim().toUpperCase(),T=f?"AUX":(u.radioFx??.67)>0?"FM":"\u0427\u0418\u0421\u0422\u041E",x=f?"\u042F\u041D\u0414\u0415\u041A\u0421":m?"PLAY":"\u041F\u0410\u0423\u0417\u0410",C=p+" "+_;if(s!==C||u.time<o){o=u.time,s=C,e.font="bold 59px "+t;let L=e.measureText(_).width;l=L<=r*1.17?Kt(59,Math.floor(59*r/ln(1,L))):57,e.font="bold "+l+"px "+t,c=e.measureText(_).width}let b=0,R=85;if(c>r){let L=c-r,G=3.35+(c+R)/94,ie=(u.time-o)%G;b=Math.floor(ln(0,Kt(L,(ie-2.05)*94))+ln(0,(ie-3.35)*94-L))}let N=Math.round(100*u.volume),A=m?Math.floor(u.time*9):0,E=!f&&u.trackDuration>0?Math.round(r*Kt(1,ln(0,u.trackTime/u.trackDuration||0))):0,U=[C,T,x,b,N,h,A,E].join("|");if(a===U)return;a=U,e.fillStyle="#0d0805",e.fillRect(0,0,744,146),e.shadowColor="#ff4c0e",e.shadowBlur=5,e.save(),e.transform(1,0,-.25,1,7,0),Cn(e,"Pioneer",94,28,34,"#f68b4b","900"),e.restore(),Cn(e,T,258,28,32,"#ffb461","bold",t),Cn(e,x,426,28,31,"#ff8640","bold",t),Cn(e,f?"MUSIC":"VOL "+String(N).padStart(2,"0"),632,28,30,h?"#ffd090":"#fb8a40","bold",t),e.shadowBlur=0,e.fillStyle="#693618",e.fillRect(20,49,704,2),e.fillRect(99,64,2,57),e.shadowBlur=6,Cn(e,p,54,93,Kt(58,126/p.length),"#ffa657","bold",t),e.save(),e.beginPath(),e.rect(n,53,r,77),e.clip();let z=c>r?n+c/2-b:n+r/2;Cn(e,_,z,93,l,"#ff9b48","bold",t),c>r&&b>c+R-r&&Cn(e,_,z+c+R,93,l,"#ff9b48","bold",t),e.restore(),e.shadowBlur=0,f||(e.fillStyle="#492510",e.fillRect(n,130,r,3),e.fillStyle="#ed7433",e.fillRect(n,130,E,3));for(let L=0;L<6;L++){let G=h?N*.42-L*7:m?2.5+1.6*jn(A*1.19+L)+2.4*Fi(jn(L*3.5-A*.79)):1;for(let ie=0;ie<7;ie++)e.fillStyle=ie<G?ie>4?"#ffb757":"#f58030":"#37200e",e.fillRect(634+15*L,124-10*ie,12,7)}i.needsUpdate=!0}}var Ic;function Vf(){return Lc()}function Lc(){if(!Ic){let i=new Ts;Ic=Promise.all(Object.entries(Sf).map(async([e,t])=>{let n=await i.loadAsync(t);return n.wrapS=n.wrapT=Yt,n.anisotropy=6,n.repeat.setScalar(e==="wood"||e==="veins"?.29:e==="weave"?.69:.39),n.name="\u0421\u0430\u043B\u043E\u043D \xB7 "+e,[e,n]})).then(Object.fromEntries)}return Ic}function kv(i,e){i.onBeforeCompile=t=>{t.uniforms.portal=e,t.vertexShader=`varying vec3 vInside;
`+t.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vInside=(modelMatrix*vec4(transformed,1.)).xyz;`),t.fragmentShader=`uniform vec3 portal;varying vec3 vInside;
`+t.fragmentShader.replace("#include <opaque_fragment>",`
    float distanceZ=vInside.z-(portal.y+1.8)*.12+vInside.x*portal.x*.071;
    float wash=exp(-distanceZ*distanceZ*39.)*smoothstep(-9.,-6.,portal.y);
    float shadow=1.-smoothstep(-.59,-.185,vInside.y-.15*abs(vInside.x-.31));
    float rim=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),4.);
    outgoingLight+=vec3(.0011,.0013,.0017)*rim;
    outgoingLight*=mix(1.,.861+wash*1.46,portal.z)*(1.-.59*shadow);
    #include <opaque_fragment>`)}}async function Ov(i,e){let t=await Lc(),n={},r=new Ts,s={mileage:$r(456,120),trip:$r(456,78),lcdMat:$r(744,146),clockMat:$r(420,184),readout:$r(640,54)},o=async a=>{let c=await r.loadAsync("data:image/png;base64,"+a);return c.colorSpace=sn,c.anisotropy=4,c};return await Promise.all(Object.entries(Zr.materials).map(async([a,c])=>{let l={color:c.color,opacity:c.alpha,transparent:c.alpha<1||a==="Frost"||a==="Sheen",side:c.side};if(l.transparent&&(l.depthWrite=!1),c.png&&(l.map=await o(c.png)),c.mask&&(l.alphaMap=await o(c.mask),l.alphaTest=.5),a.startsWith("reflection_")&&(l.map=i[a.slice(11)]),s[a]&&(l.map=s[a]),!c.lit){n[a]=new xn({...l,toneMapped:!1});return}l.roughness=c.rough??.5,l.metalness=c.metal??0,l.envMapIntensity=.32;let u={denim:1.55,matte:.62,plastic:.76,leather:1.25,card:.93,saddle:1.15,carpet:2.08,seat:1.62,pad:1.32,rim:1.16,dark:.54}[a],h=a==="denim"||a==="carpet";u&&(l.normalMap=h?t.weave:t.pores,l.normalScale=new tt(u*1.15,u*1.15),h||(l.map=t.hide,l.roughnessMap=t.rough,l.color=new at(c.color).multiply(new at(1.61,1.63,1.81)),l.roughness*=a==="rim"?1.32:a==="leather"?1.34:1.57)),a==="wood"&&(l.map=t.wood,l.normalMap=t.veins,l.color=new at(.108,.047,.022),l.normalScale=new tt(.64,.64),l.roughness=.254,l.envMapIntensity=.58,l.roughnessMap=t.rough),(a==="green"||a==="firEdge"||a==="firInk")&&(l.normalMap=t.weave,l.normalScale=new tt(1.79,1.79),l.emissive=a==="green"?1537:463883,l.envMapIntensity=.15),(a==="Enamel"||a==="ShiftPattern")&&(l.emissiveMap=l.map,l.emissive=2171169),(a==="rim"||a==="chrome"||a==="edge")&&(l.envMapIntensity=.46);let f=new kn(l);if(l.transparent||kv(f,e),u&&!h){let m=f.onBeforeCompile;f.customProgramCacheKey=()=>"grain-pbr",f.onBeforeCompile=g=>{m(g);let v=ut.normal_fragment_maps.replace("mapN.xy *= normalScale;","mapN.xy=(mapN.xy+vec2(.052,.007))*normalScale;");g.fragmentShader=g.fragmentShader.replace("#include <normal_fragment_maps>",v).replace("#include <roughnessmap_fragment>",ut.roughnessmap_fragment.replace("roughnessFactor *= texelRoughness.g;","roughnessFactor *= clamp(.617+(texelRoughness.g-.617)*2.4,.39,.85);")).replace("#include <map_fragment>",ut.map_fragment.replace("diffuseColor *= sampledDiffuseColor;","diffuseColor.rgb *= max(vec3(.22),sampledDiffuseColor.rgb*1.61-vec3(.351,.344,.299));"))}}n[a]=f})),n}function Bv(i,e){let t=atob(Zr.data),n=new Uint8Array(t.length);for(let d=0;d<t.length;d++)n[d]=t.charCodeAt(d);let r=$n(n),s=r.buffer,o=r.byteOffset;function a(d,p){o&1&&o++;let _=new d(s,o,p);return o+=_.byteLength,_}let c={},l=[];function u(d,p,_){new yt().fromArray(_).decompose(d.position,d.quaternion,d.scale),p.add(d)}for(let[d,p]of Object.entries(Zr.nodes)){let _=new Xt;_.name=d,c[d]=_,u(_,c[p.parent]||i,p.m)}for(let[d,p,_,T,x,C,b,R,N,A]of Zr.meshes){let E=new Et,U=a(Uint16Array,_*3),z=new Float32Array(_*3);for(let I=0;I<U.length;I+=3)z[I]=U[I]/65535*R+x,z[I+1]=U[I+1]/65535*N+C,z[I+2]=U[I+2]/65535*A+b;E.setAttribute("position",new ht(z,3)),E.setAttribute("normal",new ht(a(Int8Array,_*3),3,!0));let L=a(Int16Array,_*2),G=new Float32Array(_*2);for(let I=0;I<G.length;I++)G[I]=L[I]/4096;E.setAttribute("uv",new ht(G,2)),E.setIndex(new ht(a(Uint16Array,T),1));let ie=new ct(E,e[p]);ie.material.isMeshStandardMaterial&&!ie.material.transparent&&(ie.castShadow=!0,ie.receiveShadow=!0),ie.name=d+" \u2022 "+p,c[d].add(ie)}for(let d of Zr.targets){let p=d.node==="consoleFace"&&d.code==="KeyK"&&d.size[0]>.1,_=d.node==="consoleFace"&&Dc.includes(d.code)&&d.size[0]<.03,T=p?[.143,.033,.001]:_?[.0233,.0175,.001]:d.size,x=new ct(new Ui(...T),e.black);x.visible=!1,x.userData.code=p?"KeyO":d.code,u(x,c[d.node],d.m),_&&(x.position.z=.021),l.push(x)}let h=new ct(new Ui(.074,.086,.024),e.black);h.userData.code="Digit5",h.position.y=-.102,h.visible=!1,c.branch.add(h),l.push(h);let f=[],m=[],g=c.stalks1.children.filter(d=>d.visible&&d.isMesh);function v(d){f.length=0,d.intersectObjects(l,!1,f);let p=f[0]?.object;if(p===h&&!c.branch.visible)return null;if(p?.parent===c.stalks1){let _=f.find(T=>T.object.parent===c.consoleFace&&(T.object.userData.code==="KeyO"||Dc.includes(T.object.userData.code)));if(_&&(m.length=0,d.intersectObjects(g,!1,m),!m.length||m[0].distance>_.distance))return _.object.userData.code}return p?.userData.code??null}return{nodes:c,pick:v}}async function Hf(i,e){let t={value:new Q},n=await Ov(e,t),{nodes:r,pick:s}=Bv(i,n),{sideGlass:o,branch:a,spd:c,tach:l,temp:u,left:h,right:f,bright:m,controls:g,volume:v,fogKey:d,haz:p,shifter:_,ignition:T,rack:x,wheel:C}=r,{brakeStrip:b,dial:R,rimMat:N,needleMat:A,amber:E,defog:U,hazard:z}=n,L=n.readout.map,G=n.lcdMat.map,ie=n.clockMat.map,I=Fv(G),V=(Qe,_e)=>Array.from({length:_e},(be,$e)=>r[Qe+$e]),S=V("warn",4),y=V("win",4),J=V("stalks",2),k=V("rockers",2),X=V("fans",3),j=V("littleKeys",6),Z=.172,F=$r(256,256),Y=new ct(new Ia(.0218,48),new xn({map:F}));Y.position.set(0,-.005,.0355),C.add(Y);let B=-1;function D(Qe){if(B===Qe)return;B=Qe,Y.visible=!!Qe;let _e=F.image.getContext("2d");if(_e.fillStyle="#14171a",_e.fillRect(0,0,256,256),_e.strokeStyle="#cdd4db",_e.lineWidth=8,Qe===2){_e.beginPath(),_e.arc(128,128,105,0,Math.PI*2),_e.stroke();for(let be=0;be<3;be++){let $e=2*Math.PI*be/3;_e.beginPath(),_e.moveTo(128,128),_e.lineTo(128+104*Math.sin($e),128-104*Math.cos($e)),_e.stroke()}}else Qe===1&&(_e.fillStyle="#741709",_e.fillRect(59,38,138,180),_e.strokeRect(59,38,138,180),_e.beginPath(),_e.moveTo(164,69),_e.lineTo(96,105),_e.lineTo(164,158),_e.lineTo(79,180),_e.stroke());F.needsUpdate=!0}let q=await Bf(x,t,await Lc()),re=ku(n,q.materials,a),me=new Ua(12375807,5782827,.5),te=new Fa(16764036,1),Me=new za(16741428,.007,.57,1.45);te.position.set(-.38,.56,-.45),Me.position.set(.015,-.257,-.589),i.add(me,te,Me),te.castShadow=!0,Object.assign(te.shadow.camera,{near:.075,far:28,left:-1.48,right:1.48,top:1.48,bottom:-1.48}),te.shadow.camera.updateProjectionMatrix(),te.shadow.mapSize.set(1024,1024),te.shadow.bias=-75e-6,te.shadow.normalBias=.00182,te.shadow.radius=2.1;let O=new at(16759158),Ee=new at(12771071),ye=new at(12897249),ve=new at(14992548);te.shadow.autoUpdate=!1;let fe,Se=-10,he=-10,P=-10,w=0,K=0,$=-1,ce=0,oe=1,Ie=1,we=0,Te=0,We=0,Ae=0,Le=0,ke="",He="",Fe=null,nt=0,je=0,st=eo(),ne=eo(),Re=eo(),pe=eo(0,0,1),ge=new Nn,ze=new Nn,Ne=new Sn,it=Qe=>Qe<=0?0:Qe>=1?1:Qe*Qe*(3-2*Qe);function gt(Qe,_e,be,$e){D([0,1,2,1,0,2,2][_e.model]||0),re(be,$e);let Dt=be.time,At=!!(_e.running||_e.starting),wt=At||be.light;Qe=Kt(.066,ln(0,Qe));let Nt=ln(0,Kt(1,be.lamp||0)),rn=be.lampX??-2.7,Ut=be.lampZ??-4.9,cn=be.day||Nt>.004,vn=Fi(_e.speed)<.12&&Fi(_e.yawRate)<.012&&Fi(he-_e.steer)<.001&&Fi(Nt-P)<.02&&we<=0&&be.radioTouch<=0;te.shadow.needsUpdate=cn&&(!vn||Dt-Se>.14||Dt<.15||fe!==be.day),fe=be.day,te.shadow.needsUpdate&&(Se=Dt,he=_e.steer,P=Nt),te.intensity=Nt*(2.482+.75*(1-it((Ut+4.1)*.4))),te.color.lerp(be.cold?Ee:O,Math.min(1,Qe*12)),te.position.lerp(st.set(rn,5.2,Ut),Math.min(1,Qe*21.5)),t.value.set(rn,Ut,Kt(1,Nt*2.18)),me.color.lerpColors(ye,ve,(be.light?.174:0)+.24*Nt*(be.cold?0:1)),b.color.setHex(_e.brake>.07?11869198:1508356);let Rt=(be.brightness??1)**1.88;if(me.intensity=(.778+Nt*.44+(be.light?.06:0))*Rt,me.groundColor.setHex(8218718),te.intensity*=Rt,be.day){let{x:Pe,y:Be,z:Je}=er,lt=jn(_e.yaw),rt=Qa(_e.yaw);te.position.set(rt*Pe+lt*Je,Be,rt*Je-lt*Pe).multiplyScalar(5.2),te.color.setHex(16770758),te.intensity=2.28*Rt,me.color.setHex(15003647),me.groundColor.setHex(12044250),me.intensity=2.85*Rt}Me.intensity=wt?.0098:96e-5,n.green.color.setHex(2446902).multiplyScalar(.47+.56*Nt),n.green.emissive.setHex(266758).multiplyScalar(.52+.65*Nt);let jt=wt?_e.starting?.75:1.14:.46;R.color.setScalar(jt),N.color.setHex(16756325).multiplyScalar(jt),A.color.setHex(16731929).multiplyScalar(jt),A.color.multiplyScalar(1.03+Nt*.13),E.color.setHex(15362343).multiplyScalar(jt),c.rotation.z=-(134+Kt(1,Math.hypot(_e.speed,_e.lateral)*3.6/260)*272)*Rc,l.rotation.z=-(169+Kt(1,_e.rpm/7e3)*202)*Rc;let dn=_e.running?Kt(20,(.75+_e.rpm*19e-5+(_e.engineLoad||0)*_e.rpm*.0059)*100/ln(5,Fi(_e.speed)*3.6)):0;if(ce+=(dn-ce)*(1-Math.exp(-Qe*4.3)),r.economy.rotation.z=(-137+94*ce/20)*Rc,w+=ln(0,(_e.distance||0)-ln(0,K)),K=_e.distance||0,n.mileage.color.setScalar(jt),n.trip.color.setScalar(jt),$!==Math.floor(w/100)){$=Math.floor(w/100);let Pe=(Be,Je,lt)=>{let rt=n[Be].map,bt=rt.image.getContext("2d");bt.fillStyle="#050403",bt.fillRect(0,0,456,120),bt.shadowColor="#ff5604",bt.shadowBlur=6,Cn(bt,Je,228,rt.image.height*.52,lt,"#ff883a","bold","Menlo, monospace"),rt.needsUpdate=!0};Pe("mileage",String(241586+Math.floor(w/1e3)),104),Pe("trip",((894+$)/10%1e3).toFixed(1).padStart(5,"0"),73)}u.rotation.z+=(At?1.55-u.rotation.z:2.49-u.rotation.z)*Qe*.077,h.visible=!!((be.turn===-1||be.turn===2)&&be.blink||_e.starting),f.visible=!!((be.turn===1||be.turn===2)&&be.blink||_e.starting),m.visible=be.light===2||!!_e.starting,S[0].visible=!!_e.starting||_e.damage>.53,S[1].visible=!!_e.starting||_e.hand>.1||_e.damage>.28,S[2].visible=!!_e.starting||!!_e.disabled,S[3].visible=!!_e.starting||_e.damage>.73;let Gt=_e.gear===-1?"R":_e.gear===0?"N":String(_e.gear),et=_e.disabled?"\u0420\u0415\u041C\u041E\u041D\u0422 \u2022 "+(be.repairKey||"M"):_e.damage>.3?"CHECK CONTROL":_e.starting?"CHECK":At?"\u2212 12.5 \xB0C":"",H=Gt+" "+et+" "+be.clock;if(ke!==H){let Pe=L.image.getContext("2d");Pe.fillStyle="#080608",Pe.fillRect(0,0,640,54),Pe.shadowColor="#ff3f18",Pe.shadowBlur=6,Cn(Pe,Gt,47,29,39,"#ff8c3a","bold","Menlo, Courier New, monospace"),Cn(Pe,et,302,29,31,"#ff7334","bold","Menlo, Courier New, monospace"),Cn(Pe,be.clock,550,29,37,"#ff8030","bold","Menlo, Courier New, monospace"),L.needsUpdate=!0,ke=H}if(He!==be.clock){let Pe=ie.image.getContext("2d");Pe.fillStyle="#0a0808",Pe.fillRect(0,0,420,184),Pe.shadowColor="#ff570e",Pe.shadowBlur=7,Cn(Pe,be.clock,210,78,99,"#ff762d","bold","Menlo, Courier New, monospace"),Cn(Pe,"H R   \u2022   M I N",210,149,20,"#e87332"),ie.needsUpdate=!0,He=be.clock}Fe!=null&&Fe!==be.volume&&(nt=1.14),nt=ln(0,nt-Qe),I(be,nt>0&&!be.ym),Fe=be.volume;let M=be.radioTouch||0,W=Dc.indexOf(be.radioKey);M>0&&W>=0&&(oe=W);let se=it(Kt((.38-M)/.055,(M-.22)/.05));for(let Pe=0;Pe<j.length;Pe++){let Be=Pe===oe?se:0;j[Pe].position.z=.018-.0032*Be,n["label_littleKeys"+Pe].color.setScalar(1+Be*.86)}v.rotation.z=2.5-be.volume*5,X[1].rotation.z=2.14-be.heat*1.395,X[0].rotation.z=X[2].rotation.z=.87-be.heat*.69,U.color.setHex(be.defrost?16764007:9322002),d.position.z=be.defrost?.005:.008,z.color.setHex(be.turn===2&&be.blink?16730646:9970713),p.position.z=be.turn===2?.006:.009,k[0].rotation.x=be.light?-.24:.24,k[1].rotation.x=be.light===2?-.25:.25,T.rotation.z=_e.starting?-1.05:_e.running?-.58:0,J[0].rotation.z=Fi(be.turn)===1?-be.turn*.12:0,J[0].rotation.y=be.light===2?-.052:0,J[1].rotation.z=.035*be.wiper+(be.wipe||0)*.045,o.position.y=-.187-be.window*.446;for(let Pe=0;Pe<y.length;Pe++)y[Pe].rotation.x=(Pe%2?be.window:be.window-1)*.17;let ae=ln(1,Math.ceil(120*Qe)),ee=Qe/ae;for(let Pe=0;Pe<ae;Pe++)Ae+=ee*((-9.81*jn(Te)-ln(-14,Kt(14,_e.ax))*Qa(Te))/.126-2.86*Ae),Le+=ee*((-9.81*jn(We)-ln(-14,Kt(14,_e.az))*Qa(We))/.126-3.33*Le),Te=Kt(.9,ln(-.9,Te+ee*Ae)),We=Kt(.79,ln(-.65,We+ee*Le));a.rotation.set(be.studio?0:We,be.studio?-.345:-.295+jn(Dt*1.43)*.052+Te*.43,be.studio?0:Te,"ZXY"),x.position.y=-.288+(_e.starting?42e-5:_e.running?8e-5:0)*jn(Dt*82.4);let Ce=_e.handAngle||0;C.rotation.z=Ce,je=Fi(_e.handRate||0),_e.gear!==Ie&&(we=.57,Ie=_e.gear),we=ln(0,we-Qe);let De=it(Kt(we/.21,(.57-we)/.18)),Oe=it(Kt((be.radioTouch||0)/.22,(.6-(be.radioTouch||0))/.22)),Xe=_e.gear<0?-.24:(Math.ceil(_e.gear/2)-2)*.206,Ye=_e.gear<0||_e.gear%2?-.17:.17;_.rotation.z+=(-Xe-_.rotation.z)*Kt(1,Qe*13),_.rotation.x+=(Ye-_.rotation.x)*Kt(1,Qe*13),x.updateMatrix(),ge.copy(x.quaternion).invert();for(let Pe=0;Pe<2;Pe++){let Be=q[Pe],{hand:Je,sleeve:lt,d:rt}=Be,bt=rt*(Pe?.438:.452),ft=rt*Ce,Ve=it((ft-.23)/.69),Ot=Ce*(1-.36*Ve),dt=bt+Ot,le=Ve*(.092+.125*Kt(1,je*.18));if(Je.position.set(rt*(Z+.021*le)*Qa(dt),rt*(Z+.021*le)*jn(dt),le*.022),Je.rotation.set(0,0,dt),Pe&&(De||Oe)){let ue=it((ln(De,Oe)-.13)/.87);if(Oe>=De){ze.setFromEuler(Ne.set(-.13,-.22,.13));let de=Re.set(.016,.033,-.079).applyQuaternion(ze).applyQuaternion(x.quaternion);st.copy(j[oe].position),st.z+=.0048,st.applyQuaternion(g.quaternion).add(g.position).sub(de)}else st.set(0,.151,0).applyQuaternion(_.quaternion).add(_.position),ze.setFromEuler(Ne.set(-.44,-.69,.44));st.sub(x.position).applyQuaternion(ge),Je.position.lerp(st,ue),Je.position.x+=.067*jn(ue*Pc),Je.position.z+=.089*jn(ue*Pc),Je.quaternion.slerp(ze,ue)}Be.update?.(Qe,_e,be,{release:le,shifting:De,radio:Oe,th:dt,steerV:je}),Re.set(rt*.001,-.075,.082).applyQuaternion(Je.quaternion).add(Je.position),lt.position.copy(Re),ne.set(rt*.201,-.145,.592).sub(Re),lt.scale.z=ne.length()/.42,lt.quaternion.setFromUnitVectors(pe,ne.normalize())}}return{update:gt,pick:s}}function Gf(i,e=()=>[],t=()=>{}){let n=(D,q,re)=>Math.max(q,Math.min(D,re)),r=D=>n(D,0,1),s=(D,q,re,me)=>D+(q-D)*(1-Math.exp(-re*me)),o={wet:[.96,.012,.0024,.085],packed:[.66,.019,.004,.111],loose:[.51,.044,.009,.147],ice:[.24,.009,.0017,.07],slush:[.435,.057,.012,.171]},a=120/3.6;function c(){let D=Math.hypot(y.speed,y.lateral);if(D>a){let q=a/D;y.speed*=q,y.lateral*=q}}let l=1510,u=2450,h=9.81,f=.317,m=3.23,g=[0,4.23,2.52,1.66,1.22,1],v=2.76,d=.54,p=[[-.745,1.346],[.745,1.346],[-.748,-1.414],[.748,-1.414]].map(([D,q])=>({side:D,fwd:q})),_=0,T=0,x=0,C=0,b,R,N,A,E,U,z,L,G,ie,I=0,V=0,S=0,y={wheels:p,reset:X,repair:j,ignite:Z,shift:F,step:B,tune:J,model:0};function J(D){y.model=D;let q=[[1510,2450,.317,3.23,.745,1.346,1.414],[970,1375,.302,3.91,.678,1.212,1.212],[2050,3670,.349,2.93,.8,1.52,1.52],[945,1320,.295,3.83,.699,1.23,1.23],[1920,2980,.344,3.15,.814,1.484,1.484],[1475,2590,.325,3.46,.72,1.4,1.4],[1310,2050,.343,3.42,.703,1.207,1.207]][D];l=q[0],u=q[1],f=q[2],m=q[3],v=q[5]+q[6],p.forEach((re,me)=>{re.side=(me%2?1:-1)*(q[4]+(!D&&me>=2?.003:0)),re.fwd=me<2?q[5]:-q[6]}),X(y.x,y.z,y.yaw)}function k(){let D=Math.cos(y.yaw),q=Math.sin(y.yaw);for(let re of p)re.x=y.x+re.side*D+re.fwd*q,re.z=y.z+re.side*q-re.fwd*D,re.surface=i(re.x,re.z)||"packed"}function X(D=0,q=0,re=0){Object.assign(y,{x:D,z:q,yaw:re,gear:1,running:!1,rpm:0,starting:0,distance:0,throttle:0,brake:0,clutch:0,hand:0}),j()}function j(){Object.assign(y,{lateral:0,speed:0,steer:0,yawRate:0,ax:0,az:0,pitch:0,roll:0,heave:0,slip:0,drift:0,damage:0,dent:[0,0,0,0,0,0],leftLight:1,rightLight:1,pull:0,disabled:!1,shock:0,shiftTime:0,rumble:0,feedback:0,handAngle:0,handRate:0,bankDrag:0,bankLoad:0}),I=V=S=0,_=T=x=C=b=R=N=A=E=U=z=L=G=ie=0;for(let D of p)Object.assign(D,{load:l*h/4,travel:0,velocity:0,bed:0,rut:0,spray:0,spin:0,phase:0,bank:0,plume:0,shear:0,slip:0,skid:0,locked:!1,damage:0});k()}function Z(){if(y.running||y.starting>0){y.running=!1,y.starting=0;return}y.disabled||(y.starting=.56)}function F(D){if(!D||A>.18)return;let q=n(y.gear+Math.sign(D),-1,5);q===y.gear||q*y.speed<-2||(y.gear=q,A=.246,C=.76)}function Y(){let D=Math.cos(y.yaw),q=Math.sin(y.yaw);for(let re of e(y.x,y.z)){let me=re.x-y.x,te=re.z-y.z,Me=re.r+.18;if(me*me+te*te>(Me+2.63)**2)continue;let O=D*me+q*te,Ee=q*me-D*te,ye=[.7,.625,.765,.635,.752,.699,.687][y.model],ve=n(O,-ye,ye),fe=n(Ee,-[2.24,2.1,2.51,1.87,2.49,2.39,2.31][y.model],[2.12,1.68,2.26,1.87,2.15,2.05,1.84][y.model]),Se=ve-O,he=fe-Ee,P=Math.sqrt(Se*Se+he*he);if(P>=Me)continue;P>1e-6?(Se/=P,he/=P):(Se=O>0?-1:1,he=0);let w=Me-P+1e-4;y.x+=w*(Se*D+he*q),y.z+=w*(Se*q-he*D),ve-=Se*.18,fe-=he*.18;let K=re.vx||0,$=re.vz||0,ce=re.kind==="car",oe=y.lateral+y.yawRate*fe-(K*D+$*q),Ie=y.speed-y.yawRate*ve-(K*q-$*D),we=-(Se*oe+he*Ie);if(we<=0)continue;let Te=fe*Se-ve*he,We=1/l+(ce?1/1450:0),Ae=we*1.13/(We+Te*Te/u),Le=n((he*oe-Se*Ie)/(We+(fe*he+ve*Se)**2/u),-Ae*.43,Ae*.43),ke=Se*Ae-he*Le,He=he*Ae+Se*Le;y.lateral+=ke/l,y.speed+=He/l,y.yawRate=n(y.yawRate+(fe*ke-ve*He)/u,-4.7,4.7);let Fe=ve<0?-1:1,nt=n(fe/1.68,-1,1),je=r(we/(ce?20:17));if(ce&&re.hit&&re.hit(-(ke*D+He*q)/1450,-(ke*q-He*D)/1450,je),we<.62||U>0&&je<y.shock*.8)continue;let st=(re.kind==="pole"?1.24:1)*je,ne=(fe>1?0:fe<-.95?4:2)+(ve>0?1:0),Re=.12*st+1.15*st**1.8;y.dent[ne]=r(y.dent[ne]+Re),Math.abs(ve)<.44&&(y.dent[ne^1]=r(y.dent[ne^1]+Re*(1-Math.abs(ve)/.44))),y.damage=r(y.damage+Re*(fe>1?.78:.49));let pe=p[(fe<0?2:0)+(ve>0?1:0)];pe.damage=r(pe.damage+Re*(Math.abs(ve)>.48?1:.45)*(Math.abs(fe)>.6?1:.55)),pe.locked=pe.damage>.88,y.pull=n((p[1].damage-p[0].damage)*.087+(p[3].damage-p[2].damage)*.023,-.085,.085),y.leftLight=1-r((y.dent[0]-.1)*3.25),y.rightLight=1-r((y.dent[1]-.1)*3.25),(y.damage>=.94||y.dent[0]+y.dent[1]>1.5)&&(y.disabled=!0),(y.disabled||st>.79)&&(y.running=!1,y.starting=0),U=.17,y.shock=je,G+=je*.15,ie-=je*nt*.53,t(je,Fe,nt,re.kind)}}function B(D,q={}){C-=D,U-=D,A=Math.max(0,A-D),z-=D,y.shiftTime=A,y.shock*=Math.exp(-6.4*D);let re=Math.abs(y.speed),me=Math.hypot(y.speed,y.lateral),te=r(q.gas||0),Me=r(q.brake||0),O=!!q.manual,Ee=q.arcade===!0,ye=q.sport===!1?0:1,ve=r(1-Math.abs(y.drift)*4.4-Math.abs(y.yawRate)*.38-y.hand*1.3);if(!O){if(y.gear===0&&A===0&&(y.gear=1),y.gear<0){let et=Me;Me=te,te=et}if(Me>.1&&te<.1&&re<.55&&A===0?(E+=D,E>(y.gear<0?.12:.36)&&(y.gear=y.gear<0?1:-1,E=0,A=.21,te=Me,Me=0)):E=0,y.gear>0&&A===0){let et=re*m*g[y.gear]*30/(Math.PI*f);(!(Math.abs(y.drift)>.124||N>.145||q.hand>.3)&&C<=0||et<1260||et>6390)&&(et>2920+2710*te+126*ye&&y.gear<5?F(1):et<1370+1100*te&&y.gear>1&&F(-1))}}b=s(b,te,te>b?7+ye*4.5:13,D),R=s(R,Me,14,D),N=s(N,r(q.hand||0),20,D),y.throttle=b,y.brake=R,y.hand=N;let fe=n(q.steer||0,-1,1),Se=Ee&&!y.disabled?r((y.speed-2.8)/3.7)*(1-.67*y.damage)*(1-r(y.shock*3)):0;if(Ee){I=s(I,fe,fe*I<0?10:fe?12:7,D);let et=y.running&&y.gear>0?b*(1-r(q.clutch||0)):0;S=Math.max(N,S*Math.exp(-D*(et>.3?.87:1.55)));let H=r((Math.abs(I)-.28)/.72)*et;V=s(V,H,H>V?4.7:5.7,D)}else I=V=S=0;let he=fe*y.lateral>0&&y.speed>1,P=he?Math.min(.39,Math.abs(y.drift)*.86):0,w=.081+.509/(1+(re/8.03)**2.13),K=q.wheel?.59:Math.min(.59,w+P),$=fe*K,ce=q.wheel?35:$*y.steer<0?15:fe===0?11:9;if(q.keys){let et=Math.sign(fe),H=fe*y.steer<-.005;et!==T&&(_=0),T=et,_+=D;let M=r(_/(he?.28:.375)),W=M*M*(3-2*M),se=Ee?.674+.326*W:.313+.687*W,ae=fe*Math.min(.59,w*se+P*(.69+.31*W));if(Ee&&et&&q.trail!==!1){let De=r((Math.abs(y.drift)-.135)/.34)*Se;ae+=De*(n(y.drift+fe*.17,-.55,.55)-ae)}if(!et&&q.trail!==!1&&y.speed>1){let De=Math.atan2(y.lateral+1.346*y.yawRate,Math.max(3,y.speed)),Oe=r((Math.abs(De)-.016)/.113);ae=n((De-.115*Math.tanh(De/.117)-y.yawRate*.126)*Oe,-.56,.56)}let ee=Ee?32:H?28:et===0?21:22,Ce=(ae-y.steer)*ee*ee-x*2*ee;x=Ee?n(x+D*n(Ce,-38,38),-3.23,3.23):n(x+D*n(Ce,-19,19),-1.97,1.97),y.steer=n(y.steer+D*x,-.59,.59),!et&&Math.abs(y.steer)<8e-5&&(y.steer=0,x=0)}else{x=_=T=0;let et=$;if(Ee&&!q.wheel&&q.trail!==!1){let H=r((Math.abs(y.drift)-.135)/.34)*Se;et+=H*(n(y.drift+fe*.17,-.55,.55)-et)}y.steer+=n((et-y.steer)*(1-Math.exp(-ce*D)),-D*2.24,D*2.24)}let oe=-.962*Math.tanh(y.steer*3.48),Ie=16.8;y.handRate+=(Ie*Ie*(oe-y.handAngle)-2*Ie*y.handRate)*D,y.handAngle+=y.handRate*D;let we=y.steer+y.pull;y.starting>0&&(y.starting=Math.max(0,y.starting-D),y.starting===0&&(y.running=!0,L=1)),L*=Math.exp(-3*D);let Te=m*(y.gear===-1?-3.89:g[y.gear]),We=y.model===3?0:2,Ae=Math.max(0,(p[We].spin+p[We+1].spin)*Te*15/Math.PI),Le=1-r(q.clutch||0),ke=y.running&&Te?Le*r(1-A/.212)*(1-N)*r((Ae-480)/560+b*1.38):0;y.clutch=1-ke;let He=780+L*1220,Fe=!O&&A>0&&Te!==0,nt=Fe?Math.max(He,Math.abs(y.speed*Te)*30/(Math.PI*f)):!O&&Te&&N<.12&&Le>.85?780+b*1570:He+b*5640,je=y.starting>0?225:y.running?Math.max(He,Ae*ke+(1-ke)*nt,He+b*940*ke):0;y.rpm=s(y.rpm,Math.min(6770,je),y.running?13:6,D),y.rpm>6480&&(z=.087);let st=[1,.49,1.64,.52,2.08,.78,1.19][y.model]*(245-6e-6*(y.rpm-4220)**2)*(1+ye*(.31+.074*r(1-re/20)));y.firing=y.running&&!y.disabled&&z<=0,y.engineLoad=y.firing?b*(Fe?r(1-A/.184):1):0;let ne=.34+.66*r((a-me)/1.44);y.engineLoad*=ne;let Re=y.engineLoad*st*(1-.44*y.damage),pe=(1-b)*Math.min(31,Ae*.009),ge=1-r((y.rpm-5670)/860)*.45,ze=O?1:y.gear===1?.65+.14*ye:y.gear===-1?.52-.06*ye:y.gear===2?.92+.05*ye:1,Ne=ke*(Re*ge*ze-pe)*Te*.91/f,it=n((p[We+1].spin-p[We].spin)*41,-220-Math.abs(Ne)*.14,220+Math.abs(Ne)*.14),gt=l*h,Qe=0,_e=0,be=0,$e=0,Dt=0,At=0,wt=0,Nt=0,rn=0;for(let et=0;et<4;et++){let H=p[et],M=et>=2,W=et&1,[se,ae,ee,Ce]=o[H.surface]||o.packed,De=H.bed+ee*(Math.sin(H.x*2.14-H.z*1.93)+.56*Math.sin(H.x*6.52+H.z*6.72)+.24*Math.sin(H.z*19.8-H.x*14.6)),Oe=l*d*((M?1:-1)*y.az/(v*2)+(W?-1:1)*y.ax/2.98),Xe=gt*(M?.244:.256)+Oe,Ye=De+Oe/40500;H.velocity+=((Ye-H.travel)*830-H.velocity*35)*D,H.travel+=H.velocity*D,H.load=Math.max(220,Xe+n(De-H.travel+Oe/40500,-.026,.026)*23800),wt+=H.travel*.25,Nt+=(W?-1:1)*H.travel*.33,rn+=(M?1:-1)*H.travel*.181;let Pe=M?0:we*(1+(W?1:-1)*we*.24),Be=Math.cos(Pe),Je=Math.sin(Pe),lt=y.lateral+y.yawRate*H.fwd,rt=y.speed-y.yawRate*H.side,bt=lt*Be-rt*Je,ft=lt*Je+rt*Be,Ve=se*H.load*(l*h/(4*H.load))**.14*(1-H.damage*.27),Ot=n((M?R*.89+N*1.7:R*1.22)+(H.locked||y.disabled?1.6:0),0,1.7),dt=(et&2)===We,le=dt?Ne*.5+(et===We?it:-it):0,ue=H.spin*f-ft,de={packed:.355,wet:.12,slush:.365,loose:.31,ice:.11}[H.surface]||0,Ue=Ve*(1+ye*de*(.32+.68*ve));if(Ee&&(Qe+=Ve/gt,dt&&y.gear>0&&le>0&&(Ue*=1+(.236+.157*ye)*ve*r((21-re)/10))),dt&&!O&&b>.14&&le*ft>=-.25){let _i=Math.abs(ue),to=ve*r((_i-.45-.062*re)/(.98+.04*re)),Us=Ue*(.98-.16*r(_i/5));le+=(n(le,-Us,Us)-le)*to}let xe=Ot*(4200+350*ye),qe=le+ue*25/D;qe-=n(qe+ft*l/(4*D),-xe,xe);let Ke=r(Math.abs(ue)/(3+Math.abs(ft)*.55)),Ze=Math.atan2(bt,Math.max(3.6,Math.abs(ft))),mt=M?.385:.224;H.shear=s(H.shear,Ze,Math.max(6.7,Math.abs(ft))/mt,D);let pt=H.shear/Ce*(M?1.135:.924),Bt=Ue*(1-.16*Ke)*(1-.24*r(Math.abs(pt)/2)),Qt=n(qe,-Bt,Bt),St=le-Qt,Gn=H.spin*f+St*D/25;H.spin=n(Gn-n(Gn,-xe*D/25,xe*D/25),-70,83)/f,(H.locked||y.disabled)&&(H.spin=0),H.phase=(H.phase+H.spin*D)%(Math.PI*2);let Jr=Math.abs(Qt/Ue),xi=dt?Ke*b*(1-N):0,jr=Math.sqrt(Math.max(.064,1-(.323+.09*xi)*Jr*Jr))*(1-.047*Ke)*(1-(M?N*.695:0)),Qr=r((Math.abs(pt)-1.34)/3.48),es=1-(M?.07:.307)*Qr,ki=-Ve*jr*Math.tanh(pt*1.54)*es;M||(Dt-=ki*.044/(1+.56*pt*pt));let yi=(ae*(1-.31*H.rut)*H.load+H.damage*140)*Math.tanh(ft*1.7),ir=ki*Be+(Qt-yi)*Je,Oi=(Qt-yi)*Be-ki*Je;_e+=ir,be+=Oi,$e+=H.fwd*ir-H.side*Oi,H.skid=Ke,H.slip=Math.max(Ke,r((Math.abs(Ze)-Ce*.75)/.43)),M&&(At=Math.max(At,H.slip))}if(_e-=y.lateral*me*1.65,be-=y.speed*me*.44,Se>0){let et=y.speed/me,H=y.lateral/me,M=_e*H+be*et,W=_e*et-be*H,se=r((me-3.9)/4.5),ae=r(Math.abs(y.drift)/.49),ee=I*Qe*gt*(1.12+.18*se)*(1-.24*N);W+=(ee-W)*Se*(.39+.32*ae);let Ce=y.running&&y.gear>0?b*Le*(1-N)*(1-R)*r(1-A/.21):0,De=r((22-me)/9),Oe=re*Te*30/(Math.PI*f),Xe=r((6510-Oe)/530),Ye=st*ze*Te*.91/f*Xe,Pe=l*Qe*Ce*(1-.65*y.damage)*(.17+De*2.36);M+=Se*ae*n(Pe-M,0,Math.max(0,Math.min(Ye,gt*Qe*.69)))*Ce,_e=W*et+M*H,be=M*et-W*H;let Be=.53*V,Je=S*(.609-.456*V),lt=I*se*(.079+Be+Je)*n(1.165-.257*Qe,.894,1.061),rt=W/(me*l),bt=(lt+y.drift)*(fe===0?3.17:I*y.drift>0?3.25:3.85),ft=rt+1.52*Math.tanh(bt/1.52),Ve=7.6+Qe*4.1,Ot=u*Ve*(ft-y.yawRate);$e+=Se*.884*(Ot-$e)}if(me>.001&&y.bankDrag>0){let et=l*Math.min(me/D,y.bankDrag*(.96+.38*me)*Math.tanh(me*1.6));_e-=et*y.lateral/me,be-=et*y.speed/me;let H=p[1].bank+p[3].bank-p[0].bank-p[2].bank;$e+=n(H*et*.076,-960,960)*Math.tanh(y.speed)}let Ut=_e/l,cn=be/l;y.ax=s(y.ax,Ut,8,D),y.az=s(y.az,cn,8,D),G+=((wt-y.heave)*98-G*13)*D,y.heave+=G*D,ie+=((rn-y.pitch)*122-ie*14)*D,y.pitch+=ie*D,y.roll=s(y.roll,Nt,9,D),y.feedback=s(y.feedback,n(Dt/154,-1,1),29,D),y.rumble=s(y.rumble,Math.abs(wt-y.heave)*75,8,D),y.slip=s(y.slip,At,9,D);let vn=y.lateral+D*Ut,Rt=y.speed+D*cn;y.yawRate+=D*$e/u;let jt=D*y.yawRate,dn=Math.cos(jt),Gt=Math.sin(jt);if(y.lateral=dn*vn-Gt*Rt,y.speed=dn*Rt+Gt*vn,me<.024&&Math.abs(y.yawRate)<.06&&Math.abs(Ne)<100){y.lateral=y.speed=y.yawRate=0;for(let et of p)et.spin=0}c(),y.yaw+=jt,y.x+=D*(Math.cos(y.yaw)*y.lateral+Math.sin(y.yaw)*y.speed),y.z+=D*(Math.sin(y.yaw)*y.lateral-Math.cos(y.yaw)*y.speed),y.distance+=me*D,Y(),c(),k(),y.drift=Math.atan2(y.lateral,Math.max(1.5,Math.abs(y.speed)))}return X(),y}var Wf=globalThis.__data.samples;function qf(i,e={}){let t=(le,ue=0,de=1)=>Math.min(de,Math.max(ue,le)),n=Math.sin,r=Math.random,s=[{title:"NEVA",bpm:86,root:38,swing:.055,chords:[[0,3,7,10,14],[-4,0,3,7,10],[-9,-2,2,5,9],[-2,2,5,9,14]],lead:[15,0,0,14,0,10,0,0,0,7,0,10,0,0,0,0,0,0,0,7,10,0,14,0,12,0,0,0,0,0,0,0]},{title:"VIADUCT",bpm:108,root:33,swing:0,chords:[[0,3,7,10,14],[3,7,10,14,17],[-2,2,5,9,14],[-4,0,3,7,14]],lead:[19,0,0,15,0,0,14,0,12,0,7,0,0,0,10,0,9,0,0,12,0,0,14,0,0,7,0,12,0,0,0,0]},{title:"BLUE HOUR",bpm:71,root:40,swing:.09,chords:[[-4,0,3,7,14],[-2,2,5,7,12],[0,3,7,14,19],[-5,2,5,7,10]],lead:[0,0,7,0,0,0,10,0,0,0,14,0,0,0,0,0,15,0,14,0,0,0,0,0,10,0,0,0,7,0,0,0]}],o,a,c,l,u,h,f,m,g,v,d,p,_,T,x,C,b,R,N,A,E,U,z,L,G,ie,I,V=[],S="",y=0,J=0,k=0,X,j,Z,F,Y,B,D,q,re=!1,me,te,Me,O,Ee,ye,ve,fe=!0,Se=-1,he,P,w,K,$,ce,oe=!1,Ie=!1,we=0,Te=!1,We=0,Ae=0,Le=0,ke=!1,He=!1,Fe=-1,nt=-1,je=!1,st=!1,ne=0,Re={},pe={},ge={},ze=(le,ue,de)=>{let Ue=t((le-ue)/(de-ue));return Ue*Ue*(3-2*Ue)},Ne={};for(let[le,[ue,de,Ue]]of Object.entries(Wf)){let xe=atob(Ue),qe=new Float32Array(xe.length/2);for(let Ke=0;Ke<qe.length;Ke++)qe[Ke]=(xe.charCodeAt(Ke*2)|xe.charCodeAt(Ke*2+1)<<24>>16)/32768;Ne[le]=[ue,qe],ge[le]=de*20}i.playing=!1,i.audioError="",i.radioFx=t(i.radioFx??.67);let it=le=>le.name.replace(/\.[^.]+$/,"")||"AUX",gt=()=>[...s.map(le=>le.title),...V.map(it)];function Qe(){let le=s[y];i.trackIndex=y,i.trackTitle=le?.title||it(V[y-s.length]),i.track=String(y+1).padStart(2,"0")+"  "+i.trackTitle,i.trackTime=0,i.trackDuration=le?7680/le.bpm:0}Qe();let _e=()=>o.currentTime;function be(le,ue,de=.038){Number.isFinite(ue)&&le.goal!==ue&&(le.setTargetAtTime(ue,_e(),de),le.goal=ue)}function $e(le,ue=0){let de=o.createGain();return de.gain.value=ue,le&&de.connect(le),de}function Dt(le,ue=0){let de=o.createStereoPanner();return de.pan.value=ue,de.connect(le),de}function At(le,ue,de,Ue=.75){let xe=o.createBiquadFilter();return xe.type=ue,xe.frequency.value=de,xe.Q.value=Ue,xe.connect(le),xe}function wt(le,ue,de,Ue){let xe=o.createDelay(1),qe=$e(At(le,"lowpass",Ue),de);return xe.delayTime.value=ue,xe.connect(qe),{d:xe,mix:qe}}function Nt(le){return o.createPeriodicWave(new Float32Array(le.length+1),new Float32Array([0,...le]))}function rn(le,ue){let de=o.createOscillator();return typeof le=="string"?de.type=le:de.setPeriodicWave(le),de.frequency.value=ue,de}function Ut(le){let ue=o.createBuffer(1,Math.round(o.sampleRate*2.77),o.sampleRate),de=ue.getChannelData(0),Ue=0;for(let xe=0;xe<de.length;xe++)le&&(Ue*=.991,r()<.0017&&(Ue+=r()*.84)),de[xe]=(r()*2-1)*(le?Math.min(1,Ue+.024):1);return ue}function cn(le,ue=1){let de=o.createBufferSource();return de.buffer=le,de.loop=!0,de.playbackRate.value=ue,de}function vn(le,ue,de,Ue,xe,qe){let Ke=$e(le),Ze=Ue&&At(Ke,Ue,xe,qe),mt=ue===x,pt=mt?cn(ue,de):rn(ue,de);return pt.connect(Ze||Ke),mt?pt.start(0,r()*ue.duration):pt.start(),{n:pt,g:Ke.gain,p:mt?pt.playbackRate:pt.frequency,b:Ze?.frequency}}function Rt(le,ue,de,Ue,xe=.04){be(le.g,ue,xe),be(le.p,de,xe),le.b&&be(le.b,Ue,xe)}function jt(le,ue,de,Ue,xe,qe=.002,Ke=null,Ze=null){let mt=$e(ue);le.connect(mt);let pt=mt.gain;pt.setValueAtTime(1e-5,Ue),pt.linearRampToValueAtTime(Math.max(1e-4,de),Ue+qe),pt.exponentialRampToValueAtTime(1e-5,Ue+xe),Ze&&Ke&&(le.frequency.setValueAtTime(Ke,Ue),le.frequency.exponentialRampToValueAtTime(Ze,Ue+xe*.52)),le.buffer?le.start(Ue,r()*le.buffer.duration):le.start(Ue),le.stop(Ue+xe+.012)}function dn(le,ue,de,Ue,xe,qe="sine",Ke=l,Ze=.002){jt(rn(qe,le),Ke,de,Ue,xe,Ze,le,ue)}function Gt(le,ue,de,Ue,xe,qe=l,Ke=.0015,Ze="bandpass"){let mt=cn(x);jt(mt,At(qe,Ze,le,ue),de,Ue,xe,Ke)}function et(le,ue,de=0,Ue=0,xe=le){let qe=pe[le],Ke=$e(de?Dt(ue,de):ue),Ze=o.createBufferSource();Ze.buffer=qe,Ze.loop=!0,Ze.connect(Ke),Ze.playbackRate.value=ge[le]?780/ge[le]:1,Ze.start(0,Ue),Re[xe]={n:Ze,g:Ke.gain,p:Ze.playbackRate}}function H(le,ue,de=l,Ue=1,xe=0,qe=0,Ke=0){let Ze=o.createBufferSource(),mt=$e(xe?Dt(de,xe):de,ue);return Ze.buffer=pe[le],Ze.playbackRate.value=Ue,Ze.connect(mt),Ze.start(_e()+.002+qe,Ke),mt.gain}function M(){me=$e(c),te=$e(me,1),Ee=o.createDynamicsCompressor(),Ee.threshold.value=-17,Ee.ratio.value=1,Ee.knee.value=9,Ee.attack.value=.012,Ee.release.value=.195,Ee.connect(te),d=$e(null,1),Me=$e(Ee,1),O=$e(Ee),d.connect(Me),he=At(O,"lowpass",6650,-1);let le=(qe,Ke,Ze,mt)=>{let pt=At(qe,"peaking",Ke,Ze);return pt.gain.value=mt,pt};$=le(he,1740,.91,2.7);let ue=K=le(le($,550,.84,-1.8),154,.99,3.8),de=o.createWaveShaper();de.curve=Float32Array.from({length:4097},(qe,Ke)=>{let Ze=Ke/2048-1;return .51*Math.tanh(Ze*(2.64+.38*Ze))}),w=At(ue,"highpass",73,-1),de.connect(w),P=At(de,"lowpass",9100,-1);let Ue=$e(P,.69);Ue.channelCount=1,Ue.channelCountMode="explicit",d.connect(Ue),d.connect($e(P,.31));for(let[qe,Ke,Ze]of[[-.66,.0042,.074],[.48,.0073,.057]]){let mt=wt(Dt(ue,qe),Ke,Ze,3250);Ue.connect(mt.d)}ye=At(O,"highpass",930,-2),ce=$e(ye),ve=vn(At(ye,"lowpass",7780,-2),x,1.1,"bandpass",4220,.93);let xe=rn("sine",.59);xe.connect($e(ve.b,575)),xe.start(),W()}function W(){let le=t(i.radioFx??.67);if(le===Se)return;let ue=le*le,de=1+2.45*le,Ue=.73*10**(-.37*(1-1/de)),xe=(qe,Ke)=>{Se<0?qe.value=Ke:be(qe,Ke,.018)};xe(Me.gain,1-le),xe(O.gain,le),xe(Ee.ratio,de),xe(he.frequency,8120-5140*ue),xe(P.frequency,10220-6610*ue),xe(w.frequency,52+116*ue),xe(K.frequency,136+115*ue),xe(K.gain,3.4+2.8*ue),xe($.gain,1.9+3.1*ue),xe(te.gain,Ue),xe(ve.g,.004+.025*ue),xe(ce.gain,.36+.64*ue),Se=le}function se(){let le=_e()+.002,ue=At(ce,"bandpass",1560,1.35),de=cn(x),Ue=$e(ue);de.connect(Ue),de.start(le,r()*x.duration),de.stop(le+.257);for(let[xe,qe,Ke]of[[0,1130,0],[16,2690,.24],[53,5810,.16],[78,3290,.07],[96,2030,.225],[165,3980,.025],[245,2540,0]])ue.frequency.linearRampToValueAtTime(qe,le+xe*.001),Ue.gain.linearRampToValueAtTime(Ke,le+xe*.001);Gt(3700,.72,.14,le+.059,.24,ce,.017),dn(1860,910,.024,le+.032,.21,"sine",ce,.018)}function ae(){o=new(globalThis.AudioContext||globalThis.webkitAudioContext)({latencyHint:"interactive"});for(let[de,[Ue,xe]]of Object.entries(Ne))(pe[de]=o.createBuffer(1,xe.length,Ue)).copyToChannel(xe,0),delete Ne[de];x=Ut(!1),a=o.createDynamicsCompressor(),a.threshold.value=-10,a.ratio.value=5,a.knee.value=10,a.attack.value=.003,a.release.value=.18;let le=o.createWaveShaper();le.curve=Float32Array.from({length:4097},(de,Ue)=>.963*Math.tanh((Ue/2048-1)*1.11)),a.connect(le),le.connect(o.destination),c=$e(At(a,"highpass",27,.57),i.paused?0:.94),p=$e(c,e.motorLevel??1),_=$e(c,e.roadLevel??.9),T=$e(c,e.fxLevel??.8),l=$e(T,1),h=At(_,"lowpass",1400,.64),u=$e(h,.46),f=At(p,"lowpass",1720,.61),m=$e(f,1),A=At(p,"lowpass",490,.72),g=$e(A,.57);for(let[de,Ue,xe,qe]of[[-.67,.0036,.14,3600],[.72,.0087,.118,3020],[.23,.015,.089,1960]]){let Ke=wt(Dt(T,de),Ue,xe,qe);l.connect(Ke.d)}R=wt(Dt(p,-.76),.061,.035,1650),N=wt(Dt(p,.75),.103,.028,1920),m.connect(R.d),g.connect(N.d),m.connect(N.d),g.connect(R.d);for(let de of["idle","low","pull","cruise","manifold","head","intake"])et(de,m);for(let de of["idleTail","exhaust","runoff","throat"])et(de,g);et("wind",u,-.31),et("wet",u,.15),et("snow",u,-.23),et("scrub",u,.14),et("granules",u,-.095),et("road",_);let ue=At(At(_,"lowpass",4540,.57),"highpass",372,.59);et("snow",ue,-.69,1.47,"sprayL"),et("snow",ue,.63,.37,"sprayR"),et("granules",ue,-.47,.88,"crushL"),et("granules",ue,.54,2.39,"crushR"),et("up",l,-.59),et("down",l,-.61),z=Dt(u,0),v=$e(z,1),C=vn(Dt(l,.22),x,.88,"bandpass",460,.8),b=vn(l,x,1,"lowpass",200,.58),U=vn(Dt(u,-.68),x,1,"lowpass",236,.67),M(),j=Nt([1,.36,.26,.11,.085,.054,.039,.025]),Z=Nt([1,.26,.02,.18,.015,.11,.03,.02,.01]),F=Nt([1,.34,.13,.04]),Y=Nt([1,.24,.14,.07,.034,.028,.016]),y>=s.length&&lt()}function ee(){if(!o){if(!(globalThis.AudioContext||globalThis.webkitAudioContext))return;ae()}(o.state==="suspended"||o.state==="interrupted")&&o.resume().catch(()=>{})}function Ce(le,ue=1){if(!o)return;let de=_e()+.002,Ue=.958+r()*.08;if(le==="impact"){if(ue=t(ue,.04),de-Fe<.118)return;Fe=de,H("impact",.26+1.38*ue,l,.87+.16*r(),0,0,.032),ue>.28&&H("glass",Math.min(.96,1.25*(ue-.27)),l,.84+r()*.22,0,.022),dn(101,33,.04+.38*ue,de,.24+.15*ue),Gt(142,.83,.15+ue*.76,de,.16+.31*ue)}else le==="washer"?Gt(2950,.7,.25*ue,de+.082,.91,l,.094):le==="horn"?H("horn",.83*ue,m,.955,.012):le==="door"?H("latch",.52*ue,l,Ue,-.51):le==="relay"?H(Te?"signalOn":"signalOff",.396*ue,l,Ue,-.19):le==="hand"?H("leverB",.41*ue,l,.78,.31):H("switch",.31*ue,l,Ue,.17)}function De(){X&&be(X.gain,0,.009),X=$e(d,1.57),D=$e(X,.86);let le=wt(Dt(X,.41),q*.75,.21,3600);D.connect(le.d),B=wt(Dt(X,-.53),q,.13,2400),D.connect(B.d)}function Oe(le,ue,de,Ue,xe,qe=D,Ke=.012,Ze=0){let mt=440*2**((ue-69)/12),pt=rn(le,mt);pt.detune.value=Ze;let Bt=$e(qe),Qt=Bt.gain;pt.connect(Bt),Qt.setValueAtTime(1e-5,de),Qt.linearRampToValueAtTime(xe,de+Ke),Qt.exponentialRampToValueAtTime(xe*.38,de+Ue*.6+Ke),Qt.exponentialRampToValueAtTime(1e-5,de+Ue+Ke),pt.start(de),pt.stop(de+Ue+Ke+.01)}function Xe(le,ue){let de=s[y],Ue=le>>4,xe=le%16,qe=de.chords[Ue%4],Ke=de.root,Ze=y===1,mt=y===2,pt=Ue>>2,Bt=pt!==4&&(!mt||pt>0);if(xe%2&&(ue+=q*de.swing),!xe)for(let St=1;St<5;St++){let Gn=Ke+qe[St]+12;Oe(j,Gn,ue+St*.01,q*5.15,.046,D,Ze?.14:.31),Oe("sine",Gn,ue+St*.012,q*5.4,.018,D,.22,-7)}if(!xe||Ze&&xe%4===2||!Ze&&xe===10||!mt&&xe===14&&Ue%2){let St=xe===14,Gn=Ze&&xe%4===2;Oe(F,Ke+qe[0]+(Gn?12:St?7:0),ue+.005,q*(Ze?.48:St?.5:xe?1.6:2.67),Gn?.079:.154,X,.016)}if(Ze&&xe%2===0||!Ze&&xe%4===2&&(!mt||pt>1)){let St=[2,4,3,1,2,4,3,2][xe>>1];Oe(Ze?Y:Z,Ke+qe[St]+24,ue,q*(Ze?.84:1.75),.048,D,.011)}let Qt=de.lead[le%32];if(Qt&&pt!==3&&pt!==7){let St=Ke+Qt+24+(Ue%8===7?-5:0);Oe(Z,St,ue,q*(mt?3:1.7),.084,D,.012),Oe("sine",St+12,ue,q*.59,.018,D,.007,3)}Bt&&((Ze&&xe%4===0||!Ze&&(xe===0||xe===10||Ue%2===1&&xe===7))&&(dn(127,42,.28,ue,.35,"sine",X,.004),Gt(1500,.85,.09,ue,.033,X)),(xe===4||xe===12)&&(dn(205,112,.076,ue,.13,"sine",X),Gt(2100,.79,mt?.095:.16,ue+.01,.205,X),Gt(1260,1.5,.082,ue+.021,.13,D)),xe%2===0&&Gt(7400,.88,xe%4?.059:.032,ue,xe%4?.13:.061,X,.002,"highpass"))}function Ye(le,ue){if(le.goal===ue)return;let de=_e();if(le.cancelAndHoldAtTime)le.cancelAndHoldAtTime(de);else{let Ue=le.value;le.cancelScheduledValues(de),le.setValueAtTime(Ue,de)}le.linearRampToValueAtTime(ue,de+(ue?.024:.012)),le.goal=ue}function Pe(){if(!G)return;let le=G,ue=ie,de=I,Ue=S;le.onerror=le.onended=le.onloadedmetadata=le.onplaying=null,G=ie=I=null,S="",Ye(de.gain,0),setTimeout(()=>{le.pause(),ue.disconnect(),de.disconnect(),le.removeAttribute("src"),le.load(),URL.revokeObjectURL(Ue)},42)}function Be(){i.audioError="\u0424\u0430\u0439\u043B \u043D\u0435 \u0432\u043E\u0441\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0438\u0442\u0441\u044F. \u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 MP3, AAC \u0438\u043B\u0438 WAV.",i.playing=!1,re=!1,Ye(me.gain,0)}function Je(){let le=S;G.play().catch(ue=>{le===S&&ue.name!=="AbortError"&&i.playing&&!i.paused&&!i.ym&&Be()})}function lt(){G=new Audio,I=$e(d),ie=o.createMediaElementSource(G),ie.connect(I),G.onended=()=>{i.playing&&!i.paused&&!i.ym&&bt(1)},G.onerror=Be,G.onloadedmetadata=()=>{Number.isFinite(G.duration)&&(i.trackDuration=G.duration)},G.onplaying=()=>{G&&Ot()},S=URL.createObjectURL(V[y-s.length]),G.src=S}function rt(le){!Number.isInteger(le)||le<0||le>=s.length+V.length||(ee(),Pe(),X&&Ye(X.gain,0),X=null,y=le,J=0,re=!1,fe=!0,i.playing=!0,i.audioError="",Qe(),o&&(le>=s.length&&lt(),Ot()))}function bt(le=1){let ue=s.length+V.length;rt(((y+le)%ue+ue)%ue)}function ft(){if(ee(),i.playing=!i.playing,i.audioError="",!!o){if(G?.error&&i.playing){rt(y);return}Ot()}}function Ve(le){le?.length&&(V=Array.from(le),rt(s.length))}function Ot(){W();let le=!!i.playing&&!i.paused&&!i.ym,ue=_e(),de=y>=s.length;if(re!==le)if(re=le,de)le?(Ye(I.gain,1),Je()):G.pause();else if(le){q=60/s[y].bpm;let Ke=fe&&i.volume!==0?.138*Se*Se:0;De(),k=ue+.012+Ke-i.trackTime,J=Math.ceil(i.trackTime*4/q)}else i.trackTime=t(ue-k,0,i.trackDuration),X&&Ye(X.gain,0),X=null;let Ue=le&&(!de||!G.paused&&G.readyState>=3),xe=Ue?t(i.volume??.52):0;if(Ye(me.gain,xe),Ue&&fe&&(fe=!1,xe&&Se&&se()),de){Number.isFinite(G.currentTime)&&(i.trackTime=G.currentTime);return}if(!le)return;if(i.trackTime=t(ue-k,0,i.trackDuration),i.trackTime>=i.trackDuration){bt(1);return}let qe=q/4;for(k+J*qe<ue-.1&&(J=Math.ceil((ue-k)/qe));J<512&&k+J*qe<ue+.13;)Xe(J,Math.max(k+J*qe,ue+.002)),J++}function dt(le,ue){if(!o||(be(c.gain,i.paused?0:.94,.016),Ot(),be(p.gain,e.motorLevel??1),be(T.gain,e.fxLevel??.82),be(_.gain,e.roadLevel??.91),i.paused))return;let de=_e(),Ue=i.time??de,xe=Math.sqrt(t(i.window||0)),qe=i.city===!1?0:1,Ke=!!ue.running,Ze=ue.starting>0,mt=t(i.gas||0),pt=t(ue.damage||0),Bt=t(ue.rpm||0,650,6900),Qt=Math.hypot(ue.speed||0,ue.lateral||0),St=t(Qt/31),Gn=t(Qt/4),Jr=qe*ze(11-Math.abs(ue.x||0),0,4)*ze(14-Math.abs((ue.z||0)+5),0,8),xi=i.exterior?1:0;be(l.gain,xi?.45:1,.16),be(h.frequency,xi?9650:1470+xe*10500,.12),be(u.gain,xi?.985:.492+.61*xe,.12),be(f.frequency,xi?3550+mt*1500:1370+xe*3500+mt*930,.08),be(A.frequency,xi?4320+mt*2260:682+xe*4020+mt*1290,.09),be(g.gain,xi?1.27:.61+.49*xe,.12),be(R.mix.gain,.008+qe*(.042+.058*xe)+Jr*.192,.15),be(N.mix.gain,.005+qe*(.033+.018*xe)+Jr*.136,.18),Ze&&!Ie&&(H("key",.295,l,1.08,-.1,0,.16),L=H("start",.635,m,1.07),H("turnover",.465,g,1.22,0,0,.095)),!Ke&&oe&&(H("stop",.449,m,1.03),L&&be(L,0,.055)),Ie&&!Ze&&!Ke&&L&&be(L,0,.04),Ie=Ze,oe=Ke;let _n=(ue.engineLoad??mt)*(1-.59*t(ue.clutch||0)),jr=ze(Bt,1150,4950),Qr=Ke?(.82+.035*n(5.7*de)+.011*n(71*de))*(1-pt*.23):0,es=1-ze(Bt,816,1188),ki=1-ze(Bt,1170,1610),yi=1-ze(Bt,1500,2760),ir=1-ze(Bt,2720,4210),Oi=ue.model===1||ue.model===3,_i=ue.model===2||ue.model===4,to=Oi?2/3:_i?4/3:ue.model===5?5/6:1,Us=Bt*to*(1+.0027*n(de*7.2)+.0012*n(de*28.7)+pt*.008*n(70*de)),Qn=(hn,ei,Bs=1)=>{let Vs=Re[hn];be(Vs.g,ei*Qr,.039),be(Vs.p,Us*Bs/ge[hn],.031)};Qn("idle",.48*es),Qn("idleTail",(Oi?.37:_i?.69:.55)*es,_i?1:2),Qn("low",(.51+.21*_n)*(1-es)*ki),Qn("pull",.69*_n*(1-ki)*yi),Qn("cruise",.47*(1-.89*_n)*(1-ki)*yi),Qn("manifold",(.158+.39*_n)*(1-yi)*ir),Qn("head",(.315+.22*_n)*(1-ir),Oi?1:.5),Qn("exhaust",(.367+.73*_n)*(1-yi)*(.66+.34*ir)*(_i?1.26:Oi?.72:1),_i?.5:1),Qn("runoff",(.41+.16*jr)*(1-_n)*(1-yi),.5),Rt(Re.throat,Qr*(.032+.276*jr+.08*_n)*(.18+_n),.566+.0037*Math.sqrt(Bt)+Bt*1e-4,0,.062),Rt(Re.intake,Qr*_n*(.13+.26*jr),.67+Bt*131e-6,0,.052),ne>.54&&_n<.39&&Bt>2600&&Ke&&ue.shiftTime<.05&&Gt(400,.63,.138,de,.27,m,.019),ne=_n,ue.gear!==we&&Ke&&Qt>1.3&&H(ue.gear%2?"leverA":"leverB",.289,l,.94+.12*r(),.32),we=ue.gear,ue.hand>.46&&!He&&Ce("hand"),He=ue.hand>.46;let rr=0,Ns=0,zs=0,no=0,Uc=0;for(let hn of ue.wheels||[])switch(Uc+=.25*(hn.rut||0),hn.surface){case"ice":no+=.25;break;case"wet":rr+=.25;break;case"loose":Ns+=.25;break;case"slush":zs+=.25;break}let Mi=t(Math.max(ue.slip||0,Math.abs(ue.drift||0)*2.5)),Nc=Math.max(0,1-rr-no),Fs=t(Qt/7+.24*Mi);for(let hn=0;hn<2;hn++){let ei=ue.wheels?.[2+hn],Bs=hn?"R":"L",Vs=ei&&ei.surface!=="wet"&&ei.surface!=="ice"?1:0,ao=t((ei?.slip??Mi)*.77+Math.abs(ue.drift||0)*1.47),Fc=t((ei?.plume||0)+(ue.wheels?.[hn]?.plume||0)*.6),Qf=t((ei?.spray??.65)+Fc*.55),kc=t((ei?.load??3720)/3750,.52,1.42),Oc=Fs*Fc*.65+Fs*Vs*(.22+.78*Qf)*kc*(.22+.78*ao),Bc=(hn?1.047:.957)+.082*kc,Vc=hn?1:1+.37*xe;Rt(Re["spray"+Bs],.37*Oc*Vc,(.77+.4*St+.16*ao)*Bc,0,.075),Rt(Re["crush"+Bs],.216*Oc*Vc*(1-.35*St),(.8+.43*St+.075*ao)*Bc,0,.054)}let io=Fs*Nc*(1-.18*Uc);Rt(Re.road,Gn*(.056+.126*St+.122*rr)*(1-.8*no),.73+.41*St,0,.102),Rt(Re.snow,io*(.196+.16*St+.23*zs+.21*Ns+.29*Mi),.56+.65*St+.16*Mi,0,.077),Rt(Re.wet,Fs*(.495*rr+.28*zs+.058*Nc),.73+.51*St,0,.068),Rt(Re.scrub,io*(.048+.465*Mi+.21*Ns+.13*zs),.82+.42*Mi+.27*St,0,.056),Rt(Re.granules,io*(.24+.18*Ns+.13*Mi)*(.96-.51*St),.75+.46*St+.19*Mi,0,.05),rr>0&&!ke&&Qt>4&&Gt(205,.79,.358,de,.45,_,.034),ke=rr>0,Rt(Re.wind,.084+xe*.112+.139*St*St,.96+.21*St,0,.22),Rt(U,(.07+.54*St*St)*(.12+xe),1,128+143*St+30*n(.77*Ue),.12);let jf=t(i.traffic||0);je||(je=!0,qe&&Ue<6&&H("passing",.123,v,1.05,0,0,2.2)),jf>.4&&de-nt>6&&(H("passing",.39,v,1.24,0,0,2.96),nt=de),be(z.pan,t(i.passSide??.85*Math.tanh(Ue-2.9),-1,1),.12);let ks=t(((i.heat||0)+(i.defrost?1.75:0))/4.3);Rt(C,.227*ks,1,454+ks*625,.22),Rt(b,ks*.29,1,136+160*ks,.23);let ro=i.window-We,so=Math.abs(ro)>1e-6;so&&!st&&H("latch",.2,l,1.15,-.62),!so&&st&&(i.window===0||i.window>=1)&&H("latch",.31,l,.98,-.63),st=so,Rt(Re.down,ro>1e-6?.258:0,1.07,0,.032),Rt(Re.up,ro<-1e-6?.27:0,1.12,0,.032),We=i.window;let Os=Math.sign((i.wipe||0)-Ae);if(Os!==Le){let hn=i.wiper===3?1.5:1;Os>0?H("sweepOut",.286,l,hn*1.066,-.13):Os<0&&H("sweepIn",.24,l,hn*.92,.17),Le=Os}Ae=i.wipe||0;let zc=!!(i.turn&&i.blink);Te!==zc&&(Te=zc,Ce("relay"))}return{unlock:ee,update:dt,fx:Ce,load:Ve,next:bt,toggle:ft,tracks:gt,select:rt}}function Xf(i,e){let n=Math.hypot(.37,.39),r=1104,s=Math.random,{sin:o,cos:a,PI:c}=Math,l=new Xt;l.position.set(-.4,-.16,-.89),l.rotation.x=Math.atan2(.39,.37),i.add(l);function u(te,Me){let O=document.createElement("canvas");return O.width=te,O.height=Me,O.getContext("2d")}let h=u(1.5*r,Math.round(n*r)),f=new on(h.canvas);h.translate(0,h.canvas.height),h.scale(r,-r),f.generateMipmaps=!1,f.minFilter=qt;let m=48,g=u(m*24,m*2);for(let te=0;te<24;te++){g.save(),g.translate(m*(te+.5),m*.5);let Me=3+Math.floor(s()*5);g.save(),g.rotate(s()*2*c);for(let Ee=0;Ee<Me;Ee++){let ye=11+s()*11,ve=(fe,Se,he,P,w,K)=>{g.lineCap="round",g.strokeStyle="rgba(255,66,5,"+K+")",g.lineWidth=w,g.beginPath(),g.moveTo(fe,Se),g.lineTo(he,P),g.stroke()};ve(0,0,0,ye,.75+s()*1.93,.37+s()*.57);for(let fe=1;fe<7;fe++){let Se=ye*fe/7;for(let he of[-1,1]){let P=(1-fe/8)*(.47+.48*s())*ye*.55;ve(0,Se,he*P,Se+P*.8,.54+s()*1.6,.31+s()*.59),fe<4&&ve(he*P*.61,Se+P*.48,he*P*.65,Se+P*.91,.71,.51)}}g.rotate(2*c/Me)}g.restore();for(let Ee=0;Ee<39;Ee++){let ye=s()*c*2,ve=s()**1.65*18;g.fillStyle="rgba(255,"+Math.floor(s()*65)+",9,"+(.16+.53*s())+")",g.beginPath(),g.ellipse(ve*a(ye),ve*o(ye),.42+s()*2.84,.56+s()*3.21,ye,0,2*c),g.fill()}g.translate(0,m),g.rotate(s()*.93-.5),g.scale(.71+s()*.288,1);let O=g.createRadialGradient(0,1,0,0,0,m*.46);O.addColorStop(0,"#01ff03ff"),O.addColorStop(.35,"#02ec0dfd"),O.addColorStop(.65,"#009b28fb"),O.addColorStop(.78,"#00557aea"),O.addColorStop(.845,"#001adad0"),O.addColorStop(1,"#00003d00"),g.fillStyle=O,g.fillRect(-23,-23,46,46),g.restore()}function v(te,Me,O,Ee,ye=!1){h.globalAlpha=Ee,h.drawImage(g.canvas,m*Math.floor(s()*24),ye?m:0,m,m,te-O,Me-O,O*2,O*2)}function d(te,Me=0){for(let O=0;O<te;O++){let Ee=s()*1.5,ye=s()*n,ve=s(),fe=s()<.52+.41*Me;v(Ee,ye,65e-5+ve**3*(fe?.00319:.0046),.18+s()*.75,fe)}}function p(te){for(let Me=0;Me<te;Me++){let O=s(),Ee=s(),ye=s()**2.21,ve=89e-5+s()**1.81*.0079,fe=1.5*Ee,Se=.023+.0075*o(11*fe+2)+.0115*o(16*fe-.2)+.0063*o(47*fe)+.005*o(91*fe)+.0065*s(),he=n-(.014+Se+.108*Math.abs(Ee-.5)**2.6)*ye;O<.44&&(he=(.019+.667*Se)*ye),O>.78&&(he=Ee*n,fe=.042*Ee+(.045+.017*o(18*Ee))*ye,O>.89&&(fe=1.5-fe)),v(fe,he,ve,.23+s()*.734,s()<.267)}}function _(te){h.lineCap="round",h.strokeStyle="rgb(255,52,2)";for(let Me=0;Me<te;Me++){let O=s()*1.5,Ee=s()<.55?0:n,ye=Ee===0?1:-1,ve=(s()-.5)*1.81,fe=.013+s()**2*(ye===1?.02:.041);h.save(),h.translate(O,Ee),h.rotate(ve);for(let Se=0;Se<21;Se++){let he=Se/21;h.globalAlpha=(.075+.36*s())*(1.13-he);let P=fe*(.026+s()*.32)*(1-he);h.lineWidth=37e-5+s()*76e-5,h.beginPath(),h.moveTo(0,ye*fe*he),h.lineTo((Se%2?1:-1)*P,ye*(fe*he+P*.86)),h.stroke()}h.restore()}}let T={dayMode:{value:0},behind:e.plate,bloom:e.bloom,px:e.px,canBend:{value:1},lantern:{value:new tt(.38,1.12)},glassPixel:{value:new tt(1/h.canvas.width,1/h.canvas.height)},film:{value:f},smear:{value:0},lamp:{value:0},beam:{value:0},cold:{value:0},traffic:{value:0},mist:{value:0}},x=new _t({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:T,vertexShader:`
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
    `}),C=Jn("Glass"),b=C.attributes.position,R=new Float32Array(b.count*2);for(let te=0;te<b.count;te++)R[2*te]=.5+b.getX(te)/1.5,R[2*te+1]=.5+b.getY(te)/n;C.setAttribute("uv",new ht(R,2));let N=new ct(C,x);N.position.set(1.5/2,n/2,0),l.add(N);let A=new on(g.canvas);A.minFilter=qt,A.generateMipmaps=!1;let E=2180,U=new kr,z=new Kn(new Float32Array(E*4),4).setUsage(Tn),L=new Kn(new Float32Array(E*4),4).setUsage(Tn);U.setAttribute("position",new Pt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),U.setIndex([0,1,2,0,2,3]),U.instanceCount=0,U.setAttribute("water",z),U.setAttribute("freeze",L);let G=new ct(U,new _t({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{...T,flakes:{value:A}},vertexShader:`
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
    `}));G.name="Snow \u2022 melting on windscreen",G.frustumCulled=!1,G.renderOrder=1,l.add(G);let ie=new xn({vertexColors:!0,toneMapped:!1});function I(te,Me,O,Ee,ye){let Se=Jn(te<.5?"Blade0":"Blade1"),he=new ct(Se,ie);he.position.set(te,-.018,0),he.rotation.z=Ee,l.add(he);let P=[];for(let w=0;w<15;w++){let K=Me+s()*(O-Me);P.push([K,88e-5+.0016*s(),.127+.18*s()]),P.push([K+.0025+s()*.001,84e-5,.09+.107*s()]),w%3===0&&P.push([K-.003,.004+s()*.006,.06])}return{x:te,y:-.018,lo:Me,hi:O,extra:.027,start:Ee,end:ye,model:he,marks:P}}let V=[I(.136,.061,.551,.054,1.644),I(.716,.072,.546,.051,1.967)];function S(te,Me,O){let Ee=te.start+(te.end-te.start)*Me,ye=te.start+(te.end-te.start)*O,ve=ye>Ee?1:-1,{x:fe,y:Se,lo:he,hi:P,extra:w}=te,K=Math.atan2(w,he),$=Math.atan2(w,P),ce=Math.hypot(P,w),oe=Math.hypot(he,w);h.save(),h.translate(fe,Se),h.globalCompositeOperation="destination-out",h.globalAlpha=.976,h.beginPath(),h.arc(0,0,ce,Ee+$-.009*ve,ye+$+.009*ve,ve<0),h.arc(0,0,oe,ye+K+.009*ve,Ee+K-.009*ve,ve>0),h.closePath(),h.fill(),h.globalCompositeOperation="source-over",h.strokeStyle="#00b5ff";for(let[Ie,we,Te]of te.marks){let We=Math.atan2(w,Ie);h.globalAlpha=Te*(.68+.32*s()),h.lineWidth=we,h.beginPath(),h.arc(0,0,Math.hypot(Ie,w),Ee+We-.009*ve,ye+We+.009*ve,ve<0),h.stroke()}for(let Ie=0;Ie<Math.ceil(Math.abs(Ee-ye)*121);Ie++){let we=Ee+$+s()*(ye-Ee),Te=ce+s()*.007;v(Te*a(we),Te*o(we),.001+s()*.004,s()*.55)}if(O>.976&&ve>0||O<.025&&ve<0){h.rotate(ye);for(let Ie=0;Ie<92;Ie++)v(he+s()*(P-he),w+ve*s()*.009,.001+s()*.004,.1+s()*.46)}h.restore()}let y=0,J=0,k=0,X=0,j=0,Z=.085,F=0,Y=-1,B=[],D=new Int16Array(8100);function q(te,Me,O,Ee=!1,ye=!1){if(B.length>=E)return;let ve=s(),fe=!ye&&s()<.415-.217*O,Se=ye?.0016+.007*s():.00181+.00593*ve*ve,he=fe?.48+4.25*s():0,P=ye?.27+s()*1.7:2.22+s()*4.83,w=Ee?s()*(he+P):0,K=ye||s()<(Se-.0015)*58;B.push({x:te,y:Me,ox:te,oy:Me,r:Se,snowLife:he,life:he+P,age:w,slip:K,wash:ye,seed:s(),phase:s()*c*2,alpha:.64+.33*s(),drag:.19+s()*.84,dx:0,dy:0})}function re(te,Me,O){let Ee=te.start+(te.end-te.start)*Math.min(Me,O),ye=te.start+(te.end-te.start)*Math.max(Me,O),ve=a(Ee),fe=o(Ee),Se=a(ye),he=o(ye);for(let P=0;P<B.length;P++){let w=B[P],K=w.x-te.x,$=w.y-te.y,ce=K*K+$*$,oe=w.r+.003;ce<(te.lo-oe)**2||ce>(te.hi+oe)**2||$*ve-K*fe>te.extra-oe&&$*Se-K*he<te.extra+oe&&(w.life=0)}}function me(te,Me,O,Ee,ye,ve,fe,Se){let he=Ee/1.65;for(F+=te*(77+101*O)*(1+Me*.36)*he;F>=1;F--)q(s()*1.5,s()*n,Me);if(ve>1.08||ve>X)for(let K of[.32,.94])for(let $=0;$<Math.ceil(242*te);$++){let ce=Math.sqrt(s());q(K+ce*(s()-.5)*.51,.06+ce*(.11+.244*s()),0,!1,!0)}if(k!==Se)for(let K of V)re(K,k,Se);let P=0,w=Math.min(1,Math.max(-1,-(ye.ax||0)*.05));D.fill(-1);for(let K=0;K<B.length;K++){let $=B[K];$.age+=te*(1+.31*O+Me*($.age<$.snowLife?3.7:1.04));let ce=$.life-$.age;if(ce<=0||$.y<0||$.y>n||$.x<0||$.x>1.5)continue;let oe=$.snowLife>0?Math.min(1,Math.max(0,1.31-1.31*$.age/$.snowLife)):0,Ie=$.r*(1+oe*.978)+oe*.0019,we=$.alpha*Math.min(1,ce*1.48)*Math.min(1,.53+$.age*8.5);if(oe<.23&&$.slip){let Ae=.53+.47*o($.age*4.53+$.phase),Le=((.017+6.84*$.r)*$.drag*(.1+Ae*1.36)+Me*.016)*($.wash?2.36:1);$.dy+=(-Le+.024*O-$.dy)*Math.min(1,te*11);let ke=(.48*w+.26*o($.phase+$.age*8.4))*Le;$.dx+=(ke-$.dx)*Math.min(1,te*7),$.y+=$.dy*te,$.x+=$.dx*te,fe&&(h.strokeStyle="#00db8a",h.globalAlpha=.22,h.lineCap="round",h.lineWidth=$.r*.515,h.beginPath(),h.moveTo($.ox,$.oy),h.lineTo($.x,$.y),h.stroke(),s()<.24&&v($.ox,$.oy,$.r*.455,.55,!0),$.ox=$.x,$.oy=$.y)}let Te=Math.floor($.y*100)*150+Math.floor($.x*100);if(oe<.25&&Te>=0&&Te<D.length){let Ae=D[Te],Le=Ae<0?null:B[Ae];if(Le&&(Le.x-$.x)**2+(Le.y-$.y)**2<.42*(Le.r+$.r)**2){Le.r=Math.min(.0084,Math.hypot($.r,Le.r)),Le.slip=Le.r>.0055;continue}D[Te]=P}B[P]=$;let We=Math.min(.61,Math.abs($.dy)*7);z.setXYZW(P,$.x,$.y,Ie,We),L.setXYZW(P,oe,$.seed,we,-$.dx*5),P++}B.length=P,U.instanceCount=P,z.needsUpdate=L.needsUpdate=!0}return function(Me,O,Ee,ye=1.65){let ve=Number.isFinite(ye)?Math.max(0,Math.min(2.5,ye)):1.65,fe=ve/1.65,Se=O.wipe||0,he=O.light||0,P=O.lamp||0,w=O.wash||0,K=O.defrost?1:(O.heat||0)*.066;if(T.dayMode.value=O.day?1:0,T.canBend.value=+(O.quality>0),T.lantern.value.set(.294+.063*(O.lampX||0),.924+.052*(O.lampZ||0)),T.lamp.value=P,T.cold.value=O.cold?1:0,T.traffic.value=O.traffic||0,T.beam.value=he===2?1:he*.66,ie.color.setScalar(.39+.91*P+.18*he),Z+=(.12-.108*K-Z)*(1-Math.exp(-Me*(.058+.63*K))),T.mist.value=Z*Math.min(1,fe),Se!==k)for(let we of V)we.model.rotation.z=we.start+(we.end-we.start)*Se;if(j=w>0?3.8:Math.max(0,j-Me),!ve&&!j){N.visible&&(N.visible=G.visible=!1,B.length=U.instanceCount=0,h.clearRect(-.01,-.01,1.5+.02,n+.02),T.smear.value=F=J=y=0),Y=0,k=Se,X=w;return}N.visible=G.visible=!0;let $=ve!==Y;if($){let we=(ve-Math.max(0,Y))/1.65;if(we<0){h.globalCompositeOperation="destination-out",h.globalAlpha=Math.min(1,1-ve/Y),h.fillRect(0,0,1.5,n),h.globalCompositeOperation="source-over";for(let Te of B)!Te.wash&&s()*Y>ve&&(Te.life=0)}else if(we>0){d(1920*we,K),p(11440*we),_(216*we);for(let Te=0;Te<Math.ceil(482*we);Te++)q(s()*1.5,s()*n,K,!0)}Y=ve}if(Me<=0&&!$)return;J+=Me,y+=Me;let ce=Se!==k,oe=Math.min(1,Math.abs(Ee.speed||0)/24);T.smear.value=ce?Math.min(1,fe+w):T.smear.value*Math.exp(-Me*(.87+.96*K));let Ie=J>=.097;if(Ie&&(y>.8-.46*K&&(h.globalCompositeOperation="destination-out",h.globalAlpha=1-Math.exp(-y*(.049+.081*oe+K*.24)),h.fillRect(0,0,1.5,n),h.globalCompositeOperation="source-over",y=0),d(Math.floor((82+193*oe)*fe*J),K),p(Math.floor((204+171*oe)*fe*J)),s()<.49*fe&&!K&&_(1),J=0),me(Me,K,oe,ve,Ee,w,Ie,Se),!$&&!Ie&&!ce&&w===0){X=w;return}if(w>0&&(w>X||w>1.08))for(let we of[.32,.94])for(let Te=0;Te<Math.ceil(720*Me);Te++){let We=Math.sqrt(s());v(we+We*(s()-.5)*.53,.033+We*(.115+.24*s()),s()*.009+.001,.63,!0)}if(ce)for(let we of V)S(we,k,Se);k=Se,X=w,f.needsUpdate=!0}}function Yf({s:i,opt:e,action:t,save:n,sound:r,ym:s,bind:o}){let a=B=>document.getElementById(B),c={back:"M6 4h2v16H6z M19 4v16L8 12z",next:"M16 4h2v16h-2z M5 4l11 8-11 8z",play:"M6 3.8v16.4l14-8.2z",pause:"M5 4h5v16H5z M14 4h5v16h-5z",list:"M3 5h14v2H3z M3 11h10v2H3z M3 17h8v2H3z M15 12l7 4.5-7 4.5z",close:"M5 6.4 6.4 5l5.6 5.6L17.6 5 19 6.4 13.4 12l5.6 5.6-1.4 1.4L12 13.4 6.4 19 5 17.6l5.6-5.6z",file:"M2 5h8l2 2h10v13H2z M11 9v3H8v2h3v3h2v-3h3v-2h-3V9z"},l=B=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="'+c[B]+'"/></svg>',u=(B,D,q)=>'<button type="button" id="'+B+'" data-action="'+D+'">'+l(q)+"</button>",h=a("deck");h.innerHTML=`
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
  </div>`;let f=a("dBar"),m=a("dList"),g=a("dTracks"),v=a("dNote"),d=a("dHint"),p=a("pause"),_={Digit5:"\u0421\u043C\u0435\u043D\u0438\u0442\u044C \u0430\u0440\u043E\u043C\u0430\u0442\u0438\u0437\u0430\u0442\u043E\u0440",KeyO:"\u041C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u0430",KeyY:"\u042F\u043D\u0434\u0435\u043A\u0441 \u041C\u0443\u0437\u044B\u043A\u0430 \u0438 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438",KeyK:"\u0418\u0433\u0440\u0430\u0442\u044C",KeyL:"\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0430\u0443\u0434\u0438\u043E\u0444\u0430\u0439\u043B\u044B",BracketLeft:"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0439 \u0442\u0440\u0435\u043A",BracketRight:"\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u0442\u0440\u0435\u043A",Minus:"\u0422\u0438\u0448\u0435",Equal:"\u0413\u0440\u043E\u043C\u0447\u0435",Digit2:"\u042D\u0444\u0444\u0435\u043A\u0442 \u0440\u0430\u0434\u0438\u043E"},T=i.radioFx||.67,x=i.volume||.48,C=r.tracks(),b="",R=-1,N=i.trackIndex,A,E=B=>String(B).padStart(2,"0"),U=B=>Math.floor(B/60)+":"+E(Math.floor(B%60)),z=B=>Math.round(B*100);function L(){for(let[B,D,q]of[["dRange","dFx",i.radioFx],["dLevel","dVol",i.volume]]){let re=z(q);a(B).value=re,a(B).style.setProperty("--pos",re+"%"),a(B).setAttribute("aria-valuetext",re+"%"),a(D).textContent=re+"%"}a("dFM").setAttribute("aria-pressed",!!i.radioFx),a("dMute").setAttribute("aria-pressed",!i.volume),a("dMute").setAttribute("aria-label",i.volume?"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A \u043C\u0443\u0437\u044B\u043A\u0438":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A \u043C\u0443\u0437\u044B\u043A\u0438")}function G(B,D){let q=Math.max(0,Math.min(1,z(D)/100));B==="volume"?(i.radioKey=q>i.volume?"Equal":"Minus",i.radioTouch=.6,q&&(x=q)):q&&(T=q),i[B]=e[B]=q,n(),L()}function ie(){G("radioFx",i.radioFx?0:T)}function I(){return m.hidden?!1:(m.hidden=!0,a("dDial").setAttribute("aria-expanded","false"),!0)}function V(B){if(m.hidden)return;g.querySelector("[aria-current]")?.removeAttribute("aria-current");let D=g.children[i.trackIndex];D?.setAttribute("aria-current","true"),B&&D?.scrollIntoView({block:"nearest"})}function S(){if(!I()){if(!g.childElementCount){let B=document.createDocumentFragment();C.forEach((D,q)=>{let re=document.createElement("button");re.dataset.track=q,re.innerHTML="<small>"+E(q+1)+"</small><span></span>"+l("play"),re.querySelector("span").textContent=D,re.title=D,B.append(re)}),g.append(B)}m.hidden=!1,a("dDial").setAttribute("aria-expanded","true"),V(!0)}}function y(){C=r.tracks(),I(),g.replaceChildren(),b=""}function J(B){if(N=i.trackIndex,i.paused||i.deck||i.ym)return;let D=B==="Digit2"?i.radioFx?"\u042D\u0444\u0444\u0435\u043A\u0442 FM   "+z(i.radioFx)+"%":"\u0427\u0438\u0441\u0442\u044B\u0439 \u0437\u0432\u0443\u043A":B==="Minus"||B==="Equal"?"\u0413\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u044C   "+z(i.volume)+"%":i.audioError||(i.playing?"\u25B6  ":"\u2161  ")+i.track;v.textContent=D,v.hidden=!1,clearTimeout(A),A=setTimeout(()=>v.hidden=!0,1950)}function k(){if(i.paused||i.ym||(i.trackIndex!==N&&(J(),V(!0)),!i.deck))return;let B=i.trackTitle,D=[i.trackIndex,i.playing,i.radioFx,i.audioError].join("/");D!==b&&(b=D,a("dPlay").innerHTML=l(i.playing?"pause":"play"),a("dPlay").setAttribute("aria-label",i.playing?"\u041F\u0430\u0443\u0437\u0430":"\u0418\u0433\u0440\u0430\u0442\u044C"),a("dPlay").title=(i.playing?"\u041F\u0430\u0443\u0437\u0430":"\u0418\u0433\u0440\u0430\u0442\u044C")+" \xB7 "+o("KeyK"),a("dCount").textContent=E(i.trackIndex+1)+" / "+E(C.length),a("dSource").textContent=(i.radioFx?"FM":"HI-FI")+(i.playing?"":" \xB7 \u2161"),a("dSong").textContent=i.audioError||B,a("dDial").setAttribute("aria-label",B+" \xB7 \u0421\u043F\u0438\u0441\u043E\u043A \u0442\u0440\u0435\u043A\u043E\u0432"),a("dDial").title=B+" \xB7 \u0421\u043F\u0438\u0441\u043E\u043A \u0442\u0440\u0435\u043A\u043E\u0432",V(!0),R=-1);let q=i.trackTime||0;Math.floor(q*5)!==R&&(R=Math.floor(q*5),a("dTime").textContent=U(q)+(i.trackDuration?" / "+U(i.trackDuration):""),a("dProgress").style.transform="scaleX("+Math.min(1,q/(i.trackDuration||1))+")")}function X(){if(i.deck&&i.ym){let B=Math.min(.83,(innerWidth-38)/560,(innerHeight-96)/380);a("ySlot").style.setProperty("--scale",Math.max(.25,B))}}function j(){Z(),I(),v.hidden=!0,h.hidden=!i.deck||i.ym;let B=i.deck&&i.ym;if(p.setAttribute("aria-label",B?"\u041F\u043B\u0435\u0435\u0440 \u042F\u043D\u0434\u0435\u043A\u0441\u0430":"\u041F\u0430\u0443\u0437\u0430"),p.classList.toggle("quick",B),i.paused||(p.hidden=!B),!!i.deck)if(B)a("ym").hidden=!1,a("yReturn").textContent="\u041A \u0440\u0443\u043B\u044E  \xB7  "+o("KeyO"),a("scroller").scrollTop=0,X();else{for(let D of f.querySelectorAll("button[data-action]")){let q=D.dataset.action,re=q==="KeyO"?"\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u043C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u0443":_[q];D.title=re+" \xB7 "+o(q),D.setAttribute("aria-label",re)}b="",L(),k()}}function Z(B,D){if(d.hidden=!B||!_[D]||i.paused,d.hidden)return;let q=i.ym&&D!=="KeyL"&&D!=="Digit5"?"\u041F\u043B\u0435\u0435\u0440 \u042F\u043D\u0434\u0435\u043A\u0441\u0430":D==="KeyK"&&i.playing?"\u041F\u0430\u0443\u0437\u0430":_[D];d.textContent=q+"  \xB7  "+o(D),d.style.left=Math.max(6,Math.min(innerWidth-d.offsetWidth-6,B.clientX+12))+"px",d.style.top=Math.max(4,B.clientY-39)+"px"}function F(B){if(B.ctrlKey||B.metaKey||!B.deltaY||i.ym||i.paused)return;B.preventDefault();let D=B.target===a("dRange")?"radioFx":"volume",q=Math.min(5,Math.max(1,Math.round(Math.abs(B.deltaY)/20)))/100;G(D,i[D]-Math.sign(B.deltaY)*q),J(D==="volume"?"Equal":"Digit2")}function Y(){a("game").focus({preventScroll:!0})}return h.addEventListener("click",B=>{let D=B.target.closest("button");if(D){if(r.unlock(),D.dataset.action)t(D.dataset.action,!0);else if(D.hasAttribute("data-track")){let q=Number(D.dataset.track);i.radioKey=q<i.trackIndex?"BracketLeft":"BracketRight",i.radioTouch=.6,r.select(q),r.fx("click"),I()}else D.id==="dDial"?S():D.id==="dFold"?I():D.id==="dMute"&&G("volume",i.volume?0:x);k(),i.paused||Y()}}),a("dRange").oninput=B=>G("radioFx",B.target.value/100),a("dLevel").oninput=B=>G("volume",B.target.value/100),f.addEventListener("wheel",F,{passive:!1}),a("yReturn").onclick=()=>{t("KeyO"),Y()},a("yChange").onclick=()=>t("KeyY"),a("yRadio").onclick=()=>{s.disconnect(),j(),Y()},addEventListener("resize",X),{show:j,update:k,flip:ie,adjust:G,fold:I,hint:Z,notice:J,library:y,wheel:F}}function Kf(i){let e=String(i??"").trim();if(e.length>4096)return null;/^<iframe\s/i.test(e)&&(e=e.match(/\ssrc\s*=\s*["']([^"']+)["']/i)?.[1]||""),e.startsWith("//")&&(e="https:"+e),/^music\.yandex\./i.test(e)&&(e="https://"+e);let t;try{t=new URL(e)}catch{return null}if(!/^https?:$/.test(t.protocol)||t.username||t.password||t.port||!/^music\.yandex\.(ru|com|by|kz|uz|net|com\.tr)$/.test(t.hostname))return null;let n=t.pathname.replace(/^\/(iframe\/?)?/,"").replace(/\/+$/,"");!n&&t.hash&&(n=t.hash.replace(/^#\/?/,"").split("?")[0]);let r=n.match(/^track\/(\d{1,15})\/(\d{1,15})$/);r&&(n="album/"+r[2]+"/track/"+r[1]);let s=n.match(/^users\/([a-z0-9_@.-]{1,100})\/playlists\/(\d{1,15})$/i);s&&(n="playlist/"+s[1]+"/"+s[2]);let o=n.match(/^artist\/(\d{1,15})(?:\/(?:tracks|albums|info|similar|compilations))?$/);o&&(n="artist/"+o[1]);let a=/^(?:album\/\d{1,15}\/)?track\/\d{1,15}$/.test(n),c=/^album\/\d{1,15}$/.test(n),l=/^playlists\/(?:[a-z]{1,10}\.)?[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(n),u=n.match(/^playlist\/([a-z0-9_@.-]{1,100})\/(\d{1,15})$/i);if(!(o||a||c||l||u)||u&&/^\.+$/.test(u[1]))return null;let h="https://music.yandex.ru/";return{url:h+(u?"users/"+u[1]+"/playlists/"+u[2]:n),src:h+"iframe/"+n,track:a,artist:!!o}}function Zf(i,e,t){let n=v=>document.getElementById(v),r=n("musicUrl"),s=n("yMessage"),o=n("ySlot"),a=n("yLink"),c=n("yVisit"),l="N5-Music-URL",u=null,h=v=>{s.textContent=v};function f(){i.ym=!1,u=null,o.replaceChildren(),o.hidden=!0,n("yStop").hidden=!0,n("yConnect").textContent="\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u044C",n("yStatus").textContent="\u041F\u043E \u0441\u0441\u044B\u043B\u043A\u0435",c.href="https://music.yandex.ru/",c.textContent="\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u042F\u043D\u0434\u0435\u043A\u0441 \u041C\u0443\u0437\u044B\u043A\u0443 \u2197",h("\u0412\u0441\u0442\u0430\u0432\u044C \u0441\u0441\u044B\u043B\u043A\u0443 \u0438\u0437 \u043C\u0435\u043D\u044E \xAB\u041F\u043E\u0434\u0435\u043B\u0438\u0442\u044C\u0441\u044F\xBB. \u0412\u0445\u043E\u0434 \u0432 \u0441\u0432\u043E\u0439 \u0430\u043A\u043A\u0430\u0443\u043D\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u0443 \u042F\u043D\u0434\u0435\u043A\u0441\u0430.")}function m(){f(),t()}function g(){let v=Kf(r.value);if(!v){r.setCustomValidity("\u041D\u0443\u0436\u043D\u0430 \u0441\u0441\u044B\u043B\u043A\u0430 music.yandex.ru \u043D\u0430 \u0438\u0441\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044F, \u0442\u0440\u0435\u043A, \u0430\u043B\u044C\u0431\u043E\u043C \u0438\u043B\u0438 \u043E\u0442\u043A\u0440\u044B\u0442\u044B\u0439 \u043F\u043B\u0435\u0439\u043B\u0438\u0441\u0442."),r.reportValidity();return}if(r.value=v.url,i.playing&&e.toggle(),!u||u.src!==v.src){let d=document.createElement("iframe");d.title="\u041F\u043B\u0435\u0435\u0440 \u042F\u043D\u0434\u0435\u043A\u0441 \u041C\u0443\u0437\u044B\u043A\u0438",d.allow="autoplay; encrypted-media; fullscreen",d.referrerPolicy="no-referrer",d.src=v.src,d.height="414",o.hidden=!1,o.replaceChildren(d),u=d}i.ym=!0,c.href=v.url,c.textContent="\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0432 \u042F\u043D\u0434\u0435\u043A\u0441 \u041C\u0443\u0437\u044B\u043A\u0435 \u2197",n("yStatus").textContent="\u041F\u043B\u0435\u0435\u0440 \u042F\u043D\u0434\u0435\u043A\u0441\u0430",n("yStop").hidden=!1,n("yConnect").textContent="\u0417\u0430\u043C\u0435\u043D\u0438\u0442\u044C",h(v.artist?"\u0412\u044B\u0431\u0435\u0440\u0438 \u043F\u0435\u0441\u043D\u044E \u0432 \u043F\u043B\u0435\u0435\u0440\u0435 \u0438 \u043D\u0430\u0436\u043C\u0438 \u25B6, \u0437\u0430\u0442\u0435\u043C \xAB\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C\xBB. \u0412 \u043F\u043E\u0435\u0437\u0434\u043A\u0435 \u043E\u0442\u043A\u0440\u043E\u0439 \u044D\u0442\u043E\u0442 \u0436\u0435 \u043F\u043B\u0435\u0435\u0440 \u0441 \u043C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u044B.":"\u041D\u0430\u0436\u043C\u0438 \u25B6 \u0432 \u043F\u043B\u0435\u0435\u0440\u0435, \u0437\u0430\u0442\u0435\u043C \xAB\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C\xBB. \u0415\u0441\u043B\u0438 \u043F\u043B\u0435\u0435\u0440 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D, \u043E\u0442\u043A\u0440\u043E\u0439 \u0441\u0441\u044B\u043B\u043A\u0443 \u0443 \u042F\u043D\u0434\u0435\u043A\u0441\u0430. \u0421\u0432\u043E\u0435\u0439 \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u043E\u0439 \u0443\u043F\u0440\u0430\u0432\u043B\u044F\u0439 \u043D\u0430 \u0441\u0430\u0439\u0442\u0435 \u0441\u0435\u0440\u0432\u0438\u0441\u0430.");try{localStorage.setItem(l,v.url)}catch{}t()}f();try{r.value=Kf(localStorage.getItem(l))?.url||""}catch{}return a.onsubmit=v=>{v.preventDefault(),g()},r.oninput=()=>r.setCustomValidity(""),n("yStop").onclick=()=>{r.value="",r.setCustomValidity("");try{localStorage.removeItem(l)}catch{}m()},{disconnect:m}}function $f({garageUI:i,opt:e,preset:t,s:n,car:r,maps:s,save:o,action:a,world:c,resize:l,pause:u,sound:h}){let f=X=>document.getElementById(X),m=f("pane"),g=document.querySelector("nav"),v={packed:"\u0423\u043A\u0430\u0442\u0430\u043D\u043D\u044B\u0439 \u0441\u043D\u0435\u0433",loose:"\u0420\u044B\u0445\u043B\u044B\u0439 \u0441\u043D\u0435\u0433",wet:"\u041C\u043E\u043A\u0440\u044B\u0439 \u0430\u0441\u0444\u0430\u043B\u044C\u0442",ice:"\u041B\u0451\u0434",slush:"\u0421\u043D\u0435\u0436\u043D\u0430\u044F \u043A\u0430\u0448\u0430"},d=f("scroller"),p=Zf(n,h,S),_={Digit7:"\u041A\u0430\u0440\u0442\u0430 \u0440\u0430\u0439\u043E\u043D\u0430",Digit6:"\u0413\u0430\u0440\u0430\u0436 \u0438 \u043C\u0430\u0433\u0430\u0437\u0438\u043D",Digit5:"\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430 \u0441\u0430\u043B\u043E\u043D\u0430",Digit4:"\u0421\u043C\u0435\u043D\u0438\u0442\u044C \u0434\u0435\u043D\u044C \u0438 \u043D\u043E\u0447\u044C",Digit3:"\u0421\u043C\u0435\u043D\u0438\u0442\u044C \u0432\u0438\u0434 \u043A\u0430\u043C\u0435\u0440\u044B",Digit1:"\u0412\u0438\u0434 \u0438\u0437 \u0441\u0430\u043B\u043E\u043D\u0430",KeyY:"\u042F\u043D\u0434\u0435\u043A\u0441 \u041C\u0443\u0437\u044B\u043A\u0430",Enter:"\u0417\u0430\u0436\u0438\u0433\u0430\u043D\u0438\u0435",KeyW:"\u0413\u0430\u0437",KeyS:"\u0422\u043E\u0440\u043C\u043E\u0437 \u0438 \u0437\u0430\u0434\u043D\u0438\u0439 \u0445\u043E\u0434",KeyA:"\u041F\u043E\u0432\u043E\u0440\u043E\u0442 \u0432\u043B\u0435\u0432\u043E",KeyD:"\u041F\u043E\u0432\u043E\u0440\u043E\u0442 \u0432\u043F\u0440\u0430\u0432\u043E",Space:"\u0420\u0443\u0447\u043D\u0438\u043A",Period:"\u041F\u0435\u0440\u0435\u0434\u0430\u0447\u0430 \u0432\u044B\u0448\u0435",Comma:"\u041F\u0435\u0440\u0435\u0434\u0430\u0447\u0430 \u043D\u0438\u0436\u0435",ShiftLeft:"\u0421\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0435",KeyU:"\u041F\u043E\u043C\u043E\u0449\u044C \u0441 \u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0430\u043C\u0438",KeyF:"\u0411\u043B\u0438\u0436\u043D\u0438\u0439 \u0441\u0432\u0435\u0442",KeyG:"\u0414\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0432\u0435\u0442",KeyQ:"\u041B\u0435\u0432\u044B\u0439 \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u043D\u0438\u043A",KeyR:"\u041F\u0440\u0430\u0432\u044B\u0439 \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u043D\u0438\u043A",KeyV:"\u0410\u0432\u0430\u0440\u0438\u0439\u043A\u0430",KeyE:"\u041E\u0434\u0438\u043D \u0432\u0437\u043C\u0430\u0445",KeyC:"\u0420\u0435\u0436\u0438\u043C \u0449\u0451\u0442\u043E\u043A",KeyT:"\u041E\u043C\u044B\u0432\u0430\u0442\u0435\u043B\u044C",KeyB:"\u041F\u0435\u0447\u043A\u0430",KeyN:"\u041E\u0431\u0434\u0443\u0432 \u0441\u0442\u0435\u043A\u043B\u0430",KeyZ:"\u041E\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u0441\u0442\u0435\u043A\u043B\u043E",KeyX:"\u041F\u043E\u0434\u043D\u044F\u0442\u044C \u0441\u0442\u0435\u043A\u043B\u043E",KeyJ:"\u0421\u0438\u0433\u043D\u0430\u043B",KeyI:"\u0412\u0437\u0433\u043B\u044F\u0434 \u043D\u0430 \u0434\u043E\u0440\u043E\u0433\u0443",Tab:"\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0432 \u0437\u0435\u0440\u043A\u0430\u043B\u043E, \u043F\u043E\u043A\u0430 \u043D\u0430\u0436\u0430\u0442\u0430",KeyO:"\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u0443",Digit2:"\u042D\u0444\u0444\u0435\u043A\u0442 \u0440\u0430\u0434\u0438\u043E",KeyK:"\u041F\u0443\u0441\u043A \u0438 \u043F\u0430\u0443\u0437\u0430",BracketLeft:"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0439 \u0442\u0440\u0435\u043A",BracketRight:"\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u0442\u0440\u0435\u043A",Minus:"\u0422\u0438\u0448\u0435",Equal:"\u0413\u0440\u043E\u043C\u0447\u0435",KeyL:"\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0430\u0443\u0434\u0438\u043E\u0444\u0430\u0439\u043B\u044B",KeyM:"\u0420\u0435\u043C\u043E\u043D\u0442 \u043D\u0430 \u0434\u043E\u0440\u043E\u0433\u0435",KeyP:"\u0412\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u0434\u043E\u043C\u043E\u0439",Digit0:"\u0412\u044B\u0435\u0445\u0430\u0442\u044C \u043D\u0430 \u043F\u0430\u0440\u043A\u043E\u0432\u043A\u0443",KeyH:"\u041F\u043E\u0434\u0441\u043A\u0430\u0437\u043A\u0438"},T=["\u041F\u043E\u0435\u0437\u0434\u043A\u0430","\u041A\u0430\u043C\u0435\u0440\u0430","\u041A\u043B\u0430\u0432\u0438\u0448\u0438","\u0420\u0443\u043B\u044C","\u041C\u0443\u0437\u044B\u043A\u0430","\u0421\u0430\u043B\u043E\u043D","\u0413\u0430\u0440\u0430\u0436"],x=0,C=null,b=X=>({Period:">",Comma:"<",ArrowLeft:"\u2190",ArrowRight:"\u2192",ArrowUp:"\u2191",ArrowDown:"\u2193",BracketLeft:"[",BracketRight:"]",Minus:"\u2212",Equal:"+",Space:"\u041F\u0440\u043E\u0431\u0435\u043B",ShiftLeft:"Shift",ShiftRight:"Shift R"})[X]||X.replace(/^Key|^Digit/,""),R=X=>b(s[X]||X),N=Yf({s:n,opt:e,action:a,save:o,sound:h,ym:p,bind:R}),A=(X,j)=>'<div class="line"><span>'+X+"</span>"+j+"</div>",E=(X,j)=>'<button id="'+X+'">'+j+"</button>",U=(X,j)=>'<label class="line">'+j+'<input type=checkbox data-k="'+X+'" '+(e[X]?"checked":"")+"></label>";function z(X,j,Z,F,Y=1,B=""){return'<label class="slider"><div class="title">'+j+"<output>"+e[X]+B+'</output></div><input data-k="'+X+'" type="range" min="'+Z+'" max="'+F+'" step="'+Y+'" value="'+e[X]+'" data-unit="'+B+'"></label>'}function L(X,j,Z,F=0){return A(j,'<select data-k="'+X+'">'+Z.map((Y,B)=>"<option "+(B+F===e[X]?"selected":"")+' value="'+(B+F)+'">'+Y+"</option>").join("")+"</select>")}function G(X,j){return'<label class="slider"><div class="title">'+j+"<output>"+Math.round(e[X]*100)+'%</output></div><input type="range" min="0" max="1" step="0.01" value="'+e[X]+'" data-k="'+X+'"></label>'}function ie(){let X=f("map"),j=X.getContext("2d");j.scale(1.14,1.14),j.translate(344,340),j.strokeStyle="#1c252b",j.lineWidth=1;for(let Z=-350;Z<450;Z+=50)j.beginPath(),j.moveTo(-400,Z),j.lineTo(400,Z),j.moveTo(Z,-400),j.lineTo(Z,250),j.stroke();j.lineCap=j.lineJoin="round",j.fillStyle="#525f62",j.fillRect(22,12,45,43);for(let Z of c.road.paths.slice().reverse()){j.beginPath();for(let{x:F,z:Y}of Z.a)j.lineTo(F,Y);Z.loop&&j.closePath(),j.strokeStyle=Z.kind==="forest"?"#94bcb4":"#566368",j.lineWidth=Z.w*.75,j.stroke()}j.strokeStyle="#c2c3b8",j.lineWidth=3,j.strokeRect(-21,-11,42,12),j.font="bold 19px Arial",j.fillStyle="#c5dcd5",j.fillText("\u041E\u0431\u044A\u0435\u0437\u0434\u043D\u0430\u044F",-144,-175),j.fillStyle="#dde2dd",j.fillText("\u041F\u0430\u0440\u043A\u043E\u0432\u043A\u0430",79,35),j.fillText("\u0414\u0432\u043E\u0440",20,111),j.fillStyle="#ff994e",j.translate(r.x,r.z),j.rotate(r.yaw),j.beginPath(),j.moveTo(0,-18),j.lineTo(12,11),j.lineTo(0,7),j.lineTo(-12,11),j.closePath(),j.strokeStyle="#121415",j.lineWidth=5,j.stroke(),j.fill()}let I={cabin:"\u041E\u0431\u0449\u0438\u0439 \u0432\u0438\u0434",wheel:"\u0420\u0443\u043B\u044C",wood:"\u0412\u0441\u0442\u0430\u0432\u043A\u0438",scent:"\u041F\u043E\u0434\u0432\u0435\u0441\u043A\u0430"};function V(){let X=n.studio,j=Object.entries(I).map(([F,Y])=>'<button data-inspect="'+F+'" class="'+(F===X?"active":"")+'">'+Y+"</button>").join(""),Z="";for(let[F,[Y,...B]]of Object.entries(Qi)){let D=e[F],q=F==="fresh"||F==="texture",re=B.map(([me,te],Me)=>{let O=q?te:'<i style="--dye:'+te+'"></i>';return'<button type="button" aria-pressed="'+(D===Me)+'" aria-label="'+Y+" \xB7 "+me+'" title="'+me+'" data-part="'+F+'" data-number="'+Me+'">'+O+"</button>"}).join("");Z+='<section class="choice"><div class="title"><strong>'+Y+"</strong><span>"+B[D][0]+'</span></div><div class="'+(q?"scents":"tones")+'">'+re+"</div></section>"}m.innerHTML='<div class="inspect">'+j+"</div>"+Z+'<button id="stockInterior">\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u0437\u0430\u0432\u043E\u0434\u0441\u043A\u043E\u0439 \u0441\u0430\u043B\u043E\u043D</button>'}n.refreshGarage=()=>{x===6&&n.garage&&S()};function S(){let X=n.studio;n.studio=x===5?X||"cabin":null,f("pause").classList.toggle("studio",x===5||x===6),i.enter(x===6),f("pause").classList.toggle("garage",x===6),(n.preview||X||n.studio)&&(n.preview=null,l());let j=d.scrollTop;g.innerHTML=T.map((Y,B)=>'<button data-tab="'+B+'" class="'+(B===x?"active":"")+'">'+Y+"</button>").join(""),document.querySelector("time").textContent=n.clock,f("ym").hidden=x!==4,f("pause").classList.toggle("withMusic",x===4);let Z='<div class="pair viewmode daylight" role="group" aria-label="\u0412\u0440\u0435\u043C\u044F \u0441\u0443\u0442\u043E\u043A"><button data-sun="day" aria-pressed="'+n.day+'" class="'+(n.day?"active":"")+'">\u0414\u0435\u043D\u044C</button><button data-sun="night" aria-pressed="'+!n.day+'" class="'+(n.day?"":"active")+'">\u041D\u043E\u0447\u044C</button></div>',F=()=>'<div class="pair viewmode"><button data-view="in" class="'+(n.exterior?"":"active")+'">\u0421\u0430\u043B\u043E\u043D\u3000'+R("Digit1")+'</button><button data-view="out" class="'+(n.exterior?"active":"")+'">\u041E\u0442 \u0442\u0440\u0435\u0442\u044C\u0435\u0433\u043E \u043B\u0438\u0446\u0430\u3000'+R("Digit3")+"</button></div>";if(x===0){let Y=r.disabled?"\u041D\u0435\u0442 \u0445\u043E\u0434\u0430":r.damage>.02?"\u041F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u044F "+Math.round(r.damage*100)+"%":r.running?"\u041C\u043E\u0442\u043E\u0440 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442":"\u041C\u043E\u0442\u043E\u0440 \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D";if(m.innerHTML=F()+Z+'<div class="title"><strong>'+i.name()+"</strong><span>"+Y+'</span></div><canvas id="map" width=680 height=640></canvas><div class="pair">'+E("repair","\u0420\u0435\u043C\u043E\u043D\u0442")+E("park","\u041D\u0430 \u043F\u0430\u0440\u043A\u043E\u0432\u043A\u0443")+E("home","\u0414\u043E\u043C\u043E\u0439")+"</div><p>"+R("Enter")+" \u0437\u0430\u0436\u0438\u0433\u0430\u043D\u0438\u0435\u3000 "+R("KeyF")+" \u0444\u0430\u0440\u044B\u3000 "+R("KeyE")+" \u0434\u0432\u043E\u0440\u043D\u0438\u043A\u0438<br>"+["KeyW","KeyA","KeyS","KeyD"].map(R).join(" ")+" \u0438\u043B\u0438 \u0441\u0442\u0440\u0435\u043B\u043A\u0438\u3000 "+R("Space")+" \u0440\u0443\u0447\u043D\u0438\u043A\u3000 "+R("KeyH")+" \u043F\u043E\u0434\u0441\u043A\u0430\u0437\u043A\u0438<br>"+R("Digit0")+" \u043F\u0430\u0440\u043A\u043E\u0432\u043A\u0430\u3000 "+R("KeyP")+" \u0434\u0432\u043E\u0440\u3000 "+R("KeyM")+" \u0440\u0435\u043C\u043E\u043D\u0442</p>"+L("quality","\u0413\u0440\u0430\u0444\u0438\u043A\u0430",["\u042D\u043A\u043E\u043D\u043E\u043C\u043D\u0430\u044F","\u041E\u0431\u044B\u0447\u043D\u0430\u044F","\u0412\u044B\u0441\u043E\u043A\u0430\u044F"])+U("adaptive","\u041F\u043E\u0434\u0441\u0442\u0440\u0430\u0438\u0432\u0430\u0442\u044C \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u0435 \u043F\u043E\u0434 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0443")+U("arcade","\u0410\u0440\u043A\u0430\u0434\u043D\u044B\u0439 \u0434\u0440\u0438\u0444\u0442")+U("sport","\u0423\u0441\u043A\u043E\u0440\u0435\u043D\u043D\u044B\u0439 \u0440\u0430\u0437\u0433\u043E\u043D")+U("manual","\u041F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0442\u044C \u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0438 \u0432\u0440\u0443\u0447\u043D\u0443\u044E")+"<p>\u041C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u0430 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043A\u043B\u0430\u0432\u0438\u0448\u0435\u0439 "+R("KeyO")+", \u042F\u043D\u0434\u0435\u043A\u0441 \u041C\u0443\u0437\u044B\u043A\u0430 \u2014 "+R("KeyY")+". \u0423\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0439 "+R("Tab")+", \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043D\u0430\u0437\u0430\u0434. \u0412\u0440\u0430\u0449\u0430\u0439 \u043A\u0430\u043C\u0435\u0440\u0443 \u043C\u044B\u0448\u044C\u044E. \u041F\u0440\u0430\u0432\u044B\u0439 \u043A\u043B\u0438\u043A \u0438\u043B\u0438 "+R("KeyI")+" \u0432\u0435\u0440\u043D\u0451\u0442 \u0432\u0437\u0433\u043B\u044F\u0434 \u043D\u0430 \u0434\u043E\u0440\u043E\u0433\u0443. \u041D\u0430 \u043F\u0440\u0438\u0431\u043E\u0440\u043D\u043E\u0439 \u043F\u0430\u043D\u0435\u043B\u0438 \u043C\u043E\u0436\u043D\u043E \u043D\u0430\u0436\u0438\u043C\u0430\u0442\u044C \u043A\u043D\u043E\u043F\u043A\u0438.</p>",m.insertAdjacentHTML("beforeend",'<p class="credits">\u041C\u043E\u0434\u0435\u043B\u044C <a target="_blank" rel="noopener noreferrer" href="https://sketchfab.com/3d-models/bmw-e34-stance-style-ffe1a3a1bcb34e0bb80f1aa41c9edb46">BMW E34 [stance style]</a> \xB7 Myedsu<br>\u0414\u0438\u0441\u043A\u0438 <a target="_blank" rel="noopener noreferrer" href="https://sketchfab.com/3d-models/bbs-lm-93fbcf56ebab4be99f00b8b1246b6010">BBS LM</a> \xB7 Lexyc16\u3000<a target="_blank" rel="noopener noreferrer" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a><br>\u0414\u043B\u044F \u0438\u0433\u0440\u044B \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u044B \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B, \u0441\u0432\u0435\u0442, \u043F\u043E\u0434\u0432\u0435\u0441\u043A\u0430, \u043D\u043E\u043C\u0435\u0440\u043D\u044B\u0435 \u0437\u043D\u0430\u043A\u0438 \u0438 \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u044F.</p><p class="credits">\u0412\u0410\u0417-2101 \xB7 <a target="_blank" rel="noopener noreferrer" href="https://sketchfab.com/3d-models/vaz-2101-8a6f1eea0c2c4a0fa8dcc793ea48c00b">headless</a> \xB7 <a target="_blank" rel="noopener noreferrer" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a><br>Mercedes-Benz W140 \xB7 <a target="_blank" rel="noopener noreferrer" href="https://github.com/drivesim-org/driving-simulator.blend/tree/312e79f9c1c70b78193965b8e69934f9a77caf85/models/mb_w140">drivesim-org</a> \xB7 <a target="_blank" rel="noopener noreferrer" href="https://github.com/mark222222220/night-five/blob/main/W140-LICENSE.txt">AGPL-3.0-only</a><br>\u0414\u043B\u044F \u043E\u0431\u0435\u0438\u0445 \u043C\u0430\u0448\u0438\u043D \u0430\u0434\u0430\u043F\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u044B \u0441\u0435\u0442\u043A\u0438, \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B, \u043E\u043F\u0442\u0438\u043A\u0430 \u0438 \u043A\u043E\u043B\u0451\u0441\u0430.</p><p class="credits">\u0412\u0410\u0417-2109 \xB7 <a target="_blank" rel="noopener noreferrer" href="https://sketchfab.com/3d-models/ancient-lada-2109-raw-f79bcdfc65804d2ab525bf893ba1e420">Nik</a><br>BMW M5 F10 \xB7 <a target="_blank" rel="noopener noreferrer" href="https://sketchfab.com/3d-models/bmw-m5-2012-b767bf3e6faf46d6b4919254996cb163">Blueky</a><br>Mercedes-Benz 300 D W123 \xB7 <a target="_blank" rel="noopener noreferrer" href="https://sketchfab.com/3d-models/mercedes-benz-300d-w123-8ba814a14e2e41dab69f127bdbf222d8">lazercar</a><br>Mercedes-Benz 300 SL \xB7 <a target="_blank" rel="noopener noreferrer" href="https://sketchfab.com/3d-models/mercedes-benz-300-sl-gullwing-505241c829c540a4921533000736904e">Lexyc16</a><br><a target="_blank" rel="noopener noreferrer" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> \xB7 \u0413\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u044F, \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B, \u043A\u043E\u043B\u0451\u0441\u0430 \u0438 \u0441\u0432\u0435\u0442\u043E\u0442\u0435\u0445\u043D\u0438\u043A\u0430 \u0430\u0434\u0430\u043F\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u044B \u0434\u043B\u044F \u0438\u0433\u0440\u044B. <a target="_blank" rel="noopener noreferrer" href="https://github.com/mark222222220/night-five/blob/main/VEHICLES.md">\u0418\u0441\u0445\u043E\u0434\u043D\u0438\u043A\u0438 \u0438 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F</a></p>'),ie(),f("map").title="\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043A\u0430\u0440\u0442\u0443 \xB7 "+R("Digit7"),f("map").onclick=()=>u(!0,7),r.damage>0){let B=[r.leftLight<.7&&"\u041B\u0435\u0432\u0430\u044F \u0444\u0430\u0440\u0430 \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0430",r.rightLight<.7&&"\u041F\u0440\u0430\u0432\u0430\u044F \u0444\u0430\u0440\u0430 \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0430",r.wheels.some(D=>D.locked)&&"\u0417\u0430\u043A\u043B\u0438\u043D\u0438\u043B\u043E \u043A\u043E\u043B\u0435\u0441\u043E",Math.abs(r.pull)>.014&&"\u041D\u0430\u0440\u0443\u0448\u0435\u043D\u043E \u0440\u0443\u043B\u0435\u0432\u043E\u0435 \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435",!r.running&&"\u0414\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u044C \u0437\u0430\u0433\u043B\u043E\u0445"].filter(Boolean);B.length&&f("map").insertAdjacentHTML("afterend","<p>"+B.join(" \xB7 ")+"</p>")}f("repair").onclick=()=>{a("KeyM",!0),u(!1)},f("home").onclick=()=>{a("KeyP",!0),u(!1)},f("park").onclick=()=>{a("Digit0",!0),u(!1)},f("map").insertAdjacentHTML("afterend",e.arcade?"<p>\u0414\u043B\u044F \u0434\u0440\u0438\u0444\u0442\u0430 \u0440\u0430\u0437\u0433\u043E\u043D\u0438\u0441\u044C \u043D\u0430 \u043F\u0430\u0440\u043A\u043E\u0432\u043A\u0435, \u0434\u0435\u0440\u0436\u0438 \u0433\u0430\u0437 \u0438 \u043F\u043E\u0432\u0435\u0440\u043D\u0438. \u041A\u043E\u0440\u043E\u0442\u043A\u043E \u043D\u0430\u0436\u043C\u0438 "+R("Space")+", \u0447\u0442\u043E\u0431\u044B \u0443\u0432\u0435\u043B\u0438\u0447\u0438\u0442\u044C \u0443\u0433\u043E\u043B \u0437\u0430\u043D\u043E\u0441\u0430. \u041E\u0442\u043F\u0443\u0441\u0442\u0438 \u0440\u0443\u043B\u044C \u0434\u043B\u044F \u0432\u044B\u0445\u043E\u0434\u0430.</p>":"<p>\u0414\u043B\u044F \u0437\u0430\u043D\u043E\u0441\u0430 \u043D\u0430 \u043F\u0430\u0440\u043A\u043E\u0432\u043A\u0435 \u043D\u0430\u0431\u0435\u0440\u0438 45\u201350 \u043A\u043C/\u0447. \u0423\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u044F \u0433\u0430\u0437, \u043D\u0430\u0436\u043C\u0438 "+R("KeyA")+" \u0438 \u043D\u0430 \u043F\u043E\u043B\u0441\u0435\u043A\u0443\u043D\u0434\u044B \u0437\u0430\u0436\u043C\u0438 "+R("Space")+". \u041E\u0442\u043F\u0443\u0441\u0442\u0438 \u0440\u0443\u0447\u043D\u0438\u043A, \u0447\u0435\u0440\u0435\u0437 \u0441\u0435\u043A\u0443\u043D\u0434\u0443 \u043E\u0442\u043F\u0443\u0441\u0442\u0438 "+R("KeyA")+" \u0438 \u0441\u0431\u0440\u043E\u0441\u044C \u0433\u0430\u0437.</p>")}if(x===1&&(m.innerHTML=F()+Z+z("brightness","\u042F\u0440\u043A\u043E\u0441\u0442\u044C \u043A\u0430\u043C\u0435\u0440\u044B",65,155,5,"%")+z("cabMotion","\u0414\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \u043A\u0430\u043C\u0435\u0440\u044B \u0432 \u0441\u0430\u043B\u043E\u043D\u0435",0,100,1,"%")+U("instruments","\u0421\u043F\u0438\u0434\u043E\u043C\u0435\u0442\u0440 \u0438 \u043E\u0447\u043A\u0438 \u0434\u0440\u0438\u0444\u0442\u0430")+U("mapVisible","\u041C\u0438\u043D\u0438-\u043A\u0430\u0440\u0442\u0430")+(n.exterior?"<h2>\u041A\u0430\u043C\u0435\u0440\u0430 \u0437\u0430 \u043C\u0430\u0448\u0438\u043D\u043E\u0439</h2>"+z("chaseDist","\u0420\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0435",4.7,9.5,.1," \u043C")+z("chaseLift","\u0412\u044B\u0441\u043E\u0442\u0430",1.45,3.8,.05," \u043C")+"<p>\u041F\u043E\u0442\u044F\u043D\u0438 \u043C\u044B\u0448\u044C\u044E, \u0447\u0442\u043E\u0431\u044B \u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043C\u0430\u0448\u0438\u043D\u0443. \u041A\u043E\u043B\u0435\u0441\u043E \u043C\u0435\u043D\u044F\u0435\u0442 \u0440\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0435. \u0423\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0439 "+R("Tab")+", \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043D\u0430\u0437\u0430\u0434.</p>":"")+"<h2>\u042D\u0444\u0444\u0435\u043A\u0442\u044B</h2>"+z("grain","\u0417\u0435\u0440\u043D\u043E \u043F\u043B\u0451\u043D\u043A\u0438",0,2.8,.05)+z("precip","\u041A\u0430\u043F\u043B\u0438 \u0438 \u0441\u043D\u0435\u0433 \u043D\u0430 \u0441\u0442\u0435\u043A\u043B\u0435",0,2.5,.05)+z("blur","\u0421\u043C\u0430\u0437 \u0432 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0438",0,1.5,.05)+"<h2>\u041F\u043E\u0441\u0430\u0434\u043A\u0430</h2>"+z("height","\u0412\u044B\u0441\u043E\u0442\u0430",-6,7,.5," \u0441\u043C")+z("seat","\u0412\u043F\u0435\u0440\u0451\u0434 / \u043D\u0430\u0437\u0430\u0434",-5,10,.5," \u0441\u043C")+z("back","\u0421\u043F\u0438\u043D\u043A\u0430",-6,12,.5,"\xB0")+"<h2>\u041E\u0431\u044A\u0435\u043A\u0442\u0438\u0432 \u0438 \u0432\u0437\u0433\u043B\u044F\u0434</h2>"+z("fov","\u041F\u043E\u043B\u0435 \u0437\u0440\u0435\u043D\u0438\u044F",50,88,1,"\xB0")+z("pitch","\u041D\u0430\u043A\u043B\u043E\u043D \u0433\u043E\u043B\u043E\u0432\u044B",-3,25,.5,"\xB0")+z("sens","\u0427\u0443\u0432\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C \u043C\u044B\u0448\u0438",.25,2.7,.05)+z("motion","\u041F\u043E\u043A\u0430\u0447\u0438\u0432\u0430\u043D\u0438\u0435",0,1.5,.05)+z("shake","\u0422\u0440\u044F\u0441\u043A\u0430 \u043F\u0440\u0438 \u0443\u0434\u0430\u0440\u0435",0,1.5,.05)+z("bank","\u041D\u0430\u043A\u043B\u043E\u043D \u0432 \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u0430\u0445",0,10,.5,"\xB0")+U("lead","\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u0443 \u0432\u044B\u0445\u043E\u0434\u0430 \u0438\u0437 \u0437\u0430\u043D\u043E\u0441\u0430")+"<h2>\u0417\u0435\u0440\u043A\u0430\u043B\u0430</h2>"+[["rear","\u0421\u0430\u043B\u043E\u043D\u043D\u043E\u0435"],["left","\u041B\u0435\u0432\u043E\u0435"],["right","\u041F\u0440\u0430\u0432\u043E\u0435"]].map(([Y,B])=>z(Y,B+" \u043F\u043E \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u0438",-25,25,1,"\xB0")+z(Y+"Y",B+" \u043F\u043E \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u0438",-13,13,1,"\xB0")).join("")+E("defaultCam","\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u0438\u0441\u0445\u043E\u0434\u043D\u0443\u044E \u043F\u043E\u0441\u0430\u0434\u043A\u0443"),f("defaultCam").onclick=()=>{for(let Y of m.querySelectorAll("[data-k]"))e[Y.dataset.k]=t[Y.dataset.k];o(),l(),S()}),x===2&&(m.innerHTML="<h2>\u041A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u0430</h2><p>\u041D\u0430\u0436\u043C\u0438 \u043D\u0430 \u043A\u043B\u0430\u0432\u0438\u0448\u0443 \u0432 \u0441\u043F\u0438\u0441\u043A\u0435 \u0438 \u0437\u0430\u0434\u0430\u0439 \u043D\u043E\u0432\u0443\u044E. Esc \u043E\u0442\u043C\u0435\u043D\u0438\u0442 \u0432\u044B\u0431\u043E\u0440. \u041F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u043A\u043B\u0430\u0432\u0438\u0448 \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u0435\u0442\u0441\u044F \u043F\u0440\u0438 \u0441\u043C\u0435\u043D\u0435 \u044F\u0437\u044B\u043A\u0430.</p>"+Object.entries(_).map(([Y,B])=>A(B,'<button data-key="'+Y+'">'+(C===Y?"\u041D\u0430\u0436\u043C\u0438\u2026":R(Y))+"</button>")).join("")+"<p>\u0412 \u0440\u0443\u0447\u043D\u043E\u043C \u0440\u0435\u0436\u0438\u043C\u0435 \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0439 \u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0438 \u043A\u043B\u0430\u0432\u0438\u0448\u0430\u043C\u0438 &lt; \u0438 &gt;. \u041C\u0435\u0436\u0434\u0443 \u043F\u0435\u0440\u0432\u043E\u0439 \u0438 \u0437\u0430\u0434\u043D\u0435\u0439 \u0435\u0441\u0442\u044C \u043D\u0435\u0439\u0442\u0440\u0430\u043B\u044C. \u0423\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0439 \u0441\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0435, \u0447\u0442\u043E\u0431\u044B \u0440\u0430\u0437\u044A\u0435\u0434\u0438\u043D\u0438\u0442\u044C \u0434\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u044C \u0438 \u043A\u043E\u0440\u043E\u0431\u043A\u0443.</p>"+E("resetKey","\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u043A\u043B\u0430\u0432\u0438\u0448\u0438"),f("resetKey").onclick=()=>{for(let Y in s)delete s[Y];C=null,o(),S()}),x===3){let Y=["\u041E\u0441\u044C 1","\u041E\u0441\u044C 2","\u041E\u0441\u044C 3","\u041E\u0441\u044C 4","\u041E\u0441\u044C 5","\u041E\u0441\u044C 6","\u041E\u0441\u044C 7","\u041E\u0441\u044C 8"];m.innerHTML='<h2>\u041A\u043E\u043D\u0442\u0440\u043E\u043B\u043B\u0435\u0440</h2><p id="padinfo"></p>'+z("curve","\u0427\u0443\u0432\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C \u0440\u0443\u043B\u044F",.35,1.65,.05)+z("dead","\u041C\u0451\u0440\u0442\u0432\u0430\u044F \u0437\u043E\u043D\u0430",0,.4,.01)+z("haptic","\u0421\u0438\u043B\u0430 \u0432\u0438\u0431\u0440\u0430\u0446\u0438\u0438",0,1,.05)+U("trail","\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u0445\u043E\u0434 \u0440\u0443\u043B\u044F \u043F\u0440\u0438 \u043E\u0442\u043F\u0443\u0441\u043A\u0430\u043D\u0438\u0438 \u043A\u043B\u0430\u0432\u0438\u0448")+U("wheel","\u0418\u0433\u0440\u043E\u0432\u043E\u0439 \u0440\u0443\u043B\u044C \u0441 \u043F\u0435\u0434\u0430\u043B\u044F\u043C\u0438")+L("steerAxis","\u0420\u0443\u043B\u044C",Y)+L("gasAxis","\u0413\u0430\u0437",Y)+L("brakeAxis","\u0422\u043E\u0440\u043C\u043E\u0437",Y)+L("clutchAxis","\u0421\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0435",["\u041D\u0435\u0442",...Y],-1)+U("invert","\u0418\u043D\u0432\u0435\u0440\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0445\u043E\u0434 \u043F\u0435\u0434\u0430\u043B\u0435\u0439")+"<p>\u041D\u0430 \u0433\u0435\u0439\u043C\u043F\u0430\u0434\u0435 \u043B\u0435\u0432\u044B\u0439 \u0441\u0442\u0438\u043A \u0443\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u0442 \u0440\u0443\u043B\u0451\u043C, \u043F\u0440\u0430\u0432\u044B\u0439 \u2014 \u0432\u0437\u0433\u043B\u044F\u0434\u043E\u043C. \u041A\u0440\u0435\u0441\u0442\u043E\u0432\u0438\u043D\u0430 \u0432\u043D\u0438\u0437 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u043C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u0443. \u041F\u043E\u043A\u0430 \u043E\u043D\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u0430, LB \u0438 RB \u043C\u0435\u043D\u044F\u044E\u0442 \u043F\u0435\u0441\u043D\u0438, Y \u0443\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u0442 \u043F\u0430\u0443\u0437\u043E\u0439. RT \u0438 LT \u043E\u0442\u0432\u0435\u0447\u0430\u044E\u0442 \u0437\u0430 \u0433\u0430\u0437 \u0438 \u0442\u043E\u0440\u043C\u043E\u0437. A \u0437\u0430\u043F\u0443\u0441\u043A\u0430\u0435\u0442 \u0434\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u044C, X \u0432\u043A\u043B\u044E\u0447\u0430\u0435\u0442 \u0444\u0430\u0440\u044B, B \u2014 \u0449\u0451\u0442\u043A\u0438, \u043D\u0430\u0436\u0430\u0442\u0438\u0435 \u043F\u0440\u0430\u0432\u043E\u0433\u043E \u0441\u0442\u0438\u043A\u0430 \u2014 \u0440\u0443\u0447\u043D\u0438\u043A. \u0414\u043B\u044F \u0432\u0438\u0431\u0440\u0430\u0446\u0438\u0438 \u043D\u0443\u0436\u043D\u0430 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0430 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430 \u0438 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430. \u0421\u0438\u043B\u043E\u0432\u043E\u0435 \u0441\u043E\u043F\u0440\u043E\u0442\u0438\u0432\u043B\u0435\u043D\u0438\u0435 \u0440\u0443\u043B\u044F \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E.</p>",y()}if(x===4){m.innerHTML='<div class="title" style="margin-bottom:12px"><strong style="font-size:18px">\u041C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u0430</strong>'+E("toDeck","\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0432 \u0438\u0433\u0440\u0435 \xB7 "+R("KeyO"))+'</div><div class="title"><span id="song"></span><b>'+(n.playing?"\u0418\u0433\u0440\u0430\u0435\u0442":"\u041F\u0430\u0443\u0437\u0430")+"</b></div><p>\u041D\u0430\u0436\u043C\u0438 "+R("KeyO")+", \u0447\u0442\u043E\u0431\u044B \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u043C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u0443. \u041D\u0430\u0436\u043C\u0438 \u043D\u0430 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043F\u0435\u0441\u043D\u0438 \u0434\u043B\u044F \u0432\u044B\u0431\u043E\u0440\u0430 \u0438\u0437 \u0441\u043F\u0438\u0441\u043A\u0430. \u041A\u043B\u0430\u0432\u0438\u0448\u0438 "+R("BracketLeft")+" \u0438 "+R("BracketRight")+" \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u044E\u0442 \u0442\u0440\u0435\u043A\u0438, "+R("KeyK")+' \u0432\u043A\u043B\u044E\u0447\u0430\u0435\u0442 \u043F\u0430\u0443\u0437\u0443.</p><div class="pair">'+E("prev","\u041D\u0430\u0437\u0430\u0434")+E("pp",n.playing?"\u041F\u0430\u0443\u0437\u0430":"\u0418\u0433\u0440\u0430\u0442\u044C")+E("next","\u0414\u0430\u043B\u044C\u0448\u0435")+"</div><br>"+G("volume","\u0413\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u044C")+G("radioFx","\u042D\u0444\u0444\u0435\u043A\u0442 \u0440\u0430\u0434\u0438\u043E \xB7 FM")+'<p id="radioHelp">\u041F\u0440\u0438 0% \u0437\u0432\u0443\u043A \u0447\u0438\u0441\u0442\u044B\u0439. \u0427\u0435\u043C \u0432\u044B\u0448\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435, \u0442\u0435\u043C \u0441\u0438\u043B\u044C\u043D\u0435\u0435 \u0438\u0441\u043A\u0430\u0436\u0435\u043D\u0438\u044F \u0438 \u0448\u0443\u043C \u044D\u0444\u0438\u0440\u0430. \u041A\u043B\u0430\u0432\u0438\u0448\u0430 '+R("Digit2")+" \u0432\u043A\u043B\u044E\u0447\u0430\u0435\u0442 \u0438 \u043E\u0442\u043A\u043B\u044E\u0447\u0430\u0435\u0442 \u044D\u0444\u0444\u0435\u043A\u0442.</p>"+E("local","\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0430\u0443\u0434\u0438\u043E\u0444\u0430\u0439\u043B\u044B")+"<h2>\u0417\u0432\u0443\u043A \u0432 \u0441\u0430\u043B\u043E\u043D\u0435</h2>"+z("motorLevel","\u0414\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u044C",0,1.35,.05)+z("roadLevel","\u0414\u043E\u0440\u043E\u0433\u0430 \u0438 \u0432\u0435\u0442\u0435\u0440",0,1.35,.05)+z("fxLevel","\u041C\u0435\u0445\u0430\u043D\u0438\u0437\u043C\u044B \u0438 \u0443\u0434\u0430\u0440\u044B",0,1.35,.05)+"<p>\u041C\u0443\u0437\u044B\u043A\u0430 \u0441 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u0434\u043E \u0437\u0430\u043A\u0440\u044B\u0442\u0438\u044F \u0438\u0433\u0440\u044B. \u0417\u0432\u0443\u043A \u0432\u043E\u0437\u043E\u0431\u043D\u043E\u0432\u0438\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u0432\u044B\u0445\u043E\u0434\u0430 \u0438\u0437 \u043C\u0435\u043D\u044E.</p><p>"+n.audioError+"</p>",f("toDeck").onclick=()=>{u(!1),a("KeyO")},n.ym?(f("song").textContent="\u0412\u0445\u043E\u0434 AUX",f("song").nextElementSibling.textContent="\u042F\u043D\u0434\u0435\u043A\u0441",f("pp").parentElement.hidden=!0,f("pane").querySelector("[data-k=volume]").closest("label").hidden=!0,f("pane").querySelector("[data-k=radioFx]").closest("label").hidden=!0,f("radioHelp").hidden=!0,f("song").parentElement.nextElementSibling.textContent="\u0412 \u0434\u043E\u0440\u043E\u0433\u0435 \u043D\u0430\u0436\u043C\u0438 "+R("KeyO")+", \u0447\u0442\u043E\u0431\u044B \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u043F\u043B\u0435\u0435\u0440 \u042F\u043D\u0434\u0435\u043A\u0441\u0430. \u041E\u043D \u0432\u043E\u0441\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0438\u0442 \u043C\u0443\u0437\u044B\u043A\u0443 \u043D\u0430\u043F\u0440\u044F\u043C\u0443\u044E, \u0431\u0435\u0437 \u044D\u0444\u0444\u0435\u043A\u0442\u0430 FM.",f("local").insertAdjacentHTML("beforebegin",E("radioBack","\u0412\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043A \u043C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u0435")),f("radioBack").onclick=()=>p.disconnect()):f("song").textContent=n.track;for(let[Y,B]of[["prev","BracketLeft"],["next","BracketRight"],["pp","KeyK"],["local","KeyL"]])f(Y).onclick=()=>{a(B,!0),S()}}x===5&&V(),x===6&&(m.innerHTML=i.html(z)),d.scrollTop=j}function y(X){f("padinfo")&&(f("padinfo").textContent=X?X.id+" \xB7 "+X.axes.map((j,Z)=>Z+1+" = "+j.toFixed(2)).join("\u3000"):"\u041D\u0430\u0436\u043C\u0438 \u043B\u044E\u0431\u0443\u044E \u043A\u043D\u043E\u043F\u043A\u0443 \u043D\u0430 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0451\u043D\u043D\u043E\u043C \u0433\u0435\u0439\u043C\u043F\u0430\u0434\u0435 \u0438\u043B\u0438 \u0440\u0443\u043B\u0435.")}g.onclick=X=>{X.target.dataset.tab&&(x=Number(X.target.dataset.tab),C=null,d.scrollTop=0,S())},m.onclick=X=>{let j=X.target.closest("button");if(x===6&&j&&i.click(j)){S();return}if(j?.dataset.part){let Z=j.dataset.part;e[Z]=Number(j.dataset.number),n.studio={fresh:"scent",texture:"wheel",gloves:"wheel",wrap:"wheel",seam:"wheel",inserts:"wood"}[Z]||"cabin",o(),S();return}if(j?.dataset.inspect){n.studio=j.dataset.inspect,S();return}if(j?.id==="stockInterior"){Object.assign(e,Xa),n.studio="cabin",o(),S();return}if(X.target.dataset.sun){X.target.dataset.sun==="day"!==n.day&&a("Digit4",!0);return}if(X.target.dataset.view){X.target.dataset.view==="out"!==n.exterior&&(a("Digit3",!0),S());return}X.target.dataset.key&&(C=X.target.dataset.key,S())},m.oninput=X=>{let j=X.target,Z=j.dataset.k;if(j.id==="customPaint"){i.paint(j.value),f("paintName").textContent=n.enamel.toUpperCase(),m.querySelectorAll("[data-color]").forEach(F=>F.setAttribute("aria-pressed",String(F.dataset.color===n.enamel)));return}if(Z==="coating"&&i.cover(+j.value),!!Z){if(Z==="radioFx"||Z==="volume"){N.adjust(Z,Number(j.value)),j.parentNode.querySelector("output").textContent=Math.round(100*e[Z])+"%";return}if(e[Z]=j.type==="checkbox"?j.checked:Number(j.value),Z==="arcade"){o(),S();return}j.type==="range"&&(j.parentNode.querySelector("output").textContent=j.value+j.dataset.unit),n.preview=Z.match(/^(left|rear|right)/)?.[1],n.volume=e.volume,o(),l()}};function J(X){if(!C)return!1;if(X!=="Escape"){let j=Object.keys(_).find(Z=>(s[Z]||Z)===X);j&&(s[j]=s[C]||C),s[C]=X}return C=null,o(),S(),!0}f("play").onclick=()=>u(!1),f("settings").onclick=()=>u(!0),f("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{f("full").textContent="\u041D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E"}},document.onfullscreenchange=()=>f("full").textContent=document.fullscreenElement?"\u0412 \u043E\u043A\u043D\u043E":"\u0412\u043E \u0432\u0435\u0441\u044C \u044D\u043A\u0440\u0430\u043D";function k(){let X=Math.hypot(r.speed,r.lateral)*3.6,j=X>8&&r.speed>1?Math.round(Math.abs(r.drift)*180/Math.PI):0,Z=j>=4?"\u3000<strong>\u0417\u0430\u043D\u043E\u0441 "+j+"\xB0</strong>":"";f("read").innerHTML="<strong>"+Math.round(X)+" \u043A\u043C/\u0447</strong>\u3000"+(r.gear===0?"N":r.gear<0?"R":r.gear)+"\u3000"+(e.manual?"\u041C\u041A\u041F\u041F":"\u0410\u0432\u0442\u043E")+"\u3000"+v[r.wheels[0].surface]+Z,f("tip").textContent=r.disabled?R("KeyM")+"  \u0440\u0435\u043C\u043E\u043D\u0442":(r.running?"":R("Enter")+"  \u0437\u0430\u0436\u0438\u0433\u0430\u043D\u0438\u0435\u3000"+R("KeyW")+"  \u043F\u043E\u0435\u0445\u0430\u0442\u044C\u3000")+R("KeyF")+"  \u0444\u0430\u0440\u044B\u3000"+R("KeyE")+"  \u0449\u0451\u0442\u043A\u0438\u3000"+R("Digit3")+"  \u043A\u0430\u043C\u0435\u0440\u0430\u3000"+R("Digit4")+(n.day?"  \u043D\u043E\u0447\u044C\u3000":"  \u0434\u0435\u043D\u044C\u3000")+R("Digit5")+"  \u0441\u0430\u043B\u043E\u043D\u3000"+R("KeyO")+"  \u043C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u0430\u3000"+R("Tab")+(n.exterior?"  \u043D\u0430\u0437\u0430\u0434\u3000":"  \u0437\u0435\u0440\u043A\u0430\u043B\u043E\u3000")+R("Digit0")+"  \u043F\u0430\u0440\u043A\u043E\u0432\u043A\u0430\u3000"+R("KeyH")+"  \u0441\u043A\u0440\u044B\u0442\u044C"}return{pad:y,capture:J,refresh:S,status:k,ym:p,deck:N,open(X=0){x=X,C=null,f("pause").hidden=!1,S(),d.scrollTop=n.studio==="scent"?d.scrollHeight:0},close(){i.enter(!1),f("pause").hidden=!0,f("pause").classList.remove("studio"),C=null},hud(X){f("hud").hidden=!X}}}async function Vv(){let i=H=>document.getElementById(H),e=Math.PI/180,t=(H,M,W)=>H+(M-H)*W,n=globalThis.__compact??matchMedia("(pointer:coarse)").matches,r={...Xa,cabMotion:8,instruments:!0,mapVisible:!0,day:!0,brightness:100,seat:1.5,height:0,back:0,fov:66,pitch:9.5,sens:1,motion:.88,bank:5,grain:1.55,precip:1.65,chaseDist:6.1,chaseLift:2.15,exterior:n,blur:n?.1:.55,trail:!0,shake:.84,lead:!0,dead:.09,curve:1,quality:n?0:2,adaptive:!0,manual:!1,rear:0,rearY:0,left:0,leftY:0,right:0,rightY:0,motorLevel:1,fxLevel:.85,roadLevel:.92,volume:.48,radioFx:.67,wheel:!1,steerAxis:0,gasAxis:2,brakeAxis:3,clutchAxis:-1,invert:!0,haptic:.54,arcade:!0,sport:!0},s={};try{s=JSON.parse(localStorage.getItem("N5-03")||"{}")}catch{}let o=s.keys||{},a={...r,...s.opt};Fu(a),!s.v32&&a.grain===.6&&(a.grain=r.grain),!s.v33&&a.chaseDist===6.7&&a.chaseLift===2.55&&(a.chaseDist=r.chaseDist,a.chaseLift=r.chaseLift);function c(){try{localStorage.setItem("N5-03",JSON.stringify({opt:a,keys:o,v32:!0,v33:!0}))}catch{}}let l={day:a.day,brightness:a.brightness/100,exterior:a.exterior,time:0,clock:a.day?"12:17":"02:17",light:0,window:0,heat:0,defrost:!1,turn:0,blink:!1,wiper:0,wipe:0,wash:0,sweep:0,lamp:0,cold:!1,traffic:0,paused:!1,playing:!1,volume:a.volume,radioFx:a.radioFx,deck:!1,track:"",radioTouch:0,gas:0,hand:0,quality:a.quality};document.querySelector("#boot b").textContent=globalThis.__compact!=null?"\u041F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u043A\u0430 \u0433\u043E\u0440\u043E\u0434\u0430\u2026":l.clock;function u(){let H=(l.day?737:137)+Math.floor(l.time/60);l.clock=String(Math.floor(H/60)%24).padStart(2,"0")+":"+String(H%60).padStart(2,"0")}let h=i("game").getContext("webgl2",{antialias:!n,powerPreference:"high-performance",alpha:!1});if(!h)throw i("fail").hidden=!1,Error("WebGL 2");let f=new Aa({canvas:i("game"),context:h,antialias:!0});f.autoClear=!1,f.shadowMap.enabled=!0,f.shadowMap.type=nc;let m=nf(f),g=ef(f),v=Qu(),d=qf(l,a),p=new Set,_=!1,T=!1,x=!1,C=null,b=null;function R(H){if(H.metaKey||H.ctrlKey||H.altKey)return;let M=At(H);["KeyO","KeyY","KeyK","Digit5","Digit6"].includes(N(M))&&!H.repeat&&(b=N(M)),N(M)==="Digit4"&&!H.repeat&&(_=!_),N(M)==="Enter"&&!H.repeat&&(T=!0),N(M)==="Digit0"&&!H.repeat&&(x=!0),["Digit3","Digit1"].includes(N(M))&&!H.repeat&&(C=N(M)),p.add(M);try{d.unlock()}catch{}}function N(H){return Object.keys(o).find(M=>o[M]===H)||H}function A(H){p.delete(At(H))}function E(){p.clear(),_=T=x=!1,C=b=null}addEventListener("keydown",R,!0),addEventListener("keyup",A,!0),addEventListener("blur",E);let U=Vf();U.catch(()=>{});let z=await Ff(),L=Gf(z.road.surface,z.town.nearby,(H,M,W,se)=>{d.fx("impact",H),We=Math.max(We,H),Ae=M,Le=se});L.reset(0,105,0);let G=Vu(z.town.nearby),ie=ju(z.scene,z.u),I=Ou(z,ie);ie.root.visible=!1;let V=new zn,S=new kt(64,1,.015,7),y=new kt(64,1,.045,315),J={},k=[],X={};for(let[H,M,W,se]of[["rear",640,180,20],["left",384,220,36],["right",384,220,36]]){let ae=J[H]=new Zt(M,W);X[H]=ae.texture,k.push({id:H,cam:new kt(se,M/W,.12,298),tex:ae})}let j=uf(V),Z=await Hf(V,X),F=Xf(V,m),Y=rf(f,V);m.cover(V,S);let B,D,q=0,re=!0;await U,await ie.ready;let me=tf(H=>{let M=H/Math.max(B,D);f.setDrawingBufferSize(B,D,M),l.renderWidth=f.domElement.width});function te(){B=innerWidth,D=innerHeight,l.quality=a.quality,l.brightness=a.brightness/100,me.configure(Math.min(n?a.quality===0?896:1350:1/0,Math.max(B,D)*(devicePixelRatio||1)),a),S.aspect=y.aspect=B/D,re=!0}addEventListener("resize",te),te();let Me=!1,O=!1,Ee=new Set,ye=!1,ve=-1,fe=0,Se=0,he=0,P=0,w=0,K=0,$=!1,ce=0,oe=null,Ie=[],we=!1,Te=0,We=0,Ae=1,Le="",ke=0,He=0,Fe=0,nt=0,je=Kc(l,L,a,c,te,()=>{st.reset(),G.reset(),v.reset(),We=0,_e(!0)}),st=Gc(je.reward),ne=Zc(l,L,z,a,be),Re=Eu(l,L,a,st,ie.wheels),pe=Hc(l,$e,()=>d.unlock()),ge=$f({garageUI:je,opt:a,preset:r,s:l,car:L,maps:o,save:c,action:$e,world:z,resize:te,pause:be,sound:d}),ze={KeyW:"ArrowUp",KeyS:"ArrowDown",KeyA:"ArrowLeft",KeyD:"ArrowRight"},Ne=H=>pe.down(H)||Ee.has(o[H]||H)||!!ze[H]&&Ee.has(ze[H])&&!Object.values(o).includes(ze[H]);function it(){L.disabled||!L.running&&!L.starting&&(a.manual||(L.gear=1),L.ignite(),l.light||(l.light=1))}function gt(H){l.deck=H,$=H&&!l.exterior&&!l.ym&&Math.abs(L.speed)<1,$&&(Se=he=ce=0),ge.deck.show()}function Qe(){gt(!1),Se=he=ce=0,Ee.delete(o.Tab||"Tab")}function _e(H){l.exterior=a.exterior=!!H,Qe(),w=K=P=0,G.reset(),re=!0,c()}function be(H=!l.paused,M=0,W=null){l.paused=H,pe.release(),O=!1,Ee.clear(),He=0,ce=0,re=!0,l.preview=null,l.studio=W,l.atlas=!!H&&M===7,ne.open(l.atlas),l.atlas?(gt(!1),ge.close()):l.paused?(gt(!1),ge.open(M)):(ge.close(),Ut.focus({preventScroll:!0})),d.update(0,L)}function $e(H,M=!1){if(M&&(H==="ArrowUp"||H==="ArrowDown")&&(H=H==="ArrowUp"?"Period":"Comma"),H==="Escape"){l.deck?ge.deck.fold()||gt(!1):be();return}if(H==="Digit7"){be(!l.atlas,7);return}if(l.paused&&!M)return;if(H==="KeyY"){be(!0,4);return}if(H==="Digit6"){be(!0,6);return}if(H==="Digit5"){be(!0,5,M?"scent":"cabin");return}let W=["KeyK","BracketLeft","BracketRight","Minus","Equal","Digit2"];if(l.ym&&W.includes(H)){gt(!0);return}switch(W.includes(H)&&(l.radioKey=H),H){case"KeyW":case"KeyS":case"ArrowUp":case"ArrowDown":it();return;case"KeyA":case"KeyD":case"Space":case"ShiftLeft":case"Tab":return;case"Enter":L.ignite();break;case"KeyF":l.light=l.light?0:1;break;case"KeyG":l.light=l.light===2?1:2;break;case"KeyQ":case"KeyR":case"KeyV":{let se=H==="KeyQ"?-1:H==="KeyR"?1:2;l.turn=se===l.turn?0:se,we=!1,Te=l.time;break}case"KeyE":ve<0&&(ve=0);break;case"KeyT":l.wash=1.5,ve=Math.max(ve,0),d.fx("washer");break;case"KeyC":l.wiper=(l.wiper+1)%4,l.wiper&&ve<0&&(ve=0);break;case"KeyB":l.heat=(l.heat+1)%4;break;case"KeyN":l.defrost=!l.defrost;break;case"KeyZ":case"KeyX":ke=H==="KeyZ"?1:0,He=M?0:l.time+.001;break;case"KeyH":ye=!ye,ge.hud(ye);return;case"Digit4":l.day=a.day=!l.day,u(),re=!0,c(),l.paused&&ge.refresh();return;case"Digit3":_e(!l.exterior);return;case"Digit1":_e(!1);return;case"KeyO":gt(!l.deck);break;case"Digit2":ge.deck.flip();break;case"KeyI":Qe();return;case"KeyK":d.toggle(),l.radioTouch=.6;break;case"BracketLeft":case"BracketRight":d.next(H==="BracketLeft"?-1:1),l.radioTouch=.6;break;case"Minus":case"Equal":ge.deck.adjust("volume",a.volume+(H==="Minus"?-.05:.05));break;case"KeyL":i("songs").click();return;case"Period":case"Comma":a.manual=!0,L.shift(H==="Period"?1:-1),c();break;case"KeyU":a.manual=!a.manual,c();break;case"KeyJ":d.fx("horn");return;case"KeyM":Dt(!1);break;case"KeyP":Dt(!0);break;case"Digit0":Dt("parking");break;default:return}W.includes(H)&&ge.deck.notice(H),d.fx("click")}function Dt(H){if(st.reset(),H==="parking")L.reset(8,50,Math.PI/2),l.light=1,l.turn=0,L.ignite();else if(H)L.reset(0,105,0),l.light=0,l.turn=0;else{let M=null,W=1/0;for(let se of z.road.paths)for(let ae of se.a){let ee=(ae.x-L.x)**2+(ae.z-L.z)**2;ee<W&&!z.town.nearby(ae.x,ae.z).some(Ce=>(ae.x-Ce.x)**2+(ae.z-Ce.z)**2<(Ce.r+2.45)**2)&&(M=ae,W=ee)}if(M){let se=M.yaw;Math.cos(se-L.yaw)<0&&(se+=Math.PI),L.reset(M.x,M.z,se)}else L.reset(0,105,0);L.ignite()}We=P=w=K=0,v.reset(),G.reset(),Qe(),re=!0}function At(H){if(/^Numpad[01234567]$/.test(H.code))return"Digit"+H.code.at(-1);if(H.code&&H.code!=="Unidentified")return H.code==="NumpadEnter"?"Enter":H.code;let M=(H.key||"").toLowerCase(),W="\u0439\u0446\u0443\u043A\u0435\u043D\u0433\u0448\u0449\u0437\u0444\u044B\u0432\u0430\u043F\u0440\u043E\u043B\u0434\u044F\u0447\u0441\u043C\u0438\u0442\u044C".indexOf(M);return W>=0&&M?"Key"+"QWERTYUIOPASDFGHJKLZXCVBNM"[W]:/^[a-z]$/.test(M)?"Key"+M.toUpperCase():["\u0445","\u044A","[","]","-","=","+"].includes(M)?{\u0445:"BracketLeft",\u044A:"BracketRight","[":"BracketLeft","]":"BracketRight","-":"Minus","=":"Equal","+":"Equal"}[M]:/^[01234567]$/.test(M)?"Digit"+M:M===" "?"Space":H.key||""}addEventListener("keydown",H=>{if(H.metaKey||H.altKey||H.ctrlKey)return;let M=At(H);if(ge.capture(M)){H.preventDefault();return}if(O&&["KeyW","KeyS","ArrowUp","ArrowDown","Enter","Digit0","KeyP","KeyM"].includes(N(M))&&be(!1),l.paused&&M!=="Escape"){!H.repeat&&H.target.id!=="musicUrl"&&(N(M)==="Digit7"?(H.preventDefault(),be(!l.atlas,7)):N(M)==="Digit4"&&!l.atlas?(H.preventDefault(),$e("Digit4",!0)):N(M)==="Digit6"?(H.preventDefault(),l.garage?be(!1):be(!0,6)):N(M)==="Digit5"?(H.preventDefault(),l.studio?be(!1):be(!0,5)):N(M)==="KeyY"?(H.preventDefault(),be(!1)):N(M)==="KeyO"&&i("toDeck")&&(H.preventDefault(),be(!1),$e("KeyO")));return}H.preventDefault();let W=Ee.has(M);Ee.add(M),(!W||["Minus","Equal"].includes(N(M)))&&$e(N(M));try{d.unlock()}catch{}},!0),addEventListener("keyup",H=>{let M=At(H);Ee.delete(M),["KeyX","KeyZ"].includes(N(M))&&He&&(l.time-He>.25&&(ke=l.window),He=0)},!0),i("songs").onchange=H=>{H.target.files.length&&(l.ym&&ge.ym.disconnect(),d.load(H.target.files),l.radioKey="KeyL",l.radioTouch=.6,ge.deck.library(),l.paused?ge.refresh():ge.deck.show()),H.target.value=""};let wt=null,Nt=new ka;function rn(H){return l.exterior?null:(Nt.setFromCamera(new tt(H.clientX/B*2-1,1-H.clientY/D*2),S),Z.pick(Nt))}let Ut=i("game");if(Ut.tabIndex=0,Ut.focus({preventScroll:!0}),removeEventListener("keydown",R,!0),removeEventListener("keyup",A,!0),removeEventListener("blur",E),!document.hidden){_&&$e("Digit4"),C&&$e(C),x?$e("Digit0"):T&&$e("Enter");for(let H of p)["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowLeft","ArrowDown","ArrowRight","Space","ShiftLeft"].includes(N(H))&&(Ee.add(H),$e(N(H)));b&&$e(b)}p.clear(),Ut.oncontextmenu=H=>H.preventDefault();let cn;Ut.addEventListener("wheel",H=>{if(l.paused||H.ctrlKey||H.metaKey)return;if(!l.exterior){!l.ym&&["Equal","Minus","BracketLeft","BracketRight","KeyK","KeyO","KeyL"].includes(rn(H))&&ge.deck.wheel(H);return}H.preventDefault();let M=H.deltaY*(H.deltaMode===1?12:1);a.chaseDist=Math.round(100*Mt(a.chaseDist+M*.007,4.7,9.5))/100,clearTimeout(cn),cn=setTimeout(c,330)},{passive:!1}),Ut.onpointerleave=()=>ge.deck.hint(),Ut.onpointerdown=H=>{if(ge.deck.hint(),!l.paused){if(Ut.focus({preventScroll:!0}),d.unlock(),H.button===2){Qe();return}wt={x:H.clientX,y:H.clientY,dist:0},Ut.setPointerCapture(H.pointerId)}},Ut.onpointermove=H=>{if(l.paused)return;if(!wt){let se=rn(H);Ut.style.cursor=se?"pointer":"grab",ge.deck.hint(H,se);return}let M=H.clientX-wt.x,W=H.clientY-wt.y;wt.x=H.clientX,wt.y=H.clientY,wt.dist+=Math.abs(M)+Math.abs(W),!(wt.dist<3)&&(Ut.style.cursor="grabbing",$&&(Se=.14*P,he=.35*P,$=!1),Se+=M*.0041*a.sens,he=Mt(he+W*.0035*a.sens,-1.48,1.24),ce=H.clientX<5?-1:H.clientX>B-5?1:0)},Ut.onpointerup=H=>{if(!l.paused&&wt?.dist<4){let M=rn(H);M&&$e(M,!0)}wt=null,ce=0,Ut.style.cursor="grab"},Ut.onpointercancel=()=>{wt=null,ce=0},addEventListener("blur",()=>{Ee.clear(),wt=null,ce=0;function H(){(L.running||L.starting)&&!l.paused&&(be(!0),O=!0)}l.ym&&l.deck?setTimeout(()=>{document.hasFocus()||H()},0):H()}),addEventListener("visibilitychange",()=>{document.hidden&&!l.paused&&(be(!0),O=!0),Fe=0});function vn(){try{oe=Array.from(navigator.getGamepads?.()||[]).find(Boolean)}catch{return}if(!oe)return;let H=oe.buttons,M={0:"Enter",1:"KeyE",2:"KeyF",3:"KeyK",4:"Comma",5:"Period",8:"KeyM",9:"Escape",10:"KeyI",12:"KeyG",13:"KeyO",14:"KeyQ",15:"KeyR"};l.deck&&!l.ym&&(M[4]="BracketLeft",M[5]="BracketRight");for(let W in M){let se=H[W]?.pressed;se&&!Ie[W]&&(d.unlock(),$e(M[W])),Ie[W]=se}if(q%5===0&&a.haptic&&!l.paused){let W=oe.vibrationActuator,se=Mt(.4*L.rumble+We+Math.abs(L.feedback||0)*.6),ae=Mt(.55*L.slip+.08*L.rumble);if(W?.playEffect&&se+ae>.04)try{W.playEffect("dual-rumble",{duration:95,strongMagnitude:se*a.haptic,weakMagnitude:ae*a.haptic}).catch(()=>{})}catch{}}}function Rt(){let H=oe?.buttons,M=oe?.axes,W=!!oe&&a.wheel,se=Ye=>Math.sign(Ye)*Mt((Math.abs(Ye)-a.dead)/(1-a.dead)),ae=Ye=>Ye<0||M?.[Ye]===void 0?0:Mt((1+(a.invert?-1:1)*M[Ye])*.5),ee=se(M?.[W?a.steerAxis:0]||0),Ce=Number(Ne("KeyD"))-Number(Ne("KeyA")),De=Ne("KeyD")||Ne("KeyA"),Oe=Mt((De?Ce:ee)*a.curve,-1,1),Xe=H?.[7]?.value>.05||H?.[6]?.value>.05||W&&ae(a.gasAxis)>.55;return Xe&&!Me&&it(),Me=Xe,{steer:Oe,keys:!W&&(De||Math.abs(ee)<.001),gas:Ne("KeyW")?1:W?ae(a.gasAxis):H?.[7]?.value||0,brake:Ne("KeyS")?1:W?ae(a.brakeAxis):H?.[6]?.value||0,hand:Ne("Space")?1:H?.[11]?.value||0,clutch:Ne("ShiftLeft")?1:W?ae(a.clutchAxis):0,manual:a.manual,wheel:W,arcade:a.arcade,sport:a.sport,trail:a.trail}}function jt(H,M){z.town.tick(H),L.step(H,M),z.pack.tick(L,H),st.tick(L,H),qc(L,l,a,H),z.pack.convoy(L,z.town.traffic,z.road.surface),(Math.abs(L.x)>306||Math.abs(L.z+60)>306)&&Dt(!1),l.gas=L.throttle,l.hand=L.hand,l.repairKey=(o.KeyM||"KeyM").replace(/^Key|^Digit/,""),l.time+=H,We*=Math.exp(-H*5);let W=Ce=>1-Math.exp(-H*Ce);l.turn&&l.turn!==2&&(l.turn*L.steer>.035&&(we=!0),we&&L.steer*l.turn<.012&&(l.turn=0)),l.blink=!!l.turn&&(l.time-Te)%.84<.42,l.window+=Mt(ke-l.window,-H*.54,H*.54),l.wash=Math.max(0,l.wash-H),ve<0?(fe-=H,(l.wash>0||l.wiper&&fe<=0)&&(ve=0)):(ve+=H*(l.wiper===3?1.52:1.01),ve>=1&&(ve=-1,fe=l.wiper===1?3.3:.076)),l.wipe=l.sweep=ve<0?0:Math.sin(Math.PI*ve)**2,l.radioTouch=Math.max(0,l.radioTouch-H),$&&(Math.abs(L.speed)>1.4||M.gas>.1)&&($=!1),P+=(($?1:0)-P)*W(8);let se=Ne("Tab")?1:0;K+=((se-w)*21*21-42*K)*H,w+=K*H,Math.abs(se-w)<1e-4&&(w=se,K=0),v.tick(H,L,l),l.exterior&&G.tick(H,L);let ae=oe&&!a.wheel&&oe.axes[2]||0,ee=oe&&!a.wheel&&oe.axes[3]||0;Se+=H*a.sens*(ce*2.25+(Math.abs(ae)>.18?ae*2.74:0)),Math.abs(ee)>.18&&(he=Mt(he+H*ee*2.2,-1.48,1.24)),u()}function dn(H){let M=a.cabMotion*.01,W=Math.sin(L.yaw),se=Math.cos(L.yaw),ae=We*a.shake*M,ee=a.motion*M,Ce=l.time,De=v.pose,Oe=1-P,Xe=a.lead?De.look*M:0,Ye=De.bank*e*a.bank*M*Oe*(1-.91*w),Pe=Se+Xe,Be=a.pitch*e+he+ee*De.nod+Ye*Math.sin(Pe)*.66+ae*.047*Math.sin(Ce*77),Je=De.side*ee+Ae*ae*.036*Math.sin(Ce*53),lt=a.height*.01+ee*(De.lift+De.breath)+ae*.039*Math.sin(Ce*78),rt=(a.seat+a.back*.49)*.01+De.surge*ee;Je+=.295*Zn.smoothstep(-Math.cos(Pe),.15,.98),Je=t(Je,.255,P),lt=t(lt,0,P),rt=t(rt,0,P);let bt=t(Be,.49,P);Pe=t(Pe,.14,P);let ft=De.focus*Math.min(1,ee*1.15);if(S.fov=y.fov=t(Math.max(a.fov+ft,2*Math.atan(.79/S.aspect)/e),Math.max(30,2*Math.atan(.28/S.aspect)/e),P),w>0){let de=Math.atan2(.248192-Je,.48384+rt),Ue=Math.atan2(lt-.12096,Math.hypot(.248192-Je,.48384+rt)),xe=de-Pe;Pe+=Math.atan2(Math.sin(xe),Math.cos(xe))*w,bt=t(bt,Ue+.056,w),S.fov=y.fov=t(S.fov,Math.max(24,2*Math.atan(.264/S.aspect)/e),w)}if(S.fov=y.fov=Math.min(114,S.fov),l.paused&&l.preview){let de={left:[-.52,.16],right:[1.24,.11],rear:[.69,-.214]}[l.preview];de&&([Pe,bt]=de,S.fov=y.fov=43,Je=lt=rt=0)}if(l.studio&&l.paused){let de=i("pause").getBoundingClientRect(),Ue=de.width>B*.92,xe=Ue?0:de.width,qe=Ue?de.height:0,Ke={cabin:[.01,.021,.081,.254,.39,61,.724],wheel:[0,-.076,.046,0,.399,48,.522],scent:[.059,.022,.005,.381,.066,16,.146],wood:[.242,-.024,.016,.208,.47,41,.397]}[l.studio],Ze,mt;[Je,lt,rt,Pe,bt,Ze,mt]=Ke,S.fov=y.fov=Math.min(125,2*Math.atan(Math.max(Math.tan(.5*Ze*e)*D/(D-qe),mt*D/(B-xe)))/e);for(let pt of[S,y])pt.setViewOffset(B,D,xe*.5,qe*.5,B,D)}else(S.view?.enabled||y.view?.enabled)&&(S.clearViewOffset(),y.clearViewOffset());S.updateProjectionMatrix(),y.updateProjectionMatrix(),S.position.set(Je,lt,rt),S.rotation.set(-bt,-Pe,l.studio?0:(l.preview?0:Ye*Math.cos(Pe))+ae*.035*Math.sin(Ce*67),"YXZ");let Ve=l.garage||l.exterior&&!(l.paused&&(l.preview||l.studio));l.garage&&Xc(y,L,l.angle,i("pause").getBoundingClientRect(),B,D,l.carView);let Ot=l.garage||Ve&&G.update(y,L,a,De,H,Se,he,Ne("Tab"),We*a.shake,Ce),dt=(de,Ue,xe,qe)=>de.position.set(L.x+se*Ue-W*qe,xe,L.z+W*Ue+se*qe);Ve||(dt(y,Je-.335,1.254+lt+L.heave*M,rt+.1),y.rotation.set(-bt,-Pe-L.yaw,S.rotation.z+Math.max(-.012,Math.min(.012,L.roll*.21))*ee*Math.cos(Pe),"YXZ")),z.update(H,L,l),z.pack.upload(f,L),z.shadows(f,L,l,q),ie.update(H,L,l,Ve,a),I(f,L,l,Ve),F(H,l,L,a.precip),Y(l),j(L,l),Z.update(H,L,l,a),d.update(H,L);let le=a.quality===0?6:3;if(!Ve)for(let de=0;de<3;de++){let{id:Ue,tex:xe,cam:qe}=k[de];!re&&q%le!==de&&!(de===0&&w>.24)||(dt(qe,[0,-.88,.88][de],de?1.13:1.35,de?-.5:1.97),qe.rotation.set(-.114+a[Ue+"Y"]*e,-L.yaw+Math.PI+[0,-.255,.255][de]-a[Ue]*e,0,"YXZ"),z.draw(qe,!0,l.quality),f.setRenderTarget(xe),f.clear(),f.render(z.scene,qe))}let ue=re||Ot;re=!1,z.reflect(f,y,L,l,q),z.draw(y,!1,l.quality),m(z.scene,y,l,H,ue?0:a.blur*(Ve?1:.36),Ve),Ve||(f.clearDepth(),f.render(V,S)),g(l,a.grain),ne.update(Ve,w>.1),Re(y,Ve,w>.1||l.paused,je.state.coins),pe.update(),ge.deck.update(),ye&&ge.status(),i("boot").hidden||(i("boot").hidden=!0)}function Gt(H){let M=requestAnimationFrame(Gt);try{et(H)}catch(W){cancelAnimationFrame(M),Jf(W)}}function et(H){let M=Fe?Mt((H-Fe)/1e3,0,.22):.016;if(Fe=H,q++,vn(),l.paused){re&&dn(0),q%18===0&&ge.pad(oe);return}q>=10&&me.count(M),nt+=M;let W=Rt();for(;nt+1e-11>=1/120;)jt(1/120,W),nt-=1/120;dn(M)}requestAnimationFrame(Gt)}function Jf(i){let e=document.getElementById("boot"),t=document.getElementById("fail");e.hidden=!0,t.hidden=!1,t.textContent="\u041D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u0438\u0433\u0440\u0443. "+i.message+" ";let n=document.createElement("button");n.textContent="\u0417\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u0437\u0430\u043D\u043E\u0432\u043E",n.onclick=()=>location.reload(),t.appendChild(n),console.error(i)}Vv().catch(Jf);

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
