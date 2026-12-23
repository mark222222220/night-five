function Wc(i,e,t){let n=document.createElement("section");n.id="touch",n.setAttribute("aria-label","\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435"),document.getElementById("game").after(n);let r=new Map,s=(a,c)=>{let l=document.createElement("div");l.className=a,n.append(l);for(let[u,h,f]of c){let p=document.createElement("button");p.dataset.drive=u,p.innerText=h,p.setAttribute("aria-label",f||h),l.append(p),p.onpointerdown=g=>{if(g.preventDefault(),!i.paused){if(p.hasPointerCapture?.(g.pointerId)===!1)try{p.setPointerCapture(g.pointerId)}catch{}t(),a!=="tools"&&(r.set(g.pointerId,u),p.classList.add("pressed")),e(u)}},p.onlostpointercapture=p.onpointercancel=p.onpointerup=g=>{r.delete(g.pointerId),p.classList.remove("pressed")},p.oncontextmenu=g=>g.preventDefault()}};s("tools",[["Escape","\u2161","\u041F\u0430\u0443\u0437\u0430"],["Digit6","\u0413\u0430\u0440\u0430\u0436"],["Digit3","\u041A\u0430\u043C\u0435\u0440\u0430"],["KeyO","\u266B","\u041C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u0430"],["KeyM","\u21BB","\u0420\u0435\u043C\u043E\u043D\u0442"]]),s("steer",[["KeyA","\u2039","\u0412\u043B\u0435\u0432\u043E"],["KeyD","\u203A","\u0412\u043F\u0440\u0430\u0432\u043E"]]),s("pedals",[["Space","\u0420\u0443\u0447\u043D\u0438\u043A"],["KeyS","\u0422\u043E\u0440\u043C\u043E\u0437","\u0422\u043E\u0440\u043C\u043E\u0437 \u0438 \u0437\u0430\u0434\u043D\u0438\u0439 \u0445\u043E\u0434"],["KeyW","\u0413\u0430\u0437"]]);function o(){r.clear(),n.querySelectorAll(".pressed").forEach(a=>a.classList.remove("pressed"))}return addEventListener("blur",o),{down:a=>{for(let c of r.values())if(c===a)return!0;return!1},update:()=>{n.hidden=i.paused||i.deck,n.hidden&&r.size&&o()},release:o}}function qc(i){let e={total:0,best:0,pot:0,mult:1,time:0,left:0,result:0,last:0,coins:0,busted:!1,angle:0,points:[0,0,0,0],reset:t,tick:r};function t(){e.time=e.pot=e.left=e.result=e.angle=e.last=e.coins=0,e.points.fill(0),e.busted=!1,e.mult=1}function n(s){let o=Math.floor(e.pot);t(),!(o<2)&&(e.result=2.2,e.last=o,e.busted=s,s||(e.total+=o,e.best=Math.max(e.best,o),e.coins=i(o)))}function r(s,o){e.result=Math.max(0,e.result-o);let a=Math.hypot(s.speed,s.lateral),c=Math.abs(s.drift)*180/Math.PI;if(s.shock>.105||s.disabled||c>78){e.pot&&n(!0);return}if(a<4.2||s.speed<2.8||c<8||Math.abs(s.yawRate)<.075){e.left=Math.max(0,e.left-o),!e.left&&e.pot&&n(!1);return}e.time+=o,e.left=1.5,e.result=0,e.angle=c,e.mult=1+Math.min(4,Math.floor(e.time/1.6));let l=Math.min(1,(c-5)/29)*Math.min(1,(80-c)/24);for(let u=0;u<4;u++){let h=s.wheels[u],f=u<2?s.steer*(1+(u===1?1:-1)*.24):0,p=s.speed-s.yawRate*h.side,g=s.lateral+s.yawRate*h.fwd,v=Math.abs(g*Math.cos(f)-p*Math.sin(f)),m=Math.min(1,v/6),d=Math.min(1.35,h.load/3650)*(1-.36*h.damage),_=o*a*l*d*(1.22+m*7.7+3.1*h.slip)*e.mult;e.pot+=_,e.points[u]+=_}}return e}var oo=[["\u0413\u0440\u0430\u0444\u0438\u0442","#596373"],["\u0427\u0451\u0440\u043D\u044B\u0439 \u043E\u043D\u0438\u043A\u0441","#11141b"],["\u0410\u043B\u044C\u043F\u0438\u0439\u0441\u043A\u0438\u0439 \u0431\u0435\u043B\u044B\u0439","#f0f1ee"],["\u0422\u0438\u0442\u0430\u043D","#a0a9b5"],["\u041A\u0440\u0430\u0441\u043D\u044B\u0439 \u043B\u0430\u043A","#ca172f"],["\u0412\u0438\u0448\u043D\u044F","#690c26"],["\u041C\u0430\u043D\u0434\u0430\u0440\u0438\u043D","#ff6021"],["\u042F\u043D\u0442\u0430\u0440\u044C","#fcb72a"],["\u041C\u0430\u043B\u0430\u0445\u0438\u0442","#126349"],["\u041B\u0430\u0433\u0443\u043D\u0430","#06a6a6"],["\u041A\u043E\u0431\u0430\u043B\u044C\u0442","#1644c9"],["\u0422\u0435\u0445\u043D\u043E-\u0444\u0438\u043E\u043B\u0435\u0442\u043E\u0432\u044B\u0439","#59188d"]];function Xc(i){/^#[0-9a-f]{6}$/i.test(i.paint)||(i.paint=oo[0][1]),(!Number.isFinite(i.coating)||i.coating<0||i.coating>100)&&(i.coating=70)}function Yc(i,e,t,n){let r=Math.hypot(i.lateral,i.speed),s=t.coating*.01,o=Math.min(1,r*.033),a=Math.max(i.bankLoad,...i.wheels.map(c=>c.plume));e.powder+=(s*(1-.59*o)-e.powder)*(1-Math.exp(-n*(.014+.043*o))),e.roadSnow+=(s*Math.min(1,.11+.27*i.slip+.87*a)-e.roadSnow)*(1-Math.exp(-n*(.017+.78*a+.07*i.slip)))}function Kc(i,e,t,n,r,s,o){let a=n.width>r*.92,c=a?0:n.width,l=a?n.height:0,u=Math.max(.24,(r-c)/(s-l)),h=e.yaw+t,f=Math.max(5.25,5.25/u+1.88)*(o===2?1.09:1);i.position.set(e.x-Math.sin(h)*f,1.53+f*.155,e.z+Math.cos(h)*f),i.fov=Math.min(104,2*Math.atan(Math.max(.36,.45/u)*s/(s-l))*180/Math.PI),i.lookAt(e.x,.73+e.heave,e.z),i.setViewOffset(r,s,c*.5,l*.5,r,s),i.updateProjectionMatrix(),i.updateMatrixWorld()}function Zc(i,e,t){let n=oo.find(r=>r[1]===e.paint)?.[0]||e.paint.toUpperCase();return'<div class="inspect bodyShots">'+[["\u0421\u043F\u0435\u0440\u0435\u0434\u0438",2.43],["\u0421\u0431\u043E\u043A\u0443",1.57],["\u0421\u0437\u0430\u0434\u0438",.67]].map(([r,s])=>`<button data-rotate="${s}" class="${i.angle===s?"active":""}">${r}</button>`).join("")+`</div>
  <div class="title"><strong>\u0426\u0432\u0435\u0442 \u043A\u0443\u0437\u043E\u0432\u0430</strong><span id="paintName">${n}</span></div>
  <div class="lacquers">`+oo.map(([r,s])=>`<button aria-label="${r}" title="${r}" style="--enamel:${s}" data-color="${s}" aria-pressed="${s===e.paint}"></button>`).join("")+`</div><label class="line">\u0421\u0432\u043E\u0439 \u043E\u0442\u0442\u0435\u043D\u043E\u043A<input type="color" id="customPaint" value="${e.paint}"></label>
  `+t("coating","\u0421\u043D\u0435\u0433 \u043D\u0430 \u043A\u0443\u0437\u043E\u0432\u0435",0,100,5,"%")+`<div class="pair"><button data-cover="0">\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u044C</button><button data-cover="100">\u0417\u0430\u0441\u044B\u043F\u0430\u0442\u044C \u0441\u043D\u0435\u0433\u043E\u043C</button></div>
  <p>\u041D\u0430 \u0445\u043E\u0434\u0443 \u0440\u044B\u0445\u043B\u044B\u0439 \u0441\u043D\u0435\u0433 \u0441\u043B\u0435\u0442\u0430\u0435\u0442 \u0441 \u043A\u0440\u044B\u0448\u0438. \u0412 \u0441\u0443\u0433\u0440\u043E\u0431\u0430\u0445 \u043E\u043D \u043D\u0430\u0431\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u0432 \u0430\u0440\u043A\u0438 \u0438 \u043E\u0441\u0435\u0434\u0430\u0435\u0442 \u043D\u0430 \u043F\u043E\u0440\u043E\u0433\u0430\u0445.</p>`}var lr=[["BMW 525i E34","2.5 \xB7 \u0420\u044F\u0434\u043D\u0430\u044F \u0448\u0435\u0441\u0442\u0451\u0440\u043A\u0430",0,"#596373"],["\u0412\u0410\u0417-2101","1.2 \xB7 \u041B\u0451\u0433\u043A\u0438\u0439 \u043A\u0443\u0437\u043E\u0432",120,"#bf4822"],["Mercedes-Benz S 500 W140","5.0 \xB7 V8",480,"#191a22"]],lo=50,Jf=10080*60*1e3;function $c(i,e,t,n,r,s){Xc(t);let o=t.garage??={};(!Number.isSafeInteger(o.coins)||o.coins<0)&&(o.coins=0),o.owned=lr.map((d,_)=>!_||o.owned?.[_]===!0),(!Number.isInteger(o.chosen)||!o.owned[o.chosen])&&(o.chosen=0),Number.isSafeInteger(o.until)||(o.until=0),o.colors=lr.map((d,_)=>/^#[0-9a-f]{6}$/i.test(o.colors?.[_])?o.colors[_]:_?d[3]:t.paint);let a=()=>o.until>Date.now(),c=o.chosen,l=()=>lr[o.chosen][0];function u(d){c=d,i.carView=d,i.enamel=o.colors[d]}function h(d){i.powder=d*.01,i.roadSnow=d*.003,t.coating=d}h(t.coating),u(c),e.tune(c);function f(d){!!i.garage!==d&&(i.garage=d,i.angle=2.43,u(o.chosen),r())}function p(d){let _=Math.max(1,Math.floor(d*(a()?1.5:1)/25));return o.coins+=_,n(),_}function g(d){/^#[0-9a-f]{6}$/i.test(d)&&(o.colors[c]=i.enamel=d,n(),r())}function v(d){let _=d.dataset;if(_.select!=null)u(+_.select);else if(_.rotate)i.angle=+_.rotate;else if(_.color)g(_.color);else if(_.cover!=null)h(+_.cover);else if(_.pass!=null)!a()&&o.coins>=lo&&(o.coins-=lo,o.until=Date.now()+Jf);else if(_.equip!=null){let w=o.owned[c]?0:lr[c][2];c!==o.chosen&&w<=o.coins&&(o.coins-=w,o.owned[c]=!0,o.chosen=c,e.tune(c),s())}else return!1;return n(),r(),!0}function m(d){let[_,w,x]=lr[c],L=o.owned[c],E=c===o.chosen,C=x-o.coins,z=new Date(o.until).toLocaleString("ru-RU",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"});return'<div class="wallet"><strong>\u0413\u0430\u0440\u0430\u0436</strong><span>'+o.coins+' \u20B5</span></div><div class="modelList">'+lr.map(([T,S,P],F)=>'<button data-select="'+F+'" aria-pressed="'+(F===c)+'"><i style="background:'+o.colors[F]+'"></i><strong>'+T+"</strong><em>"+(o.chosen===F?"\u041D\u0430 \u0434\u043E\u0440\u043E\u0433\u0435":o.owned[F]?"\u041A\u0443\u043F\u043B\u0435\u043D\u043E":P+" \u20B5")+"</em></button>").join("")+'</div><div class="line"><span>'+w+'</span><button class="equip" data-equip '+(E||!L&&C>0?"disabled":"")+">"+(E?"\u0412\u044B\u0431\u0440\u0430\u043D\u043E":L?"\u0412\u044B\u0431\u0440\u0430\u0442\u044C":C>0?"\u041D\u0443\u0436\u043D\u043E \u0435\u0449\u0451 "+C+" \u20B5":"\u041A\u0443\u043F\u0438\u0442\u044C \u0437\u0430 "+x+" \u20B5")+'</button></div><div class="club"><strong>\u041F\u043E\u0434\u043F\u0438\u0441\u043A\u0430 \xAB\u041A\u043B\u0443\u0431\xBB</strong><span>+50% \u043C\u043E\u043D\u0435\u0442 \u0437\u0430 \u0434\u0440\u0438\u0444\u0442</span><button data-pass '+(a()||o.coins<lo?"disabled":"")+">"+(a()?"\u0414\u043E "+z:"7 \u0434\u043D\u0435\u0439 \xB7 50 \u20B5")+"</button></div><p>\u0417\u0430\u0432\u0435\u0440\u0448\u0438 \u0437\u0430\u043D\u043E\u0441 \u0431\u0435\u0437 \u0443\u0434\u0430\u0440\u0430. \u041A\u0430\u0436\u0434\u044B\u0435 25 \u043E\u0447\u043A\u043E\u0432 \u043F\u0440\u0438\u043D\u043E\u0441\u044F\u0442 \u043C\u043E\u043D\u0435\u0442\u0443. \u041F\u043E\u0434\u043F\u0438\u0441\u043A\u0430 \u0431\u0435\u0437 \u0430\u0432\u0442\u043E\u043F\u0440\u043E\u0434\u043B\u0435\u043D\u0438\u044F. \u041F\u0440\u043E\u0433\u0440\u0435\u0441\u0441 \u0445\u0440\u0430\u043D\u0438\u0442\u0441\u044F \u0432 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435.</p>"+Zc(i,{...t,paint:i.enamel},d)}return{state:o,enter:f,reward:p,html:m,click:v,cover:h,paint:g,name:l}}var jr=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z);function jf(i){let e=[],t=new Map,n=(o,a)=>{let c=jr(o,a);o.links.push([a,c]),a.links.push([o,c])};for(let o of i){let a,c;for(let l of o.a){let u={x:l.x,z:l.z,links:[],path:o};c&&n(c,u),a??=u,c=u;let h=Math.floor(u.x/4),f=Math.floor(u.z/4);for(let g=h-1;g<=h+1;g++)for(let v=f-1;v<=f+1;v++)for(let m of t.get(g+v*1024)||[])m.path!==o&&jr(m,u)<3.15&&n(u,m);let p=h+f*1024;t.has(p)||t.set(p,[]),t.get(p).push(u),e.push(u)}o.loop&&n(a,c)}function r(o){let a=1/0,c;for(let l of e){let u=(o.x-l.x)**2+(o.z-l.z)**2;u<a&&(a=u,c=l)}return c}function s(o){let a=r(o);for(let l of e)l.d=1/0,l.next=null;a.d=0;let c=[a];for(let l=0;l<c.length;l++){let u=c[l];for(let[h,f]of u.links)u.d+f<h.d-1e-6&&(h.d=u.d+f,h.next=u,c.push(h))}return a}return{nearest:r,route:s}}function Jc(i,e,t,n,r){let{road:s,town:o}=t,{nearest:a,route:c}=jf(s.paths),l="#64ffe1",u="#ffc27a",h="#eefcfe",f=[["\u0421\u0442\u0430\u0440\u0442",0,105,"\u2302"],["\u041F\u0430\u0440\u043A\u043E\u0432\u043A\u0430",43,49,"P"],["\u041C\u043E\u0441\u0442",0,-5,"\u2261"],["\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439",77,-102,"\u0421"],["\u041B\u0435\u0441",-169.53,-42.37,"\u25B2"]],p=document.createElement("button");p.id="mini",p.setAttribute("aria-label","\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043A\u0430\u0440\u0442\u0443");let g=document.createElement("canvas");g.width=g.height=428,p.append(g);let v=document.createElement("section");v.id="atlas",v.hidden=p.hidden=!0,v.setAttribute("role","dialog"),v.setAttribute("aria-label","\u041A\u0430\u0440\u0442\u0430 \u0440\u0430\u0439\u043E\u043D\u0430"),v.innerHTML='<div class="paperMap"><canvas width="1280" height="1280" aria-label="\u0421\u0435\u0442\u044C \u0434\u043E\u0440\u043E\u0433"></canvas></div><div class="navList"><small>\u041D\u041E\u0427\u041D\u0410\u042F \u041F\u042F\u0422\u0401\u0420\u041A\u0410\u3000 /\u3000 \u041D\u0410\u0412\u0418\u0413\u0410\u0426\u0418\u042F</small><h2>\u041A\u0430\u0440\u0442\u0430 \u0440\u0430\u0439\u043E\u043D\u0430</h2><p>\u0412\u044B\u0431\u0435\u0440\u0438 \u043C\u0435\u0441\u0442\u043E \u0438\u043B\u0438 \u043D\u0430\u0436\u043C\u0438 \u043D\u0430 \u0434\u043E\u0440\u043E\u0433\u0443.</p><div class="spots">'+f.map(([A,D,y,j],re)=>'<button data-spot="'+re+'"><i>'+j+"</i>"+A+"</button>").join("")+'</div><output></output><button id="clearPath">\u0423\u0431\u0440\u0430\u0442\u044C \u043C\u0430\u0440\u0448\u0440\u0443\u0442</button><button id="returnRoad">\u041A \u0440\u0443\u043B\u044E</button></div>',document.getElementById("game").after(p,v);let m=v.querySelector("canvas"),d=v.querySelector("output"),_=v.querySelector("#clearPath"),w=document.createElement("canvas");w.width=w.height=1792;let x=w.getContext("2d");x.fillStyle="#0a1a24",x.fillRect(0,0,1792,1792),x.scale(2.8,2.8),x.translate(320,380),x.fillStyle="#123334";for(let A of o.allTrees)x.beginPath(),x.arc(A.x,A.z,A.h*.39,0,Math.PI*2),x.fill();x.lineWidth=.25,x.strokeStyle="#7badbd35",x.beginPath();for(let A=-380;A<=340;A+=20)x.moveTo(-320,A),x.lineTo(320,A),x.moveTo(A,-380),x.lineTo(A,260);x.stroke();for(let[A,D,y,j,re]of o.instances)/^(Flat|Garage|Gable)/.test(A)&&(x.save(),x.translate(D,y),x.rotate(j),x.fillStyle=A.startsWith("Garage")?"#395157":"#2c4553",x.fillRect(-6*re,-5.7,12*re,11.4),x.restore());x.fillStyle="#496878",x.fillRect(22,12,45,43),x.lineJoin=x.lineCap="round";for(let A of[0,1,2])for(let D of s.paths){x.beginPath();for(let y of D.a)x.lineTo(y.x,y.z);D.loop&&x.closePath(),x.lineWidth=A===0?D.w+1.6:A===1?D.w*.86:1.04,x.strokeStyle=A===0?"#091620":A===1?D.kind==="forest"?"#557880":"#7893a3":"#eafaff88",x.setLineDash(A===2?[3.5,4]:[]),x.stroke()}x.setLineDash([]);for(let A of[-11,1])x.fillStyle="#0c2434",x.fillRect(-16,A-1.6,32,3.2),x.fillStyle="#8cbbcf",x.fillRect(-16,A-.65,32,1.3);let L=null,E=-1,C=-1,z=null,T=0;function S(A,D){E=A,L=D||{x:f[A][1],z:f[A][2]},L=c(L),z=a(e),T=0,V()}function P(A,D,y,j,re,Z=h,Q="#243f51"){A.beginPath(),A.arc(D,y,j,0,Math.PI*2),A.fillStyle=Q,A.fill(),A.strokeStyle=Z,A.lineWidth=j*.11,A.stroke(),A.fillStyle=Z,A.textAlign="center",A.textBaseline="middle",A.font="900 "+j*1.35+"px Arial",A.fillText(re,D,y+.05*j)}function F(A,D){A.beginPath(),A.moveTo(0,-D),A.lineTo(.79*D,.84*D),A.lineTo(0,.54*D),A.lineTo(-.79*D,.84*D),A.closePath(),A.fillStyle=h,A.lineWidth=D*.28,A.strokeStyle="#061115",A.lineJoin="round",A.stroke(),A.fill(),A.shadowColor=l,A.shadowBlur=10,A.fillStyle=l,A.beginPath(),A.moveTo(0,-D*.62),A.lineTo(.51*D,.5*D),A.lineTo(0,.27*D),A.lineTo(-.51*D,.5*D),A.fill(),A.shadowBlur=0}function N(A,D){if(A.drawImage(w,-320,-380,640,640),L&&z&&Number.isFinite(z.d)){A.lineJoin=A.lineCap="round",A.beginPath();for(let y=z;y;y=y.next)A.lineTo(y.x,y.z);A.strokeStyle="#093a41",A.lineWidth=D?6:5,A.stroke(),A.strokeStyle=l,A.lineWidth=D?3.7:3,A.stroke()}for(let y of o.traffic)y.route&&(A.beginPath(),A.arc(y.x,y.z,D?2.75:2,0,Math.PI*2),A.fillStyle=u,A.fill());D&&(A.font="bold 14px Arial",A.textAlign="center",A.fillStyle="#94b6bf",A.fillText("\u041E\u0411\u042A\u0415\u0417\u0414\u041D\u0410\u042F",-100,-257),A.fillText("\u0416\u0418\u041B\u041E\u0419 \u0420\u0410\u0419\u041E\u041D",31,187),A.fillText("\u0421\u0415\u0412\u0415\u0420\u041D\u042B\u0419",106,-145)),f.forEach(([,y,j,re],Z)=>{Z===E||!D&&Math.hypot(y-e.x,j-e.z)<14||(A.save(),A.translate(y,j),D||A.rotate(e.yaw),P(A,0,0,D?11:6.5,re,Z===1?u:h),A.restore())}),L&&(A.save(),A.translate(L.x,L.z),D||A.rotate(e.yaw),P(A,0,0,D?12:7,"\u25C6","#061721",l),A.restore())}function V(){let A=m.getContext("2d");A.setTransform(2,0,0,2,640,760),N(A,!0),A.save(),A.translate(e.x,e.z),A.rotate(e.yaw),F(A,14),A.restore(),P(A,276,-338,15,"\u0421",h,"#0b1720"),d.textContent=L?(E<0?"\u0422\u043E\u0447\u043A\u0430 \u043D\u0430 \u043A\u0430\u0440\u0442\u0435":f[E][0])+"\u3000\xB7\u3000"+(Number.isFinite(z.d)?Math.round(z.d+jr(e,z))+" \u043C":"\u0412\u043D\u0435 \u0441\u0435\u0442\u0438 \u0434\u043E\u0440\u043E\u0433"):"",_.hidden=!L;for(let D of v.querySelectorAll("[data-spot]"))D.setAttribute("aria-pressed",String(+D.dataset.spot===E))}function ie(A){v.hidden=!A,A?(z=a(e),V(),v.querySelector("#returnRoad").focus({preventScroll:!0})):C=-1}v.onclick=A=>{let D=A.target.closest("button");if(D?.dataset.spot!=null&&S(+D.dataset.spot),D===_&&(L=null,E=-1,V()),D?.id==="returnRoad"&&r(!1),A.target===m){let y=m.getBoundingClientRect();S(-1,{x:(A.clientX-y.left)*640/y.width-320,z:(A.clientY-y.top)*640/y.height-380})}},p.onclick=()=>r(!0,7);function R(A,D){if(p.hidden=i.paused||i.deck||!n.mapVisible||D,p.hidden||(p.classList.toggle("cockpit",!A),C>=0&&i.time-C<.04&&i.time>=C))return;C=i.time,L&&(z=a(e),jr(e,L)<9&&(L=null,E=-1,T=i.time+3));let y=g.getContext("2d"),j=1.27-Math.min(.39,Math.abs(e.speed)*.013);y.setTransform(2,0,0,2,214,214),y.clearRect(-107,-107,214,214),y.save(),y.beginPath(),y.arc(0,0,97,0,Math.PI*2),y.clip(),y.fillStyle="#091922",y.fillRect(-100,-100,200,200),y.save(),y.translate(0,11),y.scale(j,j),y.rotate(-e.yaw),y.translate(-e.x,-e.z),N(y,!1),y.restore();let re=y.createRadialGradient(0,0,34,0,0,100);re.addColorStop(0,"#00000000"),re.addColorStop(1,"#00121f99"),y.fillStyle=re,y.fillRect(-100,-100,200,200),y.save(),y.translate(0,11),F(y,14),y.restore(),y.restore(),y.beginPath(),y.arc(0,0,98,0,Math.PI*2),y.lineWidth=4,y.strokeStyle="#091b27d4",y.stroke(),y.lineWidth=1.4,y.strokeStyle="#d3faffba",y.stroke(),P(y,-89*Math.sin(e.yaw),-89*Math.cos(e.yaw),10,"\u0421",l,"#122733"),(L||T>i.time)&&(y.fillStyle="#09232af5",y.beginPath(),y.roundRect(-45,76,90,25,10),y.fill(),y.font="bold 16px Arial",y.fillStyle=l,y.fillText(L?Number.isFinite(z.d)?Math.round(z.d+jr(e,z))+" \u043C":"\u0412\u043D\u0435 \u0441\u0435\u0442\u0438":"\u041D\u0430 \u043C\u0435\u0441\u0442\u0435",0,89))}return{open:ie,update:R,get target(){return L},get metres(){return z?.d}}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Qf=0,jc=1,ed=2;var ou=1,nc=2,li=3,Li=0,Qt=1,Vt=2,Pi=0,Tr=1,Rr=2,Qc=3,eh=4,ic=5,hi=100,td=101,nd=102,id=103,rd=104,rc=200,Oa=201,sd=202,ad=203,Go=204,us=205,od=206,ld=207,cd=208,hd=209,ud=210,fd=211,dd=212,pd=213,md=214,Wo=0,qo=1,Xo=2,Ir=3,Yo=4,Ko=5,Zo=6,$o=7,sc=0,gd=1,vd=2,Di=0,xd=1,yd=2,_d=3,Md=4,bd=5,wd=6,Sd=7;var lu=300,Pr=301,Dr=302,fs=303,Jo=304,Ba=306,Yt=1e3,$i=1001,jo=1002,gn=1003,Td=1004;var Hs=1005;var qt=1006,co=1007;var Nn=1008;var pi=1009,cu=1010,hu=1011,ds=1012,ac=1013,mi=1014,Yn=1015,Ts=1016,oc=1017,lc=1018,Lr=1020,uu=35902,fu=1021,du=1022,wn=1023,pu=1024,mu=1025,Ar=1026,Ur=1027,cc=1028,hc=1029,Hr=1030,uc=1031;var fc=1033,pa=33776,ma=33777,ga=33778,va=33779,Qo=35840,el=35841,tl=35842,nl=35843,il=36196,rl=37492,sl=37496,al=37808,ol=37809,ll=37810,cl=37811,hl=37812,ul=37813,fl=37814,dl=37815,pl=37816,ml=37817,gl=37818,vl=37819,xl=37820,yl=37821,xa=36492,_l=36494,Ml=36495,gu=36283,bl=36284,wl=36285,Sl=36286;var ya=2300,Tl=2301,ho=2302,th=2400,nh=2401,ih=2402;var Ad=3200,Ed=3201;var dc=0,Cd=1,Xn="",rn="srgb",Gr="srgb-linear",Va="linear",Ut="srgb";var cr=7680;var rh=519,Rd=512,Id=513,Pd=514,Ha=515,Dd=516,Ld=517,Ud=518,Nd=519,Al=35044,Tn=35048;var sh="300 es",ui=2e3,_a=2001,Ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ah=1234567,ls=Math.PI/180,ps=180/Math.PI;function fi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[t&63|128]+un[t>>8&255]+"-"+un[t>>16&255]+un[t>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function sn(i,e,t){return Math.max(e,Math.min(t,i))}function pc(i,e){return(i%e+e)%e}function zd(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Fd(i,e,t){return i!==e?(t-i)/(e-i):0}function cs(i,e,t){return(1-t)*i+t*e}function kd(i,e,t,n){return cs(i,e,1-Math.exp(-t*n))}function Od(i,e=1){return e-Math.abs(pc(i,e*2)-e)}function Bd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Vd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Hd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Gd(i,e){return i+Math.random()*(e-i)}function Wd(i){return i*(.5-Math.random())}function qd(i){i!==void 0&&(ah=i);let e=ah+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Xd(i){return i*ls}function Yd(i){return i*ps}function Kd(i){return(i&i-1)===0&&i!==0}function Zd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function $d(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Jd(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+n)/2),u=o((e+n)/2),h=s((e-n)/2),f=o((e-n)/2),p=s((n-e)/2),g=o((n-e)/2);switch(r){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*p,a*l);break;case"YXY":i.set(c*p,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*p,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Un(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Dt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var $n={DEG2RAD:ls,RAD2DEG:ps,generateUUID:fi,clamp:sn,euclideanModulo:pc,mapLinear:zd,inverseLerp:Fd,lerp:cs,damp:kd,pingpong:Od,smoothstep:Bd,smootherstep:Vd,randInt:Hd,randFloat:Gd,randFloatSpread:Wd,seededRandom:qd,degToRad:Xd,radToDeg:Yd,isPowerOfTwo:Kd,ceilPowerOfTwo:Zd,floorPowerOfTwo:$d,setQuaternionFromProperEuler:Jd,normalize:Dt,denormalize:Un},nt=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(sn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yt=class i{constructor(e,t,n,r,s,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l)}set(e,t,n,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],p=n[5],g=n[8],v=r[0],m=r[3],d=r[6],_=r[1],w=r[4],x=r[7],L=r[2],E=r[5],C=r[8];return s[0]=o*v+a*_+c*L,s[3]=o*m+a*w+c*E,s[6]=o*d+a*x+c*C,s[1]=l*v+u*_+h*L,s[4]=l*m+u*w+h*E,s[7]=l*d+u*x+h*C,s[2]=f*v+p*_+g*L,s[5]=f*m+p*w+g*E,s[8]=f*d+p*x+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*s*u+n*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*s,p=l*s-o*c,g=t*h+n*f+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=h*v,e[1]=(r*l-u*n)*v,e[2]=(a*n-r*o)*v,e[3]=f*v,e[4]=(u*t-r*c)*v,e[5]=(r*s-a*t)*v,e[6]=p*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(uo.makeScale(e,t)),this}rotate(e){return this.premultiply(uo.makeRotation(-e)),this}translate(e,t){return this.premultiply(uo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},uo=new yt;function vu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ms(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function jd(){let i=ms("canvas");return i.style.display="block",i}var oh={};function as(i){i in oh||(oh[i]=!0,console.warn(i))}function Qd(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function ep(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function tp(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var At={enabled:!0,workingColorSpace:Gr,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Ut&&(i.r=di(i.r),i.g=di(i.g),i.b=di(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Ut&&(i.r=Er(i.r),i.g=Er(i.g),i.b=Er(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Xn?Va:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Er(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var lh=[.64,.33,.3,.6,.15,.06],ch=[.2126,.7152,.0722],hh=[.3127,.329],uh=new yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fh=new yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);At.define({[Gr]:{primaries:lh,whitePoint:hh,transfer:Va,toXYZ:uh,fromXYZ:fh,luminanceCoefficients:ch,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:lh,whitePoint:hh,transfer:Ut,toXYZ:uh,fromXYZ:fh,luminanceCoefficients:ch,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}});var hr,El=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{hr===void 0&&(hr=ms("canvas")),hr.width=e.width,hr.height=e.height;let n=hr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=hr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ms("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=di(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(di(t[n]/255)*255):t[n]=di(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},np=0,Ma=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=fi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(fo(r[o].image)):s.push(fo(r[o]))}else s=fo(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function fo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?El.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ip=0,Ht=class i extends Ui{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=$i,r=$i,s=qt,o=Nn,a=wn,c=pi,l=i.DEFAULT_ANISOTROPY,u=Xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=fi(),this.name="",this.source=new Ma(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==lu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yt:e.x=e.x-Math.floor(e.x);break;case $i:e.x=e.x<0?0:1;break;case jo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Yt:e.y=e.y-Math.floor(e.y);break;case $i:e.y=e.y<0?0:1;break;case jo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=lu;Ht.DEFAULT_ANISOTROPY=1;var _t=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],p=c[5],g=c[9],v=c[2],m=c[6],d=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,x=(p+1)/2,L=(d+1)/2,E=(u+f)/4,C=(h+v)/4,z=(g+m)/4;return w>x&&w>L?w<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(w),r=E/n,s=C/n):x>L?x<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),n=E/r,s=z/r):L<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(L),n=C/s,r=z/s),this.set(n,r,s,t),this}let _=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(h-v)/_,this.z=(f-u)/_,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cl=class extends Ui{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Ht(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ma(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zt=class extends Cl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ba=class extends Ht{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=gn,this.minFilter=gn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rl=class extends Ht{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=gn,this.minFilter=gn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let c=n[r+0],l=n[r+1],u=n[r+2],h=n[r+3],f=s[o+0],p=s[o+1],g=s[o+2],v=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=v;return}if(h!==v||c!==f||l!==p||u!==g){let m=1-a,d=c*f+l*p+u*g+h*v,_=d>=0?1:-1,w=1-d*d;if(w>Number.EPSILON){let L=Math.sqrt(w),E=Math.atan2(L,d*_);m=Math.sin(m*E)/L,a=Math.sin(a*E)/L}let x=a*_;if(c=c*m+f*x,l=l*m+p*x,u=u*m+g*x,h=h*m+v*x,m===1-a){let L=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=L,l*=L,u*=L,h*=L}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],c=n[r+1],l=n[r+2],u=n[r+3],h=s[o],f=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+u*h+c*p-l*f,e[t+1]=c*g+u*f+l*h-a*p,e[t+2]=l*g+u*p+a*f-c*h,e[t+3]=u*g-a*h-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(r/2),h=a(s/2),f=c(n/2),p=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=f*u*h+l*p*g,this._y=l*p*h-f*u*g,this._z=l*u*g+f*p*h,this._w=l*u*h-f*p*g;break;case"YXZ":this._x=f*u*h+l*p*g,this._y=l*p*h-f*u*g,this._z=l*u*g-f*p*h,this._w=l*u*h+f*p*g;break;case"ZXY":this._x=f*u*h-l*p*g,this._y=l*p*h+f*u*g,this._z=l*u*g+f*p*h,this._w=l*u*h-f*p*g;break;case"ZYX":this._x=f*u*h-l*p*g,this._y=l*p*h+f*u*g,this._z=l*u*g-f*p*h,this._w=l*u*h+f*p*g;break;case"YZX":this._x=f*u*h+l*p*g,this._y=l*p*h+f*u*g,this._z=l*u*g-f*p*h,this._w=l*u*h-f*p*g;break;case"XZY":this._x=f*u*h-l*p*g,this._y=l*p*h-f*u*g,this._z=l*u*g+f*p*h,this._w=l*u*h+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-c)*p,this._y=(s-l)*p,this._z=(o-r)*p}else if(n>a&&n>h){let p=2*Math.sqrt(1+n-a-h);this._w=(u-c)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+l)/p}else if(a>h){let p=2*Math.sqrt(1+a-n-h);this._w=(s-l)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+h-n-a);this._w=(o-r)/p,this._x=(s+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(sn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-n*l,this._z=s*u+o*l+n*c-r*a,this._w=o*u-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*n),u=2*(a*t-s*r),h=2*(s*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-s*h,this.z=r+c*h+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return po.copy(this).projectOnVector(e),this.sub(po)}reflect(e){return this.sub(po.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(sn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},po=new $,dh=new zn,gi=class{constructor(e=new $(1/0,1/0,1/0),t=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Pn):Pn.fromBufferAttribute(s,o),Pn.applyMatrix4(e.matrixWorld),this.expandByPoint(Pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Gs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gs.copy(n.boundingBox)),Gs.applyMatrix4(e.matrixWorld),this.union(Gs)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pn),Pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qr),Ws.subVectors(this.max,Qr),ur.subVectors(e.a,Qr),fr.subVectors(e.b,Qr),dr.subVectors(e.c,Qr),Ti.subVectors(fr,ur),Ai.subVectors(dr,fr),Vi.subVectors(ur,dr);let t=[0,-Ti.z,Ti.y,0,-Ai.z,Ai.y,0,-Vi.z,Vi.y,Ti.z,0,-Ti.x,Ai.z,0,-Ai.x,Vi.z,0,-Vi.x,-Ti.y,Ti.x,0,-Ai.y,Ai.x,0,-Vi.y,Vi.x,0];return!mo(t,ur,fr,dr,Ws)||(t=[1,0,0,0,1,0,0,0,1],!mo(t,ur,fr,dr,Ws))?!1:(qs.crossVectors(Ti,Ai),t=[qs.x,qs.y,qs.z],mo(t,ur,fr,dr,Ws))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ii=[new $,new $,new $,new $,new $,new $,new $,new $],Pn=new $,Gs=new gi,ur=new $,fr=new $,dr=new $,Ti=new $,Ai=new $,Vi=new $,Qr=new $,Ws=new $,qs=new $,Hi=new $;function mo(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Hi.fromArray(i,s);let a=r.x*Math.abs(Hi.x)+r.y*Math.abs(Hi.y)+r.z*Math.abs(Hi.z),c=e.dot(Hi),l=t.dot(Hi),u=n.dot(Hi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var rp=new gi,es=new $,go=new $,Ni=class{constructor(e=new $,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):rp.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;es.subVectors(e,this.center);let t=es.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(es,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(go.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(es.copy(e.center).add(go)),this.expandByPoint(es.copy(e.center).sub(go))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ri=new $,vo=new $,Xs=new $,Ei=new $,xo=new $,Ys=new $,yo=new $,gs=class{constructor(e=new $,t=new $(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ri.copy(this.origin).addScaledVector(this.direction,t),ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){vo.copy(e).add(t).multiplyScalar(.5),Xs.copy(t).sub(e).normalize(),Ei.copy(this.origin).sub(vo);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Xs),a=Ei.dot(this.direction),c=-Ei.dot(Xs),l=Ei.lengthSq(),u=Math.abs(1-o*o),h,f,p,g;if(u>0)if(h=o*c-a,f=o*a-c,g=s*u,h>=0)if(f>=-g)if(f<=g){let v=1/u;h*=v,f*=v,p=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*c)+l;else f=-s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-c),s),p=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-s,-c),s),p=f*(f+2*c)+l):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-c),s),p=-h*h+f*(f+2*c)+l);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(vo).addScaledVector(Xs,f),p}intersectSphere(e,t){ri.subVectors(e.center,this.origin);let n=ri.dot(this.direction),r=ri.dot(ri)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ri)!==null}intersectTriangle(e,t,n,r,s){xo.subVectors(t,e),Ys.subVectors(n,e),yo.crossVectors(xo,Ys);let o=this.direction.dot(yo),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ei.subVectors(this.origin,e);let c=a*this.direction.dot(Ys.crossVectors(Ei,Ys));if(c<0)return null;let l=a*this.direction.dot(xo.cross(Ei));if(l<0||c+l>o)return null;let u=-a*Ei.dot(yo);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mt=class i{constructor(e,t,n,r,s,o,a,c,l,u,h,f,p,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l,u,h,f,p,g,v,m)}set(e,t,n,r,s,o,a,c,l,u,h,f,p,g,v,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=u,d[10]=h,d[14]=f,d[3]=p,d[7]=g,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/pr.setFromMatrixColumn(e,0).length(),s=1/pr.setFromMatrixColumn(e,1).length(),o=1/pr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=o*u,p=o*h,g=a*u,v=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=p+g*l,t[5]=f-v*l,t[9]=-a*c,t[2]=v-f*l,t[6]=g+p*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,p=c*h,g=l*u,v=l*h;t[0]=f+v*a,t[4]=g*a-p,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=v+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,p=c*h,g=l*u,v=l*h;t[0]=f-v*a,t[4]=-o*h,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,p=o*h,g=a*u,v=a*h;t[0]=c*u,t[4]=g*l-p,t[8]=f*l+v,t[1]=c*h,t[5]=v*l+f,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,p=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=v-f*h,t[8]=g*h+p,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=p*h+g,t[10]=f-v*h}else if(e.order==="XZY"){let f=o*c,p=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+v,t[5]=o*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=a*u,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sp,e,ap)}lookAt(e,t,n){let r=this.elements;return Mn.subVectors(e,t),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Ci.crossVectors(n,Mn),Ci.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Ci.crossVectors(n,Mn)),Ci.normalize(),Ks.crossVectors(Mn,Ci),r[0]=Ci.x,r[4]=Ks.x,r[8]=Mn.x,r[1]=Ci.y,r[5]=Ks.y,r[9]=Mn.y,r[2]=Ci.z,r[6]=Ks.z,r[10]=Mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],p=n[13],g=n[2],v=n[6],m=n[10],d=n[14],_=n[3],w=n[7],x=n[11],L=n[15],E=r[0],C=r[4],z=r[8],T=r[12],S=r[1],P=r[5],F=r[9],N=r[13],V=r[2],ie=r[6],R=r[10],A=r[14],D=r[3],y=r[7],j=r[11],re=r[15];return s[0]=o*E+a*S+c*V+l*D,s[4]=o*C+a*P+c*ie+l*y,s[8]=o*z+a*F+c*R+l*j,s[12]=o*T+a*N+c*A+l*re,s[1]=u*E+h*S+f*V+p*D,s[5]=u*C+h*P+f*ie+p*y,s[9]=u*z+h*F+f*R+p*j,s[13]=u*T+h*N+f*A+p*re,s[2]=g*E+v*S+m*V+d*D,s[6]=g*C+v*P+m*ie+d*y,s[10]=g*z+v*F+m*R+d*j,s[14]=g*T+v*N+m*A+d*re,s[3]=_*E+w*S+x*V+L*D,s[7]=_*C+w*P+x*ie+L*y,s[11]=_*z+w*F+x*R+L*j,s[15]=_*T+w*N+x*A+L*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],p=e[14],g=e[3],v=e[7],m=e[11],d=e[15];return g*(+s*c*h-r*l*h-s*a*f+n*l*f+r*a*p-n*c*p)+v*(+t*c*p-t*l*f+s*o*f-r*o*p+r*l*u-s*c*u)+m*(+t*l*h-t*a*p-s*o*h+n*o*p+s*a*u-n*l*u)+d*(-r*a*u-t*c*h+t*a*f+r*o*h-n*o*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],p=e[11],g=e[12],v=e[13],m=e[14],d=e[15],_=h*m*l-v*f*l+v*c*p-a*m*p-h*c*d+a*f*d,w=g*f*l-u*m*l-g*c*p+o*m*p+u*c*d-o*f*d,x=u*v*l-g*h*l+g*a*p-o*v*p-u*a*d+o*h*d,L=g*h*c-u*v*c-g*a*f+o*v*f+u*a*m-o*h*m,E=t*_+n*w+r*x+s*L;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/E;return e[0]=_*C,e[1]=(v*f*s-h*m*s-v*r*p+n*m*p+h*r*d-n*f*d)*C,e[2]=(a*m*s-v*c*s+v*r*l-n*m*l-a*r*d+n*c*d)*C,e[3]=(h*c*s-a*f*s-h*r*l+n*f*l+a*r*p-n*c*p)*C,e[4]=w*C,e[5]=(u*m*s-g*f*s+g*r*p-t*m*p-u*r*d+t*f*d)*C,e[6]=(g*c*s-o*m*s-g*r*l+t*m*l+o*r*d-t*c*d)*C,e[7]=(o*f*s-u*c*s+u*r*l-t*f*l-o*r*p+t*c*p)*C,e[8]=x*C,e[9]=(g*h*s-u*v*s-g*n*p+t*v*p+u*n*d-t*h*d)*C,e[10]=(o*v*s-g*a*s+g*n*l-t*v*l-o*n*d+t*a*d)*C,e[11]=(u*a*s-o*h*s-u*n*l+t*h*l+o*n*p-t*a*p)*C,e[12]=L*C,e[13]=(u*v*r-g*h*r+g*n*f-t*v*f-u*n*m+t*h*m)*C,e[14]=(g*a*r-o*v*r-g*n*c+t*v*c+o*n*m-t*a*m)*C,e[15]=(o*h*r-u*a*r+u*n*c-t*h*c-o*n*f+t*a*f)*C,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+n,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,h=a+a,f=s*l,p=s*u,g=s*h,v=o*u,m=o*h,d=a*h,_=c*l,w=c*u,x=c*h,L=n.x,E=n.y,C=n.z;return r[0]=(1-(v+d))*L,r[1]=(p+x)*L,r[2]=(g-w)*L,r[3]=0,r[4]=(p-x)*E,r[5]=(1-(f+d))*E,r[6]=(m+_)*E,r[7]=0,r[8]=(g+w)*C,r[9]=(m-_)*C,r[10]=(1-(f+v))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=pr.set(r[0],r[1],r[2]).length(),o=pr.set(r[4],r[5],r[6]).length(),a=pr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Dn.copy(this);let l=1/s,u=1/o,h=1/a;return Dn.elements[0]*=l,Dn.elements[1]*=l,Dn.elements[2]*=l,Dn.elements[4]*=u,Dn.elements[5]*=u,Dn.elements[6]*=u,Dn.elements[8]*=h,Dn.elements[9]*=h,Dn.elements[10]*=h,t.setFromRotationMatrix(Dn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=ui){let c=this.elements,l=2*s/(t-e),u=2*s/(n-r),h=(t+e)/(t-e),f=(n+r)/(n-r),p,g;if(a===ui)p=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===_a)p=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=ui){let c=this.elements,l=1/(t-e),u=1/(n-r),h=1/(o-s),f=(t+e)*l,p=(n+r)*u,g,v;if(a===ui)g=(o+s)*h,v=-2*h;else if(a===_a)g=s*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},pr=new $,Dn=new Mt,sp=new $(0,0,0),ap=new $(1,1,1),Ci=new $,Ks=new $,Mn=new $,ph=new Mt,mh=new zn,Sn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],h=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(sn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-sn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(sn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-sn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(sn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-sn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ph.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ph,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mh.setFromEuler(this),this.setFromQuaternion(mh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";var vs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},op=0,gh=new $,mr=new zn,si=new Mt,Zs=new $,ts=new $,lp=new $,cp=new zn,vh=new $(1,0,0),xh=new $(0,1,0),yh=new $(0,0,1),_h={type:"added"},hp={type:"removed"},gr={type:"childadded",child:null},_o={type:"childremoved",child:null},en=class i extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new $,t=new Sn,n=new zn,r=new $(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Mt},normalMatrix:{value:new yt}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.multiply(mr),this}rotateOnWorldAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.premultiply(mr),this}rotateX(e){return this.rotateOnAxis(vh,e)}rotateY(e){return this.rotateOnAxis(xh,e)}rotateZ(e){return this.rotateOnAxis(yh,e)}translateOnAxis(e,t){return gh.copy(e).applyQuaternion(this.quaternion),this.position.add(gh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vh,e)}translateY(e){return this.translateOnAxis(xh,e)}translateZ(e){return this.translateOnAxis(yh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Zs.copy(e):Zs.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(ts,Zs,this.up):si.lookAt(Zs,ts,this.up),this.quaternion.setFromRotationMatrix(si),r&&(si.extractRotation(r.matrixWorld),mr.setFromRotationMatrix(si),this.quaternion.premultiply(mr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_h),gr.child=e,this.dispatchEvent(gr),gr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(hp),_o.child=e,this.dispatchEvent(_o),_o.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),si.multiply(e.parent.matrixWorld)),e.applyMatrix4(si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_h),gr.child=e,this.dispatchEvent(gr),gr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ts,e,lp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ts,cp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};en.DEFAULT_UP=new $(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ln=new $,ai=new $,Mo=new $,oi=new $,vr=new $,xr=new $,Mh=new $,bo=new $,wo=new $,So=new $,To=new _t,Ao=new _t,Eo=new _t,Ki=class i{constructor(e=new $,t=new $,n=new $){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ln.subVectors(e,t),r.cross(Ln);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Ln.subVectors(r,t),ai.subVectors(n,t),Mo.subVectors(e,t);let o=Ln.dot(Ln),a=Ln.dot(ai),c=Ln.dot(Mo),l=ai.dot(ai),u=ai.dot(Mo),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;let f=1/h,p=(l*c-a*u)*f,g=(o*u-a*c)*f;return s.set(1-p-g,g,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(e,t,n,r,s,o,a,c){return this.getBarycoord(e,t,n,r,oi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,oi.x),c.addScaledVector(o,oi.y),c.addScaledVector(a,oi.z),c)}static getInterpolatedAttribute(e,t,n,r,s,o){return To.setScalar(0),Ao.setScalar(0),Eo.setScalar(0),To.fromBufferAttribute(e,t),Ao.fromBufferAttribute(e,n),Eo.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(To,s.x),o.addScaledVector(Ao,s.y),o.addScaledVector(Eo,s.z),o}static isFrontFacing(e,t,n,r){return Ln.subVectors(n,t),ai.subVectors(e,t),Ln.cross(ai).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ln.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),Ln.cross(ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;vr.subVectors(r,n),xr.subVectors(s,n),bo.subVectors(e,n);let c=vr.dot(bo),l=xr.dot(bo);if(c<=0&&l<=0)return t.copy(n);wo.subVectors(e,r);let u=vr.dot(wo),h=xr.dot(wo);if(u>=0&&h<=u)return t.copy(r);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(vr,o);So.subVectors(e,s);let p=vr.dot(So),g=xr.dot(So);if(g>=0&&p<=g)return t.copy(s);let v=p*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(xr,a);let m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return Mh.subVectors(s,r),a=(h-u)/(h-u+(p-g)),t.copy(r).addScaledVector(Mh,a);let d=1/(m+v+f);return o=v*d,a=f*d,t.copy(n).addScaledVector(vr,o).addScaledVector(xr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},$s={h:0,s:0,l:0};function Co(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ot=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=At.workingColorSpace){return this.r=e,this.g=t,this.b=n,At.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=At.workingColorSpace){if(e=pc(e,1),t=sn(t,0,1),n=sn(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Co(o,s,e+1/3),this.g=Co(o,s,e),this.b=Co(o,s,e-1/3)}return At.toWorkingColorSpace(this,r),this}setStyle(e,t=rn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){let n=xu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=di(e.r),this.g=di(e.g),this.b=di(e.b),this}copyLinearToSRGB(e){return this.r=Er(e.r),this.g=Er(e.g),this.b=Er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return At.fromWorkingColorSpace(fn.copy(this),e),Math.round(sn(fn.r*255,0,255))*65536+Math.round(sn(fn.g*255,0,255))*256+Math.round(sn(fn.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.fromWorkingColorSpace(fn.copy(this),t);let n=fn.r,r=fn.g,s=fn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-n)/h+2;break;case s:c=(n-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=At.workingColorSpace){return At.fromWorkingColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=rn){At.fromWorkingColorSpace(fn.copy(this),e);let t=fn.r,n=fn.g,r=fn.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Ri),this.setHSL(Ri.h+e,Ri.s+t,Ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ri),e.getHSL($s);let n=cs(Ri.h,$s.h,t),r=cs(Ri.s,$s.s,t),s=cs(Ri.l,$s.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new ot;ot.NAMES=xu;var up=0,vi=class extends Ui{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=fi(),this.name="",this.blending=Tr,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Go,this.blendDst=us,this.blendEquation=hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=Ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cr,this.stencilZFail=cr,this.stencilZPass=cr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Tr&&(n.blending=this.blending),this.side!==Li&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Go&&(n.blendSrc=this.blendSrc),this.blendDst!==us&&(n.blendDst=this.blendDst),this.blendEquation!==hi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ir&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==cr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==cr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==cr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},yn=class extends vi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Wt=new $,Js=new nt,ut=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Al,this.updateRanges=[],this.gpuType=Yn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Js.fromBufferAttribute(this,t),Js.applyMatrix3(e),this.setXY(t,Js.x,Js.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Un(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Un(t,this.array)),t}setX(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Un(t,this.array)),t}setY(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Un(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Un(t,this.array)),t}setW(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),r=Dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),r=Dt(r,this.array),s=Dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Al&&(e.usage=this.usage),e}};var wa=class extends ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Sa=class extends ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Lt=class extends ut{constructor(e,t,n){super(new Float32Array(e),t,n)}},fp=0,Rn=new Mt,Ro=new en,yr=new $,bn=new gi,ns=new gi,jt=new $,Ct=class i extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vu(e)?Sa:wa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new yt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Rn.makeRotationFromQuaternion(e),this.applyMatrix4(Rn),this}rotateX(e){return Rn.makeRotationX(e),this.applyMatrix4(Rn),this}rotateY(e){return Rn.makeRotationY(e),this.applyMatrix4(Rn),this}rotateZ(e){return Rn.makeRotationZ(e),this.applyMatrix4(Rn),this}translate(e,t,n){return Rn.makeTranslation(e,t,n),this.applyMatrix4(Rn),this}scale(e,t,n){return Rn.makeScale(e,t,n),this.applyMatrix4(Rn),this}lookAt(e){return Ro.lookAt(e),Ro.updateMatrix(),this.applyMatrix4(Ro.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yr).negate(),this.translate(yr.x,yr.y,yr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Lt(n,3))}else{for(let n=0,r=t.count;n<r;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];bn.setFromBufferAttribute(s),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(e){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];ns.setFromBufferAttribute(a),this.morphTargetsRelative?(jt.addVectors(bn.min,ns.min),bn.expandByPoint(jt),jt.addVectors(bn.max,ns.max),bn.expandByPoint(jt)):(bn.expandByPoint(ns.min),bn.expandByPoint(ns.max))}bn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)jt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(jt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)jt.fromBufferAttribute(a,l),c&&(yr.fromBufferAttribute(e,l),jt.add(yr)),r=Math.max(r,n.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ut(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let z=0;z<n.count;z++)a[z]=new $,c[z]=new $;let l=new $,u=new $,h=new $,f=new nt,p=new nt,g=new nt,v=new $,m=new $;function d(z,T,S){l.fromBufferAttribute(n,z),u.fromBufferAttribute(n,T),h.fromBufferAttribute(n,S),f.fromBufferAttribute(s,z),p.fromBufferAttribute(s,T),g.fromBufferAttribute(s,S),u.sub(l),h.sub(l),p.sub(f),g.sub(f);let P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(P),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(P),a[z].add(v),a[T].add(v),a[S].add(v),c[z].add(m),c[T].add(m),c[S].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let z=0,T=_.length;z<T;++z){let S=_[z],P=S.start,F=S.count;for(let N=P,V=P+F;N<V;N+=3)d(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let w=new $,x=new $,L=new $,E=new $;function C(z){L.fromBufferAttribute(r,z),E.copy(L);let T=a[z];w.copy(T),w.sub(L.multiplyScalar(L.dot(T))).normalize(),x.crossVectors(E,T);let P=x.dot(c[z])<0?-1:1;o.setXYZW(z,w.x,w.y,w.z,P)}for(let z=0,T=_.length;z<T;++z){let S=_[z],P=S.start,F=S.count;for(let N=P,V=P+F;N<V;N+=3)C(e.getX(N+0)),C(e.getX(N+1)),C(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let r=new $,s=new $,o=new $,a=new $,c=new $,l=new $,u=new $,h=new $;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),p=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?p=c[v]*a.data.stride+a.offset:p=c[v]*u;for(let d=0;d<u;d++)f[g++]=l[p++]}return new ut(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],p=e(f,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let p=l[h];u.push(p.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],h=s[l];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},bh=new Mt,Gi=new gs,js=new Ni,wh=new $,Qs=new $,ea=new $,ta=new $,Io=new $,na=new $,Sh=new $,ia=new $,ht=class extends en{constructor(e=new Ct,t=new yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){na.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],h=s[c];u!==0&&(Io.fromBufferAttribute(h,e),o?na.addScaledVector(Io,u):na.addScaledVector(Io.sub(t),u))}t.add(na)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),js.copy(n.boundingSphere),js.applyMatrix4(s),Gi.copy(e.ray).recast(e.near),!(js.containsPoint(Gi.origin)===!1&&(Gi.intersectSphere(js,wh)===null||Gi.origin.distanceToSquared(wh)>(e.far-e.near)**2))&&(bh.copy(s).invert(),Gi.copy(e.ray).applyMatrix4(bh),!(n.boundingBox!==null&&Gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Gi)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],d=o[m.materialIndex],_=Math.max(m.start,p.start),w=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let x=_,L=w;x<L;x+=3){let E=a.getX(x),C=a.getX(x+1),z=a.getX(x+2);r=ra(this,d,e,n,l,u,h,E,C,z),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){let _=a.getX(m),w=a.getX(m+1),x=a.getX(m+2);r=ra(this,o,e,n,l,u,h,_,w,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],d=o[m.materialIndex],_=Math.max(m.start,p.start),w=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let x=_,L=w;x<L;x+=3){let E=x,C=x+1,z=x+2;r=ra(this,d,e,n,l,u,h,E,C,z),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){let _=m,w=m+1,x=m+2;r=ra(this,o,e,n,l,u,h,_,w,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function dp(i,e,t,n,r,s,o,a){let c;if(e.side===Qt?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,e.side===Li,a),c===null)return null;ia.copy(a),ia.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ia);return l<t.near||l>t.far?null:{distance:l,point:ia.clone(),object:i}}function ra(i,e,t,n,r,s,o,a,c,l){i.getVertexPosition(a,Qs),i.getVertexPosition(c,ea),i.getVertexPosition(l,ta);let u=dp(i,e,t,n,Qs,ea,ta,Sh);if(u){let h=new $;Ki.getBarycoord(Sh,Qs,ea,ta,h),r&&(u.uv=Ki.getInterpolatedAttribute(r,a,c,l,h,new nt)),s&&(u.uv1=Ki.getInterpolatedAttribute(s,a,c,l,h,new nt)),o&&(u.normal=Ki.getInterpolatedAttribute(o,a,c,l,h,new $),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new $,materialIndex:0};Ki.getNormal(Qs,ea,ta,f.normal),u.face=f,u.barycoord=h}return u}var zi=class i extends Ct{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,p=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Lt(l,3)),this.setAttribute("normal",new Lt(u,3)),this.setAttribute("uv",new Lt(h,2));function g(v,m,d,_,w,x,L,E,C,z,T){let S=x/C,P=L/z,F=x/2,N=L/2,V=E/2,ie=C+1,R=z+1,A=0,D=0,y=new $;for(let j=0;j<R;j++){let re=j*P-N;for(let Z=0;Z<ie;Z++){let Q=Z*S-F;y[v]=Q*_,y[m]=re*w,y[d]=V,l.push(y.x,y.y,y.z),y[v]=0,y[m]=0,y[d]=E>0?1:-1,u.push(y.x,y.y,y.z),h.push(Z/C),h.push(1-j/z),A+=1}}for(let j=0;j<z;j++)for(let re=0;re<C;re++){let Z=f+re+ie*j,Q=f+re+ie*(j+1),Y=f+(re+1)+ie*(j+1),k=f+(re+1)+ie*j;c.push(Z,Q,k),c.push(Q,Y,k),D+=6}a.addGroup(p,D,T),p+=D,f+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Nr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function mn(i){let e={};for(let t=0;t<i.length;t++){let n=Nr(i[t]);for(let r in n)e[r]=n[r]}return e}function pp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function yu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}var mp={clone:Nr,merge:mn},gp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bt=class extends vi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gp,this.fragmentShader=vp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Nr(e.uniforms),this.uniformsGroups=pp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},zr=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=ui}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ii=new $,Th=new nt,Ah=new nt,Bt=class extends zr{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ps*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ls*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ps*2*Math.atan(Math.tan(ls*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z)}getViewSize(e,t){return this.getViewBounds(e,Th,Ah),t.subVectors(Ah,Th)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ls*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_r=-90,Mr=1,xs=class extends en{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Bt(_r,Mr,e,t);r.layers=this.layers,this.add(r);let s=new Bt(_r,Mr,e,t);s.layers=this.layers,this.add(s);let o=new Bt(_r,Mr,e,t);o.layers=this.layers,this.add(o);let a=new Bt(_r,Mr,e,t);a.layers=this.layers,this.add(a);let c=new Bt(_r,Mr,e,t);c.layers=this.layers,this.add(c);let l=new Bt(_r,Mr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===ui)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===_a)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ta=class extends Ht{constructor(e,t,n,r,s,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:Pr,super(e,t,n,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ys=class extends Zt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ta(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:qt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new zi(5,5,5),s=new bt({name:"CubemapFromEquirect",uniforms:Nr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qt,blending:Pi});s.uniforms.tEquirect.value=t;let o=new ht(r,s),a=t.minFilter;return t.minFilter===Nn&&(t.minFilter=qt),new xs(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},Po=new $,xp=new $,yp=new yt,ci=class{constructor(e=new $(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Po.subVectors(n,t).cross(xp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Po),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||yp.getNormalMatrix(e),r=this.coplanarPoint(Po).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Wi=new Ni,sa=new $,_s=class{constructor(e=new ci,t=new ci,n=new ci,r=new ci,s=new ci,o=new ci){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ui){let n=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],c=r[3],l=r[4],u=r[5],h=r[6],f=r[7],p=r[8],g=r[9],v=r[10],m=r[11],d=r[12],_=r[13],w=r[14],x=r[15];if(n[0].setComponents(c-s,f-l,m-p,x-d).normalize(),n[1].setComponents(c+s,f+l,m+p,x+d).normalize(),n[2].setComponents(c+o,f+u,m+g,x+_).normalize(),n[3].setComponents(c-o,f-u,m-g,x-_).normalize(),n[4].setComponents(c-a,f-h,m-v,x-w).normalize(),t===ui)n[5].setComponents(c+a,f+h,m+v,x+w).normalize();else if(t===_a)n[5].setComponents(a,h,v,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(e){return Wi.center.set(0,0,0),Wi.radius=.7071067811865476,Wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(sa.x=r.normal.x>0?e.max.x:e.min.x,sa.y=r.normal.y>0?e.max.y:e.min.y,sa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(sa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function _u(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function _p(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<h.length;p++){let g=h[f],v=h[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,h[f]=v)}h.length=f+1;for(let p=0,g=h.length;p<g;p++){let v=h[p];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var _n=class i extends Ct{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(r),l=a+1,u=c+1,h=e/a,f=t/c,p=[],g=[],v=[],m=[];for(let d=0;d<u;d++){let _=d*f-o;for(let w=0;w<l;w++){let x=w*h-s;g.push(x,-_,0),v.push(0,0,1),m.push(w/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let _=0;_<a;_++){let w=_+l*d,x=_+l*(d+1),L=_+1+l*(d+1),E=_+1+l*d;p.push(w,x,E),p.push(x,L,E)}this.setIndex(p),this.setAttribute("position",new Lt(g,3)),this.setAttribute("normal",new Lt(v,3)),this.setAttribute("uv",new Lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Mp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bp=`#ifdef USE_ALPHAHASH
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
#endif`,wp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ap=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ep=`#ifdef USE_AOMAP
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
#endif`,Cp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rp=`#ifdef USE_BATCHING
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
#endif`,Ip=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Up=`#ifdef USE_IRIDESCENCE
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
#endif`,Np=`#ifdef USE_BUMPMAP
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
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Gp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Wp=`#define PI 3.141592653589793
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
} // validated`,qp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Xp=`vec3 transformedNormal = objectNormal;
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
#endif`,Yp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$p=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jp="gl_FragColor = linearToOutputTexel( gl_FragColor );",jp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qp=`#ifdef USE_ENVMAP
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
#endif`,em=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,tm=`#ifdef USE_ENVMAP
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
#endif`,nm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,im=`#ifdef USE_ENVMAP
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
#endif`,rm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,am=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,om=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lm=`#ifdef USE_GRADIENTMAP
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
}`,cm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fm=`uniform bool receiveShadow;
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
#endif`,dm=`#ifdef USE_ENVMAP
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
#endif`,pm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xm=`PhysicalMaterial material;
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
#endif`,ym=`struct PhysicalMaterial {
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
}`,_m=`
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
#endif`,Mm=`#if defined( RE_IndirectDiffuse )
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
#endif`,bm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Am=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Em=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Im=`#if defined( USE_POINTS_UV )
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
#endif`,Pm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Um=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Nm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zm=`#ifdef USE_MORPHTARGETS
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
#endif`,Fm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,km=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Om=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gm=`#ifdef USE_NORMALMAP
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
#endif`,Wm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ym=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Km=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$m=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,e0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,t0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,n0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,i0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,s0=`float getShadowMask() {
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
}`,a0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,o0=`#ifdef USE_SKINNING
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
#endif`,l0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,c0=`#ifdef USE_SKINNING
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
#endif`,h0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,u0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,f0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,d0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,p0=`#ifdef USE_TRANSMISSION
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
#endif`,m0=`#ifdef USE_TRANSMISSION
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
#endif`,g0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,M0=`uniform sampler2D t2D;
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
}`,b0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,S0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A0=`#include <common>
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
}`,E0=`#if DEPTH_PACKING == 3200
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
}`,C0=`#define DISTANCE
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
}`,R0=`#define DISTANCE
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
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,P0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D0=`uniform float scale;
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
}`,L0=`uniform vec3 diffuse;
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
}`,U0=`#include <common>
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
}`,N0=`uniform vec3 diffuse;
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
}`,z0=`#define LAMBERT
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
}`,F0=`#define LAMBERT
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
}`,k0=`#define MATCAP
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
}`,O0=`#define MATCAP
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
}`,B0=`#define NORMAL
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
}`,V0=`#define NORMAL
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
}`,H0=`#define PHONG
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
}`,G0=`#define PHONG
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
}`,W0=`#define STANDARD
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
}`,q0=`#define STANDARD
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
}`,X0=`#define TOON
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
}`,Y0=`#define TOON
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
}`,K0=`uniform float size;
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
}`,Z0=`uniform vec3 diffuse;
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
}`,$0=`#include <common>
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
}`,J0=`uniform vec3 color;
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
}`,j0=`uniform float rotation;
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
}`,Q0=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:Mp,alphahash_pars_fragment:bp,alphamap_fragment:wp,alphamap_pars_fragment:Sp,alphatest_fragment:Tp,alphatest_pars_fragment:Ap,aomap_fragment:Ep,aomap_pars_fragment:Cp,batching_pars_vertex:Rp,batching_vertex:Ip,begin_vertex:Pp,beginnormal_vertex:Dp,bsdfs:Lp,iridescence_fragment:Up,bumpmap_pars_fragment:Np,clipping_planes_fragment:zp,clipping_planes_pars_fragment:Fp,clipping_planes_pars_vertex:kp,clipping_planes_vertex:Op,color_fragment:Bp,color_pars_fragment:Vp,color_pars_vertex:Hp,color_vertex:Gp,common:Wp,cube_uv_reflection_fragment:qp,defaultnormal_vertex:Xp,displacementmap_pars_vertex:Yp,displacementmap_vertex:Kp,emissivemap_fragment:Zp,emissivemap_pars_fragment:$p,colorspace_fragment:Jp,colorspace_pars_fragment:jp,envmap_fragment:Qp,envmap_common_pars_fragment:em,envmap_pars_fragment:tm,envmap_pars_vertex:nm,envmap_physical_pars_fragment:dm,envmap_vertex:im,fog_vertex:rm,fog_pars_vertex:sm,fog_fragment:am,fog_pars_fragment:om,gradientmap_pars_fragment:lm,lightmap_pars_fragment:cm,lights_lambert_fragment:hm,lights_lambert_pars_fragment:um,lights_pars_begin:fm,lights_toon_fragment:pm,lights_toon_pars_fragment:mm,lights_phong_fragment:gm,lights_phong_pars_fragment:vm,lights_physical_fragment:xm,lights_physical_pars_fragment:ym,lights_fragment_begin:_m,lights_fragment_maps:Mm,lights_fragment_end:bm,logdepthbuf_fragment:wm,logdepthbuf_pars_fragment:Sm,logdepthbuf_pars_vertex:Tm,logdepthbuf_vertex:Am,map_fragment:Em,map_pars_fragment:Cm,map_particle_fragment:Rm,map_particle_pars_fragment:Im,metalnessmap_fragment:Pm,metalnessmap_pars_fragment:Dm,morphinstance_vertex:Lm,morphcolor_vertex:Um,morphnormal_vertex:Nm,morphtarget_pars_vertex:zm,morphtarget_vertex:Fm,normal_fragment_begin:km,normal_fragment_maps:Om,normal_pars_fragment:Bm,normal_pars_vertex:Vm,normal_vertex:Hm,normalmap_pars_fragment:Gm,clearcoat_normal_fragment_begin:Wm,clearcoat_normal_fragment_maps:qm,clearcoat_pars_fragment:Xm,iridescence_pars_fragment:Ym,opaque_fragment:Km,packing:Zm,premultiplied_alpha_fragment:$m,project_vertex:Jm,dithering_fragment:jm,dithering_pars_fragment:Qm,roughnessmap_fragment:e0,roughnessmap_pars_fragment:t0,shadowmap_pars_fragment:n0,shadowmap_pars_vertex:i0,shadowmap_vertex:r0,shadowmask_pars_fragment:s0,skinbase_vertex:a0,skinning_pars_vertex:o0,skinning_vertex:l0,skinnormal_vertex:c0,specularmap_fragment:h0,specularmap_pars_fragment:u0,tonemapping_fragment:f0,tonemapping_pars_fragment:d0,transmission_fragment:p0,transmission_pars_fragment:m0,uv_pars_fragment:g0,uv_pars_vertex:v0,uv_vertex:x0,worldpos_vertex:y0,background_vert:_0,background_frag:M0,backgroundCube_vert:b0,backgroundCube_frag:w0,cube_vert:S0,cube_frag:T0,depth_vert:A0,depth_frag:E0,distanceRGBA_vert:C0,distanceRGBA_frag:R0,equirect_vert:I0,equirect_frag:P0,linedashed_vert:D0,linedashed_frag:L0,meshbasic_vert:U0,meshbasic_frag:N0,meshlambert_vert:z0,meshlambert_frag:F0,meshmatcap_vert:k0,meshmatcap_frag:O0,meshnormal_vert:B0,meshnormal_frag:V0,meshphong_vert:H0,meshphong_frag:G0,meshphysical_vert:W0,meshphysical_frag:q0,meshtoon_vert:X0,meshtoon_frag:Y0,points_vert:K0,points_frag:Z0,shadow_vert:$0,shadow_frag:J0,sprite_vert:j0,sprite_frag:Q0},Ge={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new yt}},envmap:{envMap:{value:null},envMapRotation:{value:new yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new yt},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0},uvTransform:{value:new yt}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}}},qn={basic:{uniforms:mn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:mn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new ot(0)}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:mn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:mn([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:mn([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new ot(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:mn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:mn([Ge.points,Ge.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:mn([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:mn([Ge.common,Ge.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:mn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:mn([Ge.sprite,Ge.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new yt}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distanceRGBA:{uniforms:mn([Ge.common,Ge.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distanceRGBA_vert,fragmentShader:ft.distanceRGBA_frag},shadow:{uniforms:mn([Ge.lights,Ge.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};qn.physical={uniforms:mn([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new yt},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new yt},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new yt},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new yt},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new yt},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new yt}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var aa={r:0,b:0,g:0},qi=new Sn,eg=new Mt;function tg(i,e,t,n,r,s,o){let a=new ot(0),c=s===!0?0:1,l,u,h=null,f=0,p=null;function g(_){let w=_.isScene===!0?_.background:null;return w&&w.isTexture&&(w=(_.backgroundBlurriness>0?t:e).get(w)),w}function v(_){let w=!1,x=g(_);x===null?d(a,c):x&&x.isColor&&(d(x,1),w=!0);let L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,w){let x=g(w);x&&(x.isCubeTexture||x.mapping===Ba)?(u===void 0&&(u=new ht(new zi(1,1,1),new bt({name:"BackgroundCubeMaterial",uniforms:Nr(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(L,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),qi.copy(w.backgroundRotation),qi.x*=-1,qi.y*=-1,qi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(eg.makeRotationFromEuler(qi)),u.material.toneMapped=At.getTransfer(x.colorSpace)!==Ut,(h!==x||f!==x.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,h=x,f=x.version,p=i.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ht(new _n(2,2),new bt({name:"BackgroundMaterial",uniforms:Nr(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=At.getTransfer(x.colorSpace)!==Ut,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,p=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function d(_,w){_.getRGB(aa,yu(i)),n.buffers.color.setClear(aa.r,aa.g,aa.b,w,o)}return{getClearColor:function(){return a},setClearColor:function(_,w=1){a.set(_),c=w,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,d(a,c)},render:v,addToRenderList:m}}function ng(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,o=!1;function a(S,P,F,N,V){let ie=!1,R=h(N,F,P);s!==R&&(s=R,l(s.object)),ie=p(S,N,F,V),ie&&g(S,N,F,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(ie||o)&&(o=!1,x(S,P,F,N),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function h(S,P,F){let N=F.wireframe===!0,V=n[S.id];V===void 0&&(V={},n[S.id]=V);let ie=V[P.id];ie===void 0&&(ie={},V[P.id]=ie);let R=ie[N];return R===void 0&&(R=f(c()),ie[N]=R),R}function f(S){let P=[],F=[],N=[];for(let V=0;V<t;V++)P[V]=0,F[V]=0,N[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:N,object:S,attributes:{},index:null}}function p(S,P,F,N){let V=s.attributes,ie=P.attributes,R=0,A=F.getAttributes();for(let D in A)if(A[D].location>=0){let j=V[D],re=ie[D];if(re===void 0&&(D==="instanceMatrix"&&S.instanceMatrix&&(re=S.instanceMatrix),D==="instanceColor"&&S.instanceColor&&(re=S.instanceColor)),j===void 0||j.attribute!==re||re&&j.data!==re.data)return!0;R++}return s.attributesNum!==R||s.index!==N}function g(S,P,F,N){let V={},ie=P.attributes,R=0,A=F.getAttributes();for(let D in A)if(A[D].location>=0){let j=ie[D];j===void 0&&(D==="instanceMatrix"&&S.instanceMatrix&&(j=S.instanceMatrix),D==="instanceColor"&&S.instanceColor&&(j=S.instanceColor));let re={};re.attribute=j,j&&j.data&&(re.data=j.data),V[D]=re,R++}s.attributes=V,s.attributesNum=R,s.index=N}function v(){let S=s.newAttributes;for(let P=0,F=S.length;P<F;P++)S[P]=0}function m(S){d(S,0)}function d(S,P){let F=s.newAttributes,N=s.enabledAttributes,V=s.attributeDivisors;F[S]=1,N[S]===0&&(i.enableVertexAttribArray(S),N[S]=1),V[S]!==P&&(i.vertexAttribDivisor(S,P),V[S]=P)}function _(){let S=s.newAttributes,P=s.enabledAttributes;for(let F=0,N=P.length;F<N;F++)P[F]!==S[F]&&(i.disableVertexAttribArray(F),P[F]=0)}function w(S,P,F,N,V,ie,R){R===!0?i.vertexAttribIPointer(S,P,F,V,ie):i.vertexAttribPointer(S,P,F,N,V,ie)}function x(S,P,F,N){v();let V=N.attributes,ie=F.getAttributes(),R=P.defaultAttributeValues;for(let A in ie){let D=ie[A];if(D.location>=0){let y=V[A];if(y===void 0&&(A==="instanceMatrix"&&S.instanceMatrix&&(y=S.instanceMatrix),A==="instanceColor"&&S.instanceColor&&(y=S.instanceColor)),y!==void 0){let j=y.normalized,re=y.itemSize,Z=e.get(y);if(Z===void 0)continue;let Q=Z.buffer,Y=Z.type,k=Z.bytesPerElement,q=Y===i.INT||Y===i.UNSIGNED_INT||y.gpuType===ac;if(y.isInterleavedBufferAttribute){let B=y.data,U=B.stride,G=y.offset;if(B.isInstancedInterleavedBuffer){for(let ne=0;ne<D.locationSize;ne++)d(D.location+ne,B.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let ne=0;ne<D.locationSize;ne++)m(D.location+ne);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let ne=0;ne<D.locationSize;ne++)w(D.location+ne,re/D.locationSize,Y,j,U*k,(G+re/D.locationSize*ne)*k,q)}else{if(y.isInstancedBufferAttribute){for(let B=0;B<D.locationSize;B++)d(D.location+B,y.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=y.meshPerAttribute*y.count)}else for(let B=0;B<D.locationSize;B++)m(D.location+B);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let B=0;B<D.locationSize;B++)w(D.location+B,re/D.locationSize,Y,j,re*k,re/D.locationSize*B*k,q)}}else if(R!==void 0){let j=R[A];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(D.location,j);break;case 3:i.vertexAttrib3fv(D.location,j);break;case 4:i.vertexAttrib4fv(D.location,j);break;default:i.vertexAttrib1fv(D.location,j)}}}}_()}function L(){z();for(let S in n){let P=n[S];for(let F in P){let N=P[F];for(let V in N)u(N[V].object),delete N[V];delete P[F]}delete n[S]}}function E(S){if(n[S.id]===void 0)return;let P=n[S.id];for(let F in P){let N=P[F];for(let V in N)u(N[V].object),delete N[V];delete P[F]}delete n[S.id]}function C(S){for(let P in n){let F=n[P];if(F[S.id]===void 0)continue;let N=F[S.id];for(let V in N)u(N[V].object),delete N[V];delete F[S.id]}}function z(){T(),o=!0,s!==r&&(s=r,l(s.object))}function T(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:z,resetDefaultState:T,dispose:L,releaseStatesOfGeometry:E,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function ig(i,e,t){let n;function r(l){n=l}function s(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=u[g];t.update(p,n,1)}function c(l,u,h,f){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],u[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*f[v];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function rg(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(C){return!(C!==wn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let z=C===Ts&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==pi&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Yn&&!z)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:x,vertexTextures:L,maxSamples:E}}function sg(i){let e=this,t=null,n=0,r=!1,s=!1,o=new ci,a=new yt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||n!==0||r;return r=f,n=h.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){let g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,d=i.get(h);if(!r||g===null||g.length===0||s&&!m)s?u(null):l();else{let _=s?0:n,w=_*4,x=d.clippingState||null;c.value=x,x=u(g,f,w,p);for(let L=0;L!==w;++L)x[L]=t[L];d.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,p,g){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let d=p+v*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<d)&&(m=new Float32Array(d));for(let w=0,x=p;w!==v;++w,x+=4)o.copy(h[w]).applyMatrix4(_,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function ag(i){let e=new WeakMap;function t(o,a){return a===fs?o.mapping=Pr:a===Jo&&(o.mapping=Dr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===fs||a===Jo)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new ys(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Fi=class extends zr{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Sr=4,Eh=[.125,.215,.35,.446,.526,.582],Zi=20,Do=new Fi,Ch=new ot,Lo=null,Uo=0,No=0,zo=!1,Yi=(1+Math.sqrt(5))/2,br=1/Yi,Rh=[new $(-Yi,br,0),new $(Yi,br,0),new $(-br,0,Yi),new $(br,0,Yi),new $(0,Yi,-br),new $(0,Yi,br),new $(-1,1,-1),new $(1,1,-1),new $(-1,1,1),new $(1,1,1)],Fr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Lo=this._renderer.getRenderTarget(),Uo=this._renderer.getActiveCubeFace(),No=this._renderer.getActiveMipmapLevel(),zo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ph(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Lo,Uo,No),this._renderer.xr.enabled=zo,e.scissorTest=!1,oa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Pr||e.mapping===Dr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Lo=this._renderer.getRenderTarget(),Uo=this._renderer.getActiveCubeFace(),No=this._renderer.getActiveMipmapLevel(),zo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:qt,minFilter:qt,generateMipmaps:!1,type:Ts,format:wn,colorSpace:Gr,depthBuffer:!1},r=Ih(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ih(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=og(s)),this._blurMaterial=lg(s,e,t)}return r}_compileMaterial(e){let t=new ht(this._lodPlanes[0],e);this._renderer.compile(t,Do)}_sceneToCubeUV(e,t,n,r){let a=new Bt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(Ch),u.toneMapping=Di,u.autoClear=!1;let p=new yn({name:"PMREM.Background",side:Qt,depthWrite:!1,depthTest:!1}),g=new ht(new zi,p),v=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,v=!0):(p.color.copy(Ch),v=!0);for(let d=0;d<6;d++){let _=d%3;_===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):_===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));let w=this._cubeSize;oa(r,_*w,d>2?w:0,w,w),u.setRenderTarget(r),v&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Pr||e.mapping===Dr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ph());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new ht(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;oa(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Do)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Rh[(r-s-1)%Rh.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new ht(this._lodPlanes[r],l),f=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Zi-1),v=s/g,m=isFinite(s)?1+Math.floor(u*v):Zi;m>Zi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Zi}`);let d=[],_=0;for(let C=0;C<Zi;++C){let z=C/v,T=Math.exp(-z*z/2);d.push(T),C===0?_+=T:C<m&&(_+=2*T)}for(let C=0;C<d.length;C++)d[C]=d[C]/_;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:w}=this;f.dTheta.value=g,f.mipInt.value=w-n;let x=this._sizeLods[r],L=3*x*(r>w-Sr?r-w+Sr:0),E=4*(this._cubeSize-x);oa(t,L,E,3*x,2*x),c.setRenderTarget(t),c.render(h,Do)}};function og(i){let e=[],t=[],n=[],r=i,s=i-Sr+1+Eh.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>i-Sr?c=Eh[o-i+Sr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,v=3,m=2,d=1,_=new Float32Array(v*g*p),w=new Float32Array(m*g*p),x=new Float32Array(d*g*p);for(let E=0;E<p;E++){let C=E%3*2/3-1,z=E>2?0:-1,T=[C,z,0,C+2/3,z,0,C+2/3,z+1,0,C,z,0,C+2/3,z+1,0,C,z+1,0];_.set(T,v*g*E),w.set(f,m*g*E);let S=[E,E,E,E,E,E];x.set(S,d*g*E)}let L=new Ct;L.setAttribute("position",new ut(_,v)),L.setAttribute("uv",new ut(w,m)),L.setAttribute("faceIndex",new ut(x,d)),e.push(L),r>Sr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ih(i,e,t){let n=new Zt(i,e,t);return n.texture.mapping=Ba,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function oa(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function lg(i,e,t){let n=new Float32Array(Zi),r=new $(0,1,0);return new bt({name:"SphericalGaussianBlur",defines:{n:Zi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:mc(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Ph(){return new bt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mc(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Dh(){return new bt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function mc(){return`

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
	`}function cg(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===fs||c===Jo,u=c===Pr||c===Dr;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Fr(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let p=a.image;return l&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new Fr(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function hg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&as("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function ug(i,e,t,n){let r={},s=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let v=f.morphAttributes[g];for(let m=0,d=v.length;m<d;m++)e.remove(v[m])}f.removeEventListener("dispose",o),delete r[f.id];let p=s.get(f);p&&(e.remove(p),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let p=h.morphAttributes;for(let g in p){let v=p[g];for(let m=0,d=v.length;m<d;m++)e.update(v[m],i.ARRAY_BUFFER)}}function l(h){let f=[],p=h.index,g=h.attributes.position,v=0;if(p!==null){let _=p.array;v=p.version;for(let w=0,x=_.length;w<x;w+=3){let L=_[w+0],E=_[w+1],C=_[w+2];f.push(L,E,E,C,C,L)}}else if(g!==void 0){let _=g.array;v=g.version;for(let w=0,x=_.length/3-1;w<x;w+=3){let L=w+0,E=w+1,C=w+2;f.push(L,E,E,C,C,L)}}else return;let m=new(vu(f)?Sa:wa)(f,1);m.version=v;let d=s.get(h);d&&e.remove(d),s.set(h,m)}function u(h){let f=s.get(h);if(f){let p=h.index;p!==null&&f.version<p.version&&l(h)}else l(h);return s.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function fg(i,e,t){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,p){i.drawElements(n,p,s,f*o),t.update(p,n,1)}function l(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,s,f*o,g),t.update(p,n,g))}function u(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,n,1)}function h(f,p,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)l(f[d]/o,p[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,f,0,v,0,g);let d=0;for(let _=0;_<g;_++)d+=p[_]*v[_];t.update(d,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function dg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function pg(i,e,t){let n=new WeakMap,r=new _t;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let T=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],w=0;p===!0&&(w=1),g===!0&&(w=2),v===!0&&(w=3);let x=a.attributes.position.count*w,L=1;x>e.maxTextureSize&&(L=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let E=new Float32Array(x*L*4*h),C=new ba(E,x,L,h);C.type=Yn,C.needsUpdate=!0;let z=w*4;for(let S=0;S<h;S++){let P=m[S],F=d[S],N=_[S],V=x*L*4*S;for(let ie=0;ie<P.count;ie++){let R=ie*z;p===!0&&(r.fromBufferAttribute(P,ie),E[V+R+0]=r.x,E[V+R+1]=r.y,E[V+R+2]=r.z,E[V+R+3]=0),g===!0&&(r.fromBufferAttribute(F,ie),E[V+R+4]=r.x,E[V+R+5]=r.y,E[V+R+6]=r.z,E[V+R+7]=0),v===!0&&(r.fromBufferAttribute(N,ie),E[V+R+8]=r.x,E[V+R+9]=r.y,E[V+R+10]=r.z,E[V+R+11]=N.itemSize===4?r.w:1)}}f={count:h,texture:C,size:new nt(x,L)},n.set(a,f),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function mg(i,e,t,n){let r=new WeakMap;function s(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return h}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var Kn=class extends Ht{constructor(e,t,n,r,s,o,a,c,l,u=Ar){if(u!==Ar&&u!==Ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Ar&&(n=mi),n===void 0&&u===Ur&&(n=Lr),super(null,r,s,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:gn,this.minFilter=c!==void 0?c:gn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Mu=new Ht,Lh=new Kn(1,1),bu=new ba,wu=new Rl,Su=new Ta,Uh=[],Nh=[],zh=new Float32Array(16),Fh=new Float32Array(9),kh=new Float32Array(4);function Wr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Uh[r];if(s===void 0&&(s=new Float32Array(r),Uh[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function $t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ga(i,e){let t=Nh[e];t===void 0&&(t=new Int32Array(e),Nh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function gg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function vg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2fv(this.addr,e),Jt(t,e)}}function xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;i.uniform3fv(this.addr,e),Jt(t,e)}}function yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4fv(this.addr,e),Jt(t,e)}}function _g(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if($t(t,n))return;kh.set(n),i.uniformMatrix2fv(this.addr,!1,kh),Jt(t,n)}}function Mg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if($t(t,n))return;Fh.set(n),i.uniformMatrix3fv(this.addr,!1,Fh),Jt(t,n)}}function bg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if($t(t,n))return;zh.set(n),i.uniformMatrix4fv(this.addr,!1,zh),Jt(t,n)}}function wg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2iv(this.addr,e),Jt(t,e)}}function Tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3iv(this.addr,e),Jt(t,e)}}function Ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4iv(this.addr,e),Jt(t,e)}}function Eg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Cg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2uiv(this.addr,e),Jt(t,e)}}function Rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3uiv(this.addr,e),Jt(t,e)}}function Ig(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4uiv(this.addr,e),Jt(t,e)}}function Pg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Lh.compareFunction=Ha,s=Lh):s=Mu,t.setTexture2D(e||s,r)}function Dg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||wu,r)}function Lg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Su,r)}function Ug(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||bu,r)}function Ng(i){switch(i){case 5126:return gg;case 35664:return vg;case 35665:return xg;case 35666:return yg;case 35674:return _g;case 35675:return Mg;case 35676:return bg;case 5124:case 35670:return wg;case 35667:case 35671:return Sg;case 35668:case 35672:return Tg;case 35669:case 35673:return Ag;case 5125:return Eg;case 36294:return Cg;case 36295:return Rg;case 36296:return Ig;case 35678:case 36198:case 36298:case 36306:case 35682:return Pg;case 35679:case 36299:case 36307:return Dg;case 35680:case 36300:case 36308:case 36293:return Lg;case 36289:case 36303:case 36311:case 36292:return Ug}}function zg(i,e){i.uniform1fv(this.addr,e)}function Fg(i,e){let t=Wr(e,this.size,2);i.uniform2fv(this.addr,t)}function kg(i,e){let t=Wr(e,this.size,3);i.uniform3fv(this.addr,t)}function Og(i,e){let t=Wr(e,this.size,4);i.uniform4fv(this.addr,t)}function Bg(i,e){let t=Wr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Vg(i,e){let t=Wr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Hg(i,e){let t=Wr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Gg(i,e){i.uniform1iv(this.addr,e)}function Wg(i,e){i.uniform2iv(this.addr,e)}function qg(i,e){i.uniform3iv(this.addr,e)}function Xg(i,e){i.uniform4iv(this.addr,e)}function Yg(i,e){i.uniform1uiv(this.addr,e)}function Kg(i,e){i.uniform2uiv(this.addr,e)}function Zg(i,e){i.uniform3uiv(this.addr,e)}function $g(i,e){i.uniform4uiv(this.addr,e)}function Jg(i,e,t){let n=this.cache,r=e.length,s=Ga(t,r);$t(n,s)||(i.uniform1iv(this.addr,s),Jt(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Mu,s[o])}function jg(i,e,t){let n=this.cache,r=e.length,s=Ga(t,r);$t(n,s)||(i.uniform1iv(this.addr,s),Jt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||wu,s[o])}function Qg(i,e,t){let n=this.cache,r=e.length,s=Ga(t,r);$t(n,s)||(i.uniform1iv(this.addr,s),Jt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Su,s[o])}function e1(i,e,t){let n=this.cache,r=e.length,s=Ga(t,r);$t(n,s)||(i.uniform1iv(this.addr,s),Jt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||bu,s[o])}function t1(i){switch(i){case 5126:return zg;case 35664:return Fg;case 35665:return kg;case 35666:return Og;case 35674:return Bg;case 35675:return Vg;case 35676:return Hg;case 5124:case 35670:return Gg;case 35667:case 35671:return Wg;case 35668:case 35672:return qg;case 35669:case 35673:return Xg;case 5125:return Yg;case 36294:return Kg;case 36295:return Zg;case 36296:return $g;case 35678:case 36198:case 36298:case 36306:case 35682:return Jg;case 35679:case 36299:case 36307:return jg;case 35680:case 36300:case 36308:case 36293:return Qg;case 36289:case 36303:case 36311:case 36292:return e1}}var Il=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ng(t.type)}},Pl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=t1(t.type)}},Dl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},Fo=/(\w+)(\])?(\[|\.)?/g;function Oh(i,e){i.seq.push(e),i.map[e.id]=e}function n1(i,e,t){let n=i.name,r=n.length;for(Fo.lastIndex=0;;){let s=Fo.exec(n),o=Fo.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Oh(t,l===void 0?new Il(a,i,e):new Pl(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Dl(a),Oh(t,h)),t=h}}}var Cr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);n1(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function Bh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var i1=37297,r1=0;function s1(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Vh=new yt;function a1(i){At._getMatrix(Vh,At.workingColorSpace,i);let e=`mat3( ${Vh.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(i)){case Va:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Hh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+s1(i.getShaderSource(e),o)}else return r}function o1(i,e){let t=a1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function l1(i,e){let t;switch(e){case xd:t="Linear";break;case yd:t="Reinhard";break;case _d:t="Cineon";break;case Md:t="ACESFilmic";break;case wd:t="AgX";break;case Sd:t="Neutral";break;case bd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var la=new $;function c1(){At.getLuminanceCoefficients(la);let i=la.x.toFixed(4),e=la.y.toFixed(4),t=la.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function h1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(os).join(`
`)}function u1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function f1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function os(i){return i!==""}function Gh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Wh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var d1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ll(i){return i.replace(d1,m1)}var p1=new Map;function m1(i,e){let t=ft[e];if(t===void 0){let n=p1.get(e);if(n!==void 0)t=ft[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ll(t)}var g1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qh(i){return i.replace(g1,v1)}function v1(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Xh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function x1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ou?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===nc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===li&&(e="SHADOWMAP_TYPE_VSM"),e}function y1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Pr:case Dr:e="ENVMAP_TYPE_CUBE";break;case Ba:e="ENVMAP_TYPE_CUBE_UV";break}return e}function _1(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Dr:e="ENVMAP_MODE_REFRACTION";break}return e}function M1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case sc:e="ENVMAP_BLENDING_MULTIPLY";break;case gd:e="ENVMAP_BLENDING_MIX";break;case vd:e="ENVMAP_BLENDING_ADD";break}return e}function b1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function w1(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=x1(t),l=y1(t),u=_1(t),h=M1(t),f=b1(t),p=h1(t),g=u1(s),v=r.createProgram(),m,d,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(os).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(os).join(`
`),d.length>0&&(d+=`
`)):(m=[Xh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(os).join(`
`),d=[Xh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Di?"#define TONE_MAPPING":"",t.toneMapping!==Di?ft.tonemapping_pars_fragment:"",t.toneMapping!==Di?l1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,o1("linearToOutputTexel",t.outputColorSpace),c1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(os).join(`
`)),o=Ll(o),o=Gh(o,t),o=Wh(o,t),a=Ll(a),a=Gh(a,t),a=Wh(a,t),o=qh(o),a=qh(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let w=_+m+o,x=_+d+a,L=Bh(r,r.VERTEX_SHADER,w),E=Bh(r,r.FRAGMENT_SHADER,x);r.attachShader(v,L),r.attachShader(v,E),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function C(P){if(i.debug.checkShaderErrors){let F=r.getProgramInfoLog(v).trim(),N=r.getShaderInfoLog(L).trim(),V=r.getShaderInfoLog(E).trim(),ie=!0,R=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(ie=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,L,E);else{let A=Hh(r,L,"vertex"),D=Hh(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+F+`
`+A+`
`+D)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(N===""||V==="")&&(R=!1);R&&(P.diagnostics={runnable:ie,programLog:F,vertexShader:{log:N,prefix:m},fragmentShader:{log:V,prefix:d}})}r.deleteShader(L),r.deleteShader(E),z=new Cr(r,v),T=f1(r,v)}let z;this.getUniforms=function(){return z===void 0&&C(this),z};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(v,i1)),S},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=r1++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=L,this.fragmentShader=E,this}var S1=0,Ul=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Nl(e),t.set(e,n)),n}},Nl=class{constructor(e){this.id=S1++,this.code=e,this.usedTimes=0}};function T1(i,e,t,n,r,s,o){let a=new vs,c=new Ul,l=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures,p=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(T){return l.add(T),T===0?"uv":`uv${T}`}function m(T,S,P,F,N){let V=F.fog,ie=N.geometry,R=T.isMeshStandardMaterial?F.environment:null,A=(T.isMeshStandardMaterial?t:e).get(T.envMap||R),D=A&&A.mapping===Ba?A.image.height:null,y=g[T.type];T.precision!==null&&(p=r.getMaxPrecision(T.precision),p!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",p,"instead."));let j=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,re=j!==void 0?j.length:0,Z=0;ie.morphAttributes.position!==void 0&&(Z=1),ie.morphAttributes.normal!==void 0&&(Z=2),ie.morphAttributes.color!==void 0&&(Z=3);let Q,Y,k,q;if(y){let _e=qn[y];Q=_e.vertexShader,Y=_e.fragmentShader}else Q=T.vertexShader,Y=T.fragmentShader,c.update(T),k=c.getVertexShaderID(T),q=c.getFragmentShaderID(T);let B=i.getRenderTarget(),U=i.state.buffers.depth.getReversed(),G=N.isInstancedMesh===!0,ne=N.isBatchedMesh===!0,ve=!!T.map,te=!!T.matcap,Me=!!A,O=!!T.aoMap,Ce=!!T.lightMap,ye=!!T.bumpMap,xe=!!T.normalMap,fe=!!T.displacementMap,Te=!!T.emissiveMap,ue=!!T.metalnessMap,I=!!T.roughnessMap,b=T.anisotropy>0,X=T.clearcoat>0,K=T.dispersion>0,le=T.iridescence>0,oe=T.sheen>0,Pe=T.transmission>0,be=b&&!!T.anisotropyMap,Se=X&&!!T.clearcoatMap,Xe=X&&!!T.clearcoatNormalMap,Ae=X&&!!T.clearcoatRoughnessMap,De=le&&!!T.iridescenceMap,ke=le&&!!T.iridescenceThicknessMap,We=oe&&!!T.sheenColorMap,Fe=oe&&!!T.sheenRoughnessMap,it=!!T.specularMap,$e=!!T.specularColorMap,at=!!T.specularIntensityMap,ee=Pe&&!!T.transmissionMap,Re=Pe&&!!T.thicknessMap,pe=!!T.gradientMap,me=!!T.alphaMap,Ne=T.alphaTest>0,ze=!!T.alphaHash,tt=!!T.extensions,mt=Di;T.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(mt=i.toneMapping);let Je={shaderID:y,shaderType:T.type,shaderName:T.name,vertexShader:Q,fragmentShader:Y,defines:T.defines,customVertexShaderID:k,customFragmentShaderID:q,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:p,batching:ne,batchingColor:ne&&N._colorsTexture!==null,instancing:G,instancingColor:G&&N.instanceColor!==null,instancingMorph:G&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:B===null?i.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Gr,alphaToCoverage:!!T.alphaToCoverage,map:ve,matcap:te,envMap:Me,envMapMode:Me&&A.mapping,envMapCubeUVHeight:D,aoMap:O,lightMap:Ce,bumpMap:ye,normalMap:xe,displacementMap:f&&fe,emissiveMap:Te,normalMapObjectSpace:xe&&T.normalMapType===Cd,normalMapTangentSpace:xe&&T.normalMapType===dc,metalnessMap:ue,roughnessMap:I,anisotropy:b,anisotropyMap:be,clearcoat:X,clearcoatMap:Se,clearcoatNormalMap:Xe,clearcoatRoughnessMap:Ae,dispersion:K,iridescence:le,iridescenceMap:De,iridescenceThicknessMap:ke,sheen:oe,sheenColorMap:We,sheenRoughnessMap:Fe,specularMap:it,specularColorMap:$e,specularIntensityMap:at,transmission:Pe,transmissionMap:ee,thicknessMap:Re,gradientMap:pe,opaque:T.transparent===!1&&T.blending===Tr&&T.alphaToCoverage===!1,alphaMap:me,alphaTest:Ne,alphaHash:ze,combine:T.combine,mapUv:ve&&v(T.map.channel),aoMapUv:O&&v(T.aoMap.channel),lightMapUv:Ce&&v(T.lightMap.channel),bumpMapUv:ye&&v(T.bumpMap.channel),normalMapUv:xe&&v(T.normalMap.channel),displacementMapUv:fe&&v(T.displacementMap.channel),emissiveMapUv:Te&&v(T.emissiveMap.channel),metalnessMapUv:ue&&v(T.metalnessMap.channel),roughnessMapUv:I&&v(T.roughnessMap.channel),anisotropyMapUv:be&&v(T.anisotropyMap.channel),clearcoatMapUv:Se&&v(T.clearcoatMap.channel),clearcoatNormalMapUv:Xe&&v(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&v(T.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&v(T.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&v(T.iridescenceThicknessMap.channel),sheenColorMapUv:We&&v(T.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&v(T.sheenRoughnessMap.channel),specularMapUv:it&&v(T.specularMap.channel),specularColorMapUv:$e&&v(T.specularColorMap.channel),specularIntensityMapUv:at&&v(T.specularIntensityMap.channel),transmissionMapUv:ee&&v(T.transmissionMap.channel),thicknessMapUv:Re&&v(T.thicknessMap.channel),alphaMapUv:me&&v(T.alphaMap.channel),vertexTangents:!!ie.attributes.tangent&&(xe||b),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!ie.attributes.uv&&(ve||me),fog:!!V,useFog:T.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:U,skinning:N.isSkinnedMesh===!0,morphTargets:ie.morphAttributes.position!==void 0,morphNormals:ie.morphAttributes.normal!==void 0,morphColors:ie.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:Z,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:mt,decodeVideoTexture:ve&&T.map.isVideoTexture===!0&&At.getTransfer(T.map.colorSpace)===Ut,decodeVideoTextureEmissive:Te&&T.emissiveMap.isVideoTexture===!0&&At.getTransfer(T.emissiveMap.colorSpace)===Ut,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Vt,flipSided:T.side===Qt,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:tt&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&T.extensions.multiDraw===!0||ne)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Je.vertexUv1s=l.has(1),Je.vertexUv2s=l.has(2),Je.vertexUv3s=l.has(3),l.clear(),Je}function d(T){let S=[];if(T.shaderID?S.push(T.shaderID):(S.push(T.customVertexShaderID),S.push(T.customFragmentShaderID)),T.defines!==void 0)for(let P in T.defines)S.push(P),S.push(T.defines[P]);return T.isRawShaderMaterial===!1&&(_(S,T),w(S,T),S.push(i.outputColorSpace)),S.push(T.customProgramCacheKey),S.join()}function _(T,S){T.push(S.precision),T.push(S.outputColorSpace),T.push(S.envMapMode),T.push(S.envMapCubeUVHeight),T.push(S.mapUv),T.push(S.alphaMapUv),T.push(S.lightMapUv),T.push(S.aoMapUv),T.push(S.bumpMapUv),T.push(S.normalMapUv),T.push(S.displacementMapUv),T.push(S.emissiveMapUv),T.push(S.metalnessMapUv),T.push(S.roughnessMapUv),T.push(S.anisotropyMapUv),T.push(S.clearcoatMapUv),T.push(S.clearcoatNormalMapUv),T.push(S.clearcoatRoughnessMapUv),T.push(S.iridescenceMapUv),T.push(S.iridescenceThicknessMapUv),T.push(S.sheenColorMapUv),T.push(S.sheenRoughnessMapUv),T.push(S.specularMapUv),T.push(S.specularColorMapUv),T.push(S.specularIntensityMapUv),T.push(S.transmissionMapUv),T.push(S.thicknessMapUv),T.push(S.combine),T.push(S.fogExp2),T.push(S.sizeAttenuation),T.push(S.morphTargetsCount),T.push(S.morphAttributeCount),T.push(S.numDirLights),T.push(S.numPointLights),T.push(S.numSpotLights),T.push(S.numSpotLightMaps),T.push(S.numHemiLights),T.push(S.numRectAreaLights),T.push(S.numDirLightShadows),T.push(S.numPointLightShadows),T.push(S.numSpotLightShadows),T.push(S.numSpotLightShadowsWithMaps),T.push(S.numLightProbes),T.push(S.shadowMapType),T.push(S.toneMapping),T.push(S.numClippingPlanes),T.push(S.numClipIntersection),T.push(S.depthPacking)}function w(T,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),T.push(a.mask)}function x(T){let S=g[T.type],P;if(S){let F=qn[S];P=mp.clone(F.uniforms)}else P=T.uniforms;return P}function L(T,S){let P;for(let F=0,N=u.length;F<N;F++){let V=u[F];if(V.cacheKey===S){P=V,++P.usedTimes;break}}return P===void 0&&(P=new w1(i,S,T,s),u.push(P)),P}function E(T){if(--T.usedTimes===0){let S=u.indexOf(T);u[S]=u[u.length-1],u.pop(),T.destroy()}}function C(T){c.remove(T)}function z(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:x,acquireProgram:L,releaseProgram:E,releaseShaderCache:C,programs:u,dispose:z}}function A1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function E1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Yh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Kh(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h,f,p,g,v,m){let d=i[e];return d===void 0?(d={id:h.id,object:h,geometry:f,material:p,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},i[e]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=v,d.group=m),e++,d}function a(h,f,p,g,v,m){let d=o(h,f,p,g,v,m);p.transmission>0?n.push(d):p.transparent===!0?r.push(d):t.push(d)}function c(h,f,p,g,v,m){let d=o(h,f,p,g,v,m);p.transmission>0?n.unshift(d):p.transparent===!0?r.unshift(d):t.unshift(d)}function l(h,f){t.length>1&&t.sort(h||E1),n.length>1&&n.sort(f||Yh),r.length>1&&r.sort(f||Yh)}function u(){for(let h=e,f=i.length;h<f;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function C1(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new Kh,i.set(n,[o])):r>=s.length?(o=new Kh,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function R1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new $,color:new ot};break;case"SpotLight":t={position:new $,direction:new $,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new $,color:new ot,distance:0,decay:0};break;case"HemisphereLight":t={direction:new $,skyColor:new ot,groundColor:new ot};break;case"RectAreaLight":t={color:new ot,position:new $,halfWidth:new $,halfHeight:new $};break}return i[e.id]=t,t}}}function I1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var P1=0;function D1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function L1(i){let e=new R1,t=I1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new $);let r=new $,s=new Mt,o=new Mt;function a(l){let u=0,h=0,f=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let p=0,g=0,v=0,m=0,d=0,_=0,w=0,x=0,L=0,E=0,C=0;l.sort(D1);for(let T=0,S=l.length;T<S;T++){let P=l[T],F=P.color,N=P.intensity,V=P.distance,ie=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=F.r*N,h+=F.g*N,f+=F.b*N;else if(P.isLightProbe){for(let R=0;R<9;R++)n.probe[R].addScaledVector(P.sh.coefficients[R],N);C++}else if(P.isDirectionalLight){let R=e.get(P);if(R.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let A=P.shadow,D=t.get(P);D.shadowIntensity=A.intensity,D.shadowBias=A.bias,D.shadowNormalBias=A.normalBias,D.shadowRadius=A.radius,D.shadowMapSize=A.mapSize,n.directionalShadow[p]=D,n.directionalShadowMap[p]=ie,n.directionalShadowMatrix[p]=P.shadow.matrix,_++}n.directional[p]=R,p++}else if(P.isSpotLight){let R=e.get(P);R.position.setFromMatrixPosition(P.matrixWorld),R.color.copy(F).multiplyScalar(N),R.distance=V,R.coneCos=Math.cos(P.angle),R.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),R.decay=P.decay,n.spot[v]=R;let A=P.shadow;if(P.map&&(n.spotLightMap[L]=P.map,L++,A.updateMatrices(P),P.castShadow&&E++),n.spotLightMatrix[v]=A.matrix,P.castShadow){let D=t.get(P);D.shadowIntensity=A.intensity,D.shadowBias=A.bias,D.shadowNormalBias=A.normalBias,D.shadowRadius=A.radius,D.shadowMapSize=A.mapSize,n.spotShadow[v]=D,n.spotShadowMap[v]=ie,x++}v++}else if(P.isRectAreaLight){let R=e.get(P);R.color.copy(F).multiplyScalar(N),R.halfWidth.set(P.width*.5,0,0),R.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=R,m++}else if(P.isPointLight){let R=e.get(P);if(R.color.copy(P.color).multiplyScalar(P.intensity),R.distance=P.distance,R.decay=P.decay,P.castShadow){let A=P.shadow,D=t.get(P);D.shadowIntensity=A.intensity,D.shadowBias=A.bias,D.shadowNormalBias=A.normalBias,D.shadowRadius=A.radius,D.shadowMapSize=A.mapSize,D.shadowCameraNear=A.camera.near,D.shadowCameraFar=A.camera.far,n.pointShadow[g]=D,n.pointShadowMap[g]=ie,n.pointShadowMatrix[g]=P.shadow.matrix,w++}n.point[g]=R,g++}else if(P.isHemisphereLight){let R=e.get(P);R.skyColor.copy(P.color).multiplyScalar(N),R.groundColor.copy(P.groundColor).multiplyScalar(N),n.hemi[d]=R,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ge.LTC_FLOAT_1,n.rectAreaLTC2=Ge.LTC_FLOAT_2):(n.rectAreaLTC1=Ge.LTC_HALF_1,n.rectAreaLTC2=Ge.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let z=n.hash;(z.directionalLength!==p||z.pointLength!==g||z.spotLength!==v||z.rectAreaLength!==m||z.hemiLength!==d||z.numDirectionalShadows!==_||z.numPointShadows!==w||z.numSpotShadows!==x||z.numSpotMaps!==L||z.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=x+L-E,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=C,z.directionalLength=p,z.pointLength=g,z.spotLength=v,z.rectAreaLength=m,z.hemiLength=d,z.numDirectionalShadows=_,z.numPointShadows=w,z.numSpotShadows=x,z.numSpotMaps=L,z.numLightProbes=C,n.version=P1++)}function c(l,u){let h=0,f=0,p=0,g=0,v=0,m=u.matrixWorldInverse;for(let d=0,_=l.length;d<_;d++){let w=l[d];if(w.isDirectionalLight){let x=n.directional[h];x.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),h++}else if(w.isSpotLight){let x=n.spot[p];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),p++}else if(w.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(m),o.identity(),s.copy(w.matrixWorld),s.premultiply(m),o.extractRotation(s),x.halfWidth.set(w.width*.5,0,0),x.halfHeight.set(0,w.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(w.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(m),f++}else if(w.isHemisphereLight){let x=n.hemi[v];x.direction.setFromMatrixPosition(w.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function Zh(i){let e=new L1(i),t=[],n=[];function r(u){l.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function U1(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Zh(i),e.set(r,[a])):s>=o.length?(a=new Zh(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ms=class extends vi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ad,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},zl=class extends vi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},N1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,z1=`uniform sampler2D shadow_pass;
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
}`;function F1(i,e,t){let n=new _s,r=new nt,s=new nt,o=new _t,a=new Ms({depthPacking:Ed}),c=new zl,l={},u=t.maxTextureSize,h={[Li]:Qt,[Qt]:Li,[Vt]:Vt},f=new bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:N1,fragmentShader:z1}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ct;g.setAttribute("position",new ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ht(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ou;let d=this.type;this.render=function(E,C,z){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let T=i.getRenderTarget(),S=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Pi),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let N=d!==li&&this.type===li,V=d===li&&this.type!==li;for(let ie=0,R=E.length;ie<R;ie++){let A=E[ie],D=A.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",A,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;r.copy(D.mapSize);let y=D.getFrameExtents();if(r.multiply(y),s.copy(D.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/y.x),r.x=s.x*y.x,D.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/y.y),r.y=s.y*y.y,D.mapSize.y=s.y)),D.map===null||N===!0||V===!0){let re=this.type!==li?{minFilter:gn,magFilter:gn}:{};D.map!==null&&D.map.dispose(),D.map=new Zt(r.x,r.y,re),D.map.texture.name=A.name+".shadowMap",D.camera.updateProjectionMatrix()}i.setRenderTarget(D.map),i.clear();let j=D.getViewportCount();for(let re=0;re<j;re++){let Z=D.getViewport(re);o.set(s.x*Z.x,s.y*Z.y,s.x*Z.z,s.y*Z.w),F.viewport(o),D.updateMatrices(A,re),n=D.getFrustum(),x(C,z,D.camera,A,this.type)}D.isPointLightShadow!==!0&&this.type===li&&_(D,z),D.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(T,S,P)};function _(E,C){let z=e.update(v);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Zt(r.x,r.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(C,null,z,f,v,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(C,null,z,p,v,null)}function w(E,C,z,T){let S=null,P=z.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)S=P;else if(S=z.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let F=S.uuid,N=C.uuid,V=l[F];V===void 0&&(V={},l[F]=V);let ie=V[N];ie===void 0&&(ie=S.clone(),V[N]=ie,C.addEventListener("dispose",L)),S=ie}if(S.visible=C.visible,S.wireframe=C.wireframe,T===li?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:h[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,z.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let F=i.properties.get(S);F.light=z}return S}function x(E,C,z,T,S){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===li)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,E.matrixWorld);let N=e.update(E),V=E.material;if(Array.isArray(V)){let ie=N.groups;for(let R=0,A=ie.length;R<A;R++){let D=ie[R],y=V[D.materialIndex];if(y&&y.visible){let j=w(E,y,T,S);E.onBeforeShadow(i,E,C,z,N,j,D),i.renderBufferDirect(z,null,N,j,E,D),E.onAfterShadow(i,E,C,z,N,j,D)}}}else if(V.visible){let ie=w(E,V,T,S);E.onBeforeShadow(i,E,C,z,N,ie,null),i.renderBufferDirect(z,null,N,ie,E,null),E.onAfterShadow(i,E,C,z,N,ie,null)}}let F=E.children;for(let N=0,V=F.length;N<V;N++)x(F[N],C,z,T,S)}function L(E){E.target.removeEventListener("dispose",L);for(let z in l){let T=l[z],S=E.target.uuid;S in T&&(T[S].dispose(),delete T[S])}}}var k1={[Wo]:qo,[Xo]:Zo,[Yo]:$o,[Ir]:Ko,[qo]:Wo,[Zo]:Xo,[$o]:Yo,[Ko]:Ir};function O1(i,e){function t(){let ee=!1,Re=new _t,pe=null,me=new _t(0,0,0,0);return{setMask:function(Ne){pe!==Ne&&!ee&&(i.colorMask(Ne,Ne,Ne,Ne),pe=Ne)},setLocked:function(Ne){ee=Ne},setClear:function(Ne,ze,tt,mt,Je){Je===!0&&(Ne*=mt,ze*=mt,tt*=mt),Re.set(Ne,ze,tt,mt),me.equals(Re)===!1&&(i.clearColor(Ne,ze,tt,mt),me.copy(Re))},reset:function(){ee=!1,pe=null,me.set(-1,0,0,0)}}}function n(){let ee=!1,Re=!1,pe=null,me=null,Ne=null;return{setReversed:function(ze){if(Re!==ze){let tt=e.get("EXT_clip_control");Re?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT);let mt=Ne;Ne=null,this.setClear(mt)}Re=ze},getReversed:function(){return Re},setTest:function(ze){ze?B(i.DEPTH_TEST):U(i.DEPTH_TEST)},setMask:function(ze){pe!==ze&&!ee&&(i.depthMask(ze),pe=ze)},setFunc:function(ze){if(Re&&(ze=k1[ze]),me!==ze){switch(ze){case Wo:i.depthFunc(i.NEVER);break;case qo:i.depthFunc(i.ALWAYS);break;case Xo:i.depthFunc(i.LESS);break;case Ir:i.depthFunc(i.LEQUAL);break;case Yo:i.depthFunc(i.EQUAL);break;case Ko:i.depthFunc(i.GEQUAL);break;case Zo:i.depthFunc(i.GREATER);break;case $o:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}me=ze}},setLocked:function(ze){ee=ze},setClear:function(ze){Ne!==ze&&(Re&&(ze=1-ze),i.clearDepth(ze),Ne=ze)},reset:function(){ee=!1,pe=null,me=null,Ne=null,Re=!1}}}function r(){let ee=!1,Re=null,pe=null,me=null,Ne=null,ze=null,tt=null,mt=null,Je=null;return{setTest:function(_e){ee||(_e?B(i.STENCIL_TEST):U(i.STENCIL_TEST))},setMask:function(_e){Re!==_e&&!ee&&(i.stencilMask(_e),Re=_e)},setFunc:function(_e,we,et){(pe!==_e||me!==we||Ne!==et)&&(i.stencilFunc(_e,we,et),pe=_e,me=we,Ne=et)},setOp:function(_e,we,et){(ze!==_e||tt!==we||mt!==et)&&(i.stencilOp(_e,we,et),ze=_e,tt=we,mt=et)},setLocked:function(_e){ee=_e},setClear:function(_e){Je!==_e&&(i.clearStencil(_e),Je=_e)},reset:function(){ee=!1,Re=null,pe=null,me=null,Ne=null,ze=null,tt=null,mt=null,Je=null}}}let s=new t,o=new n,a=new r,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,p=[],g=null,v=!1,m=null,d=null,_=null,w=null,x=null,L=null,E=null,C=new ot(0,0,0),z=0,T=!1,S=null,P=null,F=null,N=null,V=null,ie=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),R=!1,A=0,D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(A=parseFloat(/^WebGL (\d)/.exec(D)[1]),R=A>=1):D.indexOf("OpenGL ES")!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),R=A>=2);let y=null,j={},re=i.getParameter(i.SCISSOR_BOX),Z=i.getParameter(i.VIEWPORT),Q=new _t().fromArray(re),Y=new _t().fromArray(Z);function k(ee,Re,pe,me){let Ne=new Uint8Array(4),ze=i.createTexture();i.bindTexture(ee,ze),i.texParameteri(ee,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(ee,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let tt=0;tt<pe;tt++)ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?i.texImage3D(Re,0,i.RGBA,1,1,me,0,i.RGBA,i.UNSIGNED_BYTE,Ne):i.texImage2D(Re+tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ne);return ze}let q={};q[i.TEXTURE_2D]=k(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=k(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=k(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=k(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),B(i.DEPTH_TEST),o.setFunc(Ir),ye(!1),xe(jc),B(i.CULL_FACE),O(Pi);function B(ee){u[ee]!==!0&&(i.enable(ee),u[ee]=!0)}function U(ee){u[ee]!==!1&&(i.disable(ee),u[ee]=!1)}function G(ee,Re){return h[ee]!==Re?(i.bindFramebuffer(ee,Re),h[ee]=Re,ee===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Re),ee===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Re),!0):!1}function ne(ee,Re){let pe=p,me=!1;if(ee){pe=f.get(Re),pe===void 0&&(pe=[],f.set(Re,pe));let Ne=ee.textures;if(pe.length!==Ne.length||pe[0]!==i.COLOR_ATTACHMENT0){for(let ze=0,tt=Ne.length;ze<tt;ze++)pe[ze]=i.COLOR_ATTACHMENT0+ze;pe.length=Ne.length,me=!0}}else pe[0]!==i.BACK&&(pe[0]=i.BACK,me=!0);me&&i.drawBuffers(pe)}function ve(ee){return g!==ee?(i.useProgram(ee),g=ee,!0):!1}let te={[hi]:i.FUNC_ADD,[td]:i.FUNC_SUBTRACT,[nd]:i.FUNC_REVERSE_SUBTRACT};te[id]=i.MIN,te[rd]=i.MAX;let Me={[rc]:i.ZERO,[Oa]:i.ONE,[sd]:i.SRC_COLOR,[Go]:i.SRC_ALPHA,[ud]:i.SRC_ALPHA_SATURATE,[cd]:i.DST_COLOR,[od]:i.DST_ALPHA,[ad]:i.ONE_MINUS_SRC_COLOR,[us]:i.ONE_MINUS_SRC_ALPHA,[hd]:i.ONE_MINUS_DST_COLOR,[ld]:i.ONE_MINUS_DST_ALPHA,[fd]:i.CONSTANT_COLOR,[dd]:i.ONE_MINUS_CONSTANT_COLOR,[pd]:i.CONSTANT_ALPHA,[md]:i.ONE_MINUS_CONSTANT_ALPHA};function O(ee,Re,pe,me,Ne,ze,tt,mt,Je,_e){if(ee===Pi){v===!0&&(U(i.BLEND),v=!1);return}if(v===!1&&(B(i.BLEND),v=!0),ee!==ic){if(ee!==m||_e!==T){if((d!==hi||x!==hi)&&(i.blendEquation(i.FUNC_ADD),d=hi,x=hi),_e)switch(ee){case Tr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rr:i.blendFunc(i.ONE,i.ONE);break;case Qc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case eh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",ee);break}else switch(ee){case Tr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Qc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case eh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",ee);break}_=null,w=null,L=null,E=null,C.set(0,0,0),z=0,m=ee,T=_e}return}Ne=Ne||Re,ze=ze||pe,tt=tt||me,(Re!==d||Ne!==x)&&(i.blendEquationSeparate(te[Re],te[Ne]),d=Re,x=Ne),(pe!==_||me!==w||ze!==L||tt!==E)&&(i.blendFuncSeparate(Me[pe],Me[me],Me[ze],Me[tt]),_=pe,w=me,L=ze,E=tt),(mt.equals(C)===!1||Je!==z)&&(i.blendColor(mt.r,mt.g,mt.b,Je),C.copy(mt),z=Je),m=ee,T=!1}function Ce(ee,Re){ee.side===Vt?U(i.CULL_FACE):B(i.CULL_FACE);let pe=ee.side===Qt;Re&&(pe=!pe),ye(pe),ee.blending===Tr&&ee.transparent===!1?O(Pi):O(ee.blending,ee.blendEquation,ee.blendSrc,ee.blendDst,ee.blendEquationAlpha,ee.blendSrcAlpha,ee.blendDstAlpha,ee.blendColor,ee.blendAlpha,ee.premultipliedAlpha),o.setFunc(ee.depthFunc),o.setTest(ee.depthTest),o.setMask(ee.depthWrite),s.setMask(ee.colorWrite);let me=ee.stencilWrite;a.setTest(me),me&&(a.setMask(ee.stencilWriteMask),a.setFunc(ee.stencilFunc,ee.stencilRef,ee.stencilFuncMask),a.setOp(ee.stencilFail,ee.stencilZFail,ee.stencilZPass)),Te(ee.polygonOffset,ee.polygonOffsetFactor,ee.polygonOffsetUnits),ee.alphaToCoverage===!0?B(i.SAMPLE_ALPHA_TO_COVERAGE):U(i.SAMPLE_ALPHA_TO_COVERAGE)}function ye(ee){S!==ee&&(ee?i.frontFace(i.CW):i.frontFace(i.CCW),S=ee)}function xe(ee){ee!==Qf?(B(i.CULL_FACE),ee!==P&&(ee===jc?i.cullFace(i.BACK):ee===ed?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):U(i.CULL_FACE),P=ee}function fe(ee){ee!==F&&(R&&i.lineWidth(ee),F=ee)}function Te(ee,Re,pe){ee?(B(i.POLYGON_OFFSET_FILL),(N!==Re||V!==pe)&&(i.polygonOffset(Re,pe),N=Re,V=pe)):U(i.POLYGON_OFFSET_FILL)}function ue(ee){ee?B(i.SCISSOR_TEST):U(i.SCISSOR_TEST)}function I(ee){ee===void 0&&(ee=i.TEXTURE0+ie-1),y!==ee&&(i.activeTexture(ee),y=ee)}function b(ee,Re,pe){pe===void 0&&(y===null?pe=i.TEXTURE0+ie-1:pe=y);let me=j[pe];me===void 0&&(me={type:void 0,texture:void 0},j[pe]=me),(me.type!==ee||me.texture!==Re)&&(y!==pe&&(i.activeTexture(pe),y=pe),i.bindTexture(ee,Re||q[ee]),me.type=ee,me.texture=Re)}function X(){let ee=j[y];ee!==void 0&&ee.type!==void 0&&(i.bindTexture(ee.type,null),ee.type=void 0,ee.texture=void 0)}function K(){try{i.compressedTexImage2D.apply(i,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function le(){try{i.compressedTexImage3D.apply(i,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function oe(){try{i.texSubImage2D.apply(i,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function Pe(){try{i.texSubImage3D.apply(i,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function be(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function Se(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function Xe(){try{i.texStorage2D.apply(i,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function Ae(){try{i.texStorage3D.apply(i,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function De(){try{i.texImage2D.apply(i,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function ke(){try{i.texImage3D.apply(i,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function We(ee){Q.equals(ee)===!1&&(i.scissor(ee.x,ee.y,ee.z,ee.w),Q.copy(ee))}function Fe(ee){Y.equals(ee)===!1&&(i.viewport(ee.x,ee.y,ee.z,ee.w),Y.copy(ee))}function it(ee,Re){let pe=l.get(Re);pe===void 0&&(pe=new WeakMap,l.set(Re,pe));let me=pe.get(ee);me===void 0&&(me=i.getUniformBlockIndex(Re,ee.name),pe.set(ee,me))}function $e(ee,Re){let me=l.get(Re).get(ee);c.get(Re)!==me&&(i.uniformBlockBinding(Re,me,ee.__bindingPointIndex),c.set(Re,me))}function at(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},y=null,j={},h={},f=new WeakMap,p=[],g=null,v=!1,m=null,d=null,_=null,w=null,x=null,L=null,E=null,C=new ot(0,0,0),z=0,T=!1,S=null,P=null,F=null,N=null,V=null,Q.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:B,disable:U,bindFramebuffer:G,drawBuffers:ne,useProgram:ve,setBlending:O,setMaterial:Ce,setFlipSided:ye,setCullFace:xe,setLineWidth:fe,setPolygonOffset:Te,setScissorTest:ue,activeTexture:I,bindTexture:b,unbindTexture:X,compressedTexImage2D:K,compressedTexImage3D:le,texImage2D:De,texImage3D:ke,updateUBOMapping:it,uniformBlockBinding:$e,texStorage2D:Xe,texStorage3D:Ae,texSubImage2D:oe,texSubImage3D:Pe,compressedTexSubImage2D:be,compressedTexSubImage3D:Se,scissor:We,viewport:Fe,reset:at}}function $h(i,e,t,n){let r=B1(n);switch(t){case fu:return i*e;case pu:return i*e;case mu:return i*e*2;case cc:return i*e/r.components*r.byteLength;case hc:return i*e/r.components*r.byteLength;case Hr:return i*e*2/r.components*r.byteLength;case uc:return i*e*2/r.components*r.byteLength;case du:return i*e*3/r.components*r.byteLength;case wn:return i*e*4/r.components*r.byteLength;case fc:return i*e*4/r.components*r.byteLength;case pa:case ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ga:case va:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case el:case nl:return Math.max(i,16)*Math.max(e,8)/4;case Qo:case tl:return Math.max(i,8)*Math.max(e,8)/2;case il:case rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ol:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ll:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case cl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case hl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ul:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case fl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case dl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case pl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ml:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case gl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case vl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case xl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case yl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case xa:case _l:case Ml:return Math.ceil(i/4)*Math.ceil(e/4)*16;case gu:case bl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case wl:case Sl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function B1(i){switch(i){case pi:case cu:return{byteLength:1,components:1};case ds:case hu:case Ts:return{byteLength:2,components:1};case oc:case lc:return{byteLength:2,components:4};case mi:case ac:case Yn:return{byteLength:4,components:1};case uu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function V1(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new nt,u=new WeakMap,h,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,b){return p?new OffscreenCanvas(I,b):ms("canvas")}function v(I,b,X){let K=1,le=ue(I);if((le.width>X||le.height>X)&&(K=X/Math.max(le.width,le.height)),K<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let oe=Math.floor(K*le.width),Pe=Math.floor(K*le.height);h===void 0&&(h=g(oe,Pe));let be=b?g(oe,Pe):h;return be.width=oe,be.height=Pe,be.getContext("2d").drawImage(I,0,0,oe,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+oe+"x"+Pe+")."),be}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),I;return I}function m(I){return I.generateMipmaps}function d(I){i.generateMipmap(I)}function _(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(I,b,X,K,le=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let oe=b;if(b===i.RED&&(X===i.FLOAT&&(oe=i.R32F),X===i.HALF_FLOAT&&(oe=i.R16F),X===i.UNSIGNED_BYTE&&(oe=i.R8)),b===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(oe=i.R8UI),X===i.UNSIGNED_SHORT&&(oe=i.R16UI),X===i.UNSIGNED_INT&&(oe=i.R32UI),X===i.BYTE&&(oe=i.R8I),X===i.SHORT&&(oe=i.R16I),X===i.INT&&(oe=i.R32I)),b===i.RG&&(X===i.FLOAT&&(oe=i.RG32F),X===i.HALF_FLOAT&&(oe=i.RG16F),X===i.UNSIGNED_BYTE&&(oe=i.RG8)),b===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(oe=i.RG8UI),X===i.UNSIGNED_SHORT&&(oe=i.RG16UI),X===i.UNSIGNED_INT&&(oe=i.RG32UI),X===i.BYTE&&(oe=i.RG8I),X===i.SHORT&&(oe=i.RG16I),X===i.INT&&(oe=i.RG32I)),b===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(oe=i.RGB8UI),X===i.UNSIGNED_SHORT&&(oe=i.RGB16UI),X===i.UNSIGNED_INT&&(oe=i.RGB32UI),X===i.BYTE&&(oe=i.RGB8I),X===i.SHORT&&(oe=i.RGB16I),X===i.INT&&(oe=i.RGB32I)),b===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(oe=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(oe=i.RGBA16UI),X===i.UNSIGNED_INT&&(oe=i.RGBA32UI),X===i.BYTE&&(oe=i.RGBA8I),X===i.SHORT&&(oe=i.RGBA16I),X===i.INT&&(oe=i.RGBA32I)),b===i.RGB&&X===i.UNSIGNED_INT_5_9_9_9_REV&&(oe=i.RGB9_E5),b===i.RGBA){let Pe=le?Va:At.getTransfer(K);X===i.FLOAT&&(oe=i.RGBA32F),X===i.HALF_FLOAT&&(oe=i.RGBA16F),X===i.UNSIGNED_BYTE&&(oe=Pe===Ut?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(oe=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(oe=i.RGB5_A1)}return(oe===i.R16F||oe===i.R32F||oe===i.RG16F||oe===i.RG32F||oe===i.RGBA16F||oe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function x(I,b){let X;return I?b===null||b===mi||b===Lr?X=i.DEPTH24_STENCIL8:b===Yn?X=i.DEPTH32F_STENCIL8:b===ds&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===mi||b===Lr?X=i.DEPTH_COMPONENT24:b===Yn?X=i.DEPTH_COMPONENT32F:b===ds&&(X=i.DEPTH_COMPONENT16),X}function L(I,b){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==gn&&I.minFilter!==qt?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function E(I){let b=I.target;b.removeEventListener("dispose",E),z(b),b.isVideoTexture&&u.delete(b)}function C(I){let b=I.target;b.removeEventListener("dispose",C),S(b)}function z(I){let b=n.get(I);if(b.__webglInit===void 0)return;let X=I.source,K=f.get(X);if(K){let le=K[b.__cacheKey];le.usedTimes--,le.usedTimes===0&&T(I),Object.keys(K).length===0&&f.delete(X)}n.remove(I)}function T(I){let b=n.get(I);i.deleteTexture(b.__webglTexture);let X=I.source,K=f.get(X);delete K[b.__cacheKey],o.memory.textures--}function S(I){let b=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(b.__webglFramebuffer[K]))for(let le=0;le<b.__webglFramebuffer[K].length;le++)i.deleteFramebuffer(b.__webglFramebuffer[K][le]);else i.deleteFramebuffer(b.__webglFramebuffer[K]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[K])}else{if(Array.isArray(b.__webglFramebuffer))for(let K=0;K<b.__webglFramebuffer.length;K++)i.deleteFramebuffer(b.__webglFramebuffer[K]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let K=0;K<b.__webglColorRenderbuffer.length;K++)b.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[K]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let X=I.textures;for(let K=0,le=X.length;K<le;K++){let oe=n.get(X[K]);oe.__webglTexture&&(i.deleteTexture(oe.__webglTexture),o.memory.textures--),n.remove(X[K])}n.remove(I)}let P=0;function F(){P=0}function N(){let I=P;return I>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+r.maxTextures),P+=1,I}function V(I){let b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function ie(I,b){let X=n.get(I);if(I.isVideoTexture&&fe(I),I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){let K=I.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(X,I,b);return}}t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+b)}function R(I,b){let X=n.get(I);if(I.version>0&&X.__version!==I.version){Y(X,I,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+b)}function A(I,b){let X=n.get(I);if(I.version>0&&X.__version!==I.version){Y(X,I,b);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+b)}function D(I,b){let X=n.get(I);if(I.version>0&&X.__version!==I.version){k(X,I,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+b)}let y={[Yt]:i.REPEAT,[$i]:i.CLAMP_TO_EDGE,[jo]:i.MIRRORED_REPEAT},j={[gn]:i.NEAREST,[Td]:i.NEAREST_MIPMAP_NEAREST,[Hs]:i.NEAREST_MIPMAP_LINEAR,[qt]:i.LINEAR,[co]:i.LINEAR_MIPMAP_NEAREST,[Nn]:i.LINEAR_MIPMAP_LINEAR},re={[Rd]:i.NEVER,[Nd]:i.ALWAYS,[Id]:i.LESS,[Ha]:i.LEQUAL,[Pd]:i.EQUAL,[Ud]:i.GEQUAL,[Dd]:i.GREATER,[Ld]:i.NOTEQUAL};function Z(I,b){if(b.type===Yn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===qt||b.magFilter===co||b.magFilter===Hs||b.magFilter===Nn||b.minFilter===qt||b.minFilter===co||b.minFilter===Hs||b.minFilter===Nn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,y[b.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,y[b.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,y[b.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,j[b.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,j[b.minFilter]),b.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,re[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===gn||b.minFilter!==Hs&&b.minFilter!==Nn||b.type===Yn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Q(I,b){let X=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",E));let K=b.source,le=f.get(K);le===void 0&&(le={},f.set(K,le));let oe=V(b);if(oe!==I.__cacheKey){le[oe]===void 0&&(le[oe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),le[oe].usedTimes++;let Pe=le[I.__cacheKey];Pe!==void 0&&(le[I.__cacheKey].usedTimes--,Pe.usedTimes===0&&T(b)),I.__cacheKey=oe,I.__webglTexture=le[oe].texture}return X}function Y(I,b,X){let K=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(K=i.TEXTURE_3D);let le=Q(I,b),oe=b.source;t.bindTexture(K,I.__webglTexture,i.TEXTURE0+X);let Pe=n.get(oe);if(oe.version!==Pe.__version||le===!0){t.activeTexture(i.TEXTURE0+X);let be=At.getPrimaries(At.workingColorSpace),Se=b.colorSpace===Xn?null:At.getPrimaries(b.colorSpace),Xe=b.colorSpace===Xn||be===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe);let Ae=v(b.image,!1,r.maxTextureSize);Ae=Te(b,Ae);let De=s.convert(b.format,b.colorSpace),ke=s.convert(b.type),We=w(b.internalFormat,De,ke,b.colorSpace,b.isVideoTexture);Z(K,b);let Fe,it=b.mipmaps,$e=b.isVideoTexture!==!0,at=Pe.__version===void 0||le===!0,ee=oe.dataReady,Re=L(b,Ae);if(b.isDepthTexture)We=x(b.format===Ur,b.type),at&&($e?t.texStorage2D(i.TEXTURE_2D,1,We,Ae.width,Ae.height):t.texImage2D(i.TEXTURE_2D,0,We,Ae.width,Ae.height,0,De,ke,null));else if(b.isDataTexture)if(it.length>0){$e&&at&&t.texStorage2D(i.TEXTURE_2D,Re,We,it[0].width,it[0].height);for(let pe=0,me=it.length;pe<me;pe++)Fe=it[pe],$e?ee&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,Fe.width,Fe.height,De,ke,Fe.data):t.texImage2D(i.TEXTURE_2D,pe,We,Fe.width,Fe.height,0,De,ke,Fe.data);b.generateMipmaps=!1}else $e?(at&&t.texStorage2D(i.TEXTURE_2D,Re,We,Ae.width,Ae.height),ee&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae.width,Ae.height,De,ke,Ae.data)):t.texImage2D(i.TEXTURE_2D,0,We,Ae.width,Ae.height,0,De,ke,Ae.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){$e&&at&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,We,it[0].width,it[0].height,Ae.depth);for(let pe=0,me=it.length;pe<me;pe++)if(Fe=it[pe],b.format!==wn)if(De!==null)if($e){if(ee)if(b.layerUpdates.size>0){let Ne=$h(Fe.width,Fe.height,b.format,b.type);for(let ze of b.layerUpdates){let tt=Fe.data.subarray(ze*Ne/Fe.data.BYTES_PER_ELEMENT,(ze+1)*Ne/Fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,ze,Fe.width,Fe.height,1,De,tt)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,Fe.width,Fe.height,Ae.depth,De,Fe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pe,We,Fe.width,Fe.height,Ae.depth,0,Fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $e?ee&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,Fe.width,Fe.height,Ae.depth,De,ke,Fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,pe,We,Fe.width,Fe.height,Ae.depth,0,De,ke,Fe.data)}else{$e&&at&&t.texStorage2D(i.TEXTURE_2D,Re,We,it[0].width,it[0].height);for(let pe=0,me=it.length;pe<me;pe++)Fe=it[pe],b.format!==wn?De!==null?$e?ee&&t.compressedTexSubImage2D(i.TEXTURE_2D,pe,0,0,Fe.width,Fe.height,De,Fe.data):t.compressedTexImage2D(i.TEXTURE_2D,pe,We,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$e?ee&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,Fe.width,Fe.height,De,ke,Fe.data):t.texImage2D(i.TEXTURE_2D,pe,We,Fe.width,Fe.height,0,De,ke,Fe.data)}else if(b.isDataArrayTexture)if($e){if(at&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,We,Ae.width,Ae.height,Ae.depth),ee)if(b.layerUpdates.size>0){let pe=$h(Ae.width,Ae.height,b.format,b.type);for(let me of b.layerUpdates){let Ne=Ae.data.subarray(me*pe/Ae.data.BYTES_PER_ELEMENT,(me+1)*pe/Ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,me,Ae.width,Ae.height,1,De,ke,Ne)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ae.width,Ae.height,Ae.depth,De,ke,Ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,We,Ae.width,Ae.height,Ae.depth,0,De,ke,Ae.data);else if(b.isData3DTexture)$e?(at&&t.texStorage3D(i.TEXTURE_3D,Re,We,Ae.width,Ae.height,Ae.depth),ee&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ae.width,Ae.height,Ae.depth,De,ke,Ae.data)):t.texImage3D(i.TEXTURE_3D,0,We,Ae.width,Ae.height,Ae.depth,0,De,ke,Ae.data);else if(b.isFramebufferTexture){if(at)if($e)t.texStorage2D(i.TEXTURE_2D,Re,We,Ae.width,Ae.height);else{let pe=Ae.width,me=Ae.height;for(let Ne=0;Ne<Re;Ne++)t.texImage2D(i.TEXTURE_2D,Ne,We,pe,me,0,De,ke,null),pe>>=1,me>>=1}}else if(it.length>0){if($e&&at){let pe=ue(it[0]);t.texStorage2D(i.TEXTURE_2D,Re,We,pe.width,pe.height)}for(let pe=0,me=it.length;pe<me;pe++)Fe=it[pe],$e?ee&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,De,ke,Fe):t.texImage2D(i.TEXTURE_2D,pe,We,De,ke,Fe);b.generateMipmaps=!1}else if($e){if(at){let pe=ue(Ae);t.texStorage2D(i.TEXTURE_2D,Re,We,pe.width,pe.height)}ee&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,De,ke,Ae)}else t.texImage2D(i.TEXTURE_2D,0,We,De,ke,Ae);m(b)&&d(K),Pe.__version=oe.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function k(I,b,X){if(b.image.length!==6)return;let K=Q(I,b),le=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+X);let oe=n.get(le);if(le.version!==oe.__version||K===!0){t.activeTexture(i.TEXTURE0+X);let Pe=At.getPrimaries(At.workingColorSpace),be=b.colorSpace===Xn?null:At.getPrimaries(b.colorSpace),Se=b.colorSpace===Xn||Pe===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let Xe=b.isCompressedTexture||b.image[0].isCompressedTexture,Ae=b.image[0]&&b.image[0].isDataTexture,De=[];for(let me=0;me<6;me++)!Xe&&!Ae?De[me]=v(b.image[me],!0,r.maxCubemapSize):De[me]=Ae?b.image[me].image:b.image[me],De[me]=Te(b,De[me]);let ke=De[0],We=s.convert(b.format,b.colorSpace),Fe=s.convert(b.type),it=w(b.internalFormat,We,Fe,b.colorSpace),$e=b.isVideoTexture!==!0,at=oe.__version===void 0||K===!0,ee=le.dataReady,Re=L(b,ke);Z(i.TEXTURE_CUBE_MAP,b);let pe;if(Xe){$e&&at&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,it,ke.width,ke.height);for(let me=0;me<6;me++){pe=De[me].mipmaps;for(let Ne=0;Ne<pe.length;Ne++){let ze=pe[Ne];b.format!==wn?We!==null?$e?ee&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ne,0,0,ze.width,ze.height,We,ze.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ne,it,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ne,0,0,ze.width,ze.height,We,Fe,ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ne,it,ze.width,ze.height,0,We,Fe,ze.data)}}}else{if(pe=b.mipmaps,$e&&at){pe.length>0&&Re++;let me=ue(De[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,it,me.width,me.height)}for(let me=0;me<6;me++)if(Ae){$e?ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,De[me].width,De[me].height,We,Fe,De[me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,it,De[me].width,De[me].height,0,We,Fe,De[me].data);for(let Ne=0;Ne<pe.length;Ne++){let tt=pe[Ne].image[me].image;$e?ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ne+1,0,0,tt.width,tt.height,We,Fe,tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ne+1,it,tt.width,tt.height,0,We,Fe,tt.data)}}else{$e?ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,We,Fe,De[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,it,We,Fe,De[me]);for(let Ne=0;Ne<pe.length;Ne++){let ze=pe[Ne];$e?ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ne+1,0,0,We,Fe,ze.image[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ne+1,it,We,Fe,ze.image[me])}}}m(b)&&d(i.TEXTURE_CUBE_MAP),oe.__version=le.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function q(I,b,X,K,le,oe){let Pe=s.convert(X.format,X.colorSpace),be=s.convert(X.type),Se=w(X.internalFormat,Pe,be,X.colorSpace),Xe=n.get(b),Ae=n.get(X);if(Ae.__renderTarget=b,!Xe.__hasExternalTextures){let De=Math.max(1,b.width>>oe),ke=Math.max(1,b.height>>oe);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,oe,Se,De,ke,b.depth,0,Pe,be,null):t.texImage2D(le,oe,Se,De,ke,0,Pe,be,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),xe(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,le,Ae.__webglTexture,0,ye(b)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,le,Ae.__webglTexture,oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function B(I,b,X){if(i.bindRenderbuffer(i.RENDERBUFFER,I),b.depthBuffer){let K=b.depthTexture,le=K&&K.isDepthTexture?K.type:null,oe=x(b.stencilBuffer,le),Pe=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=ye(b);xe(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be,oe,b.width,b.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,be,oe,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,oe,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pe,i.RENDERBUFFER,I)}else{let K=b.textures;for(let le=0;le<K.length;le++){let oe=K[le],Pe=s.convert(oe.format,oe.colorSpace),be=s.convert(oe.type),Se=w(oe.internalFormat,Pe,be,oe.colorSpace),Xe=ye(b);X&&xe(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe,Se,b.width,b.height):xe(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xe,Se,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Se,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function U(I,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(b.depthTexture);K.__renderTarget=b,(!K.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),ie(b.depthTexture,0);let le=K.__webglTexture,oe=ye(b);if(b.depthTexture.format===Ar)xe(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,le,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,le,0);else if(b.depthTexture.format===Ur)xe(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,le,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function G(I){let b=n.get(I),X=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){let K=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),K){let le=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,K.removeEventListener("dispose",le)};K.addEventListener("dispose",le),b.__depthDisposeCallback=le}b.__boundDepthTexture=K}if(I.depthTexture&&!b.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");U(b.__webglFramebuffer,I)}else if(X){b.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[K]),b.__webglDepthbuffer[K]===void 0)b.__webglDepthbuffer[K]=i.createRenderbuffer(),B(b.__webglDepthbuffer[K],I,!1);else{let le=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=b.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,oe)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),B(b.__webglDepthbuffer,I,!1);else{let K=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,le)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(I,b,X){let K=n.get(I);b!==void 0&&q(K.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&G(I)}function ve(I){let b=I.texture,X=n.get(I),K=n.get(b);I.addEventListener("dispose",C);let le=I.textures,oe=I.isWebGLCubeRenderTarget===!0,Pe=le.length>1;if(Pe||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=b.version,o.memory.textures++),oe){X.__webglFramebuffer=[];for(let be=0;be<6;be++)if(b.mipmaps&&b.mipmaps.length>0){X.__webglFramebuffer[be]=[];for(let Se=0;Se<b.mipmaps.length;Se++)X.__webglFramebuffer[be][Se]=i.createFramebuffer()}else X.__webglFramebuffer[be]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){X.__webglFramebuffer=[];for(let be=0;be<b.mipmaps.length;be++)X.__webglFramebuffer[be]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Pe)for(let be=0,Se=le.length;be<Se;be++){let Xe=n.get(le[be]);Xe.__webglTexture===void 0&&(Xe.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&xe(I)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let be=0;be<le.length;be++){let Se=le[be];X.__webglColorRenderbuffer[be]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[be]);let Xe=s.convert(Se.format,Se.colorSpace),Ae=s.convert(Se.type),De=w(Se.internalFormat,Xe,Ae,Se.colorSpace,I.isXRRenderTarget===!0),ke=ye(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,De,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,X.__webglColorRenderbuffer[be])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),B(X.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(oe){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),Z(i.TEXTURE_CUBE_MAP,b);for(let be=0;be<6;be++)if(b.mipmaps&&b.mipmaps.length>0)for(let Se=0;Se<b.mipmaps.length;Se++)q(X.__webglFramebuffer[be][Se],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Se);else q(X.__webglFramebuffer[be],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);m(b)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let be=0,Se=le.length;be<Se;be++){let Xe=le[be],Ae=n.get(Xe);t.bindTexture(i.TEXTURE_2D,Ae.__webglTexture),Z(i.TEXTURE_2D,Xe),q(X.__webglFramebuffer,I,Xe,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,0),m(Xe)&&d(i.TEXTURE_2D)}t.unbindTexture()}else{let be=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(be=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(be,K.__webglTexture),Z(be,b),b.mipmaps&&b.mipmaps.length>0)for(let Se=0;Se<b.mipmaps.length;Se++)q(X.__webglFramebuffer[Se],I,b,i.COLOR_ATTACHMENT0,be,Se);else q(X.__webglFramebuffer,I,b,i.COLOR_ATTACHMENT0,be,0);m(b)&&d(be),t.unbindTexture()}I.depthBuffer&&G(I)}function te(I){let b=I.textures;for(let X=0,K=b.length;X<K;X++){let le=b[X];if(m(le)){let oe=_(I),Pe=n.get(le).__webglTexture;t.bindTexture(oe,Pe),d(oe),t.unbindTexture()}}}let Me=[],O=[];function Ce(I){if(I.samples>0){if(xe(I)===!1){let b=I.textures,X=I.width,K=I.height,le=i.COLOR_BUFFER_BIT,oe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=n.get(I),be=b.length>1;if(be)for(let Se=0;Se<b.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Se=0;Se<b.length;Se++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),be){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Se]);let Xe=n.get(b[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Xe,0)}i.blitFramebuffer(0,0,X,K,0,0,X,K,le,i.NEAREST),c===!0&&(Me.length=0,O.length=0,Me.push(i.COLOR_ATTACHMENT0+Se),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Me.push(oe),O.push(oe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Me))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),be)for(let Se=0;Se<b.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Se]);let Xe=n.get(b[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,Xe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let b=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function ye(I){return Math.min(r.maxSamples,I.samples)}function xe(I){let b=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function fe(I){let b=o.render.frame;u.get(I)!==b&&(u.set(I,b),I.update())}function Te(I,b){let X=I.colorSpace,K=I.format,le=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||X!==Gr&&X!==Xn&&(At.getTransfer(X)===Ut?(K!==wn||le!==pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),b}function ue(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=F,this.setTexture2D=ie,this.setTexture2DArray=R,this.setTexture3D=A,this.setTextureCube=D,this.rebindTextures=ne,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=G,this.setupFrameBufferTexture=q,this.useMultisampledRTT=xe}function H1(i,e){function t(n,r=Xn){let s,o=At.getTransfer(r);if(n===pi)return i.UNSIGNED_BYTE;if(n===oc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===lc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===uu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cu)return i.BYTE;if(n===hu)return i.SHORT;if(n===ds)return i.UNSIGNED_SHORT;if(n===ac)return i.INT;if(n===mi)return i.UNSIGNED_INT;if(n===Yn)return i.FLOAT;if(n===Ts)return i.HALF_FLOAT;if(n===fu)return i.ALPHA;if(n===du)return i.RGB;if(n===wn)return i.RGBA;if(n===pu)return i.LUMINANCE;if(n===mu)return i.LUMINANCE_ALPHA;if(n===Ar)return i.DEPTH_COMPONENT;if(n===Ur)return i.DEPTH_STENCIL;if(n===cc)return i.RED;if(n===hc)return i.RED_INTEGER;if(n===Hr)return i.RG;if(n===uc)return i.RG_INTEGER;if(n===fc)return i.RGBA_INTEGER;if(n===pa||n===ma||n===ga||n===va)if(o===Ut)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===pa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ma)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ga)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===va)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===pa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ma)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ga)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===va)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qo||n===el||n===tl||n===nl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Qo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===el)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===tl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===nl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===il||n===rl||n===sl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===il||n===rl)return o===Ut?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===sl)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===al||n===ol||n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===vl||n===xl||n===yl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===al)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ol)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ll)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===cl)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hl)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ul)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fl)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===dl)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pl)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ml)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gl)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vl)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xl)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yl)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xa||n===_l||n===Ml)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===xa)return o===Ut?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_l)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ml)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gu||n===bl||n===wl||n===Sl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===xa)return s.COMPRESSED_RED_RGTC1_EXT;if(n===bl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Lr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Fl=class extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Xt=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},G1={type:"move"},hs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),d=this._getHandJoint(l,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(G1)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Xt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},W1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,q1=`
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

}`,kl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new Ht,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bt({vertexShader:W1,fragmentShader:q1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new _n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ol=class extends Ui{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,p=null,g=null,v=new kl,m=t.getContextAttributes(),d=null,_=null,w=[],x=[],L=new nt,E=null,C=new Bt;C.viewport=new _t;let z=new Bt;z.viewport=new _t;let T=[C,z],S=new Fl,P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let k=w[Y];return k===void 0&&(k=new hs,w[Y]=k),k.getTargetRaySpace()},this.getControllerGrip=function(Y){let k=w[Y];return k===void 0&&(k=new hs,w[Y]=k),k.getGripSpace()},this.getHand=function(Y){let k=w[Y];return k===void 0&&(k=new hs,w[Y]=k),k.getHandSpace()};function N(Y){let k=x.indexOf(Y.inputSource);if(k===-1)return;let q=w[k];q!==void 0&&(q.update(Y.inputSource,Y.frame,l||o),q.dispatchEvent({type:Y.type,data:Y.inputSource}))}function V(){r.removeEventListener("select",N),r.removeEventListener("selectstart",N),r.removeEventListener("selectend",N),r.removeEventListener("squeeze",N),r.removeEventListener("squeezestart",N),r.removeEventListener("squeezeend",N),r.removeEventListener("end",V),r.removeEventListener("inputsourceschange",ie);for(let Y=0;Y<w.length;Y++){let k=x[Y];k!==null&&(x[Y]=null,w[Y].disconnect(k))}P=null,F=null,v.reset(),e.setRenderTarget(d),p=null,f=null,h=null,r=null,_=null,Q.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(d=e.getRenderTarget(),r.addEventListener("select",N),r.addEventListener("selectstart",N),r.addEventListener("selectend",N),r.addEventListener("squeeze",N),r.addEventListener("squeezestart",N),r.addEventListener("squeezeend",N),r.addEventListener("end",V),r.addEventListener("inputsourceschange",ie),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(L),r.renderState.layers===void 0){let k={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,k),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Zt(p.framebufferWidth,p.framebufferHeight,{format:wn,type:pi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let k=null,q=null,B=null;m.depth&&(B=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,k=m.stencil?Ur:Ar,q=m.stencil?Lr:mi);let U={colorFormat:t.RGBA8,depthFormat:B,scaleFactor:s};h=new XRWebGLBinding(r,t),f=h.createProjectionLayer(U),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Zt(f.textureWidth,f.textureHeight,{format:wn,type:pi,depthTexture:new Kn(f.textureWidth,f.textureHeight,q,void 0,void 0,void 0,void 0,void 0,void 0,k),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),Q.setContext(r),Q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function ie(Y){for(let k=0;k<Y.removed.length;k++){let q=Y.removed[k],B=x.indexOf(q);B>=0&&(x[B]=null,w[B].disconnect(q))}for(let k=0;k<Y.added.length;k++){let q=Y.added[k],B=x.indexOf(q);if(B===-1){for(let G=0;G<w.length;G++)if(G>=x.length){x.push(q),B=G;break}else if(x[G]===null){x[G]=q,B=G;break}if(B===-1)break}let U=w[B];U&&U.connect(q)}}let R=new $,A=new $;function D(Y,k,q){R.setFromMatrixPosition(k.matrixWorld),A.setFromMatrixPosition(q.matrixWorld);let B=R.distanceTo(A),U=k.projectionMatrix.elements,G=q.projectionMatrix.elements,ne=U[14]/(U[10]-1),ve=U[14]/(U[10]+1),te=(U[9]+1)/U[5],Me=(U[9]-1)/U[5],O=(U[8]-1)/U[0],Ce=(G[8]+1)/G[0],ye=ne*O,xe=ne*Ce,fe=B/(-O+Ce),Te=fe*-O;if(k.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Te),Y.translateZ(fe),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),U[10]===-1)Y.projectionMatrix.copy(k.projectionMatrix),Y.projectionMatrixInverse.copy(k.projectionMatrixInverse);else{let ue=ne+fe,I=ve+fe,b=ye-Te,X=xe+(B-Te),K=te*ve/I*ue,le=Me*ve/I*ue;Y.projectionMatrix.makePerspective(b,X,K,le,ue,I),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function y(Y,k){k===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(k.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let k=Y.near,q=Y.far;v.texture!==null&&(v.depthNear>0&&(k=v.depthNear),v.depthFar>0&&(q=v.depthFar)),S.near=z.near=C.near=k,S.far=z.far=C.far=q,(P!==S.near||F!==S.far)&&(r.updateRenderState({depthNear:S.near,depthFar:S.far}),P=S.near,F=S.far),C.layers.mask=Y.layers.mask|2,z.layers.mask=Y.layers.mask|4,S.layers.mask=C.layers.mask|z.layers.mask;let B=Y.parent,U=S.cameras;y(S,B);for(let G=0;G<U.length;G++)y(U[G],B);U.length===2?D(S,C,z):S.projectionMatrix.copy(C.projectionMatrix),j(Y,S,B)};function j(Y,k,q){q===null?Y.matrix.copy(k.matrixWorld):(Y.matrix.copy(q.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(k.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(k.projectionMatrix),Y.projectionMatrixInverse.copy(k.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ps*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let re=null;function Z(Y,k){if(u=k.getViewerPose(l||o),g=k,u!==null){let q=u.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let B=!1;q.length!==S.cameras.length&&(S.cameras.length=0,B=!0);for(let G=0;G<q.length;G++){let ne=q[G],ve=null;if(p!==null)ve=p.getViewport(ne);else{let Me=h.getViewSubImage(f,ne);ve=Me.viewport,G===0&&(e.setRenderTargetTextures(_,Me.colorTexture,f.ignoreDepthValues?void 0:Me.depthStencilTexture),e.setRenderTarget(_))}let te=T[G];te===void 0&&(te=new Bt,te.layers.enable(G),te.viewport=new _t,T[G]=te),te.matrix.fromArray(ne.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(ne.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(ve.x,ve.y,ve.width,ve.height),G===0&&(S.matrix.copy(te.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),B===!0&&S.cameras.push(te)}let U=r.enabledFeatures;if(U&&U.includes("depth-sensing")){let G=h.getDepthInformation(q[0]);G&&G.isValid&&G.texture&&v.init(e,G,r.renderState)}}for(let q=0;q<w.length;q++){let B=x[q],U=w[q];B!==null&&U!==void 0&&U.update(B,k,l||o)}re&&re(Y,k),k.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:k}),g=null}let Q=new _u;Q.setAnimationLoop(Z),this.setAnimationLoop=function(Y){re=Y},this.dispose=function(){}}},Xi=new Sn,X1=new Mt;function Y1(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,yu(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,_,w,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),h(m,d)):d.isMeshPhongMaterial?(s(m,d),u(m,d)):d.isMeshStandardMaterial?(s(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,x)):d.isMeshMatcapMaterial?(s(m,d),g(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),v(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,_,w):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Qt&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Qt&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let _=e.get(d),w=_.envMap,x=_.envMapRotation;w&&(m.envMap.value=w,Xi.copy(x),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),m.envMapRotation.value.setFromMatrix4(X1.makeRotationFromEuler(Xi)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,_,w){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*_,m.scale.value=w*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,_){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Qt&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){let _=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function K1(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,w){let x=w.program;n.uniformBlockBinding(_,x)}function l(_,w){let x=r[_.id];x===void 0&&(g(_),x=u(_),r[_.id]=x,_.addEventListener("dispose",m));let L=w.program;n.updateUBOMapping(_,L);let E=e.render.frame;s[_.id]!==E&&(f(_),s[_.id]=E)}function u(_){let w=h();_.__bindingPointIndex=w;let x=i.createBuffer(),L=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,L,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,x),x}function h(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let w=r[_.id],x=_.uniforms,L=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let E=0,C=x.length;E<C;E++){let z=Array.isArray(x[E])?x[E]:[x[E]];for(let T=0,S=z.length;T<S;T++){let P=z[T];if(p(P,E,T,L)===!0){let F=P.__offset,N=Array.isArray(P.value)?P.value:[P.value],V=0;for(let ie=0;ie<N.length;ie++){let R=N[ie],A=v(R);typeof R=="number"||typeof R=="boolean"?(P.__data[0]=R,i.bufferSubData(i.UNIFORM_BUFFER,F+V,P.__data)):R.isMatrix3?(P.__data[0]=R.elements[0],P.__data[1]=R.elements[1],P.__data[2]=R.elements[2],P.__data[3]=0,P.__data[4]=R.elements[3],P.__data[5]=R.elements[4],P.__data[6]=R.elements[5],P.__data[7]=0,P.__data[8]=R.elements[6],P.__data[9]=R.elements[7],P.__data[10]=R.elements[8],P.__data[11]=0):(R.toArray(P.__data,V),V+=A.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(_,w,x,L){let E=_.value,C=w+"_"+x;if(L[C]===void 0)return typeof E=="number"||typeof E=="boolean"?L[C]=E:L[C]=E.clone(),!0;{let z=L[C];if(typeof E=="number"||typeof E=="boolean"){if(z!==E)return L[C]=E,!0}else if(z.equals(E)===!1)return z.copy(E),!0}return!1}function g(_){let w=_.uniforms,x=0,L=16;for(let C=0,z=w.length;C<z;C++){let T=Array.isArray(w[C])?w[C]:[w[C]];for(let S=0,P=T.length;S<P;S++){let F=T[S],N=Array.isArray(F.value)?F.value:[F.value];for(let V=0,ie=N.length;V<ie;V++){let R=N[V],A=v(R),D=x%L,y=D%A.boundary,j=D+y;x+=y,j!==0&&L-j<A.storage&&(x+=L-j),F.__data=new Float32Array(A.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=x,x+=A.storage}}}let E=x%L;return E>0&&(x+=L-E),_.__size=x,_.__cache={},this}function v(_){let w={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(w.boundary=4,w.storage=4):_.isVector2?(w.boundary=8,w.storage=8):_.isVector3||_.isColor?(w.boundary=16,w.storage=12):_.isVector4?(w.boundary=16,w.storage=16):_.isMatrix3?(w.boundary=48,w.storage=48):_.isMatrix4?(w.boundary=64,w.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),w}function m(_){let w=_.target;w.removeEventListener("dispose",m);let x=o.indexOf(w.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(r[w.id]),delete r[w.id],delete s[w.id]}function d(){for(let _ in r)i.deleteBuffer(r[_]);o=[],r={},s={}}return{bind:c,update:l,dispose:d}}var Aa=class{constructor(e={}){let{canvas:t=jd(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,d=null,_=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=rn,this.toneMapping=Di,this.toneMappingExposure=1;let x=this,L=!1,E=0,C=0,z=null,T=-1,S=null,P=new _t,F=new _t,N=null,V=new ot(0),ie=0,R=t.width,A=t.height,D=1,y=null,j=null,re=new _t(0,0,R,A),Z=new _t(0,0,R,A),Q=!1,Y=new _s,k=!1,q=!1,B=new Mt,U=new Mt,G=new $,ne=new _t,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},te=!1;function Me(){return z===null?D:1}let O=n;function Ce(M,H){return t.getContext(M,H)}try{let M={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",ze,!1),O===null){let H="webgl2";if(O=Ce(H,M),O===null)throw Ce(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let ye,xe,fe,Te,ue,I,b,X,K,le,oe,Pe,be,Se,Xe,Ae,De,ke,We,Fe,it,$e,at,ee;function Re(){ye=new hg(O),ye.init(),$e=new H1(O,ye),xe=new rg(O,ye,e,$e),fe=new O1(O,ye),xe.reverseDepthBuffer&&f&&fe.buffers.depth.setReversed(!0),Te=new dg(O),ue=new A1,I=new V1(O,ye,fe,ue,xe,$e,Te),b=new ag(x),X=new cg(x),K=new _p(O),at=new ng(O,K),le=new ug(O,K,Te,at),oe=new mg(O,le,K,Te),We=new pg(O,xe,I),Ae=new sg(ue),Pe=new T1(x,b,X,ye,xe,at,Ae),be=new Y1(x,ue),Se=new C1,Xe=new U1(ye),ke=new tg(x,b,X,fe,oe,p,c),De=new F1(x,oe,xe),ee=new K1(O,Te,xe,fe),Fe=new ig(O,ye,Te),it=new fg(O,ye,Te),Te.programs=Pe.programs,x.capabilities=xe,x.extensions=ye,x.properties=ue,x.renderLists=Se,x.shadowMap=De,x.state=fe,x.info=Te}Re();let pe=new Ol(x,O);this.xr=pe,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let M=ye.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=ye.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(M){M!==void 0&&(D=M,this.setSize(R,A,!1))},this.getSize=function(M){return M.set(R,A)},this.setSize=function(M,H,se=!0){if(pe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}R=M,A=H,t.width=Math.floor(M*D),t.height=Math.floor(H*D),se===!0&&(t.style.width=M+"px",t.style.height=H+"px"),this.setViewport(0,0,M,H)},this.getDrawingBufferSize=function(M){return M.set(R*D,A*D).floor()},this.setDrawingBufferSize=function(M,H,se){R=M,A=H,D=se,t.width=Math.floor(M*se),t.height=Math.floor(H*se),this.setViewport(0,0,M,H)},this.getCurrentViewport=function(M){return M.copy(P)},this.getViewport=function(M){return M.copy(re)},this.setViewport=function(M,H,se,ae){M.isVector4?re.set(M.x,M.y,M.z,M.w):re.set(M,H,se,ae),fe.viewport(P.copy(re).multiplyScalar(D).round())},this.getScissor=function(M){return M.copy(Z)},this.setScissor=function(M,H,se,ae){M.isVector4?Z.set(M.x,M.y,M.z,M.w):Z.set(M,H,se,ae),fe.scissor(F.copy(Z).multiplyScalar(D).round())},this.getScissorTest=function(){return Q},this.setScissorTest=function(M){fe.setScissorTest(Q=M)},this.setOpaqueSort=function(M){y=M},this.setTransparentSort=function(M){j=M},this.getClearColor=function(M){return M.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor.apply(ke,arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha.apply(ke,arguments)},this.clear=function(M=!0,H=!0,se=!0){let ae=0;if(M){let J=!1;if(z!==null){let Ee=z.texture.format;J=Ee===fc||Ee===uc||Ee===hc}if(J){let Ee=z.texture.type,Le=Ee===pi||Ee===mi||Ee===ds||Ee===Lr||Ee===oc||Ee===lc,Ve=ke.getClearColor(),Ye=ke.getClearAlpha(),Ze=Ve.r,Ie=Ve.g,Be=Ve.b;Le?(g[0]=Ze,g[1]=Ie,g[2]=Be,g[3]=Ye,O.clearBufferuiv(O.COLOR,0,g)):(v[0]=Ze,v[1]=Ie,v[2]=Be,v[3]=Ye,O.clearBufferiv(O.COLOR,0,v))}else ae|=O.COLOR_BUFFER_BIT}H&&(ae|=O.DEPTH_BUFFER_BIT),se&&(ae|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),Se.dispose(),Xe.dispose(),ue.dispose(),b.dispose(),X.dispose(),oe.dispose(),at.dispose(),ee.dispose(),Pe.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",Pt),pe.removeEventListener("sessionend",Et),Tt.stop()};function me(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function Ne(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let M=Te.autoReset,H=De.enabled,se=De.autoUpdate,ae=De.needsUpdate,J=De.type;Re(),Te.autoReset=M,De.enabled=H,De.autoUpdate=se,De.needsUpdate=ae,De.type=J}function ze(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function tt(M){let H=M.target;H.removeEventListener("dispose",tt),mt(H)}function mt(M){Je(M),ue.remove(M)}function Je(M){let H=ue.get(M).programs;H!==void 0&&(H.forEach(function(se){Pe.releaseProgram(se)}),M.isShaderMaterial&&Pe.releaseShaderCache(M))}this.renderBufferDirect=function(M,H,se,ae,J,Ee){H===null&&(H=ve);let Le=J.isMesh&&J.matrixWorld.determinant()<0,Ve=st(M,H,se,ae,J);fe.setMaterial(ae,Le);let Ye=se.index,Ze=1;if(ae.wireframe===!0){if(Ye=le.getWireframeAttribute(se),Ye===void 0)return;Ze=2}let Ie=se.drawRange,Be=se.attributes.position,je=Ie.start*Ze,ct=(Ie.start+Ie.count)*Ze;Ee!==null&&(je=Math.max(je,Ee.start*Ze),ct=Math.min(ct,(Ee.start+Ee.count)*Ze)),Ye!==null?(je=Math.max(je,0),ct=Math.min(ct,Ye.count)):Be!=null&&(je=Math.max(je,0),ct=Math.min(ct,Be.count));let rt=ct-je;if(rt<0||rt===1/0)return;at.setup(J,ae,Ve,se,Ye);let gt,xt=Fe;if(Ye!==null&&(gt=K.get(Ye),xt=it,xt.setIndex(gt)),J.isMesh)ae.wireframe===!0?(fe.setLineWidth(ae.wireframeLinewidth*Me()),xt.setMode(O.LINES)):xt.setMode(O.TRIANGLES);else if(J.isLine){let He=ae.linewidth;He===void 0&&(He=1),fe.setLineWidth(He*Me()),J.isLineSegments?xt.setMode(O.LINES):J.isLineLoop?xt.setMode(O.LINE_LOOP):xt.setMode(O.LINE_STRIP)}else J.isPoints?xt.setMode(O.POINTS):J.isSprite&&xt.setMode(O.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)xt.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(ye.get("WEBGL_multi_draw"))xt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let He=J._multiDrawStarts,zt=J._multiDrawCounts,dt=J._multiDrawCount,ce=Ye?K.get(Ye).bytesPerElement:1,he=ue.get(ae).currentProgram.getUniforms();for(let de=0;de<dt;de++)he.setValue(O,"_gl_DrawID",de),xt.render(He[de]/ce,zt[de])}else if(J.isInstancedMesh)xt.renderInstances(je,rt,J.count);else if(se.isInstancedBufferGeometry){let He=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,zt=Math.min(se.instanceCount,He);xt.renderInstances(je,rt,zt)}else xt.render(je,rt)};function _e(M,H,se){M.transparent===!0&&M.side===Vt&&M.forceSinglePass===!1?(M.side=Qt,M.needsUpdate=!0,Rt(M,H,se),M.side=Li,M.needsUpdate=!0,Rt(M,H,se),M.side=Vt):Rt(M,H,se)}this.compile=function(M,H,se=null){se===null&&(se=M),d=Xe.get(se),d.init(H),w.push(d),se.traverseVisible(function(J){J.isLight&&J.layers.test(H.layers)&&(d.pushLight(J),J.castShadow&&d.pushShadow(J))}),M!==se&&M.traverseVisible(function(J){J.isLight&&J.layers.test(H.layers)&&(d.pushLight(J),J.castShadow&&d.pushShadow(J))}),d.setupLights();let ae=new Set;return M.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Ee=J.material;if(Ee)if(Array.isArray(Ee))for(let Le=0;Le<Ee.length;Le++){let Ve=Ee[Le];_e(Ve,se,J),ae.add(Ve)}else _e(Ee,se,J),ae.add(Ee)}),w.pop(),d=null,ae},this.compileAsync=function(M,H,se=null){let ae=this.compile(M,H,se);return new Promise(J=>{function Ee(){if(ae.forEach(function(Le){ue.get(Le).currentProgram.isReady()&&ae.delete(Le)}),ae.size===0){J(M);return}setTimeout(Ee,10)}ye.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let we=null;function et(M){we&&we(M)}function Pt(){Tt.stop()}function Et(){Tt.start()}let Tt=new _u;Tt.setAnimationLoop(et),typeof self<"u"&&Tt.setContext(self),this.setAnimationLoop=function(M){we=M,pe.setAnimationLoop(M),M===null?Tt.stop():Tt.start()},pe.addEventListener("sessionstart",Pt),pe.addEventListener("sessionend",Et),this.render=function(M,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(H),H=pe.getCamera()),M.isScene===!0&&M.onBeforeRender(x,M,H,z),d=Xe.get(M,w.length),d.init(H),w.push(d),U.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Y.setFromProjectionMatrix(U),q=this.localClippingEnabled,k=Ae.init(this.clippingPlanes,q),m=Se.get(M,_.length),m.init(),_.push(m),pe.enabled===!0&&pe.isPresenting===!0){let Ee=x.xr.getDepthSensingMesh();Ee!==null&&Ft(Ee,H,-1/0,x.sortObjects)}Ft(M,H,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(y,j),te=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,te&&ke.addToRenderList(m,M),this.info.render.frame++,k===!0&&Ae.beginShadows();let se=d.state.shadowsArray;De.render(se,M,H),k===!0&&Ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let ae=m.opaque,J=m.transmissive;if(d.setupLights(),H.isArrayCamera){let Ee=H.cameras;if(J.length>0)for(let Le=0,Ve=Ee.length;Le<Ve;Le++){let Ye=Ee[Le];Nt(ae,J,M,Ye)}te&&ke.render(M);for(let Le=0,Ve=Ee.length;Le<Ve;Le++){let Ye=Ee[Le];tn(m,M,Ye,Ye.viewport)}}else J.length>0&&Nt(ae,J,M,H),te&&ke.render(M),tn(m,M,H);z!==null&&(I.updateMultisampleRenderTarget(z),I.updateRenderTargetMipmap(z)),M.isScene===!0&&M.onAfterRender(x,M,H),at.resetDefaultState(),T=-1,S=null,w.pop(),w.length>0?(d=w[w.length-1],k===!0&&Ae.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Ft(M,H,se,ae){if(M.visible===!1)return;if(M.layers.test(H.layers)){if(M.isGroup)se=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(H);else if(M.isLight)d.pushLight(M),M.castShadow&&d.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||Y.intersectsSprite(M)){ae&&ne.setFromMatrixPosition(M.matrixWorld).applyMatrix4(U);let Le=oe.update(M),Ve=M.material;Ve.visible&&m.push(M,Le,Ve,se,ne.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||Y.intersectsObject(M))){let Le=oe.update(M),Ve=M.material;if(ae&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),ne.copy(M.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),ne.copy(Le.boundingSphere.center)),ne.applyMatrix4(M.matrixWorld).applyMatrix4(U)),Array.isArray(Ve)){let Ye=Le.groups;for(let Ze=0,Ie=Ye.length;Ze<Ie;Ze++){let Be=Ye[Ze],je=Ve[Be.materialIndex];je&&je.visible&&m.push(M,Le,je,se,ne.z,Be)}}else Ve.visible&&m.push(M,Le,Ve,se,ne.z,null)}}let Ee=M.children;for(let Le=0,Ve=Ee.length;Le<Ve;Le++)Ft(Ee[Le],H,se,ae)}function tn(M,H,se,ae){let J=M.opaque,Ee=M.transmissive,Le=M.transparent;d.setupLightsView(se),k===!0&&Ae.setGlobalState(x.clippingPlanes,se),ae&&fe.viewport(P.copy(ae)),J.length>0&&ln(J,H,se),Ee.length>0&&ln(Ee,H,se),Le.length>0&&ln(Le,H,se),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Nt(M,H,se,ae){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[ae.id]===void 0&&(d.state.transmissionRenderTarget[ae.id]=new Zt(1,1,{generateMipmaps:!0,type:ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float")?Ts:pi,minFilter:Nn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:At.workingColorSpace}));let Ee=d.state.transmissionRenderTarget[ae.id],Le=ae.viewport||P;Ee.setSize(Le.z,Le.w);let Ve=x.getRenderTarget();x.setRenderTarget(Ee),x.getClearColor(V),ie=x.getClearAlpha(),ie<1&&x.setClearColor(16777215,.5),x.clear(),te&&ke.render(se);let Ye=x.toneMapping;x.toneMapping=Di;let Ze=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),d.setupLightsView(ae),k===!0&&Ae.setGlobalState(x.clippingPlanes,ae),ln(M,se,ae),I.updateMultisampleRenderTarget(Ee),I.updateRenderTargetMipmap(Ee),ye.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let Be=0,je=H.length;Be<je;Be++){let ct=H[Be],rt=ct.object,gt=ct.geometry,xt=ct.material,He=ct.group;if(xt.side===Vt&&rt.layers.test(ae.layers)){let zt=xt.side;xt.side=Qt,xt.needsUpdate=!0,vn(rt,se,ae,gt,xt,He),xt.side=zt,xt.needsUpdate=!0,Ie=!0}}Ie===!0&&(I.updateMultisampleRenderTarget(Ee),I.updateRenderTargetMipmap(Ee))}x.setRenderTarget(Ve),x.setClearColor(V,ie),Ze!==void 0&&(ae.viewport=Ze),x.toneMapping=Ye}function ln(M,H,se){let ae=H.isScene===!0?H.overrideMaterial:null;for(let J=0,Ee=M.length;J<Ee;J++){let Le=M[J],Ve=Le.object,Ye=Le.geometry,Ze=ae===null?Le.material:ae,Ie=Le.group;Ve.layers.test(se.layers)&&vn(Ve,H,se,Ye,Ze,Ie)}}function vn(M,H,se,ae,J,Ee){M.onBeforeRender(x,H,se,ae,J,Ee),M.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),J.onBeforeRender(x,H,se,ae,M,Ee),J.transparent===!0&&J.side===Vt&&J.forceSinglePass===!1?(J.side=Qt,J.needsUpdate=!0,x.renderBufferDirect(se,H,ae,J,M,Ee),J.side=Li,J.needsUpdate=!0,x.renderBufferDirect(se,H,ae,J,M,Ee),J.side=Vt):x.renderBufferDirect(se,H,ae,J,M,Ee),M.onAfterRender(x,H,se,ae,J,Ee)}function Rt(M,H,se){H.isScene!==!0&&(H=ve);let ae=ue.get(M),J=d.state.lights,Ee=d.state.shadowsArray,Le=J.state.version,Ve=Pe.getParameters(M,J.state,Ee,H,se),Ye=Pe.getProgramCacheKey(Ve),Ze=ae.programs;ae.environment=M.isMeshStandardMaterial?H.environment:null,ae.fog=H.fog,ae.envMap=(M.isMeshStandardMaterial?X:b).get(M.envMap||ae.environment),ae.envMapRotation=ae.environment!==null&&M.envMap===null?H.environmentRotation:M.envMapRotation,Ze===void 0&&(M.addEventListener("dispose",tt),Ze=new Map,ae.programs=Ze);let Ie=Ze.get(Ye);if(Ie!==void 0){if(ae.currentProgram===Ie&&ae.lightsStateVersion===Le)return dn(M,Ve),Ie}else Ve.uniforms=Pe.getUniforms(M),M.onBeforeCompile(Ve,x),Ie=Pe.acquireProgram(Ve,Ye),Ze.set(Ye,Ie),ae.uniforms=Ve.uniforms;let Be=ae.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Be.clippingPlanes=Ae.uniform),dn(M,Ve),ae.needsLights=W(M),ae.lightsStateVersion=Le,ae.needsLights&&(Be.ambientLightColor.value=J.state.ambient,Be.lightProbe.value=J.state.probe,Be.directionalLights.value=J.state.directional,Be.directionalLightShadows.value=J.state.directionalShadow,Be.spotLights.value=J.state.spot,Be.spotLightShadows.value=J.state.spotShadow,Be.rectAreaLights.value=J.state.rectArea,Be.ltc_1.value=J.state.rectAreaLTC1,Be.ltc_2.value=J.state.rectAreaLTC2,Be.pointLights.value=J.state.point,Be.pointLightShadows.value=J.state.pointShadow,Be.hemisphereLights.value=J.state.hemi,Be.directionalShadowMap.value=J.state.directionalShadowMap,Be.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Be.spotShadowMap.value=J.state.spotShadowMap,Be.spotLightMatrix.value=J.state.spotLightMatrix,Be.spotLightMap.value=J.state.spotLightMap,Be.pointShadowMap.value=J.state.pointShadowMap,Be.pointShadowMatrix.value=J.state.pointShadowMatrix),ae.currentProgram=Ie,ae.uniformsList=null,Ie}function nn(M){if(M.uniformsList===null){let H=M.currentProgram.getUniforms();M.uniformsList=Cr.seqWithValue(H.seq,M.uniforms)}return M.uniformsList}function dn(M,H){let se=ue.get(M);se.outputColorSpace=H.outputColorSpace,se.batching=H.batching,se.batchingColor=H.batchingColor,se.instancing=H.instancing,se.instancingColor=H.instancingColor,se.instancingMorph=H.instancingMorph,se.skinning=H.skinning,se.morphTargets=H.morphTargets,se.morphNormals=H.morphNormals,se.morphColors=H.morphColors,se.morphTargetsCount=H.morphTargetsCount,se.numClippingPlanes=H.numClippingPlanes,se.numIntersection=H.numClipIntersection,se.vertexAlphas=H.vertexAlphas,se.vertexTangents=H.vertexTangents,se.toneMapping=H.toneMapping}function st(M,H,se,ae,J){H.isScene!==!0&&(H=ve),I.resetTextureUnits();let Ee=H.fog,Le=ae.isMeshStandardMaterial?H.environment:null,Ve=z===null?x.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Gr,Ye=(ae.isMeshStandardMaterial?X:b).get(ae.envMap||Le),Ze=ae.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,Ie=!!se.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),Be=!!se.morphAttributes.position,je=!!se.morphAttributes.normal,ct=!!se.morphAttributes.color,rt=Di;ae.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(rt=x.toneMapping);let gt=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,xt=gt!==void 0?gt.length:0,He=ue.get(ae),zt=d.state.lights;if(k===!0&&(q===!0||M!==S)){let Ke=M===S&&ae.id===T;Ae.setState(ae,M,Ke)}let dt=!1;ae.version===He.__version?(He.needsLights&&He.lightsStateVersion!==zt.state.version||He.outputColorSpace!==Ve||J.isBatchedMesh&&He.batching===!1||!J.isBatchedMesh&&He.batching===!0||J.isBatchedMesh&&He.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&He.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&He.instancing===!1||!J.isInstancedMesh&&He.instancing===!0||J.isSkinnedMesh&&He.skinning===!1||!J.isSkinnedMesh&&He.skinning===!0||J.isInstancedMesh&&He.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&He.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&He.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&He.instancingMorph===!1&&J.morphTexture!==null||He.envMap!==Ye||ae.fog===!0&&He.fog!==Ee||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==Ae.numPlanes||He.numIntersection!==Ae.numIntersection)||He.vertexAlphas!==Ze||He.vertexTangents!==Ie||He.morphTargets!==Be||He.morphNormals!==je||He.morphColors!==ct||He.toneMapping!==rt||He.morphTargetsCount!==xt)&&(dt=!0):(dt=!0,He.__version=ae.version);let ce=He.currentProgram;dt===!0&&(ce=Rt(ae,H,J));let he=!1,de=!1,Ue=!1,ge=ce.getUniforms(),qe=He.uniforms;if(fe.useProgram(ce.program)&&(he=!0,de=!0,Ue=!0),ae.id!==T&&(T=ae.id,de=!0),he||S!==M){fe.buffers.depth.getReversed()?(B.copy(M.projectionMatrix),ep(B),tp(B),ge.setValue(O,"projectionMatrix",B)):ge.setValue(O,"projectionMatrix",M.projectionMatrix),ge.setValue(O,"viewMatrix",M.matrixWorldInverse);let pt=ge.map.cameraPosition;pt!==void 0&&pt.setValue(O,G.setFromMatrixPosition(M.matrixWorld)),xe.logarithmicDepthBuffer&&ge.setValue(O,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&ge.setValue(O,"isOrthographic",M.isOrthographicCamera===!0),S!==M&&(S=M,de=!0,Ue=!0)}if(J.isSkinnedMesh){ge.setOptional(O,J,"bindMatrix"),ge.setOptional(O,J,"bindMatrixInverse");let Ke=J.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),ge.setValue(O,"boneTexture",Ke.boneTexture,I))}J.isBatchedMesh&&(ge.setOptional(O,J,"batchingTexture"),ge.setValue(O,"batchingTexture",J._matricesTexture,I),ge.setOptional(O,J,"batchingIdTexture"),ge.setValue(O,"batchingIdTexture",J._indirectTexture,I),ge.setOptional(O,J,"batchingColorTexture"),J._colorsTexture!==null&&ge.setValue(O,"batchingColorTexture",J._colorsTexture,I));let Qe=se.morphAttributes;if((Qe.position!==void 0||Qe.normal!==void 0||Qe.color!==void 0)&&We.update(J,se,ce),(de||He.receiveShadow!==J.receiveShadow)&&(He.receiveShadow=J.receiveShadow,ge.setValue(O,"receiveShadow",J.receiveShadow)),ae.isMeshGouraudMaterial&&ae.envMap!==null&&(qe.envMap.value=Ye,qe.flipEnvMap.value=Ye.isCubeTexture&&Ye.isRenderTargetTexture===!1?-1:1),ae.isMeshStandardMaterial&&ae.envMap===null&&H.environment!==null&&(qe.envMapIntensity.value=H.environmentIntensity),de&&(ge.setValue(O,"toneMappingExposure",x.toneMappingExposure),He.needsLights&&Oe(qe,Ue),Ee&&ae.fog===!0&&be.refreshFogUniforms(qe,Ee),be.refreshMaterialUniforms(qe,ae,D,A,d.state.transmissionRenderTarget[M.id]),Cr.upload(O,nn(He),qe,I)),ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(Cr.upload(O,nn(He),qe,I),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&ge.setValue(O,"center",J.center),ge.setValue(O,"modelViewMatrix",J.modelViewMatrix),ge.setValue(O,"normalMatrix",J.normalMatrix),ge.setValue(O,"modelMatrix",J.matrixWorld),ae.isShaderMaterial||ae.isRawShaderMaterial){let Ke=ae.uniformsGroups;for(let pt=0,vt=Ke.length;pt<vt;pt++){let Gt=Ke[pt];ee.update(Gt,ce),ee.bind(Gt,ce)}}return ce}function Oe(M,H){M.ambientLightColor.needsUpdate=H,M.lightProbe.needsUpdate=H,M.directionalLights.needsUpdate=H,M.directionalLightShadows.needsUpdate=H,M.pointLights.needsUpdate=H,M.pointLightShadows.needsUpdate=H,M.spotLights.needsUpdate=H,M.spotLightShadows.needsUpdate=H,M.rectAreaLights.needsUpdate=H,M.hemisphereLights.needsUpdate=H}function W(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(M,H,se){ue.get(M.texture).__webglTexture=H,ue.get(M.depthTexture).__webglTexture=se;let ae=ue.get(M);ae.__hasExternalTextures=!0,ae.__autoAllocateDepthBuffer=se===void 0,ae.__autoAllocateDepthBuffer||ye.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ae.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,H){let se=ue.get(M);se.__webglFramebuffer=H,se.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(M,H=0,se=0){z=M,E=H,C=se;let ae=!0,J=null,Ee=!1,Le=!1;if(M){let Ye=ue.get(M);if(Ye.__useDefaultFramebuffer!==void 0)fe.bindFramebuffer(O.FRAMEBUFFER,null),ae=!1;else if(Ye.__webglFramebuffer===void 0)I.setupRenderTarget(M);else if(Ye.__hasExternalTextures)I.rebindTextures(M,ue.get(M.texture).__webglTexture,ue.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Be=M.depthTexture;if(Ye.__boundDepthTexture!==Be){if(Be!==null&&ue.has(Be)&&(M.width!==Be.image.width||M.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(M)}}let Ze=M.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Le=!0);let Ie=ue.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ie[H])?J=Ie[H][se]:J=Ie[H],Ee=!0):M.samples>0&&I.useMultisampledRTT(M)===!1?J=ue.get(M).__webglMultisampledFramebuffer:Array.isArray(Ie)?J=Ie[se]:J=Ie,P.copy(M.viewport),F.copy(M.scissor),N=M.scissorTest}else P.copy(re).multiplyScalar(D).floor(),F.copy(Z).multiplyScalar(D).floor(),N=Q;if(fe.bindFramebuffer(O.FRAMEBUFFER,J)&&ae&&fe.drawBuffers(M,J),fe.viewport(P),fe.scissor(F),fe.setScissorTest(N),Ee){let Ye=ue.get(M.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ye.__webglTexture,se)}else if(Le){let Ye=ue.get(M.texture),Ze=H||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ye.__webglTexture,se||0,Ze)}T=-1},this.readRenderTargetPixels=function(M,H,se,ae,J,Ee,Le){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=ue.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Le!==void 0&&(Ve=Ve[Le]),Ve){fe.bindFramebuffer(O.FRAMEBUFFER,Ve);try{let Ye=M.texture,Ze=Ye.format,Ie=Ye.type;if(!xe.textureFormatReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xe.textureTypeReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=M.width-ae&&se>=0&&se<=M.height-J&&O.readPixels(H,se,ae,J,$e.convert(Ze),$e.convert(Ie),Ee)}finally{let Ye=z!==null?ue.get(z).__webglFramebuffer:null;fe.bindFramebuffer(O.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(M,H,se,ae,J,Ee,Le){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=ue.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Le!==void 0&&(Ve=Ve[Le]),Ve){let Ye=M.texture,Ze=Ye.format,Ie=Ye.type;if(!xe.textureFormatReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xe.textureTypeReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=M.width-ae&&se>=0&&se<=M.height-J){fe.bindFramebuffer(O.FRAMEBUFFER,Ve);let Be=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Be),O.bufferData(O.PIXEL_PACK_BUFFER,Ee.byteLength,O.STREAM_READ),O.readPixels(H,se,ae,J,$e.convert(Ze),$e.convert(Ie),0);let je=z!==null?ue.get(z).__webglFramebuffer:null;fe.bindFramebuffer(O.FRAMEBUFFER,je);let ct=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Qd(O,ct,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Be),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Ee),O.deleteBuffer(Be),O.deleteSync(ct),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,H=null,se=0){M.isTexture!==!0&&(as("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,M=arguments[1]);let ae=Math.pow(2,-se),J=Math.floor(M.image.width*ae),Ee=Math.floor(M.image.height*ae),Le=H!==null?H.x:0,Ve=H!==null?H.y:0;I.setTexture2D(M,0),O.copyTexSubImage2D(O.TEXTURE_2D,se,0,0,Le,Ve,J,Ee),fe.unbindTexture()},this.copyTextureToTexture=function(M,H,se=null,ae=null,J=0){M.isTexture!==!0&&(as("WebGLRenderer: copyTextureToTexture function signature has changed."),ae=arguments[0]||null,M=arguments[1],H=arguments[2],J=arguments[3]||0,se=null);let Ee,Le,Ve,Ye,Ze,Ie,Be,je,ct,rt=M.isCompressedTexture?M.mipmaps[J]:M.image;se!==null?(Ee=se.max.x-se.min.x,Le=se.max.y-se.min.y,Ve=se.isBox3?se.max.z-se.min.z:1,Ye=se.min.x,Ze=se.min.y,Ie=se.isBox3?se.min.z:0):(Ee=rt.width,Le=rt.height,Ve=rt.depth||1,Ye=0,Ze=0,Ie=0),ae!==null?(Be=ae.x,je=ae.y,ct=ae.z):(Be=0,je=0,ct=0);let gt=$e.convert(H.format),xt=$e.convert(H.type),He;H.isData3DTexture?(I.setTexture3D(H,0),He=O.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(I.setTexture2DArray(H,0),He=O.TEXTURE_2D_ARRAY):(I.setTexture2D(H,0),He=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,H.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,H.unpackAlignment);let zt=O.getParameter(O.UNPACK_ROW_LENGTH),dt=O.getParameter(O.UNPACK_IMAGE_HEIGHT),ce=O.getParameter(O.UNPACK_SKIP_PIXELS),he=O.getParameter(O.UNPACK_SKIP_ROWS),de=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,rt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,rt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Ye),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ze),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ie);let Ue=M.isDataArrayTexture||M.isData3DTexture,ge=H.isDataArrayTexture||H.isData3DTexture;if(M.isRenderTargetTexture||M.isDepthTexture){let qe=ue.get(M),Qe=ue.get(H),Ke=ue.get(qe.__renderTarget),pt=ue.get(Qe.__renderTarget);fe.bindFramebuffer(O.READ_FRAMEBUFFER,Ke.__webglFramebuffer),fe.bindFramebuffer(O.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let vt=0;vt<Ve;vt++)Ue&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ue.get(M).__webglTexture,J,Ie+vt),M.isDepthTexture?(ge&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ue.get(H).__webglTexture,J,ct+vt),O.blitFramebuffer(Ye,Ze,Ee,Le,Be,je,Ee,Le,O.DEPTH_BUFFER_BIT,O.NEAREST)):ge?O.copyTexSubImage3D(He,J,Be,je,ct+vt,Ye,Ze,Ee,Le):O.copyTexSubImage2D(He,J,Be,je,ct+vt,Ye,Ze,Ee,Le);fe.bindFramebuffer(O.READ_FRAMEBUFFER,null),fe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else ge?M.isDataTexture||M.isData3DTexture?O.texSubImage3D(He,J,Be,je,ct,Ee,Le,Ve,gt,xt,rt.data):H.isCompressedArrayTexture?O.compressedTexSubImage3D(He,J,Be,je,ct,Ee,Le,Ve,gt,rt.data):O.texSubImage3D(He,J,Be,je,ct,Ee,Le,Ve,gt,xt,rt):M.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,J,Be,je,Ee,Le,gt,xt,rt.data):M.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,J,Be,je,rt.width,rt.height,gt,rt.data):O.texSubImage2D(O.TEXTURE_2D,J,Be,je,Ee,Le,gt,xt,rt);O.pixelStorei(O.UNPACK_ROW_LENGTH,zt),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,dt),O.pixelStorei(O.UNPACK_SKIP_PIXELS,ce),O.pixelStorei(O.UNPACK_SKIP_ROWS,he),O.pixelStorei(O.UNPACK_SKIP_IMAGES,de),J===0&&H.generateMipmaps&&O.generateMipmap(He),fe.unbindTexture()},this.copyTextureToTexture3D=function(M,H,se=null,ae=null,J=0){return M.isTexture!==!0&&(as("WebGLRenderer: copyTextureToTexture3D function signature has changed."),se=arguments[0]||null,ae=arguments[1]||null,M=arguments[2],H=arguments[3],J=arguments[4]||0),as('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,H,se,ae,J)},this.initRenderTarget=function(M){ue.get(M).__webglFramebuffer===void 0&&I.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?I.setTextureCube(M,0):M.isData3DTexture?I.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?I.setTexture2DArray(M,0):I.setTexture2D(M,0),fe.unbindTexture()},this.resetState=function(){E=0,C=0,z=null,fe.reset(),at.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}};var Fn=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ea=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Al,this.updateRanges=[],this.version=0,this.uuid=fi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},pn=new $,Ca=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Un(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Dt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Un(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Un(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Un(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Un(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),r=Dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),r=Dt(r,this.array),s=Dt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new ut(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var kn=class extends Ht{constructor(e=null,t=1,n=1,r,s,o,a,c,l=gn,u=gn,h,f){super(null,o,a,c,l,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zn=class extends ut{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},wr=new Mt,Jh=new Mt,ca=[],jh=new gi,Z1=new Mt,is=new ht,rs=new Ni,kr=class extends ht{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Zn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Z1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,wr),jh.copy(e.boundingBox).applyMatrix4(wr),this.boundingBox.union(jh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ni),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,wr),rs.copy(e.boundingSphere).applyMatrix4(wr),this.boundingSphere.union(rs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(is.geometry=this.geometry,is.material=this.material,is.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rs.copy(this.boundingSphere),rs.applyMatrix4(n),e.ray.intersectsSphere(rs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,wr),Jh.multiplyMatrices(n,wr),is.matrixWorld=Jh,is.raycast(e,ca);for(let o=0,a=ca.length;o<a;o++){let c=ca[o];c.instanceId=s,c.object=this,t.push(c)}ca.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Zn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new kn(new Float32Array(r*this.count),r,this.count,cc,Yn));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Bl=class extends vi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qh=new Mt,Vl=new gs,ha=new Ni,ua=new $,Or=class extends en{constructor(e=new Ct,t=new Bl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ha.copy(n.boundingSphere),ha.applyMatrix4(r),ha.radius+=s,e.ray.intersectsSphere(ha)===!1)return;Qh.copy(r).invert(),Vl.copy(e.ray).applyMatrix4(Qh);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let g=f,v=p;g<v;g++){let m=l.getX(g);ua.fromBufferAttribute(h,m),eu(ua,m,c,r,e,t,this)}}else{let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=f,v=p;g<v;g++)ua.fromBufferAttribute(h,g),eu(ua,g,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function eu(i,e,t,n,r,s,o){let a=Vl.distanceSqToPoint(i);if(a<t){let c=new $;Vl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var an=class extends Ht{constructor(e,t,n,r,s,o,a,c,l){super(e,t,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Hl=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);let u=n[r],f=n[r+1]-u,p=(o-u)/f;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new nt:new $);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new $,r=[],s=[],o=[],a=new $,c=new Mt;for(let p=0;p<=e;p++){let g=p/e;r[p]=this.getTangentAt(g,new $)}s[0]=new $,o[0]=new $;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(sn(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(sn(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],p*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function gc(){let i=0,e=0,t=0,n=0;function r(s,o,a,c){i=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,h){let f=(o-s)/l-(a-s)/(l+u)+(a-o)/u,p=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,p*=u,r(o,a,f,p)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var fa=new $,ko=new gc,Oo=new gc,Bo=new gc,Ra=class extends Hl{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new $){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(fa.subVectors(r[0],r[1]).add(r[0]),l=fa);let h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(fa.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=fa),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),p),v=Math.pow(h.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(u),p);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),ko.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,g,v,m),Oo.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,g,v,m),Bo.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(ko.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Oo.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Bo.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(ko.calc(c),Oo.calc(c),Bo.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new $().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Ia=class i extends Ct{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],c=[],l=new $,u=new nt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let p=n+h/t*r;l.x=e*Math.cos(p),l.y=e*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Lt(o,3)),this.setAttribute("normal",new Lt(a,3)),this.setAttribute("uv",new Lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var Pa=class i extends Ct{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new $,f=new $,p=[],g=[],v=[],m=[];for(let d=0;d<=n;d++){let _=[],w=d/n,x=0;d===0&&o===0?x=.5/t:d===n&&c===Math.PI&&(x=-.5/t);for(let L=0;L<=t;L++){let E=L/t;h.x=-e*Math.cos(r+E*s)*Math.sin(o+w*a),h.y=e*Math.cos(o+w*a),h.z=e*Math.sin(r+E*s)*Math.sin(o+w*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),m.push(E+x,1-w),_.push(l++)}u.push(_)}for(let d=0;d<n;d++)for(let _=0;_<t;_++){let w=u[d][_+1],x=u[d][_],L=u[d+1][_],E=u[d+1][_+1];(d!==0||o>0)&&p.push(w,x,E),(d!==n-1||c<Math.PI)&&p.push(x,L,E)}this.setIndex(p),this.setAttribute("position",new Lt(g,3)),this.setAttribute("normal",new Lt(v,3)),this.setAttribute("uv",new Lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var On=class extends vi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dc,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Da=class extends vi{static get type(){return"MeshPhongMaterial"}constructor(e){super(),this.isMeshPhongMaterial=!0,this.color=new ot(16777215),this.specular=new ot(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dc,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function da(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function $1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Br=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Gl=class extends Br{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:th,endingEnd:th}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case nh:s=e,a=2*t-n;break;case ih:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case nh:o=e,c=2*n-t;break;case ih:o=1,c=n+r[1]-r[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(r-t),v=g*g,m=v*g,d=-f*m+2*f*v-f*g,_=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,w=(-1-p)*m+(1.5+p)*v+.5*g,x=p*m-p*v;for(let L=0;L!==a;++L)s[L]=d*o[u+L]+_*o[l+L]+w*o[c+L]+x*o[h+L];return s}},Wl=class extends Br{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(r-t),h=1-u;for(let f=0;f!==a;++f)s[f]=o[l+f]*h+o[c+f]*u;return s}},ql=class extends Br{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Bn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=da(t,this.TimeBufferType),this.values=da(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:da(e.times,Array),values:da(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ql(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Gl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ya:t=this.InterpolantFactoryMethodDiscrete;break;case Tl:t=this.InterpolantFactoryMethodLinear;break;case ho:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ya;case this.InterpolantFactoryMethodLinear:return Tl;case this.InterpolantFactoryMethodSmooth:return ho}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&$1(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ho,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let h=a*n,f=h-n,p=h+n;for(let g=0;g!==n;++g){let v=t[h+g];if(v!==t[f+g]||v!==t[p+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[h+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=Tl;var Ji=class extends Bn{constructor(e,t,n){super(e,t,n)}};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=ya;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Xl=class extends Bn{};Xl.prototype.ValueTypeName="color";var Yl=class extends Bn{};Yl.prototype.ValueTypeName="number";var Kl=class extends Br{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)zn.slerpFlat(s,0,o,l-a,o,l,c);return s}},La=class extends Bn{InterpolantFactoryMethodLinear(e){return new Kl(this.times,this.values,this.getValueSize(),e)}};La.prototype.ValueTypeName="quaternion";La.prototype.InterpolantFactoryMethodSmooth=void 0;var ji=class extends Bn{constructor(e,t,n){super(e,t,n)}};ji.prototype.ValueTypeName="string";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=ya;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Zl=class extends Bn{};Zl.prototype.ValueTypeName="vector";var tu={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},$l=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let p=l[h],g=l[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null}}},J1=new $l,bs=class{constructor(e){this.manager=e!==void 0?e:J1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};bs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Jl=class extends bs{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=tu.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a=ms("img");function c(){u(),tu.add(e,this),t&&t(this),s.manager.itemEnd(e)}function l(h){u(),r&&r(h),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}};var ws=class extends bs{constructor(e){super(e)}load(e,t,n,r){let s=new Ht,o=new Jl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Ss=class extends en{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ot(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ua=class extends Ss{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ot(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Vo=new Mt,nu=new $,iu=new $,Na=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.map=null,this.mapPass=null,this.matrix=new Mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _s,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;nu.setFromMatrixPosition(e.matrixWorld),t.position.copy(nu),iu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(iu),t.updateMatrixWorld(),Vo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Vo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var ru=new Mt,ss=new $,Ho=new $,jl=class extends Na{constructor(){super(new Bt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new nt(4,2),this._viewportCount=6,this._viewports=[new _t(2,1,1,1),new _t(0,1,1,1),new _t(3,1,1,1),new _t(1,1,1,1),new _t(3,0,1,1),new _t(1,0,1,1)],this._cubeDirections=[new $(1,0,0),new $(-1,0,0),new $(0,0,1),new $(0,0,-1),new $(0,1,0),new $(0,-1,0)],this._cubeUps=[new $(0,1,0),new $(0,1,0),new $(0,1,0),new $(0,1,0),new $(0,0,1),new $(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ss.setFromMatrixPosition(e.matrixWorld),n.position.copy(ss),Ho.copy(n.position),Ho.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ho),n.updateMatrixWorld(),r.makeTranslation(-ss.x,-ss.y,-ss.z),ru.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ru)}},za=class extends Ss{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new jl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ql=class extends Na{constructor(){super(new Fi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fa=class extends Ss{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new Ql}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Vr=class extends Ct{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var vc="\\[\\]\\.:\\/",j1=new RegExp("["+vc+"]","g"),xc="[^"+vc+"]",Q1="[^"+vc.replace("\\.","")+"]",ev=/((?:WC+[\/:])*)/.source.replace("WC",xc),tv=/(WCOD+)?/.source.replace("WCOD",Q1),nv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xc),iv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xc),rv=new RegExp("^"+ev+tv+nv+iv+"$"),sv=["material","materials","bones","map"],ec=class{constructor(e,t,n){let r=n||kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},kt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(j1,"")}static parseTrackName(e){let t=rv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);sv.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};kt.Composite=ec;kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kt.prototype.GetterByBindingType=[kt.prototype._getValue_direct,kt.prototype._getValue_array,kt.prototype._getValue_arrayElement,kt.prototype._getValue_toArray];kt.prototype.SetterByBindingTypeAndVersioning=[[kt.prototype._setValue_direct,kt.prototype._setValue_direct_setNeedsUpdate,kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_array,kt.prototype._setValue_array_setNeedsUpdate,kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_arrayElement,kt.prototype._setValue_arrayElement_setNeedsUpdate,kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_fromArray,kt.prototype._setValue_fromArray_setNeedsUpdate,kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qv=new Float32Array(1);var su=new Mt,ka=class{constructor(e,t,n=0,r=1/0){this.ray=new gs(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new vs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return su.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(su),this}intersectObject(e,t=!0,n=[]){return tc(e,this,n,t),n.sort(au),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)tc(e[r],this,n,t);return n.sort(au),n}};function au(i,e){return i.distance-e.distance}function tc(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let o=0,a=s.length;o<a;o++)tc(s[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var As=(i,e,t)=>Math.max(e,Math.min(i,t)),Wa=i=>Math.floor(i).toLocaleString("ru-RU"),Qi="#f4fbff",Cs="#6dffe4",Tu="#ffb468",Es="#ff5a47",yc='"Avenir Next Condensed","Arial Narrow","Helvetica Neue",Arial,sans-serif';function Vn(i,e,t,n,r,s=Qi,o="center",a=!0){i.textAlign=o,i.fillStyle=s,i.font=(a?"italic ":"")+"900 "+r+"px "+yc,i.fillText(e,t,n)}function In(i,e,t,n,r,s){i.fillStyle=s,i.fillRect(e,t,n,r)}function xi(i,e,t,n,r,s){i.beginPath(),i.strokeStyle=s,i.lineWidth=r,i.arc(0,0,e,t,n),i.stroke()}function av(i,e,t,n){let o=As(e.rpm/7e3,0,1),a=2.422+4.58*o,c=o>.845?Es:Cs;i.save(),i.translate(146,146);let l=i.createRadialGradient(-15,-27,10,0,0,147);l.addColorStop(0,"#1c3443bd"),l.addColorStop(.58,"#071522df"),l.addColorStop(.78,"#06101ada"),l.addColorStop(.93,"#09111a61"),l.addColorStop(1,"#0c182200"),i.fillStyle=l,i.fillRect(-146,-146,292,292),xi(i,121,2.422,2.422+4.58,2,"#d7f4ff96"),xi(i,104,2.422,2.422+4.58,14,"#adc7da38"),xi(i,104,2.422+4.58*.85,2.422+4.58,14,"#ff553858"),i.shadowColor=c,i.shadowBlur=10,xi(i,104,2.422,a,13,c),i.shadowBlur=0;for(let h=0;h<=70;h++){let f=2.422+4.58*h/70,p=h%10===0,g=h%5===0;xi(i,116,f-.006,f+.006,p?13:g?9:4,h>=60?Es:p?Qi:"#cfe6eeae"),h<70&&xi(i,104,f-.007,f+.007,16,"#071821ba"),p&&Vn(i,String(h/10),Math.cos(f)*86,Math.sin(f)*86+5,16,h>=60?"#ff9572":Qi)}i.save(),i.rotate(a),i.shadowBlur=9,i.shadowColor=c,In(i,94,-1.7,36,3.4,Qi),i.restore(),i.save(),i.transform(.92,0,-.045,1,0,0);let u=String(t).padStart(3,"0");for(let h=0;h<3;h++)Vn(i,u[h],(h-1)*45,24,80,h<3-String(t).length?"#94afbf52":Qi);i.restore(),Vn(i,"\u041A\u041C/\u0427",0,48,14,"#cfdee7","center",!1),Vn(i,"\xD71000",0,-44,11,"#aac1cc","center",!1),xi(i,99,.92,2.22,5,"#abcad542"),xi(i,99,2.22-.61*e.throttle,2.22,5,Cs),xi(i,99,.92,.92+.61*Math.max(e.hand,e.brake),5,Es),i.beginPath(),i.moveTo(-26,65),i.lineTo(30,65),i.lineTo(22,99),i.lineTo(-34,99),i.closePath(),i.fillStyle=c,i.fill(),Vn(i,String(n),-2,92,28,"#08151e"),i.restore()}function ov(i,e,t,n){i.save(),i.translate(34,215);let r=i.createLinearGradient(0,0,229,0);r.addColorStop(0,"#05141b00"),r.addColorStop(.33,"#071822cb"),r.addColorStop(1,"#040c16d9"),In(i,0,0,229,69,r),Vn(i,e,110,45,48,Qi,"right"),Vn(i,"\u041A\u041C/\u0427",119,42,15,"#ccdae3","left",!1),i.save(),i.transform(1,0,-.17,1,0,0),In(i,182,12,39,35,Cs),Vn(i,t,202,39,26,"#091e2d");for(let s=0;s<35;s++)In(i,31+s*5.45,54,4.2,5,s<n.rpm*.005?s>=30?Es:Cs:"#b2c4cd52");i.restore(),i.restore()}function lv(i,e,t){let n=e.pot>0,r=e.result>0;if(!n&&!r)return;let s=r&&e.busted?Es:e.mult>=4?Tu:Cs,o=n?e.left/1.5:e.result/2.2,a=n?Math.min(1,e.time*8):Math.min(1,(2.21-e.result)*7),c=n&&e.mult>1?Math.max(0,1-e.time%1.6*3.1):0;i.save(),i.globalAlpha=Math.min(1,o*6,.35+a),i.translate(230,77-(1-a)*11),i.scale(.94+.06*a+.085*c,.94+.06*a+.085*c);let l=i.createLinearGradient(-219,0,219,0);for(let[d,_]of[[0,"#00172100"],[.24,"#03141ebf"],[.49,"#061725eb"],[.77,"#051624c7"],[1,"#05162400"]])l.addColorStop(d,_);i.save(),i.transform(1,0,-.225,1,0,0),In(i,-219,-42,438,87,l),In(i,-169,42,338,3,"#b4d7de4d");let u=Math.round(169*o);if(i.shadowBlur=8,i.shadowColor=s,In(i,-u,41,u*2,4,s),i.shadowBlur=0,!r)for(let d=0;d<5;d++){let _=(t*110+13*d)%56;i.globalAlpha=(1-_/56)*.78,In(i,146+_,26-10*d,17,1.8,s),In(i,-155-_,24-10*d,17,1.8,s)}i.globalAlpha=1;let h=r?e.busted?"\u0421\u0415\u0420\u0418\u042F \u0421\u041E\u0420\u0412\u0410\u041D\u0410":"\u0421\u0415\u0420\u0418\u042F \u0417\u0410\u0427\u0422\u0415\u041D\u0410":"\u0414\u0420\u0418\u0424\u0422   /   "+Math.round(e.angle)+"\xB0";In(i,-85,-57,170,28,s);for(let d=0;d<3;d++)In(i,-96-8*d,-57,5,28,s),In(i,91+8*d,-57,5,28,s);i.restore(),Vn(i,h,9,-37,17,"#08141d");let f=Wa(n?e.pot:e.last),p=n?"\xD7"+e.mult:e.busted?"":"+"+e.coins+" \u20B5",g=f.length>6?48:64;i.font="italic 900 "+g+"px "+yc;let v=i.measureText(f).width;i.font="italic 900 34px "+yc;let m=p?i.measureText(p).width+14:0;Vn(i,f,-m/2,24,g,Qi),Vn(i,p,v/2+6,21,34,n?s:Tu),i.restore()}function Au(i,e,t,n){let r=document.createElement("div");r.id="telemetry",r.style.cssText="position:fixed;inset:0;pointer-events:none;overflow:hidden",document.getElementById("game").after(r);function s(g,v,m){let d=document.createElement("canvas"),_=d.getContext("2d");return d.width=g*2,d.height=v*2,_.scale(2,2),d.style.cssText="position:absolute;height:auto;"+m,r.appendChild(d),_}let o=s(292,292,""),a=s(460,146,"");o.canvas.className="rpm",a.canvas.className="combo";let c=document.createElement("div");c.id="balance",c.innerHTML="<span></span><small></small>",r.append(c);let l="",u=e.wheels.map((g,v)=>{let m=document.createElement("div");return m.className="wheelScore",m.dataset.tyre=v,m.innerHTML="<i></i><b></b>",r.appendChild(m),{el:m,v:new $,idx:v}}),h="",f="",p="";return(g,v,m,d)=>{if(r.hidden=i.paused||!t.instruments||i.deck||m,r.hidden)return;let _=innerWidth,w=innerHeight,x=As(Math.min(_/1270,w/820),.68,1.3),L=_+"x"+w+v;L!==h&&(h=L,r.classList.toggle("interior",!v),r.style.setProperty("--pin",As(x,.74,1.2)));let E=Math.round(Math.hypot(e.speed,e.lateral)*3.6),C=e.gear<0?"R":e.gear||"N",z=[E,C,v,e.rpm/40|0,e.throttle*50|0,e.brake*50|0,e.hand*50|0].join();z!==f&&(o.clearRect(0,0,292,292),v?av(o,e,E,C):ov(o,E,C,e),f=z);let T=[v,d,n.pot|0,n.mult,n.left*70|0,n.last,n.result*60|0,n.total,n.pot?Math.floor(i.time*45):0].join();if(T!==p){a.clearRect(0,0,460,146),lv(a,n,i.time);let P=d+"|"+n.total;l!==P&&(c.firstChild.textContent=Wa(d),c.lastChild.textContent=n.total?Wa(n.total)+" \u043E\u0447\u043A.":"",l=P),p=T}let S=v&&n.pot>0;for(let P of u){if(P.el.hidden=!S,!S)continue;let F=e.wheels[P.idx];P.v.set(F.x,.27+F.travel*.43,F.z).project(g),P.x=(1+P.v.x)*_*.5,P.y=(1-P.v.y)*w*.5,P.el.hidden=P.v.z>=1||P.v.z<0||P.x<0||P.x>_||P.y<0||P.y>w}if(S)for(let P of u){if(P.el.hidden)continue;let F=P.idx,N=u[F^1],V=u[F^2],ie=P.x>N.x?1:-1;Math.abs(P.x-N.x)<72*x&&(ie=P.x>V.x?1:-1);let R=Math.abs(P.x-N.x)<72*x,A=(P.y<V.y?-24:24)*x;R&&(A=(P.y<N.y?-40:37)*x);let D=ie*(F<2?86:56)*x,y=A,j=As(P.x+D,44,_-44),re=As(P.y+y,46,w-26);for(let Y of u)Y.idx>=F||Y.el.hidden||Math.abs(j-Y.px)<73*x&&Math.abs(re-Y.py)<31*x&&(re=Y.py+(A>0?33:-33)*x);P.px=j,P.py=re,D=j-P.x,y=re-P.y,P.el.style.transform=`translate3d(${P.x}px,${P.y}px,0)`;let Z=P.el.firstChild,Q=P.el.lastChild;Z.style.width=Math.hypot(D,y)+"px",Z.style.transform="rotate("+Math.atan2(y,D)+"rad)",Q.style.transform=`translate(${D}px,${y}px) translate(-50%,-50%) scale(var(--pin)) skew(-9deg)`,Q.textContent="+"+Wa(n.points[F]),P.el.style.opacity=String(Math.min(1,n.left*3))}}}/*!
fflate - fast JavaScript compression/decompression
<https://101arrowz.github.io/fflate>
Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
version 0.8.2
*/var En=Uint8Array,qr=Uint16Array,cv=Int32Array,Eu=new En([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Cu=new En([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),hv=new En([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Ru=function(i,e){for(var t=new qr(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var r=new cv(t[30]),n=1;n<30;++n)for(var s=t[n];s<t[n+1];++s)r[s]=s-t[n]<<5|n;return{b:t,r}},Iu=Ru(Eu,2),Pu=Iu.b,uv=Iu.r;Pu[28]=258,uv[258]=28;var Du=Ru(Cu,0),fv=Du.b,Yv=Du.r,bc=new qr(32768);for(It=0;It<32768;++It)yi=(It&43690)>>1|(It&21845)<<1,yi=(yi&52428)>>2|(yi&13107)<<2,yi=(yi&61680)>>4|(yi&3855)<<4,bc[It]=((yi&65280)>>8|(yi&255)<<8)>>1;var yi,It,Rs=(function(i,e,t){for(var n=i.length,r=0,s=new qr(e);r<n;++r)i[r]&&++s[i[r]-1];var o=new qr(e);for(r=1;r<e;++r)o[r]=o[r-1]+s[r-1]<<1;var a;if(t){a=new qr(1<<e);var c=15-e;for(r=0;r<n;++r)if(i[r])for(var l=r<<4|i[r],u=e-i[r],h=o[i[r]-1]++<<u,f=h|(1<<u)-1;h<=f;++h)a[bc[h]>>c]=l}else for(a=new qr(n),r=0;r<n;++r)i[r]&&(a[r]=bc[o[i[r]-1]++]>>15-i[r]);return a}),Is=new En(288);for(It=0;It<144;++It)Is[It]=8;var It;for(It=144;It<256;++It)Is[It]=9;var It;for(It=256;It<280;++It)Is[It]=7;var It;for(It=280;It<288;++It)Is[It]=8;var It,Lu=new En(32);for(It=0;It<32;++It)Lu[It]=5;var It;var dv=Rs(Is,9,1);var pv=Rs(Lu,5,1),_c=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},Hn=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},Mc=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},mv=function(i){return(i+7)/8|0},gv=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new En(i.subarray(e,t))};var vv=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],An=function(i,e,t){var n=new Error(e||vv[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,An),!t)throw n;return n},Uu=function(i,e,t,n){var r=i.length,s=n?n.length:0;if(!r||e.f&&!e.l)return t||new En(0);var o=!t,a=o||e.i!=2,c=e.i;o&&(t=new En(r*3));var l=function(ve){var te=t.length;if(ve>te){var Me=new En(Math.max(te*2,ve));Me.set(t),t=Me}},u=e.f||0,h=e.p||0,f=e.b||0,p=e.l,g=e.d,v=e.m,m=e.n,d=r*8;do{if(!p){u=Hn(i,h,1);var _=Hn(i,h+1,3);if(h+=3,_)if(_==1)p=dv,g=pv,v=9,m=5;else if(_==2){var E=Hn(i,h,31)+257,C=Hn(i,h+10,15)+4,z=E+Hn(i,h+5,31)+1;h+=14;for(var T=new En(z),S=new En(19),P=0;P<C;++P)S[hv[P]]=Hn(i,h+P*3,7);h+=C*3;for(var F=_c(S),N=(1<<F)-1,V=Rs(S,F,1),P=0;P<z;){var ie=V[Hn(i,h,N)];h+=ie&15;var w=ie>>4;if(w<16)T[P++]=w;else{var R=0,A=0;for(w==16?(A=3+Hn(i,h,3),h+=2,R=T[P-1]):w==17?(A=3+Hn(i,h,7),h+=3):w==18&&(A=11+Hn(i,h,127),h+=7);A--;)T[P++]=R}}var D=T.subarray(0,E),y=T.subarray(E);v=_c(D),m=_c(y),p=Rs(D,v,1),g=Rs(y,m,1)}else An(1);else{var w=mv(h)+4,x=i[w-4]|i[w-3]<<8,L=w+x;if(L>r){c&&An(0);break}a&&l(f+x),t.set(i.subarray(w,L),f),e.b=f+=x,e.p=h=L*8,e.f=u;continue}if(h>d){c&&An(0);break}}a&&l(f+131072);for(var j=(1<<v)-1,re=(1<<m)-1,Z=h;;Z=h){var R=p[Mc(i,h)&j],Q=R>>4;if(h+=R&15,h>d){c&&An(0);break}if(R||An(2),Q<256)t[f++]=Q;else if(Q==256){Z=h,p=null;break}else{var Y=Q-254;if(Q>264){var P=Q-257,k=Eu[P];Y=Hn(i,h,(1<<k)-1)+Pu[P],h+=k}var q=g[Mc(i,h)&re],B=q>>4;q||An(3),h+=q&15;var y=fv[B];if(B>3){var k=Cu[B];y+=Mc(i,h)&(1<<k)-1,h+=k}if(h>d){c&&An(0);break}a&&l(f+131072);var U=f+Y;if(f<y){var G=s-y,ne=Math.min(y,U);for(G+f<0&&An(3);f<ne;++f)t[f]=n[G+f]}for(;f<U;++f)t[f]=t[f-y]}}e.l=p,e.p=Z,e.b=f,e.f=u,p&&(u=1,e.m=v,e.d=g,e.n=m)}while(!u);return f!=t.length&&o?gv(t,0,f):t.subarray(0,f)};var xv=new En(0);var yv=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&An(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},_v=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0};var Mv=function(i,e){return((i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31)&&An(6,"invalid zlib data"),(i[1]>>5&1)==+!e&&An(6,"invalid zlib data: "+(i[1]&32?"need":"unexpected")+" dictionary"),(i[1]>>3&4)+2};function Nu(i,e){var t=yv(i);return t+8>i.length&&An(6,"invalid gzip data"),Uu(i.subarray(t,-8),{i:2},e&&e.out||new En(_v(i)),e&&e.dictionary)}function Jn(i,e){return Uu(i.subarray(Mv(i,e&&e.dictionary),-4),{i:2},e&&e.out,e&&e.dictionary)}var bv=typeof TextDecoder<"u"&&new TextDecoder,wv=0;try{bv.decode(xv,{stream:!0}),wv=1}catch{}var wc=globalThis.__data.designs;var er={interior:["\u041E\u0431\u0438\u0432\u043A\u0430 \u0441\u0430\u043B\u043E\u043D\u0430",["\u0413\u0440\u0430\u0444\u0438\u0442","#38383a"],["\u041A\u043E\u043D\u044C\u044F\u043A","#a45a2e"],["\u0411\u043E\u0440\u0434\u043E\u0432\u0430\u044F","#762531"],["\u041F\u0435\u0441\u043E\u0447\u043D\u0430\u044F","#ccae8a"],["\u041E\u043A\u0435\u0430\u043D","#2e4e6a"],["\u041E\u043B\u0438\u0432\u0430","#566149"]],inserts:["\u0412\u0441\u0442\u0430\u0432\u043A\u0438",["\u041E\u0440\u0435\u0445","#824530"],["\u0427\u0451\u0440\u043D\u044B\u0439 \u044F\u0441\u0435\u043D\u044C","#312e2e"],["\u0410\u043B\u044E\u043C\u0438\u043D\u0438\u0439","#b6c0c6"],["\u041A\u0430\u0440\u0431\u043E\u043D","#4b535c"]],wrap:["\u041A\u043E\u0436\u0430 \u0440\u0443\u043B\u044F",["\u0427\u0451\u0440\u043D\u0430\u044F","#2b292a"],["\u0428\u043E\u043A\u043E\u043B\u0430\u0434","#693921"],["\u0411\u043E\u0440\u0434\u043E\u0432\u0430\u044F","#862031"],["\u0414\u044B\u043C\u0447\u0430\u0442\u0430\u044F","#636873"],["\u0421\u043B\u043E\u043D\u043E\u0432\u0430\u044F \u043A\u043E\u0441\u0442\u044C","#d4c3a6"]],seam:["\u0421\u0442\u0440\u043E\u0447\u043A\u0430",["\u041B\u044C\u043D\u044F\u043D\u0430\u044F","#998777"],["\u041A\u0440\u0430\u0441\u043D\u0430\u044F","#eb3535"],["\u0417\u043E\u043B\u043E\u0442\u0430\u044F","#e29948"],["\u0413\u043E\u043B\u0443\u0431\u0430\u044F","#419cc5"],["\u0411\u0435\u043B\u0430\u044F","#ece2d5"]],gloves:["\u041F\u0435\u0440\u0447\u0430\u0442\u043A\u0438",["\u0413\u0440\u0430\u0444\u0438\u0442","#484445"],["\u041E\u0440\u0435\u0445\u043E\u0432\u044B\u0435","#ae5a2c"],["\u041A\u0440\u0430\u0441\u043D\u044B\u0435","#bf1c29"],["\u0427\u0451\u0440\u043D\u044B\u0435","#201f24"],["\u041A\u0440\u0435\u043C\u043E\u0432\u044B\u0435","#d6c6a9"],["\u0421\u0438\u043D\u0438\u0435","#274e98"]],texture:["\u0424\u0430\u043A\u0442\u0443\u0440\u0430 \u043F\u0435\u0440\u0447\u0430\u0442\u043E\u043A",["\u0413\u043B\u0430\u0434\u043A\u0430\u044F \u043A\u043E\u0436\u0430","\u041A\u043E\u0436\u0430"],["\u041F\u0435\u0440\u0444\u043E\u0440\u0430\u0446\u0438\u044F","\u041F\u0435\u0440\u0444\u043E\u0440\u0430\u0446\u0438\u044F"],["\u0417\u0430\u043C\u0448\u0430","\u0417\u0430\u043C\u0448\u0430"]],jacket:["\u0420\u0443\u043A\u0430\u0432\u0430",["\u0422\u0451\u043C\u043D\u043E-\u0441\u0438\u043D\u0438\u0435","#303540"],["\u0427\u0451\u0440\u043D\u044B\u0435","#191a1e"],["\u0425\u0430\u043A\u0438","#56604a"],["\u0421\u0432\u0435\u0442\u043B\u044B\u0435","#a59d90"],["\u0412\u0438\u043D\u043D\u044B\u0435","#692437"]],fresh:["\u0410\u0440\u043E\u043C\u0430\u0442\u0438\u0437\u0430\u0442\u043E\u0440",["\u0425\u0432\u043E\u044F","\u0401\u043B\u043E\u0447\u043A\u0430"],["\u0412\u0438\u0448\u043D\u044F","\u0412\u0438\u0448\u043D\u0438"],["\u041D\u043E\u0447\u043D\u043E\u0439 \u0434\u0436\u0430\u0437","\u0412\u0438\u043D\u0438\u043B"],["\u041A\u0435\u0434\u0440","\u0424\u043B\u0430\u043A\u043E\u043D"],["\u0426\u0438\u0442\u0440\u0443\u0441","\u041A\u0430\u0441\u0441\u0435\u0442\u0430"],["\u0411\u0435\u0437 \u043F\u043E\u0434\u0432\u0435\u0441\u043A\u0438","\u0421\u043D\u044F\u0442\u044C"]]},Xa=Object.fromEntries(Object.keys(er).map(i=>[i,0]));function zu(i){for(let e in er)(!Number.isInteger(i[e])||i[e]<0||i[e]>=er[e].length-1)&&(i[e]=0)}function Sc(i,e){return new ot(er[i][1+e][1])}function Sv(i,e){let t=Jn(Uint8Array.from(atob(e),a=>a.charCodeAt(0))),n=new DataView(t.buffer,t.byteOffset,t.byteLength),r=new Ct,s=new Float32Array(3*i),o=new Int8Array(3*i);for(let a=0;a<i;a++)for(let c=0;c<3;c++)s[3*a+c]=n.getInt16(9*a+2*c,!0)/1e5,o[3*a+c]=n.getInt8(9*a+6+c);return r.setAttribute("position",new ut(s,3)),r.setAttribute("normal",new ut(o,3,!0)),r.setIndex(new ut(new Uint16Array(t.slice(9*i+i%2).buffer),1)),r}var Tv=[];function Tc(i,e=!1){let t=i.children.filter(o=>!o.userData.code),n={},r=-1,s;return(o,a)=>{if(o!==r){if(s&&(s.visible=!1),!e){i.visible=o!==5;for(let c of t)c.visible=o===0||c.name.endsWith("\u2022 thread")}if(r=o,s=n[o],!s&&wc[o-1]){s=n[o]=new Xt,s.name="\u0410\u0440\u043E\u043C\u0430\u0442\u0438\u0437\u0430\u0442\u043E\u0440 \u2022 "+er.fresh[o+1][1],i.add(s);let c=Tv[o]??=[];wc[o-1].forEach(([l,u,h,f,p,g],v)=>{let m=c[v]??=Sv(p,g),d=e?new yn({color:u}):new On({color:u,roughness:h,metalness:f,envMapIntensity:.35,emissive:u,emissiveIntensity:.047}),_=new ht(m,d);_.castShadow=_.receiveShadow=!e,_.name=l,_.userData.color=u,s.add(_)})}s&&(s.visible=!0)}if(e&&s&&s.userData.day!==a){for(let c of s.children)c.material.color.setHex(c.userData.color).multiplyScalar(a?.68:.17);s.userData.day=a}}}function Av(i){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d"),n=t.createImageData(512,512),r=8;for(let o=0;o<512;o++)for(let a=0;a<512;a++){let c=(o*512+a)*4;r=Math.imul(r,1664525)+1013904223>>>0;let l=r/4294967296,u=a+o+512>>3,h=o-a+512>>3,f=(u+h*3)%4<2,p=(f?a+o+512:o-a+512)%8,g=i?88+(f?38:4)+57*Math.sin(Math.PI*p/8)+13*(p%2)+l*7:174+14*Math.sin(o*4.4)+9*Math.sin(o*17.64)+17*l+9*Math.sin(a*.027+o*7.3);n.data[c]=n.data[c+1]=n.data[c+2]=g,n.data[c+3]=255}t.putImageData(n,0,0);let s=new an(e);return s.wrapS=s.wrapT=Yt,s.anisotropy=6,s.repeat.set(i?3:1,i?3:1),s}function Fu(i,e,t){let n=Tc(t),r=Object.fromEntries(Object.keys(i).map(h=>[h,i[h].color.clone()])),s=i.wood.map,o=i.wood.normalMap,a=[],c=(h,f)=>{let p=Sc(h,f),g=Sc(h,0);return p.setRGB(p.r/g.r,p.g/g.g,p.b/g.b)},l=(h,f,p=1)=>i[h].color.copy(r[h]).multiply(f.clone().lerp(new ot(1,1,1),1-p)),u="";return(h,f)=>{if(!f)return;let p=f,g=[p.interior,p.inserts,p.wrap,p.seam,p.gloves,p.texture,p.jacket,p.fresh].join("/");if(g===u)return;u=g;let v=c("interior",p.interior);for(let L of["card","seat","saddle","leather"])l(L,v);for(let L of["matte","plastic","carpet"])l(L,v,L==="matte"?.52:L==="plastic"?.14:.3);for(let L of["rim","pad"])l(L,c("wrap",p.wrap),L==="rim"?1:.71);l("stitch",c("seam",p.seam));let m=i.wood,d=p.inserts;m.map=d<2?s:a[d]??=Av(d===3),m.normalMap=o,m.normalScale.setScalar([.64,.52,.085,.16][d]),m.metalness=[0,.05,.67,.29][d],m.roughness=[.263,.29,.315,.225][d],m.envMapIntensity=d===2?.94:.49,m.color.copy(d===0?r.wood:Sc("inserts",d)).multiplyScalar([1,1.39,1.85,.94][d]);let[_,w,x]=e;_.color.copy(c("gloves",p.gloves)),_.userData.finish.value=p.texture,_.normalScale.setScalar(p.texture===2?.32:.74),_.roughness=p.texture===2?1:[.93,.77,.71,.89,.76,.82][p.gloves],w.color.copy(c("jacket",p.jacket)),x.color.copy(c("seam",p.seam)),n(p.fresh,h.day)}}function ku(i,e){let t=new ys(256,{generateMipmaps:!0,minFilter:Nn}),n=new xs(.32,298,t),r=[0,5,1,4,2,3],{root:s,uniforms:o}=e,a=i.u,c=new $,l=new $,u=[];i.scene.traverse(_=>{(_.isPoints||_.renderOrder===5)&&u.push(_)});let h=-1,f=-1,p=-1,g=0,v=0,m=Array.from({length:6},()=>new $);o.facePos.value=m;function d(_,w,x,L){if(!L||!x.quality){o.live.value=0,f=-1;return}c.set(w.x,1.08,w.z);let E=x.time,C=c.distanceTo(l),z=h!==x.day||f<0||C>7||Math.abs(p-E)>2,T=x.light+(w.brake>.1?10:0);if(!z&&!(T!==f)&&E>=p&&E-p<(C<.022?.32:x.quality===1?.066:.018))return;v||(n.coordinateSystem=_.coordinateSystem,n.updateCoordinateSystem());let P=_.getRenderTarget(),F=a.wetActive.value;s.visible=!1;for(let V of u)V.userData.oldState=V.visible,V.visible=!1;a.wetActive.value=0,n.position.copy(c),n.updateMatrixWorld(!0);let N=z?6:1;try{for(let V=0;V<N;V++){let ie=r[g++%6],R=n.children[ie];m[ie].copy(c),i.draw(R,!0,0),t.texture.generateMipmaps=V===N-1,_.setRenderTarget(t,ie),_.clear(),_.render(i.scene,R)}}finally{_.setRenderTarget(P),s.visible=!0;for(let V of u)V.visible=V.userData.oldState;a.wetActive.value=F}o.live.value=1,o.street.value=t.texture,l.copy(c),h=x.day,f=T,p=E,v+=N}return d}var Gn=(i,e,t)=>Math.min(t,Math.max(e,i)),Ya=i=>Math.atan2(Math.sin(i),Math.cos(i)),Ou=Math.PI/180;function Bu(i){let e=null,t=0,n=0,r=0,s=0,o=!1;function a(){e=null,n=t=r=0,o=!1,s=0}function c(u,h){let f=Gn(h.speed*.24,0,1),p=h.yaw+Gn(h.drift,-1,1)*.52*f;e==null&&(e=p);let g=10.4;t+=u*(Ya(p-e)*g**2-t*(g*1.76)),e+=u*t,e=h.yaw+Gn(Ya(e-h.yaw),-1.08,1.08)}function l(u,h,f,p,g,v,m,d,_,w){e===null&&(e=h.yaw);let x=Math.hypot(h.speed,h.lateral),L=Gn(x/27,0,1),E=Gn(x/5,0,1),C=v+(d?Math.PI:0),z=e+C,T=-Math.sin(z),S=Math.cos(z),P=f.chaseDist+.48*L+.21*Math.min(.84,Math.abs(h.drift)),F=Gn(Math.atan2(f.chaseLift-.88,P)+m,-.036,1.05),N=Math.min(P,P*Math.cos(F)*1.045),V=N,ie=i(h.x,h.z);for(let U of ie){let G=U.x-h.x,ne=U.z-h.z,ve=T*G+S*ne,te=U.r+(U.kind==="tree"?.51:.32),Me=Math.abs(T*ne-S*G);if(ve<=0||ve>N+te||Me>=te)continue;let O=ve-Math.sqrt(te*te-Me*Me);U.kind==="car"&&O>1.45&&1.46+Math.tan(F)*O>1.87||(V=Math.min(V,Math.max(.36,O)))}let A=d!==o||!n||!g?1:1-Math.exp(-g*5.4);n=n>=V?V:n+(V-n)*A;let D=Gn((3.93-n)/2.16,0,1);r=D>=r?D:r+(D-r)*A;let j=Math.abs(h.x+T*n)<32&&Math.abs(h.z+S*n+5)<7.8?5.33:9.55,re=Gn(.88+Math.tan(F)*n+r*2.88+.34*h.heave+.088*L+.11*_*Math.sin(w*46),.83,j),Z=Gn(Math.abs(Ya(C)),0,Math.PI),Q=1.22+.24*L+.095*E+r*.05-.21*Math.sin(Z),Y=48.5+(f.fov-66)*.6+6.6*L+r*12+Math.max(0,1.44-u.aspect)*14,k=2*Math.atan((1.66+1.47*Math.sin(Z))/(Math.hypot(n,re-1)*u.aspect))/Ou,q=Gn(Math.max(Y,k),40,102);u.fov=q,u.position.set(h.x+T*n,re,h.z+S*n),u.rotation.set(-Math.atan2(re-Q,n+.67)-.012*f.motion*Gn(h.az*.15,-1,1),-z,p.bank*Ou*f.bank*.42*Math.cos(C)+_*.019*Math.sin(w*60),"YXZ"),u.updateProjectionMatrix(),u.updateMatrixWorld();let B=d!==o||Math.abs(Ya(z-s))>.47;return s=z,o=d,B}return{tick:c,update:l,reset:a}}var Vu=globalThis.__data.vaz;var Hu=globalThis.__data.w140;var tr=new $(-.395,.496,-.865).normalize(),Ka=`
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
`;function Gu(i,e,t,n,r,s){let o=new Fi(-66,66,44,-44,.5,232),a=new $,c=new $,l=new $,u=new $,h=new $,f=new $;u.crossVectors(new $(0,1,0),tr).normalize(),h.crossVectors(tr,u);let p=132/s.width,g=-10;return(v,m,d)=>{let _=e.pose.value;a.set(_.x,3,_.y);let w=a.distanceToSquared(l)>16,x=m.quality===0?.19:m.quality===1?.11:.075;if(!d&&!w&&m.time-g<x)return;l.copy(a),g=m.time;for(let E of[u,h]){let C=a.dot(E);a.addScaledVector(E,Math.round(C/p)*p-C)}c.copy(a).addScaledVector(tr,115),o.position.copy(c),o.lookAt(a),o.updateMatrixWorld(!0),e.sunProject.value.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),s.viewport.set(0,0,s.width,s.height),s.scissor.copy(s.viewport);let L=v.getRenderTarget();try{v.setRenderTarget(s),v.clear(),o.layers.set(1),i.overrideMaterial=n,v.render(i,o),t.draw(o,!0,0,a),o.layers.set(3),i.overrideMaterial=r,v.render(i,o)}finally{i.overrideMaterial=null,v.setRenderTarget(L)}}}var Wu=globalThis.__data.model;var qu=globalThis.__data.maps;var Ev=[Vu,Hu];function Xu([i,e],t=!1){let n=atob(e),r=new Uint8Array(n.length);for(let f=0;f<r.length;f++)r[f]=n.charCodeAt(f);let s=t?Jn(r).slice():r,o=new DataView(s.buffer),a=new Float32Array(i*3),c=new Int8Array(i*3),l=new Uint8Array(i*4),u=new Uint16Array(i*2);for(let f=0,p=0;f<i;f++,p+=17){for(let g=0;g<3;g++)a[f*3+g]=o.getInt16(p+2*g,!0)*1e-4,c[f*3+g]=o.getInt8(p+6+g);for(let g=0;g<4;g++)l[f*4+g]=s[p+9+g];s[p+9]===179&&s[p+10]===173&&s[p+11]===162&&s[p+12]===0&&(l[4*f+3]=27),u[f*2]=o.getUint16(p+13,!0),u[f*2+1]=o.getUint16(p+15,!0)}let h=new Ct;return h.setAttribute("position",new ut(a,3)),h.setAttribute("normal",new ut(c,3,!0)),h.setAttribute("pigment",new ut(l,4)),h.setAttribute("uv",new ut(u,2,!0)),h.setIndex(new ut(new(i>65535?Uint32Array:Uint16Array)(s.buffer.slice(i*17)),1)),h}function Ac(i){let e=document.createElement("canvas");e.width=1024,e.height=512;let t=e.getContext("2d");t.fillStyle="#eeeedd",t.fillRect(0,0,1024,228),t.fillStyle="#0c1012",t.strokeStyle=t.fillStyle,t.lineWidth=7,t.beginPath(),t.roundRect(7,7,1010,214,13),t.stroke(),t.fillRect(772,7,6,214),t.textAlign="center";function n(s,o,a,c,l){t.save(),t.translate(o,a),t.font="bold 100px Arial",t.scale(c/t.measureText(s).width,l/70),t.fillText(s,0,0),t.restore()}n("\u041A",106,188,86,118);for(let[s,o]of[...i].entries())n(o,237+s*116,188,111,155);n("\u0415",570,188,90,118),n("\u0410",683,188,100,118),n("82",893,126,150,102),n("RUS",846,191,96,39);for(let[s,o]of["#fffeef","#194287","#d51d1e"].entries())t.fillStyle=o,t.fillRect(909,148+s*14,71,14);t.lineWidth=2,t.strokeRect(909,148,71,42),t.translate(134,375),t.fillStyle="#090c0f",t.fillRect(-134,-134,268,268);for(let s=0;s<4;s++)t.beginPath(),t.moveTo(0,0),t.arc(0,0,88,s*Math.PI/2,(s+1)*Math.PI/2),t.closePath(),t.lineWidth=2,t.strokeStyle="#ddd",t.stroke(),t.fillStyle=s%2?"#f5f4ed":"#1481d9",t.fill();t.fillStyle="#fff";for(let s=0;s<3;s++)t.save(),t.rotate((s-1)*.719),n("BMW"[s],0,-94,32,27),t.restore();let r=new an(e);return r.anisotropy=4,r}var Cv=`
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
 }`,Rv=Ka+`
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
 }`;function Yu(i,e){let t=new Xt,n=new Xt;t.name="BMW \u2022 525i",t.visible=!1,i.add(t),t.add(n);let r=e;r||i.traverse(x=>{x.material?.uniforms?.probeMap&&(r=x.material.uniforms)});let s=[],o=[Ac("525"),Ac("001"),Ac("500")],a={...Object.fromEntries(["dayMode","solar","brightness","sunMap","sunProject","lampDepth"].map(x=>[x,r[x]])),...Object.fromEntries(["prisms","badge","airFreshener","headNormal","rimLabel"].map((x,L)=>{let E=new Ht,C=new Image;return C.src=qu[L],s.push(C.decode().then(()=>{E.image=C,E.needsUpdate=!0})),E.anisotropy=4,[x,{value:E}]})),enamelColor:{value:new ot},powderLevel:{value:0},roadSnow:{value:0},aroma:{value:0},street:{value:null},live:{value:0},facePos:{value:Array.from({length:6},()=>new $)},salt:r?.salt??{value:null},probeMap:r?.probeMap??{value:null},lamps:r?.lamps??{value:Array.from({length:12},()=>new _t)},beamPower:{value:new $},signals:{value:new _t},run:{value:new _t},drivetrain:{value:new _t},marks:{value:o[0]},pane:{value:0},country:{value:0},dentL:{value:new $},dentR:{value:new $}},c=new Xt;n.add(c),Iv(c,a);let l=Wu.map(x=>Xu(x)),u=[],h=[l],f=[[.745,1.346,1.414,.32,1,1],[.678,1.212,1.212,.302,.96,.926],[.8,1.52,1.52,.349,1.043,1.13]],p=-1,g=[],v=[];for(let x=0;x<4;x++){let L=new bt({vertexShader:Cv,fragmentShader:Rv,uniforms:a,defines:x>=2?{WHEEL:1}:{},side:Vt,transparent:x===1,depthWrite:x!==1,forceSinglePass:!0});for(let E=0;E<(x>=2?4:1);E++){let C=new ht(l[x],L);C.layers.enable(2),x>=2?(t.add(C),(x===2?g:v).push(C),C.scale.x=E%2?1:-1):(u.push(C),n.add(C))}}let m=new ht(new _n(3.2,6.1),new bt({transparent:!0,depthWrite:!1,vertexShader:`varying vec2 q;
   void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 q;
   void main(){
    vec2 d=abs(q);
    float t=1.-smoothstep(.067,.321,length((d-vec2(.748,1.38))*vec2(1.235,.89)));
    float a=1.-smoothstep(.01,.71,length(max(vec2(.0),d-vec2(.49,1.799))));
    gl_FragColor=vec4(.008,.012,.02,max(a*.83,t*.939));
   }`}));m.position.set(0,.034,.044),m.rotation.x=-Math.PI*.5,m.renderOrder=-2,t.add(m);let d=new Xt;d.position.set(0,1.281,-.211),n.add(d);let _=Tc(d,!0);function w(x,L,E,C,z){if(t.visible=!!C,!C)return;let T=E.carView||0,[S,P,F,N,V,ie]=f[T];if(p!==T){let A=h[T]??=Ev[T-1].map(D=>Xu(D,!0));u.forEach((D,y)=>D.geometry=A[y]),g.forEach(D=>D.geometry=A[2]),v.forEach(D=>D.visible=T===0),c.scale.set(V,T===1?.93:1,ie),c.position.z=T===1?.121:T===2?-.045:0,m.scale.set(V,ie,1),a.marks.value=o[T],p=T}a.enamelColor.value.set(E.enamel||"#596373").convertLinearToSRGB(),a.powderLevel.value=E.powder??.55,a.roadSnow.value=E.roadSnow??.1,a.aroma.value=z?.fresh||0,_(a.aroma.value,E.day),t.position.set(L.x,.002,L.z),t.rotation.y=-L.yaw,n.position.y=L.heave??0,n.rotation.set(L.pitch,0,-L.roll,"ZXY");for(let A=0;A<g.length;A++){let D=g[A],y=L.wheels[A];D.position.set((A%2?1:-1)*(S+(!T&&A>=2?.003:0)),N+(y.travel||0)*.43,A>=2?F:-P);let j=A<2?-L.steer:0,re=(.026+(y.damage||0)*.17)*(A%2?1:-1);D.rotation.set(-(y.phase||0),j,re,"YZX"),v[A].position.copy(D.position),v[A].rotation.set(0,j,re,"YZX")}a.drivetrain.value.set(E.time||0,L.speed,L.lateral,L.rpm);let R=L.dent;a.dentL.value.set(R[0],R[2],R[4]),a.dentR.value.set(R[1],R[3],R[5]),a.run.value.set(E.light?1:0,L.brake,L.gear<0?1:0,L.running?1:0),a.signals.value.set(E.blink&&(E.turn<0||E.turn===2)?1:0,E.blink&&(E.turn>0||E.turn===2)?1:0,0,0),a.beamPower.value.set(E.light?L.leftLight:0,E.light?L.rightLight:0,E.light===2?1:0),a.pane.value=E.window||0,a.country.value=Math.min(1,Math.max(0,(Math.hypot(L.x,L.z)-124)/62))}return{root:t,update:w,uniforms:a,wheels:g,brakes:v,ready:Promise.all(s)}}function Iv(i,e){let t=[];for(let u of[-1,1])t.push([u*.582,.597,-2.041,0],[u*.407,.597,-2.077,1],[u*.699,.597,-2.012,2]),t.push([u*.67,.728,2.413,3],[u*.696,.843,2.399,4],[u*.411,.774,2.422,5]);t.push([0,1.04,1.65,6]);for(let u=0;u<32;u++)t.push([u%2?-.546:-.628,.31,2.435,7+u]);let n=new Ct,r=[],s=[],o=[];for(let[u,h,f,p]of t)for(let[g,v]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])r.push(u,h,f),o.push(g,v),s.push(p);n.setAttribute("position",new Lt(r,3)),n.setAttribute("uv",new Lt(o,2)),n.setAttribute("variant",new Lt(s,1));let a=new bt({transparent:!0,blending:Rr,depthWrite:!1,uniforms:e,vertexShader:`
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
  }`}),c=new bt({vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,uniforms:e,transparent:!0,depthWrite:!1});n.addGroup(0,78,0),n.addGroup(78,192,1);let l=new ht(n,[a,c]);l.frustumCulled=!1,l.renderOrder=2,l.layers.enable(2),i.add(l)}function Ku(){let i=Array.from({length:8},()=>({x:0,v:0})),e={side:0,lift:0,surge:0,nod:0,bank:0,look:0,focus:0,breath:0},t=(o,a=-1,c=1)=>Math.min(c,Math.max(a,o));function n(){for(let o of i)o.x=o.v=0;for(let o of Object.keys(e))e[o]=0}function r(o,a,c,l,u){let h=i[o];return h.v+=((a-h.x)*c*c-2*l*c*h.v)*u,h.x+=h.v*u,h.x}function s(o,a,c){let l=Math.hypot(a.speed,a.lateral),u=t((l-.25)/5,0,1),h=t(a.speed*.28,0,1),f=t(a.ax*.154),p=t(a.az*.146),g=t(a.yawRate*1.61),v=t(a.drift,-.89,.89)*h,m=Math.tanh(a.steer*6.25)*h,d=(f*.87+g*.41)*u,_=Math.tanh(d*1.17);e.side=r(0,-.062*_+.012*m,10.5,.76,o),e.surge=r(1,.069*p-.009*_*_,11.7,.77,o),e.lift=r(2,-.012*_*_-.008*p*p-a.heave*.535,13,.73,o),e.nod=r(3,-.054*p-.37*a.pitch-.008*Math.abs(d),11.2,.79,o),e.bank=r(4,_,10.8,.716,o);let w=t((.174*a.yawRate+.036*m)*h+.745*v,-.572,.572);e.look=r(5,w,12.8,.865,o),e.focus=r(6,t((l-3.4)/22,0,1)*4.64+Math.min(1.36,Math.abs(v)*2.4),6.4,.91,o);let x=c.time,L=a.running?23e-5*Math.sin(x*75):0;e.breath=L+.00143*Math.sin(x*1.43)+42e-5*Math.sin(x*2.87)}return{pose:e,tick:s,reset:n}}function Zu(i){let e=new zr,t=new Fn,n={value:0},r={value:new nt},s={value:1},o=17014,a=()=>(o=Math.imul(o,1664525)+1013904223>>>0)>>>24,c=new Uint8Array(256*256*2);for(let g=0;g<c.length;g++)c[g]=a();let l=new kn(c,256,256,Hr);l.minFilter=l.magFilter=gn,l.wrapS=l.wrapT=Yt,l.needsUpdate=!0;let u=new bt({uniforms:{noise:{value:l},strength:n,offset:r,scale:s},transparent:!0,depthWrite:!1,depthTest:!1,blending:ic,blendEquation:hi,blendSrc:Oa,blendDst:us,blendSrcAlpha:rc,blendDstAlpha:Oa,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
    }`}),h=new Ct;h.setAttribute("position",new Lt([-1,-1,0,3,-1,0,-1,3,0],3));let f=new ht(h,u);f.frustumCulled=!1,t.add(f);let p=-1;return(g,v)=>{if(v<=0)return;let m=Math.floor(g.time*24);m!==p&&(r.value.set(a(),a()),p=m),s.value=Math.min(1.25,1e3/i.domElement.height),n.value=v*(g.day?.32:1),i.render(t,e)}}function $u(i){let e=[1152,1600,2240],t=[2240,1888,1584,1360,1200],n=2240,r=2240,s=0,o=!1,a=2,c=[],l=0,u=0,h=0;function f(){let v=Math.min(n,r);v!==s&&(s=v,i(s))}function p(v,m){let d=!!m.adaptive&&m.quality!==0,_=Math.min(v,e[m.quality]);(r!==_||o!==d||a!==m.quality)&&(r=_,o=d,a=m.quality,n=2240,h=.5,u=0,c=[],l=0),s=0,f()}function g(v){if(!o||!(v>0))return;if(h>0){h-=v;return}if(l+=v,c.push(Math.min(.15,v)),l<.84||c.length<9)return;c.sort((w,x)=>w-x);let m=c[Math.floor(.5*c.length)],d=c[Math.floor(.75*c.length)],_=l;if(l=0,c.length=0,m>.0368||m>.031&&d>.045){let w=s*(m>.062?.69:m>.048?.82:.94),x=t.find(L=>L<w)??1200;x<s&&(n=x,h=.48,f()),u=0}else d<.025&&s<r?(u+=_,u>3.7&&(n=t.filter(w=>w>s*1.055).at(-1)??2240,h=.57,u=0,f())):u=0}return{configure:p,count:g,value:()=>s}}function Ju(i){let e=new nt,t=new Fn,n=new ht(new _n(2,2)),r=new Fi(-1,1,1,-1,0,1);n.frustumCulled=!1,t.add(n);let s=new Zt(2,2,{samples:2,depthBuffer:!0,depthTexture:new Kn(2,2)}),o=new Zt(2,2,{depthBuffer:!1}),a=o.clone(),c=new Fn,l=null;function u(x,L){x.updateMatrixWorld(!0),l=L;let E=[],C=[];if(x.traverse(P=>{if(!P.isMesh||!P.visible||P.parent.name!=="shell"||!/^shell • (matte|dark|plastic|carpet|wood|card|case|metal|black|leather|seat)$/.test(P.name))return;let F=P.material,N=P.geometry;if(F.transparent||F.alphaTest||F.side===Qt||!N.index)return;let V=N.attributes.position,ie=new $,R=E.length/3;for(let A=0;A<V.count;A++)ie.fromBufferAttribute(V,A).applyMatrix4(P.matrixWorld),E.push(ie.x,ie.y,ie.z);for(let A of N.index.array)C.push(R+A)}),!C.length)return;let z=new Ct;z.setAttribute("position",new Lt(E,3)),z.setIndex(C);let T=new bt({colorWrite:!1,depthTest:!0,depthWrite:!0,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"void main(){gl_FragDepth=0.;gl_FragColor=vec4(0.);}"}),S=new ht(z,T);S.frustumCulled=!1,c.add(S)}let h=new Mt,f=new Mt,p=!1,g={dayMode:{value:0},previous:{value:new Mt},shutter:{value:0},plate:{value:s.texture},depthMap:{value:s.depthTexture},glow:{value:o.texture},pixel:{value:new nt(1,1)},dir:{value:new nt},t:{value:0},pass:{value:0}};function v(x){return new bt({depthWrite:!1,depthTest:!1,uniforms:g,vertexShader:"varying vec2 tc;void main(){gl_Position=vec4(position.xy,0.,1.);tc=uv;}",fragmentShader:`
  uniform sampler2D plate,depthMap,glow;uniform vec2 pixel,dir;
  uniform float t,pass,shutter,dayMode;uniform mat4 previous;
  varying vec2 tc;
  `+x})}let m=v(`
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
 }`);function _(x,L){i.setRenderTarget(L),i.clear(),n.material=x,i.render(t,r)}return Object.assign((x,L,E,C=0,z=0,T=E.exterior)=>{if(i.getDrawingBufferSize(e),E.quality===0){p=!1,i.setRenderTarget(null),i.clear(),i.render(x,L);return}let S=e.x,P=e.y;(s.width!==S||s.height!==P)&&(s.setSize(S,P),o.setSize(Math.ceil(S/4),Math.ceil(P/4)),a.setSize(o.width,o.height),g.pixel.value.set(1/S,1/P)),i.setRenderTarget(s),i.clear(),l&&!T&&i.render(c,l),i.render(x,L),f.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),g.shutter.value=p&&C>0&&C<.15&&!E.paused?Math.min(.68,z*.011/C):0,g.shutter.value>0&&g.previous.value.copy(f).invert().premultiply(h),h.copy(f),p=!0,g.dayMode.value=E.day?1:0,g.t.value=E.time,g.plate.value=s.texture,g.pass.value=0,g.dir.value.set(2.8/P,0),_(m,a),g.plate.value=a.texture,g.pass.value=1,g.dir.value.set(0,3.45/P),_(m,o),g.plate.value=s.texture,_(d,null)},{cover:u,depthOnly:c,plate:{value:s.texture},bloom:{value:o.texture},px:g.pixel})}function ju(i,e){let t=document.createElement("canvas");t.width=1024,t.height=512;let n=t.getContext("2d");n.fillStyle="#101218",n.fillRect(0,0,1024,512);function r(c,l,u,h,f,p=15){n.fillStyle=f,n.shadowColor=f,n.shadowBlur=p,n.fillRect(c,l,u,h)}r(-20,159,198,123,"#253242"),r(245,192,162,96,"#273346"),r(452,192,130,91,"#1e2736"),r(658,159,209,123,"#2b3946"),r(892,159,172,123,"#293544"),r(616,248,239,22,"#536372",23),r(259,242,125,20,"#626267",27);for(let c of[2,299,542,731,894,961])r(c,203,41,3,c===299?"#99b6cd":"#dab284",45),r(c+13,206,5,72,"#79624765",28);r(346,302,70,2,"#d15216",17),r(648,292,162,3,"#f07323",18),n.shadowBlur=0,n.fillStyle="#11141a";for(let c of[84,288,473,802])n.save(),n.translate(c,180),n.rotate(.3),n.fillRect(0,-20,24,130),n.restore();let s=new an(t);s.mapping=fs,s.colorSpace=rn;let o=new Fr(i),a=o.fromEquirectangular(s);return e.environment=a.texture,o.dispose(),s.dispose(),c=>{e.environmentIntensity=(c.day?6.85:1.04+(c.lamp||0)*1.82+(c.traffic||0)*.34)*(c.brightness??1)**1.8,e.environmentRotation.y=.39*Math.sin((c.lampZ||0)*.15)}}var Qu=globalThis.__data.parts,ef=globalThis.__data.payload;var Za={};function jn(i){if(!Za[i])throw Error("\u041C\u043E\u0434\u0435\u043B\u044C "+i);return Za[i]}async function tf(){let i=atob(ef),e=new Uint8Array(i.length);for(let n=0;n<i.length;n++)e[n]=i.charCodeAt(n);let t=Jn(e).slice().buffer;for(let[n,[r,s,o]]of Object.entries(Qu)){let a=Za[n]=new Ct;n.endsWith("L1")&&(Za[n.replace("L1","L0")]??=a);let c=new Float32Array(t,r,s*5),l=new Int16Array(t,r,s*10),u=new Float32Array(s*3),h=new Float32Array(s*3),f=new Float32Array(s*2),p=new Uint8Array(s),g=new Float32Array(s*3),v=[5718325,2176041,3756355,16316401,11115400,4667699,12241114,7895414,14934743,789776,16011563,2110537,1853306,2171945,4999752,4478311].map(m=>new ot(m));for(let m=0;m<s;m++){let d=l[m*10+9];d>=32&&(f[m*2]=(d-32)%101/100,f[m*2+1]=Math.floor((d-32)/101)/100,d=16),p[m]=d;for(let _=0;_<3;_++)u[m*3+_]=c[m*5+_],h[m*3+_]=l[m*10+_+6]/32767;(v[d]||v[3]).toArray(g,m*3)}a.setAttribute("position",new ut(u,3)),a.setAttribute("normal",new ut(h,3)),a.setAttribute("uv",new ut(f,2)),a.setAttribute("bark",new ut(p,1)),a.setAttribute("color",new ut(g,3)),a.setIndex(new ut(new Uint32Array(t,r+s*20,o),1)),a.computeBoundingSphere()}}function nf(i,e,t){let n=[],r=new en,s=new $,o=new $;for(let p=0;p<7;p++)for(let g=0;g<3;g++){let v=new kr(jn((p<3?"Spruce"+p:p<5?"Birch"+(p-3):"Thicket"+(p-5))+"L"+g),t,[190,740,3600][g]);v.frustumCulled=!1,v.instanceMatrix.setUsage(Tn),v.count=0,v.userData.trees=!0,n.push(v),i.add(v)}let a=e.map(({x:p,z:g,h:v,evergreen:m,shrub:d,variant:_},w)=>{let x=m?w%3:3+w%2,L=v/(m?12:10);return d&&(x=5+_,L=v),r.position.set(p,d?.17:-.24,g),r.scale.set(L,L,L),r.rotation.set(.016*Math.sin(p*5.7),p*12.86,.013*Math.sin(g*12.2)),r.updateMatrix(),{m:r.matrix.clone(),x:p,z:g,t:x*3}}),c=[],l=118;function u(p,g=118){l=g+4,c=a.filter(v=>(v.x-p.x)**2+(v.z-p.z)**2<(l+13)**2)}function h(p,g,v){let m=n[p.t+g];m.count>=m.instanceMatrix.count||(m.setMatrixAt(m.count,p.m),m.instanceMatrix.array[16*m.count+3]=v,m.count++)}function f(p,g,v,m){p.getWorldDirection(s);let d=p.matrixWorld.elements[12],_=p.matrixWorld.elements[14],w=Math.cos(Math.min(3.12,Math.atan(Math.tan(Math.abs(p.fov)*Math.PI/360)*p.aspect)+.19+Math.abs(Math.asin(Math.max(-1,Math.min(1,s.y))))));m&&(d=m.x,_=m.z,w=-2);let x=m?85:g?Math.min(l,135):l;for(let L of n)L.count=0;for(let L of c){let E=L.x-d,C=L.z-_,z=Math.hypot(E,C),T=L.t>=15;if(z>x||z>5&&E*s.x+C*s.z<w*z-6)continue;if(g){h(L,z<(m?36:20)?1:2,1);continue}let S=T?16:[14,21,26][v],P=T?49:[48,64,78][v],F=T?Math.min(x,108):x;if(z>=F)continue;if(z>F-23&&T){h(L,2,1-$n.smoothstep(z,F-23,F));continue}if(z<S){h(L,0,1);continue}if(z>=P+18){h(L,2,1);continue}if(z>=S+9&&z<P){h(L,1,1);continue}let N=z<P?0:1,V=N?P:S,ie=1-$n.smoothstep(z,V,V+(N?18:9));ie>0&&h(L,N,ie),ie<1&&h(L,N+1,ie===0?1:-ie)}for(let L of n)L.visible=L.count>0,L.visible&&(L.instanceMatrix.clearUpdateRanges(),L.instanceMatrix.addUpdateRange(0,16*L.count),L.instanceMatrix.needsUpdate=!0)}return{draw:f,gather:u}}var wt=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Ec=31794;function lt(){return Ec=Math.imul(Ec,1664525)+1013904223>>>0,Ec/4294967296}var Ps=640,rf=-60;function Xr(i,e=i){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function $a(i){let e=new an(i);return e.wrapS=e.wrapT=Yt,e}function sf(){let i=[];function e(v,m=11,d=!1,_="street"){let w=new Ra(v.map(([C,z])=>new $(C,0,z)),d);w.arcLengthDivisions=1200;let x=w.getLength();function L(C,z=0){let T=d?(C/x%1+1)%1:wt(C/x),S=w.getPointAt(T),P=w.getTangentAt(T);return{x:S.x-P.z*z,z:S.z+P.x*z,yaw:Math.atan2(P.x,-P.z)}}let E=Array.from({length:Math.ceil(x/2)+1},(C,z)=>L(z*2));return i.push({a:E,at:L,len:x,w:m,loop:d,kind:_}),i.at(-1)}let t=e([[0,105],[0,60],[0,-15],[0,-79],[-7,-135],[11,-204],[2,-263],[-60,-303],[-126,-287],[-172,-229],[-222,-206],[-259,-145],[-236,-81],[-173,-47],[-154,16],[-202,98],[-190,155],[-133,194],[-61,188],[-11,157],[0,132]],11.8,!0,"forest"),n=e([[0,48],[0,1],[0,-46],[17,-91],[76,-102],[144,-85],[177,-40],[179,42],[160,110],[95,139],[31,141],[0,128],[0,97]],13.5,!0);e([[-112,50],[-58,50],[0,50],[69,50],[114,43],[180,25]],11),e([[-112,50],[-137,16],[-137,-28],[-109,-77],[-60,-87],[0,-79],[46,-60],[77,-18],[80,50],[91,139]],11),e([[-66,50],[-69,8],[-64,-55],[-56,-86]],8),e([[-80,50],[-84,88],[-70,128],[-25,143],[-2,134]],9),e([[80,0],[131,-10],[178,-16]],9),e([[0,1],[37,1],[80,0]],9),e([[80,87],[121,87],[163,96]],9);let r=globalThis.__compact?1536:3200,s=Xr(r),o=s.getContext("2d",{willReadFrequently:!0});o.fillStyle="rgb(0,255,0)",o.fillRect(0,0,r,r),o.setTransform(r/Ps,0,0,r/Ps,r/2,r*(.5-rf/Ps)),o.lineJoin=o.lineCap="round";function a(v,m,d,_=0,w=0){o.beginPath();for(let{x,z:L,yaw:E}of v){let C=_+(w?(lt()-.5)*w:0);o.lineTo(x+C*Math.cos(E),L+C*Math.sin(E))}o.strokeStyle=d,o.lineWidth=m,o.stroke()}for(let[v,m]of[[6,15],[3.2,34],[1.3,48],[0,105]]){for(let{a:d,w:_}of i)a(d,_+v,"rgb("+m+",255,0)",0,v?.55:.28);o.fillStyle="rgb("+m+",255,0)",o.fillRect(22-v/2,12-v/2,45+v,43+v)}for(let[v,m,d,_]of[[[[0,35],[0,-26]],0,12,239],[[[91,47],[122,40],[135,36]],0,9,230],[[[-67,11],[-65,-30]],0,6,176]])a(v.map(([w,x])=>({x:w,z:x,yaw:0})),d,"rgb("+_+",255,0)",0,.65);for(let v of[t,n]){let m=v.a.filter(({x:d,z:_})=>v===t?_<-237&&d<0&&d>-150:_>27&&_<105&&d>152);a(m,v.w-.7,"rgb(173,255,0)",0,.42)}let c=o.getImageData(0,0,r,r).data;for(let{a:v,w:m}of i)for(let d of[-1,1])for(let _ of[-1,1]){let w=d*m*.185+_*.756;for(let x=0;x<4;x++)a(v,[.87,.46,.29,.16][x],"rgba(115,255,240,.19)",w,[.46,.21,.06,.04][x])}function l(v,m){let d=Math.floor((.5+v/Ps)*r),_=Math.floor((.5+(m-rf)/Ps)*r);return d<0||d>=r||_<0||_>=r?0:c[(d+_*r)*4]}let u=[];function h(v,m,d,_,w){u.push({x:v,z:m,axisX:d,axisZ:_,half:w}),o.save(),o.translate(v,m),o.rotate(Math.atan2(-d,_)),o.globalCompositeOperation="lighten";let x=Math.sin(47*v+23*m)*.26;function L(E,C,z,T,S){for(let[P,F]of[[.88,36],[.47,58],[.22,87],[0,102]])o.lineWidth=S+P,o.strokeStyle="rgb("+F+",0,"+Math.floor(F*.86)+")",o.beginPath(),o.moveTo(E,C),o.quadraticCurveTo(.5*(E+z)+x,.5*(C+T)+x*.56,z,T),o.stroke()}L(-w,.04,w,.04,1.85),L(0,-.8,2.26*x,4.18,1.64),o.restore()}function f(v,m){let d=l(v,m);if(d<77&&v>-166&&v<252&&m>-159)for(let _ of u){let w=v-_.x,x=m-_.z;if(w*w+x*x>64)continue;let L=w*_.axisZ-x*_.axisX,E=w*_.axisX+x*_.axisZ;if(Math.abs(L)<.87&&E<4.4&&E>-.85||Math.abs(E)<.92&&Math.abs(L)<_.half)return"packed"}return d<18?"loose":d<77?"slush":d>123?Math.abs(v)<8&&m<44&&m>-34||v>80&&v<144&&m>26&&m<56?d>164?"wet":"packed":"ice":"packed"}function p(v,m,d,_=d,w=.7,x=0){o.save(),o.translate(v,m),o.rotate(x),o.scale(d,_);let L=o.createRadialGradient(0,0,0,0,0,1);L.addColorStop(0,"rgba(255,0,255,"+w+")"),L.addColorStop(.45,"rgba(255,0,255,"+w*.75+")"),L.addColorStop(1,"rgba(255,0,255,0)"),o.globalCompositeOperation="multiply",o.fillStyle=L,o.fillRect(-1,-1,2,2),o.restore()}let g=$a(s);return g.flipY=!1,g.anisotropy=4,{paths:i,ring:n,bypass:t,read:l,surface:f,ao:p,map:g,clearWalk:h}}function af(i){let e=[],t=[0,0,0,0,0,0];for(let r=0;r<6;r+=2){let s=r===0,o=r===2,a=jn("Panel"+r/2).clone(),c=new Da({color:2898244,specular:10464173,shininess:34,side:Vt,vertexColors:!0,emissive:395789}),l=a.attributes.position,u=l.array.slice(),h=new ut(new Float32Array(l.count*3),3);a.setAttribute("color",h);let f=new ht(a,c);f.frustumCulled=!1,i.add(f),e.push((p,g,v)=>{if(c.color.set(v?.enamel||"#596373").multiplyScalar(.64),s&&c.color.lerp(new ot(13096416),.48*(v?.powder||0)),!(!g&&t[r]===p.dent[r]&&t[r+1]===p.dent[r+1])){t[r]=p.dent[r],t[r+1]=p.dent[r+1];for(let m=0;m<l.count;m++){let d=u[3*m]-.335,_=o?(1.82-u[3*m+2])/3.7:s?(-u[3*m+2]-1.014)/1.38:(u[3*m+2]-1.555)/1.38,w=0,x=1,L=0;if(o){let E=d<0?t[2]:t[3],C=Math.exp(-((_-.53)**2)*34);l.setXYZ(m,.335+d*(1-E*C*.24),-.91+Math.abs(d)*.19+.036*C*E,1.82-_*3.7)}else{for(let E of[-1,1]){let C=t[r+(E===1?1:0)],z=d-E*.608,T=Math.exp(-z*z*8.4),S=Math.exp(-((_-.75-.23*z)**2)*26);w+=C*(.364*T+.065)*_*_*_;let P=1-Math.abs(Math.sin(44*_-15*z+Math.cos(d*17)*.65));L+=C*(T+.21)*S*(.218+.046*P-.043*Math.sin(z*12)),C>.01&&Math.abs(_-.845+.058*Math.cos(d*8))<.012&&T>.7&&(x=4.1)}l.setXYZ(m,u[3*m],u[3*m+1]+L,u[3*m+2]+(s?w:-w))}h.setXYZ(m,x,x,x)}l.needsUpdate=h.needsUpdate=!0,a.computeVertexNormals()}})}let n=!0;return(r,s)=>{for(let o of e)o(r,n,s);n=!1}}function of(i,e){let n=new Vr,r=new Zn(new Float32Array(896),4).setUsage(Tn),s=new Zn(new Float32Array(896),4).setUsage(Tn);n.setAttribute("position",new Lt([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),n.setIndex([0,1,2,1,3,2]),n.setAttribute("centerSize",r),n.setAttribute("phase",s),n.instanceCount=0;let o=new bt({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:`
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
   }`}),a=new ht(n,o);a.name="\u0421\u043D\u0435\u0436\u043D\u0430\u044F \u0432\u0437\u0432\u0435\u0441\u044C",a.frustumCulled=!1,a.renderOrder=3.7,i.add(a);let c=Array.from({length:224},()=>({})),l=[0,0,0,0],u=0,h=75441,f=()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296;function p(g,v,m,d){d&&(u=0,l.fill(0));let _=Math.sin(v.yaw),w=Math.cos(v.yaw),x=Math.hypot(v.speed,v.lateral);for(let L=0;L<4;L++){let E=v.wheels[L],C=E.side>0?1:-1,z=L>=2,T=E.surface;if(T==="wet"||T==="ice"||E.spray<.005)continue;let S=T==="loose"||T==="slush",P=v.lateral+E.fwd*v.yawRate,F=E.spin*.317-v.speed,N=wt(Math.abs(P)*.158+E.slip*.36),V=wt((Math.abs(F)*.092+N*.81)*(z?1:.57)),ie=wt((x-.92)/9.65+.32*V),R=wt(E.spray*1.05+.15*(1-E.rut));if(ie<.025)continue;let A=wt((.18+R*.34+V*.61+.16*N+(S?.18:0))*(z?1.14:.77)),D=m.quality===0?.55:1;l[L]+=g*ie*(z?22:11)*(1+.51*A)*D;let y=Math.floor(l[L]);l[L]-=y;for(let j=0;j<y&&u<224;j++){let re=c[u++],Z=g*(j+f())/y,Q=f(),Y=f(),k=-Math.sign(v.speed)*(.77+1.46*f())-.181*wt(F,-18,18)+.058*v.speed,q=C*(.61+1.54*f()+A*.44)+.75*P;re.vx=w*q+_*k,re.vz=_*q-w*k,re.x=E.x-(w*P+_*v.speed)*Z+C*.095*w,re.z=E.z-(_*P-w*v.speed)*Z+C*.095*_,re.y=.057+f()*.105,re.vy=(.72+1.78*Y+2.27*V)*(z?1:.82),re.time=0,re.life=(.89+f()*.61+.79*A)*(z?1:.82),re.radius=.124+.16*Q,re.alpha=ie*(.167+.305*A)*(.89+.39*f())*(z?1:.81)/Math.sqrt(D),re.angle=f(),re.power=A}}for(let L=0;L<u;){let E=c[L];E.time+=g;let C=E.time/E.life;if(C>=1){c[L]=c[--u],c[u]=E;continue}let z=Math.exp(-2.61*g);E.vx*=z,E.vz*=z,E.x+=g*(E.vx+.42*C),E.z+=g*E.vz,E.vy=E.vy*z-.74*g,E.y+=E.vy*g;let T=E.radius+(.87+.79*E.power)*(1-Math.exp(-1.41*E.time));r.setXYZW(L,E.x,E.y,E.z,T),s.setXYZW(L,C,E.alpha*(1-C)**1.58*wt(.23+E.time*13),E.angle,E.power),L++}n.instanceCount=u,a.visible=u>0,u&&(r.needsUpdate=!0,s.needsUpdate=!0)}return p}function lf(i,e){let t=of(i,e),n=2070,r=new Ct,s=new Float32Array(n*3),o=new Float32Array(n*4),a=new ut(s,3).setUsage(Tn),c=new ut(o,4).setUsage(Tn);r.setAttribute("position",a),r.setAttribute("particle",c);let l=new bt({uniforms:e,depthWrite:!1,transparent:!0,vertexShader:`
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
 `}),u=new Or(r,l);u.name="\u0412\u044B\u0431\u0440\u043E\u0441 \u0438\u0437-\u043F\u043E\u0434 \u043A\u043E\u043B\u0451\u0441",i.add(u),u.frustumCulled=!1,u.renderOrder=4;let h=new nt;u.onBeforeRender=w=>{let x=w.getRenderTarget();e.pixels.value=x?x.height:w.getDrawingBufferSize(h).y};let f=Array.from({length:n},()=>({})),p=[0,0,0,0],g,v,m=0,d=202702,_=()=>(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296;return(w,x,L)=>{let E=Math.hypot(g-x.x,v-x.z)>Math.max(4.7,w*Math.hypot(x.speed,x.lateral)*1.42);t(w,x,L,E),E&&(m=0),g=x.x,v=x.z;let C=Math.cos(x.yaw),z=Math.sin(x.yaw),T=Math.hypot(x.speed,x.lateral),S=wt((T-1.65)/13);if(S>.001)for(let P=0;P<4;P++){let F=x.wheels[P],N=P%2?1:-1,V=F.plume||0,ie=wt(F.spray+V),R=wt(F.slip+Math.abs(x.drift)*.83);if(F.surface==="wet"||F.surface==="ice"||ie<.018)continue;let A=F.surface==="slush"||F.surface==="loose",D=wt((.25+.72*ie+.5*R)*(P>=2?1.12:.69));p[P]+=w*S*D*(296+R*485+V*860)*(L.quality===0?.38:1);let y=Math.floor(p[P]);p[P]-=y;for(let j=0;j<y&&m<n;j++){let re=f[m++],Z=_()<.067,Q=F.spin*.318,Y=_()-.5,k=-Math.sign(x.speed)*(_()*2.81+.64)+x.speed*(Z?.07:.21)-.39*wt(Q-x.speed,-21,21),q=N*(.52+1.5*_()+.79*D)+.62*(x.lateral+x.yawRate*F.fwd)+.74*Y,B=_()*w;re.x=F.x+(_()-.5)*.215-(z*x.speed+C*x.lateral)*B,re.z=F.z+(_()-.5)*.215+(C*x.speed-z*x.lateral)*B;let U=V>.04&&_()<.74;if(U){let G=P<2?.74:-.78;re.x+=C*N*.17+z*G,re.z+=z*N*.17-C*G,q+=N*V*(1.6+3*_()),k+=x.speed*.22}re.y=(U?.31+V*.22:A?.14:.057)+_()*.043,re.vx=C*q+z*k,re.vz=z*q-C*k,re.vy=(Z?.56+_()*.91:.46+_()*2.73)*(.62+D*.71+R*.79),re.age=0,re.duration=Z?.58+_()*.83:.42+_()*.46,re.radius=(Z?.22+.34*_():.005+_()**2*.058)*(U?1+V*.93:1),re.alpha=Z?.17+.27*D:.48+.44*_(),re.flake=+Z,re.random=_(),re.stuck=!1}}for(let P=0;P<m;){let F=f[P];if(F.age+=w,F.age>=F.duration||F.y<-.015||F.stuck){f[P]=f[--m],f[m]=F;continue}let N=F.flake,V=1-F.age/F.duration,ie=1/(1+w*(N?2.86:.86));F.vx*=ie,F.vz*=ie,F.x+=w*(F.vx+(N?.47:0)),F.z+=w*F.vz,F.vy=(F.vy-(N?.58:9.81)*w)*ie,F.y+=F.vy*w,F.y<.013&&F.vy<0&&(F.age<.45&&!N&&F.vy<-1.1?(F.vy*=-.24,F.y=.014,F.vx*=.51,F.vz*=.51):F.stuck=!0),a.setXYZ(P,F.x,F.y,F.z),c.setXYZW(P,F.radius+(N?1.94*F.age:0),F.alpha*V*(N?V:1),N,F.random),P++}r.setDrawRange(0,m),u.visible=m>0,m&&(a.clearUpdateRanges(),a.addUpdateRange(0,m*3),a.needsUpdate=!0,c.clearUpdateRanges(),c.addUpdateRange(0,m*4),c.needsUpdate=!0)}}var ki=768,Ds=3,Rc=2,Cc=Ds*Rc;function cf(i,e,t,n,r,s){let o=new Bt(146,1,.22,22);o.rotation.set(-Math.PI/2,0,0);let a=new Kn(ki*Ds,ki*Rc,mi);a.compareFunction=Ha,a.minFilter=a.magFilter=qt;let c=new Zt(ki*Ds,ki*Rc,{depthTexture:a});c.scissorTest=!0,e.lampDepth={value:a};let l=Array.from({length:12},()=>new $);e.lampTile={value:l};let u=Array.from({length:Cc},(m,d)=>({i:d,x:d%Ds,y:d/Ds|0,source:null,stamp:0})),h=[];function f(m,d,_,w){d.source=_,d.stamp=w,o.position.set(_.x,_.y,_.z),o.updateMatrixWorld(),c.viewport.set(d.x*ki,d.y*ki,ki,ki),c.scissor.copy(c.viewport),m.setRenderTarget(c),m.clear(),o.layers.set(1),i.overrideMaterial=r,m.render(i,o),n.draw(o,!0,0),o.layers.set(3),i.overrideMaterial=s,m.render(i,o),i.overrideMaterial=null,m.setRenderTarget(null)}let p=Gu(i,e,n,r,s,c),g=!1,v=!1;return(m,d,_)=>{if(e.sunMap.value=Number(d.day),d.day){p(m,d,!v),v=!0;return}if(v){for(let C of u)C.source=null;v=g=!1}let w=d.quality===2?6:d.quality===1?4:0;for(let C of l)C.set(0,0,0);if(!w&&g)return;let x=t.lamps;h.length=0;for(let C of t.traffic)if(!(!C.route&&!C.free)&&(C.mesh.visible&&(h.push(C.mesh),C.mesh.visible=!1),C.free&&!C.route&&!C.invalidated)){for(let z of u)z.source&&(z.source.x-C.x)**2+(z.source.z-C.z)**2<576&&(z.source=null);C.invalidated=!0}let L=x.slice(0,12).filter(C=>C.d<(C.y<4?361:2025)).sort((C,z)=>{let T=S=>(S.d+1)/Math.abs(S.k)**1.48;return T(C)-T(z)}).slice(0,w),E=g?1:Cc;for(let C of L){if(!E||u.some(T=>T.source===C))continue;let z=u.find(T=>!T.source);z||(z=u.filter(T=>!L.includes(T.source)).sort((T,S)=>T.stamp-S.stamp)[0]),z&&(f(m,z,C,d.time),E--)}!g&&E===Cc&&(m.setRenderTarget(c),m.clear(),m.setRenderTarget(null));for(let C of u){let z=C.source,T=x.indexOf(z);if(!z||T<0||T>11)continue;let S=Math.min(1,Math.max(0,((z.y<4?19:45)-Math.sqrt(z.d))/6));g&&_>5&&C.stamp>.25&&(S*=Math.min(1,(d.time-C.stamp)*6+Math.abs(z.d<100?.25:0))),l[T].set(C.x,C.y,S)}for(let C of h)C.visible=!0;g=!0}}var hf=`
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
 }`;var Yr=32,_i=128,Ls=16,Ja=_i*Ls,uf=_i*_i*4,Kr=(i,e)=>i+e*2048,ff={packed:.069,loose:.166,slush:.114,wet:0,ice:0},Wn=i=>i<=0?0:i>=1?1:i*i*(3-2*i);function df(i,e,t){let n=new Uint8Array(2048);function r(k,q){let B=new kn(q,k,k,Hr);return B.wrapS=B.wrapT=Yt,B.magFilter=B.minFilter=qt,B.needsUpdate=!0,B}let s=r(512,new Uint8Array(512*512*2)),o=r(32,n);e.bankField={value:s};let a=new Map,c=new Array(Ls*Ls).fill(null),l=new kn(new Uint8Array(Ja*Ja*4),Ja,Ja);l.wrapS=l.wrapT=Yt,l.magFilter=l.minFilter=qt,l.generateMipmaps=!1,l.needsUpdate=!0,e.packedSnow={value:l};let u=new Uint8Array(uf),h=new kn(u,_i,_i),f=new nt,p=1/0,g=1/0,v=!0,m=[],d=[],_=[],w=0;function x(k,q){let B=Kr(k,q),U=a.get(B);if(!U){if(a.size>=1730){let G=a.keys().next().value;a.delete(G)}U={key:B,x:k,z:q,pixels:new Uint8Array(uf),dirty:!0},a.set(B,U),v=!0}return U.dirty||(a.delete(B),a.set(B,U),U.dirty=!0),U}function L(k,q,B=0){let U=Math.floor(k*.25),G=Math.floor(q*.25),ne=a.get(Kr(U,G));if(!ne)return 0;let ve=Math.floor(k*Yr)&127,te=Math.floor(q*Yr)&127;return ne.pixels[(te*_i+ve)*4+B]/255}function E(k,q){return L(k,q,1)*.08-L(k,q)*.19}function C(k,q,B,U,G,ne,ve,te,Me,O){let Ce=Math.min(1,te*6.88),ye=0,xe=k*Yr-.5,fe=q*Yr-.5,Te=Math.floor(xe),ue=Math.floor(fe),I=.112+.012*ne+.021*ve,b=1/0,X,K=G*255/.19;for(let le=ue-8;le<=ue+8;le++){let oe=(le-fe)/Yr;for(let Pe=Te-8;Pe<=Te+8;Pe++){let be=(Pe-xe)/Yr,Se=U*be-B*oe;if(Math.abs(Se)>.127)continue;let Xe=B*be+U*oe,Ae=Math.abs(Xe);if(Ae>I+.119)continue;let De=Kr(Pe>>7,le>>7);De!==b&&(b=De,X=x(Pe>>7,le>>7).pixels);let ke=((Pe&127)+_i*(le&127))*4,We=((Pe*1597334677^le*3812015801)>>>23)/512,Fe=(((Pe>>1)*374761393^(le>>1)*668265263)>>>23)/512,it=I+.017*(Fe-.47)+.008*We,$e=Wn((.123-Math.abs(Se))*14.87),at=$e*Wn((it-Ae)*26.4),ee=X[ke];if(at>.001){let pe=(Me+Se-.84*Ae+.022*Math.sign(Xe))*7.93,me=1-Wn((Math.abs(pe-Math.round(pe))-.061)/.205),Ne=(1-Wn(Math.abs(Ae-.052)*53))*.76,ze=Math.max(Ne*.91,me)*(.95-.82*ve),tt=at*(.88+.083*ne+.054*We)*(.98-.156*ze),mt=K*tt,Je=Math.max(ee,Math.max(mt*.34,ee+(mt-ee)*.609*Ce)),_e=Math.max(0,Math.round(Je)-ee);_e>0&&(X[ke]=Je+.5,X[ke+1]*=1-.95*at,X[ke+2]=wt(at*(.05+.94*ze)+.03*We)*255,X[ke+3]=Math.max(X[ke+3],Math.min(255,Math.round(251*Je/K))),ye+=_e)}let Re=Ae-it-.009-.047*We-.018*Fe;if(Math.abs(Re)<.106&&at<.5){let me=(1-Wn(Math.abs(Re)*10.43))*$e*(.21+.69*We+.22*Fe)*(.56+.42*ve+.26*ne),Ne=Math.min(250,G*(O?992:1430)*me);X[ke+1]=Math.max(X[ke+1],Ne*(1-Wn(ee/K*1.52)))}}}return ye/255}let z=NaN,T=NaN,S=0;function P(k,q,B=0){let U=a.get(Kr(Math.floor(k*.25),Math.floor(q*.25)));return U?.bank?U.bank[2*((Math.floor(k*8)&31)+32*(Math.floor(q*8)&31))+B]/255:0}function F(k,q){if(!t)return 0;let B=t.read(k,q);if(B>85)return 0;let U=Wn((88-B)/74);return B<77&&t.surface(k,q)==="packed"?0:U*(.84+.16*Math.cos(.89*k+1.23*q))}function N(k,q){return F(k,q)*(1-P(k,q))+.36*P(k,q,1)}function V(k,q){let B=Math.cos(k.yaw),U=Math.sin(k.yaw),G=k.speed>=0?1:-1,ne=k.lateral>0?1:-1,ve=Math.hypot(k.speed,k.lateral),te=0,Me=0,O=0;for(let[ue,I]of k.wheels.entries()){let b=F(I.x,I.z),X=I.fwd*G>0,K=I.side*ne>0,le=X?G*2.39:I.fwd,oe=K?ne*1.04:I.side,Pe=X?N(k.x+B*I.side+U*le,k.z+U*I.side-B*le):0,be=K?N(k.x+B*oe+U*I.fwd,k.z+U*oe-B*I.fwd):0,Se=Math.min(1,(Pe*Math.abs(k.speed)+be*Math.abs(k.lateral))/Math.max(.5,ve));I.bank+=(b*.24+Se*.76-I.bank)*Math.min(1,q*14),I.plume=Math.max(I.plume*Math.exp(-q*9),Se*Math.min(1,ve*.32)),Me+=I.bank*.25,O+=b*.25,te+=Se}k.bankDrag+=(Math.min(1,O*.21+Me*.28+te*.374)-k.bankDrag)*Math.min(1,q*10),k.bankLoad=O;let Ce=Math.hypot(k.x-z,k.z-T);if(!(Ce<1.6)){z=k.x,T=k.z,S=k.yaw;return}if(Ce+2*Math.abs(k.yaw-S)<.095||(z=k.x,T=k.z,S=k.yaw,O<.001&&te<.001))return;let ye=Math.ceil((1.45*Math.abs(B)+2.42*Math.abs(U))*8),xe=Math.ceil((1.45*Math.abs(U)+2.42*Math.abs(B))*8),fe=Math.floor(k.x*8),Te=Math.floor(k.z*8);for(let ue=Te-xe;ue<=Te+xe;ue++)for(let I=fe-ye;I<=fe+ye;I++){let b=(I+.5)*.125,X=(ue+.5)*.125,K=b-k.x,le=X-k.z,oe=Math.abs(B*K+U*le),Pe=Math.abs(U*K-B*le);if(oe>1.41||Pe>2.42)continue;let be=F(b,X);if(!be)continue;let Se=((I*374761393^ue*668265263)>>>23)/512,Xe=oe-.91+.057*(Se-.5),Ae=Math.max(Xe,Pe-2.19)+.2*Wn((oe-.65)*4)*Wn((Pe-1.89)*3),De=Wn((.149-Ae)*4.67),ke=(1-Wn(Math.abs(Ae-.222)*4.1))*be;if(De+ke<.003)continue;let We=x(I>>5,ue>>5),Fe=We.bank??=new Uint8Array(2048),it=((I&31)+(ue&31)*32)*2;Fe[it]=Math.max(Fe[it],Math.round(De*(241+Se*14))),Fe[it+1]=Math.max(Fe[it+1],ke*(86+149*Se)*Math.min(1,.15+.76*te))*(1-De)}}function ie(k,q){V(k,q);for(let B=0;B<4;B++){let U=k.wheels[B],G=m[B]??={x:U.x,z:U.z,dir:k.yaw,phase:0},ne=k.yaw+(B<2?k.steer:0),ve=U.x-G.x,te=U.z-G.z,Me=Math.sqrt(ve*ve+te*te),O=ff[U.surface]||0,Ce=Math.cos(ne),ye=Math.sin(ne),xe=Math.max(-.17,Math.min(.055,E(U.x,U.z))),fe=k.speed<-.08?-1:1,Te=L(U.x+fe*ye*.124,U.z-fe*Ce*.124,3);if(U.rut=(U.rut||0)+((O?Te:0)-(U.rut||0))*Math.min(1,q*26),U.bed=(U.bed||0)+((O?xe*.49+.121*F(U.x,U.z):0)-(U.bed||0))*Math.min(1,q*16),U.spray=(U.spray||0)*Math.exp(-q*11),!(Me<.019)){if(Me<1.8&&O){let ue=Math.ceil(Me/.044),I=Me/ue,b=(ve*ye-te*Ce)/ue,X=wt(U.load/3690,.37,1.91),K=wt(U.slip+Math.abs(k.drift)*.57+(U.locked?.5:0)),le=0;for(let oe=1;oe<=ue;oe++)G.phase+=b,le+=C(G.x+ve*oe/ue,G.z+te*oe/ue,Ce,ye,O,X,K,I,G.phase,U.surface==="slush");w+=le,U.spray=Math.min(1.6,U.spray+le*.018+.012*K)}G.x=U.x,G.z=U.z}}}let R=new WeakMap;function A(k,q,B){for(let U of q){if(!(U.route||U.free))continue;if((U.x-k.x)**2+(U.z-k.z)**2>2304){R.delete(U);continue}let ne=R.get(U);ne||R.set(U,ne=[]);let ve=Math.cos(U.yaw),te=Math.sin(U.yaw);for(let Me=0;Me<4;Me++){let O=Me%2?.756:-.756,Ce=Me<2?1.317:-1.343,ye=U.x+O*ve+Ce*te,xe=U.z+O*te-Ce*ve,fe=ne[Me]??={x:ye,z:xe,phase:0},Te=ye-fe.x,ue=xe-fe.z,I=Math.hypot(Te,ue);if(I<.032)continue;let b=B(ye,xe),X=ff[b]||0;if(X&&I<1.75){let K=Math.ceil(I/.062),le=I/K;for(let oe=1;oe<=K;oe++)fe.phase+=(Te*te-ue*ve)/K,w+=C(fe.x+Te*oe/K,fe.z+ue*oe/K,ve,te,X,.91,U.free?.49:0,le,fe.phase,b==="slush")}fe.x=ye,fe.z=xe}}}function D(k,q){let B=Math.round(q.x/4)-8,U=Math.round(q.z/4)-8;if(p!==B||g!==U||v){p=B,g=U,v=!1;for(let G=U;G<U+Ls;G++)for(let ne=B;ne<B+Ls;ne++){let ve=(ne&15)+16*(G&15),te=a.get(Kr(ne,G))||null;c[ve]!==te&&(te?(c[ve]=te,te.dirty=!0):c[ve]=!1)}}for(let G=0;G<c.length;G++){let ne=c[G];ne===null||ne&&!ne.dirty||(h.image.data=ne?ne.pixels:u,f.set((G&15)*_i,(G>>4)*_i),k.copyTextureToTexture(h,l,null,f),o.image.data=ne?.bank||n,f.set((G&15)*32,(G>>4)*32),k.copyTextureToTexture(o,s,null,f),ne?ne.dirty=!1:c[G]=null)}}let y=new Mt,j=new $;function re(k){for(let[q,B]of[["Road1",300],["Road0",90],["Drift0",600],["Drift1",240],["Drift2",96],["Horizon",680]]){let U=q==="Horizon"?new _n(20.1,20.1,17,17).rotateX(-Math.PI/2):jn(q),G=new kr(U,k,B);G.frustumCulled=!1,G.instanceMatrix.setUsage(Tn),G.count=0,i.add(G),d.push(G)}}let Z=140;function Q(k,q,B=118){Z=B+14;let U=Math.ceil((Z+16)/20);_.length=0;let G=Math.floor(k.x/20),ne=Math.floor(k.z/20);for(let ve=ne-U;ve<=ne+U;ve++)for(let te=G-U;te<=G+U;te++){if(te<-16||te>=16||ve<-19||ve>=13)continue;let Me=te*20+10,O=ve*20+10,Ce=Math.hypot(Me-k.x,O-k.z);if(!(Ce>Z+16)){if(Ce>115){_.push({x:Me,z:O,group:5,s:15});continue}if(Ce>41){_.push({x:Me,z:O,group:Ce<65?1:0,s:15});continue}for(let ye=ve*5;ye<ve*5+5;ye++)for(let xe=te*5;xe<te*5+5;xe++){let fe=xe*4+2,Te=ye*4+2,ue=Math.hypot(fe-k.x,Te-k.z),b=a.has(Kr(xe,ye))&&ue<30?ue<(q===2?13:8)&&q?4:3:2;_.push({x:fe,z:Te,group:b,s:3})}}}}function Y(k,q,B){k.getWorldDirection(j);let U=k.matrixWorld.elements[12],G=k.matrixWorld.elements[14],ne=Math.cos(Math.min(2.62,Math.atan(Math.tan(Math.abs(k.fov)*Math.PI/360)*k.aspect)+Math.abs(Math.asin(wt(j.y,-1,1)))+.08));for(let ve of d)ve.count=0;for(let ve=0;ve<_.length;ve++){let te=_[ve],Me=te.x-U,O=te.z-G,Ce=Math.sqrt(Me*Me+O*O);if(Ce>te.s*1.9&&Me*j.x+O*j.z<Ce*ne-te.s*1.54||Ce>(q?Math.min(138,Z):Z)+te.s)continue;let ye=d[te.group];ye.count<ye.instanceMatrix.count&&ye.setMatrixAt(ye.count++,y.makeTranslation(te.x,0,te.z))}for(let ve of d)ve.visible=ve.count>0,ve.visible&&(ve.instanceMatrix.clearUpdateRanges(),ve.instanceMatrix.addUpdateRange(0,16*ve.count),ve.instanceMatrix.needsUpdate=!0)}return{tick:ie,convoy:A,upload:D,terrain:re,gather:Q,draw:Y,height:E,depth:L,readBank:P,fresh:N,shoulder:F,stats:()=>[a.size,w,d.map(k=>k.count)]}}function pf(i,e,t,n,r){let s=[],o=[],a=new yn({vertexColors:!0,side:Vt,color:4409942});function c(u,h,f,p){let g=new ht(jn(u),a);return g.position.set(h,0,f),g.rotation.y=-p,g.userData.fixture=!0,i.add(g),o.push(g),g}function l(u,h,f,p,g){let v=Xr(512,234),m=v.getContext("2d");m.fillStyle="#184387",m.fillRect(0,0,512,234),m.lineWidth=7,m.strokeStyle="#dfebed",m.strokeRect(8,8,496,218),m.fillStyle="#f6f4ea",m.textAlign="left",m.textBaseline="middle";for(let[w,x]of[p,g].entries())m.font="bold 68px Arial",m.fillText(x[0],35,56+w*110),m.font="bold 49px Arial",m.fillText(x.slice(1),118,64+w*108,358);m.lineWidth=3,m.beginPath(),m.moveTo(15,116),m.lineTo(496,116),m.stroke();let d=new an(v);d.colorSpace=Xn,d.anisotropy=4;let _=new ht(new _n(3.15,1.44),new yn({map:d}));_.rotation.y=-f,_.position.set(u-Math.sin(f)*.159,2.69,h+Math.cos(f)*.159),i.add(_),c("Wayfinding",u,h,f),t(u,h,.091,"pole"),s.push(_)}l(7.85,61,0,"\u2191\u041E\u0411\u042A\u0415\u0417\u0414\u041D\u0410\u042F","\u2192\u041F\u0410\u0420\u041A\u041E\u0412\u041A\u0410"),l(7.64,-33,0,"\u2191\u041B\u0415\u0421","\u2192\u0421\u0415\u0412\u0415\u0420\u041D\u042B\u0419"),l(16.7,56,Math.PI/2,"\u2191\u0421\u0415\u0412\u0415\u0420\u041D\u042B\u0419","\u2190\u041F\u0410\u0420\u041A\u041E\u0412\u041A\u0410"),l(-17,155,1.08,"\u2191\u0416\u0418\u041B\u041E\u0419 \u0420\u0410\u0419\u041E\u041D","\u2190\u0413\u0410\u0420\u0410\u0416\u0418");for(let u=229;u<1206;u+=21)for(let h of[-1,1]){let{x:f,z:p,yaw:g}=n.bypass.at(u,6.36*h);n.read(f,p)>78||c("Marker",f,p,g)}return(u,h)=>{for(let f of o)f.visible=(f.position.x-u.x)**2+(f.position.z-u.z)**2<(h.day?160:99)**2;a.color.setScalar((h.day?.873:h.light?.34:.15)*(h.brightness??1));for(let f of s){let p=f.position.x-u.x,g=f.position.z-u.z,v=Math.hypot(p,g);f.visible=v<(h.day?160:88);let m=(p*Math.sin(u.yaw)-g*Math.cos(u.yaw))/v;f.material.color.setScalar((h.day?.89:.211+.633*(h.light?1:0)*$n.smoothstep(m,.74,.98))*(h.brightness??1)),f.material.transparent=!0,f.material.opacity=1-$n.smoothstep(v,h.day?102:57,h.day?160:88)}}}var mf=globalThis.__data.town;var gf=globalThis.__data.images;var vf=globalThis.__data.labels,xf=globalThis.__data.plates;var yf=globalThis.__data.skins,_f=globalThis.__data.rooms;var Mf=globalThis.__data.reflections;var nr=[...gf,vf,_f,xf,Mf].map(i=>{let e=new Image,t=new Ht(e);return t.wrapS=t.wrapT=Yt,t.anisotropy=4,e.onload=()=>{t.needsUpdate=!0},e.src=i,t});async function ja(){await Promise.all(nr.map(i=>i.image.decode()))}var bf=()=>({townRock:{value:nr[0]},townBump:{value:nr[1]},townLabels:{value:nr[2]},roomsMap:{value:nr[3]},plateMap:{value:nr[4]},probeMap:{value:nr[5]},probeActive:{value:1}}),wf=`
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
`,Sf=`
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
`;async function Pv(){let i=atob(mf),e=new Uint8Array(i.length);for(let o=0;o<e.length;o++)e[o]=i.charCodeAt(o);let t=Nu(e).slice().buffer,n={},r=new TextDecoder,s=0;for(;s<t.byteLength;){let o=r.decode(new Uint8Array(t,s,16)).split("\0")[0],[a,c]=new Uint32Array(t,s+16,2);s+=24;let l=new Float32Array(t,s,a*9);s+=l.byteLength;let u=new(a<65536?Uint16Array:Uint32Array)(t,s,c);if(s+=u.byteLength,o.startsWith("Auto")){let g=16*(1+Number(o.slice(4,6)));for(let v=8;v<l.length;v+=9)l[v]+=g}let h=new Int8Array(t,s,a*3);s+=h.byteLength,s=s+3&-4;let f=new Ct,p=new Ea(l,9);for(let[g,v,m]of[["position",3,0],["tint",3,3],["uv",2,6],["mode",1,8]])f.setAttribute(g,new Ca(p,v,m));f.setAttribute("normal",new ut(h,3,!0)),f.setIndex(new ut(u,1)),f.computeBoundingSphere(),f.computeBoundingBox(),f.name=o,n[o]=f,o.endsWith("Far")&&(n[o.slice(0,-3)]??=f),o.startsWith("FlatFar")&&(n[o.replace("Far","")]??=f)}return n}async function Tf(i,e,t,n){let[r]=await Promise.all([Pv(),ja()]),s=[],o=[];function a(){return new bt({uniforms:{...t.uniforms,lodCoverage:{value:1}},side:t.side,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})}function c(R,A,D,y){let{mesh:j,near:re,far:Z,wheels:Q}=R;if(!Z||Z===re){if(Q)for(let k of Q)k.visible=!1;return}let Y=1-$n.smoothstep(A,D,D+y);if(Y<=0||Y>=1){if(R.ghost&&(R.ghost.visible=!1),j.geometry=Y===1?re:Z,j.material=t,Q)for(let k of Q)k.visible=Y===1,k.material=t;return}if(R.ghost||(R.ghost=new ht(Z,a()),R.ghost.name=j.name+" \xB7 distance",R.ghost.layers.mask=j.layers.mask,R.blendMat=a(),j.add(R.ghost)),j.geometry=re,j.material=R.blendMat,R.blendMat.uniforms.lodCoverage.value=Y,R.ghost.visible=!0,R.ghost.material.uniforms.lodCoverage.value=-Y,Q)for(let k of Q)k.visible=!0,k.material=R.blendMat}function l(R,A,D,y=0,j=1,re=null){let Z=new ht(r[R],t);Z.scale.x=j,Z.position.set(A,0,D),Z.rotation.y=-y,Z.updateMatrix(),Z.matrixAutoUpdate=!1,Z.name=R,i.add(Z),s.push([R,A,D,y,j]);let Q=r[R].boundingSphere.radius;return o.push({mesh:Z,radius:Q,near:r[R],far:re&&r[re],x:A,z:D,lod:R.startsWith("Flat")?48:39}),Z}let u=new Map,h=[],f=[],p=[],g=(R,A,D=12)=>Math.floor(R/D)*1e4+Math.floor(A/D),v=(R,A)=>{let D=u.get(g(R,A))||[];for(let y of p)(y.x-R)**2+(y.z-A)**2<75&&(D=D.concat(y.parts));return D};function m(R,A,D,y="wall"){let j={x:R,z:A,r:D,kind:y};for(let re=-1;re<=1;re++)for(let Z=-1;Z<=1;Z++){let Q=g(R+re*12,A+Z*12);u.has(Q)||u.set(Q,[]),u.get(Q).push(j)}return j}function d(R,A,D,y=1,j=1){h.push({x:R,y:A,z:D,k:y,d:0}),n(R,A,D,y,j)}let _=[],w=[];function x(R,A,D,y=0){let j=Math.cos(y),re=Math.sin(y),Z=(B,U,G)=>[R+B*j-re*G,U,A+B*re+j*G],Q=D*.5,Y=~~(lt()*4),k=Math.round(D/12),q=D/k;for(let B=0;B<k;B++){let U=Y%2?k-B-1:B,[G,,ne]=Z(-Q+(B+.5)*q,0,0);l("Flat"+U,G,ne,y,q/12,"FlatFar"+U)}_.push([R,A,j,re,Q+1,7]);for(let B of[-1,1]){let[U,,G]=Z(Q*B,0,0);l("Gable",U,G,y);for(let ne=0;ne<k;ne++){let ve=B===1||ne<4&&lt()<.4,[te,Me,O]=Z(-Q+(ne+.5)*q,2.546,B*6.88);w.push({x:te,z:O,ax:-re*B,az:j*B}),e.clearWalk(te,O,-re*B,j*B,q*.5),ve?d(te,Me,O,.39,.23):h.push({x:te,y:Me,z:O,k:.22,d:0})}if(B<0)for(let ne=k;ne<4;ne++)lt();for(let ne=0;ne<32;ne++)lt();for(let ne=-Q;ne<Q;ne+=1.6){let[ve,,te]=Z(ne,0,5.65*B);m(ve,te,.88)}for(let ne=-6;ne<=6;ne+=1.6){let[ve,,te]=Z((Q-.37)*B,0,ne);m(ve,te,.79)}}e.ao(R,A,D*.655,8.85,.82,y)}function L(R,A,D){for(let y=0;y<D;y++){let j=R+y*3.45;l("Garage"+y,j,A,0,1,"GarageFar"+y);for(let re of[-1.7,0,1.7])m(j,A+re,1.48);e.ao(j,A,3.13,4.88,.69)}_.push([R+1.7*(D-1),A,1,0,D*1.72,3])}x(-17,91,57,Math.PI/2),x(24,92,54,Math.PI/2),x(-36,33,44),x(51,61.9,36),x(-51,93,48,Math.PI/2),x(-58,157,42),x(47,96,49,Math.PI/2),x(124,108,51),x(110,25,39),x(157,61,45,Math.PI/2),x(103,-34,51),x(145,-49,45,Math.PI/2),x(35,-22,42),x(32,-44,42),x(-35,-19,45,Math.PI/2),x(-93,-27,54,Math.PI/2),x(-92,25,39),x(-35,-65,36),x(74,-123,66),x(199,42,59,Math.PI/2),L(-54,63,8),L(97,63,13),L(-49,10,10),L(11,123,6);function E(R,A,D,y=!1){let j=Math.cos(D),re=Math.sin(D);l(y?"Mercury":"Sodium",R,A,D,1,y?"MercuryFar":"SodiumFar"),d(R+1.95*j,6.955,A+1.95*re,y?-.86:1),m(R,A,.145,"pole"),e.ao(R,A,1.55)}E(5.25,85,Math.PI),E(-5.37,65,0,!0),E(7.47,39,Math.PI),E(-7.68,15,0),E(7.7,-15,Math.PI,!0),E(-7.53,-45,0),E(-6.8,108.8,0);for(let[R,{at:A,len:D,w:y}]of e.paths.entries())for(let j=17;j<D-7;j+=R===0?41:R===1?30:35){let re=lt()>.68?-1:1,{x:Z,z:Q,yaw:Y}=A(j,re*(y/2+.75));Math.abs(Z)<10&&Q<126&&Q>-65||R===1&&Z<8&&Q<132||e.read(Z,Q)>77||E(Z,Q,Y+(re>0?Math.PI:0),lt()<.27)}for(let[R,A,D,y]of[[-6.8,108.8,-5.37,65],[5.25,85,7.47,39],[-5.37,65,-7.68,15]])l("Catenary",R,A,Math.atan2(y-A,D-R),Math.hypot(D-R,y-A)/20);l("Bridge",0,-5);for(let R of[-23,-9,9,23])for(let A of[-4,2.4])m(R,A-5,.94),e.ao(R,A-5,3),Math.abs(R)<10&&d(R*.72,5.4,A-5,.4,.42);function C(R,A,D,y=!0){for(let re of w){let Z=R-re.x,Q=A-re.z,Y=re.az,k=-re.ax;if(Z*Z+Q*Q>35)continue;let q=Z*re.ax+Q*re.az,B=Z*Y+Q*k;if(q>-.31&&q<4.61&&Math.abs(B)<1.41){let U=(B<0?-1:1)*(1.94-Math.abs(B));R+=Y*U,A+=k*U}}f.push({x:R,z:A,h:D,evergreen:y});let j=D*(y?.344:.473);lt(),lt(),m(R,A,D*.018,"tree"),e.ao(R,A,j*.89,j*.9,.73)}for(let R of[[8.7,79,11],[-7.5,69,10.5],[-10,59,13],[12.4,68,12],[10,100,14],[-8.23,94.19,12],[15,61,12],[-8,106,11]])C(...R,lt()<.55);for(let R=0;R<11030;R++){let A=lt()*630-315,D=lt()*606-360,y=A>-145&&A<206&&D>-118&&D<163;y&&lt()<.62||e.read(A,D)>5||A>-12&&A<17&&D>61&&D<116||_.some(([j,re,Z,Q,Y,k])=>Math.abs((A-j)*Z+(D-re)*Q)<Y+1&&Math.abs((D-re)*Z-(A-j)*Q)<k+1)||v(A,D).some(j=>(A-j.x)**2+(D-j.z)**2<6)||C(A,D,(y?5:7)+lt()*10,lt()>(y?.48:.07))}let z=51526,T=()=>(z=z*16807%2147483647)/2147483647;function S(R,A,D,y){e.read(R,A)>48||w.some(j=>Math.abs((R-j.x)*j.az-(A-j.z)*j.ax)<1.44&&Math.hypot(R-j.x,A-j.z)<4.84)||_.some(([j,re,Z,Q,Y,k])=>Math.abs((R-j)*Z+(A-re)*Q)<Y&&Math.abs((A-re)*Z-(R-j)*Q)<k-.38)||v(R,A).some(j=>(R-j.x)**2+(A-j.z)**2<(j.r+.51)**2)||(f.push({x:R,z:A,h:D,shrub:!0,variant:y}),e.ao(R,A,D*1.18,D,.37))}for(let{at:R,w:A,len:D}of e.paths)for(let y=2.2;y<D;y+=6.7+T()*21.3){let j=T()>.5?-1:1,re=1+Math.floor(T()*4.3);for(let Z=0;Z<re;Z++){let Q=y+Z*(1.14+.58*T()),Y=R(Q,j*(A*.5+1.13+2.22*T()));S(Y.x,Y.z,.68+.61*T(),+(T()<.33))}}for(let[R,A,D,y]of[[-7.03,86,1,0],[-7.38,87.8,.96,1],[-8.35,104,.88,0],[7.41,82,1.13,1],[8.09,88.74,1.08,0],[8.41,90.19,1.2,1],[7.62,95.6,.89,0],[10.9,95.1,1.06,1],[-7.31,73.5,.84,1],[7.36,69.56,.91,0],[-7.32,98.82,.98,1]])S(R,A,D,y);function P(R,A,D,y,j=0,re=0){let Z=!!y,Q="Auto"+String(p.length).padStart(2,"0"),Y=new ht(r[Q],t);Y.name=Q;let k=[];for(let U of[-1,1])for(let G of[-1.317,1.343]){let ne=new ht(r["Wheel"+p.length%3],t);ne.name=Q+" \u2022 "+(U<0?"L":"R")+(G<0?"F":"R"),ne.position.set(U*.756,.311,G),ne.scale.x=U,Y.add(ne),k.push(ne)}lt(),Z||e.ao(R,A,1.55,3.19,.67,D);let q={x:R,z:A,yaw:D,route:y,d:j,speed:re,mesh:Y,wheels:k,near:r[Q],far:r[Q+"Far"],parts:[],vx:0,vz:0,damage:0,free:!1};i.add(Y);function B(U,G,ne,ve){let te=Math.cos(q.yaw),Me=Math.sin(q.yaw),O=Math.max(.001,Math.hypot(U,G)),Ce=(U*te+G*Me)/O,ye=(-U*Me+G*te)/O;if(q.free=!0,q.vx+=U,q.vz+=G,q.spin=wt((q.spin||0)+Ce*O*ve*.28,-4,4),ne<.018)return;let xe=Math.min(.14*ne+1.19*ne*ne,1-q.damage);if(q.damage+=xe,xe<=0)return;Y.geometry=q.near;let{position:fe,tint:Te}=q.near.attributes;for(let ue=0;ue<fe.count;ue++){let I=fe.getX(ue),b=fe.getZ(ue),X=fe.getY(ue),K=(I+.9*Ce)**2+(b+ve+.9*ye)**2+1.4*(X-.6)**2,le=xe*Math.exp(-K*1.2);le<.001||(fe.setXYZ(ue,I+.55*Ce*le,X+.075*le*Math.sin(11*b+7*I),b+.55*ye*le),Te.setXYZ(ue,Te.getX(ue)*(1-.45*le),Te.getY(ue)*(1-.45*le),Te.getZ(ue)*(1-.45*le)))}fe.needsUpdate=!0}for(let U of[-1.27,0,1.27])q.parts.push({x:R,z:A,r:.9,kind:"car",offset:U,hit:(G,ne,ve)=>B(G,ne,ve,U)});if(p.push(q),Z)for(let U of[-1,1])n(.6*U,.67,-2.38,1,.42,Y);F(q,0),s.push([Q,q.x,q.z,q.yaw,1])}function F(R,A){R.free?(R.x+=R.vx*A,R.z+=R.vz*A,R.yaw+=R.spin*A,R.vx*=Math.exp(-1.43*A),R.vz*=Math.exp(-1.43*A),R.spin*=Math.exp(-1.8*A)):R.route&&(R.d+=A*R.speed,Object.assign(R,R.route.at(R.d,R.speed<0?-2.72:2.35)),R.speed<0&&(R.yaw+=Math.PI),R.vx=Math.abs(R.speed)*Math.sin(R.yaw),R.vz=-Math.abs(R.speed)*Math.cos(R.yaw));let D=R.vx*Math.sin(R.yaw)-R.vz*Math.cos(R.yaw);for(let y of R.wheels)y.rotation.x-=D*A/.323;R.mesh.position.set(R.x,0,R.z),R.mesh.rotation.y=-R.yaw;for(let y of R.parts)Object.assign(y,{x:R.x+Math.sin(R.yaw)*y.offset,z:R.z-Math.cos(R.yaw)*y.offset,vx:R.vx,vz:R.vz})}for(let[R,A,D]of[[-5.4,80,0],[5.58,72,3.19],[-5.2,97,3.09],[5.44,109,0],[-5.4,119,.18],[-28,43,1.57],[-35,43,1.6],[90,57,1.5],[139,53,-1.6],[68,-97,0],[-118,10,3.14],[68,134,-1.5],[98,82,0]])P(R,A,D);P(0,0,0,e.ring,143,-9.1),P(0,0,0,e.ring,280,7.4),P(0,0,0,e.bypass,470,10.7);let N=pf(i,null,m,e);function V(R){for(let A of p)(A.free||A.route)&&F(A,R)}function ie(R,A,D){N(R,A);for(let k of o){let q=(k.x-R.x)**2+(k.z-R.z)**2,B=k.mesh;B.visible=q<(D.drawRange.value+14+k.radius)**2,B.visible&&k.far&&c(k,Math.sqrt(q),k.lod*[.92,1.13,1.44][A.quality],A.day?24:16)}let y=1e8,j=null;for(let k of p){let q=(k.x-R.x)**2+(k.z-R.z)**2;k.mesh.visible=q<(D.drawRange.value+17)**2,k.mesh.visible&&c(k,k.damage>.001?0:Math.sqrt(q),[31,44,55][A.quality],18),k.route&&q<y&&(y=q,j=k)}let re=0;for(let k of w)if(!((k.x-R.x)**2+(k.z-R.z)**2>169)&&(D.approaches.value[re++].set(k.x,k.z,k.ax,k.az),re===4))break;for(;re<4;)D.approaches.value[re++].set(999,999,1,0);p.slice().sort((k,q)=>(k.x-R.x)**2+(k.z-R.z)**2-(q.x-R.x)**2-(q.z-R.z)**2).slice(0,6).forEach((k,q)=>D.contactCars.value[q].set(k.x,k.z,Math.cos(k.yaw),Math.sin(k.yaw))),j&&D.rush.value.set(j.x,j.z,Math.sin(j.yaw),-Math.cos(j.yaw)),A.city=R.x>-145&&R.x<206&&R.z>-118&&R.z<163,A.traffic=wt(1-Math.sqrt(y)/48),j&&A.traffic>.08?A.passSide=wt(((j.x-R.x)*Math.cos(R.yaw)+(j.z-R.z)*Math.sin(R.yaw))/Math.max(3,Math.sqrt(y)),-.95,.95):A.passSide=void 0;for(let k of h)k.d=((k.x-R.x)**2+(k.z-R.z)**2)*(Math.abs(k.k)<.4?3.3:1);h.sort((k,q)=>k.d-q.d);let Q=Math.max(1,Math.min(7396,h[12].d)),Y=0;for(let k=0;k<12;k++){let q=h[k],B=wt((Q-q.d)/(.54*Q)),U=A.day?0:q.k*B*B*(3-2*B);if(D.lamps.value[k].set(q.x,q.y,q.z,U),k<8){let ne=ve=>{let te=wt((h[ve].d-q.d)/Math.max(5,.32*h[ve].d));return te*te*(3-2*te)};D.ranks.value[k].set(ne(3),ne(6),ne(8))}let G=wt(1-Math.sqrt(q.d)/14)**1.55*Math.abs(U);G>Y&&(Y=G,A.cold=q.k<0,A.lampX=(q.x-R.x)*Math.cos(R.yaw)+(q.z-R.z)*Math.sin(R.yaw),A.lampZ=(q.z-R.z)*Math.cos(R.yaw)-(q.x-R.x)*Math.sin(R.yaw))}A.lamp=Y}return{nearby:v,tick:V,update:ie,lamps:h,traffic:p,allTrees:f,instances:s}}var Af=globalThis.__data.bark;var Ef=globalThis.__data.branch;var Cf=globalThis.__data.scan;function Rf(){let i=Xr(2048),e=i.getContext("2d");function t(s,o,a,c,l){e.fillStyle=l,e.fillRect(s,o,a,c)}function n(s,o,a,c,l,u){e.strokeStyle=u,e.lineWidth=l,e.beginPath(),e.moveTo(s,o),e.lineTo(a,c),e.stroke()}for(let s=0;s<4;s++){e.save(),e.translate(0,s*384),t(0,0,2048,384,["#706b60","#696762","#6d655d","#7a7771"][s]);for(let o=0;o<5;o++)for(let a=0;a<25;a++){let c=a*82,l=10+o*71;t(c,l,81,70,"rgba(20,20,24,"+lt()*.22+")"),t(c,l,81,1,"#948777"),t(c,l+1,1,69,"#3a3936");let u=a%6===3;u&&(t(c+20,l,41,71,"#484947"),l+=22);let h=u?29:lt()<.7?39:52,f=c+(82-h)*.5,p=l+12,g=lt()<(u?.69:.193),v=.55+lt()*.45;t(f-4,p-3,h+8,45,"#292823"),t(f,p,h,39,"#89857d");let m=g?u?"#ffb147":["#ffd18d","#ffe3ad","#ff9a47","#fcbe71","#cfdde4"][Math.floor(lt()*5)]:["#151923","#222733","#2c333c","#161824"][Math.floor(lt()*4)];if(t(f+2,p+2,h-4,35,m),g){let d=e.createRadialGradient(f+h/2,p+14,0,f+h/2,p+14,63);d.addColorStop(0,"#ffca723b"),d.addColorStop(.44,"#ffab412b"),d.addColorStop(1,"#ff8a2200"),t(f-36,p-36,h+72,104,d),t(f+2,p+2,h-4,35,"rgba(70,30,0,"+(1-v)+")")}for(let d=0;d<7;d++)t(f+2+lt()*(h-5),p+2,1+lt()*4,35,"rgba(25,23,21,"+lt()*.22+")");if(t(f+2,p+2,h-4,lt()*9,"#18171c60"),t(f+2,p+30+lt()*3,lt()*(h-4),5,"#1b161591"),t(f+h*.6,p,2,39,"#554f45"),t(f+2,p+9,h*.6,1.8,"#504b45"),t(f-5,p+40,h+10,4,"#b9b5ab"),a%6===1||a%6===5){t(c+4,l+3,76,65,"#141621b0"),t(c+4,l+41,76,23,["#675448","#51595b","#716f6a"][Math.floor(lt()*3)]);for(let d=0;d<6;d++)t(c+4+d*14.8,l+4,2,38,"#988e7d");t(c+3,l+2,78,4,"#b8b6b3"),t(c+4,l+40,76,2,"#cecec3")}}t(0,361,2048,23,"#454342");for(let o=0;o<2048;o+=9)t(o,0,2,384,"#100c0808");t(0,0,2048,8,"#bebdb6"),e.restore()}for(let s=0;s<6;s++){if(e.save(),e.translate(s*340+170,2045),e.lineCap="round",s<4){n(0,0,0,-490,7,"#372e2a");for(let o=0;o<62;o++){let a=o/62,c=-77-a*417,l=(1-a)**.77*150+2;for(let u of[-1,1]){let h=l*(.35+.65*lt()),f=.1+lt()*.55,p=v=>c+h*(v*f+.16*Math.sin(v*3));n(0,c,u*h,p(1),4,"#191e1e");let g=95+Math.floor(lt()*80);for(let v=0;v<45;v++){let m=lt(),d=u*m*h,_=p(m),w=(.3+lt())*(1-m*.6)*(l*.17+6);n(d,_,d+u*w*.66,_+w,w*.5+2,"#1b2423"),n(d,_+2,d+u*w*.54,_-w*.25,3+lt()*5,"#384040"),lt()>.23&&n(d,_-2,d+u*w*.42,_-4-lt()*4,1+lt()*4,"rgb("+g+","+(g+3)+","+(g+7)+")")}}}}else{let o=function(a,c,l,u,h,f){for(let p=0;p<4;p++){let g=a+Math.sin(u)*l*.24,v=c-Math.cos(u)*l*.24;n(a,c,g,v,h,"#443e3c"),h>1.3&&n(a-1,c-1,g-1,v-1,h*.35,"#a69e96"),a=g,c=v,u+=lt()*.39-.195,h*=.94,f>0&&p>0&&o(a,c,l*(.48+lt()*.24),u+(lt()>.5?1:-1)*(.2+lt()*.86),h*.5,f-1)}};n(0,0,0,-109,10,"#423535");for(let a=-2;a<=2;a++)o(0,-92,155+lt()*40,a*.26,6,5)}e.restore()}let r=$a(i);return r.flipY=!1,r.anisotropy=4,r}function If(){let i=Xr(512),e=i.getContext("2d"),t=e.createImageData(512,512);for(let r=0;r<t.data.length;r+=4)t.data[r]=lt()*255,t.data[r+1]=lt()*255,t.data[r+2]=lt()*255,t.data[r+3]=255;e.putImageData(t,0,0);let n=$a(i);return n.anisotropy=4,n}async function Pf(i){let e={};await Promise.all([ja(),...Object.entries({...Cf,...Af,branch:Ef}).map(async([u,h])=>{let f=new Image;f.src=h,await f.decode();let p=new Ht(f);p.wrapS=p.wrapT=Yt,p.anisotropy=6,p.needsUpdate=!0,e[u]={value:p}})]);let t={drawRange:{value:232},lodCoverage:{value:1},solar:{value:tr},dayMode:{value:0},sunMap:{value:0},sunProject:{value:new Mt},brightness:{value:1},approaches:{value:Array.from({length:4},()=>new _t)},contactCars:{value:Array.from({length:6},()=>new _t)},ranks:{value:Array.from({length:8},()=>new $)},...e,...bf(),wetImage:{value:null},wetProject:{value:new Mt},wetActive:{value:0},shadowDepth:{value:null},shadowTransform:{value:new Mt},shadowsOn:{value:0},road:{value:i.map},salt:{value:If()},book:{value:Rf()},lamps:{value:Array.from({length:12},()=>new _t)},pose:{value:new _t},beam:{value:new _t},tail:{value:new nt},rush:{value:new _t},sky:{value:new $(.112,.137,.167)},time:{value:0}},n=Ka+`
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
 `+hf+`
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
 `,o=new bt({uniforms:t,defines:{GROUND:1},vertexShader:n+s+`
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
 }`}),a=new bt({uniforms:t,side:Vt,vertexShader:`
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
 `+wf+`
 void main(){
  transitionMask(lodCoverage);
  vec3 base=col;vec3 emissive=vec3(0.);
  if(kind>.5&&kind<2.5){vec4 t=texture2D(book,tc);if(t.a<.39)discard;base*=t.rgb;if(kind<1.5)emissive=t.rgb*smoothstep(.58,.865,t.r+.11*(t.r-t.b));}
  if(kind>2.5&&kind<3.5)emissive=col;
  vec3 E=normalize(cameraPosition-p);
  vec3 N=normalize(worldNormal);
  if(dot(N,E)<0.)N=-N;
  `+Sf+`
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
 }`}),c=new bt({uniforms:t,side:Vt,vertexShader:`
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
 }`}),l=new bt({uniforms:t,side:Qt,depthWrite:!1,vertexShader:`varying vec3 d;
 void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:n+`
 varying vec3 d;void main(){
 vec3 ray=normalize(d);
 gl_FragColor=vec4(cameraGrade(night(ray)+mist(ray,176.)),1.);
 }`});return{u:t,ground:o,prop:a,trees:c,sky:l}}function Dv(i,e){let t=new Ct,n=[];for(let c=0;c<9800;c++)n.push(lt(),lt(),lt());t.setAttribute("position",new Lt(n,3)),e.pixels={value:820},e.exposureHeight={value:820},e.velocity={value:new $};let r=new bt({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:`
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
 `}),s=new Or(t,r);s.frustumCulled=!1,s.renderOrder=5,i.add(s);let o=new nt;s.onBeforeRender=c=>{let l=c.getRenderTarget();e.exposureHeight.value=l?l.height:c.getDrawingBufferSize(o).y};let a=lf(i,e);return(c,l,u)=>{s.geometry.setDrawRange(0,u.quality==0?3860:9800);let h=Math.cos(l.yaw),f=Math.sin(l.yaw);e.velocity.value.set(l.lateral*h+l.speed*f,0,l.lateral*f-l.speed*h),a(c,l,u)}}async function Df(){let i=tf(),e=new Fn,t=sf(),n=await Pf(t),r=n.u;await i;let s=new ht(new Pa(274,48,20),n.sky);s.renderOrder=100,e.add(s);let o=df(e,r,t);o.terrain(n.ground);let a=[],c=new _n(1,1),l={};function u(F,N,V,ie,R,A=e){let D=[ie,R].join(),y=l[D]??=new bt({uniforms:{k:{value:ie},rad:{value:R},dayMode:r.dayMode},transparent:!0,depthWrite:!1,blending:Rr,vertexShader:`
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
    }`}),j=new ht(c,y);j.position.set(F,N,V),j.frustumCulled=!1,j.renderOrder=3,A.add(j),A===e&&a.push(j)}let h=await Tf(e,t,n.prop,u),f=Dv(e,r),p=nf(e,h.allTrees||[],n.trees),g=new Bt(53,2,.38,62),v=new Zt(1024,512,{depthTexture:new Kn(1024,512)}),m=new Ms({colorWrite:!1,side:Vt}),d=new bt({uniforms:{branch:r.branch},side:Vt,colorWrite:!1,vertexShader:`attribute float bark;varying vec3 cutout;
  void main(){
   cutout=vec3(uv,bark);
   vec4 localPosition=instanceMatrix*vec4(position,1.);
   gl_Position=projectionMatrix*modelViewMatrix*vec4(localPosition.xyz,1.);
  }`,fragmentShader:`varying vec3 cutout;uniform sampler2D branch;
  void main(){
   if(cutout.z>15.5&&texture2D(branch,cutout.xy).a<.39)discard;
   gl_FragColor=vec4(1.);
  }`});e.traverse(F=>{F.material===n.trees?F.layers.enable(3):(F.material===n.prop||F.userData.fixture)&&F.layers.enable(1)}),g.layers.set(1);let _=cf(e,r,h,p,m,d),w=null;function x(F,N,V,ie){if(_(F,V,ie),r.shadowsOn.value=+(V.light>0&&V.quality>0),!r.shadowsOn.value){w=null;return}let R=w;R&&Math.hypot(R.x-N.x,R.z-N.z)<.008&&Math.abs(R.yaw-N.yaw)<36e-5&&Math.abs(R.pitch-N.pitch)<38e-5&&V.time-R.time<.36&&!h.traffic.some(D=>(D.route||D.free)&&Math.hypot(N.x-D.x,N.z-D.z)<64&&Math.hypot(D.vx,D.vz)>.018)||(w={x:N.x,z:N.z,yaw:N.yaw,pitch:N.pitch,time:V.time},g.position.set(N.x+Math.sin(N.yaw)*1.68,.662,N.z-Math.cos(N.yaw)*1.68),g.rotation.set(-.086+N.pitch,-N.yaw,0,"YXZ"),g.updateMatrixWorld(),p.draw(g,!0,0),e.overrideMaterial=m,r.shadowDepth.value=null,F.setRenderTarget(v),F.clear(),F.render(e,g),g.layers.set(3),e.overrideMaterial=d,F.render(e,g),F.setRenderTarget(null),g.layers.set(1),e.overrideMaterial=null,r.shadowDepth.value=v.depthTexture,r.shadowTransform.value.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse))}function L(F,N,V){r.dayMode.value=V.day?1:0,r.brightness.value=V.brightness??1;let ie=V.day?[176,206,232][V.quality]:118;r.drawRange.value=ie,h.update(N,V,r),p.gather(N,ie);for(let R of a)R.visible=!V.day&&(R.position.x-N.x)**2+(R.position.z-N.z)**2<11e3;o.gather(N,V.quality,ie),s.position.set(N.x,0,N.z),r.time.value=V.time,r.pixels.value=innerHeight,r.pose.value.set(N.x,N.z,Math.cos(N.yaw),Math.sin(N.yaw)),r.beam.value.set(V.light?N.leftLight:0,V.light?N.rightLight:0,V.light===2?1:0,N.pitch),r.tail.value.set(N.brake+(V.light?.14:0),N.gear<0?1:0),f(F,N,V)}let E=new Bt,C=new Zt(576,344);e.traverse(F=>{(F.material===n.prop||F.material===n.trees||F.userData.fixture||F.renderOrder===3||F===s)&&F.layers.enable(2)});let z=new $,T=new $;function S(F,N,V,ie,R){let A=V.z<-188||V.x>110&&V.z>0,D=Math.abs(V.x)<78&&V.z>-85&&V.z<88,y=V.x>37&&V.x<207&&V.z>-17&&V.z<105;if(ie.quality===0||!(A||D||y)){r.wetActive.value=0;return}E.copy(N,!1),E.layers.set(2),E.position.y=-N.position.y,N.getWorldDirection(z),z.y=-z.y,T.set(0,1,0).applyQuaternion(N.quaternion),T.y*=-1,E.up.copy(T),E.lookAt(z.add(E.position)),E.updateMatrixWorld(),r.wetProject.value.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse),p.draw(E,!0,0),F.setRenderTarget(C),F.clear(),r.wetActive.value=0,r.wetImage.value=null,F.render(e,E),F.setRenderTarget(null),r.wetImage.value=C.texture,r.wetActive.value=1}function P(F,N,V){p.draw(F,N,V),o.draw(F,N,V)}return{scene:e,road:t,town:h,update:L,shadows:x,reflect:S,draw:P,pack:o,u:r}}var Zr=globalThis.__data.cabin;var Us=globalThis.__data.hands;function Uf(i){let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return Jn(t)}function Ic(i,e){let t=new kn(i,e,e,wn);return t.wrapS=t.wrapT=Yt,t.anisotropy=3,t.generateMipmaps=!0,t.minFilter=Nn,t.magFilter=qt,t.needsUpdate=!0,t}function Lf([i,e]){let t=Uf(e),n=new Uint8Array(t.length),r=new Uint8Array(t.length),s=new Uint8Array(t.length);for(let o=0;o<t.length;o+=4){n[o]=n[o+1]=n[o+2]=t[o],s[o]=s[o+1]=s[o+2]=t[o+1];let a=(r[o]=t[o+2])/127.5-1,c=(r[o+1]=t[o+3])/127.5-1;r[o+2]=Math.round(127.5*(1+Math.sqrt(Math.max(0,1-a*a-c*c)))),n[o+3]=r[o+3]=s[o+3]=255}return{map:Ic(n,i),normalMap:Ic(r,i),roughnessMap:Ic(s,i)}}function Lv({n:i,data:e,pose:t}){let n=Uf(e),r=new DataView(n.buffer,n.byteOffset,n.byteLength),s=0;function o(c,l,u=!1){let h=new Float32Array(i*c);for(let f=0;f<h.length;f++)l===127?h[f]=r.getInt8(s++)/127:(h[f]=(u?r.getUint16(s,!0):r.getInt16(s,!0))/l,s+=2);return new ut(h,c)}let a=new Ct;if(a.setAttribute("position",o(3,64e3)),a.setAttribute("normal",o(3,127)),t){a.morphAttributes.position=[],a.morphAttributes.normal=[];for(let c=0;c<t;c++)a.morphAttributes.position.push(o(3,64e3)),a.morphAttributes.normal.push(o(3,127))}return a.setAttribute("uv",o(2,4e3)),a.setAttribute("color",o(3,1023,!0)),a.setIndex(new ut(new Uint16Array(n.buffer.slice(n.byteOffset+s,n.byteOffset+n.length)),1)),a}async function Nf(i,e={value:new $},t){let n=[new On({...Lf(Us.maps[0]),vertexColors:!0,roughness:.93,normalScale:new nt(.74,.74)}),new On({...Lf(Us.maps[1]),vertexColors:!0,roughness:1,normalScale:new nt(.57,.57)}),new On({vertexColors:!0,roughness:.71}),new On({vertexColors:!0,roughness:.37,metalness:.67})],r={value:0};n[0].userData.finish=r;for(let c of n){let l=c===n[0],u=c===n[1];c.customProgramCacheKey=()=>l?"leather-hand":u?"weave-sleeve":"glove-trim",c.onBeforeCompile=h=>{if(l||u){h.uniforms.fibre={value:l?t.pores:t.weave},h.uniforms.fabric={value:l?t.hide:t.weave};let f=l?"vec2 pore=texture2D(fibre, vNormalMapUv*.49).rg*2.-vec2(.948,.993);mapN.xy=mapN.xy*normalScale*.73+1.62*pore;":"vec2 pore=texture2D(fibre, vNormalMapUv*.69).rg*2.-1.;mapN.xy=mapN.xy*normalScale*.66+1.12*pore;",p=ft.normal_fragment_maps.replace("mapN.xy *= normalScale;",f);h.fragmentShader=`uniform sampler2D fibre,fabric;
`+h.fragmentShader.replace("#include <normal_fragment_maps>",p),l&&(h.uniforms.finish=r,h.fragmentShader=`uniform float finish;
`+h.fragmentShader.replace("#include <map_fragment>",ft.map_fragment+`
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
        #include <opaque_fragment>`)}}let s=Us.meshes.map(Lv),o=c=>c<=0?0:c>=1?1:c*c*(3-2*c),a=[];for(let c of[-1,1]){let l=new Xt,u=new Xt,h=[];l.scale.x=u.scale.x=c,i.add(l,u),Us.meshes.forEach(({name:p,mat:g,arm:v,pose:m},d)=>{let _=new ht(s[d],n[g]);_.name=p,_.castShadow=_.receiveShadow=!0,(v?u:l).add(_),m&&h.push(_)});let f=(p,g,v,{release:m=0,shifting:d=0,radio:_=0})=>{let w=c===1?Math.max(d,_):0,x=c===1?o((_-.26)/.57):0,L=Math.max(o(m*1.72)*.812,o(w/.142)*(1-o((w-.55)/.4))*.93),E=Math.sin(Math.PI*Math.min(1,Math.pow(L/.634,.72)));for(let C of h)C.morphTargetInfluences[0]=L*(1-x),C.morphTargetInfluences[1]=x,C.morphTargetInfluences[2]=E*(1-x)};a.push({hand:l,sleeve:u,d:c,offset:0,grip:0,theta:0,update:f})}return a.materials=n,a}var{sin:Qn,cos:Qa,PI:Lc,abs:Oi,min:Kt,max:on}=Math,Pc=Lc/180,eo=(...i)=>new $(...i);function $r(i,e){let t=document.createElement("canvas");t.width=i,t.height=e;let n=new an(t);return n.colorSpace=rn,n.anisotropy=4,n}function Cn(i,e,t,n,r,s="#ff8236",o="500",a="Arial"){i.fillStyle=s,i.font=o+" "+r+"px "+a,i.textAlign="center",i.textBaseline="middle",i.fillText(e,t,n)}var Uc=["BracketLeft","KeyK","BracketRight","KeyL","Minus","Equal"];function Uv(i){let e=i.image.getContext("2d"),t="Menlo, Courier New, monospace",n=118,r=493,s="",o=0,a="",c=0,l=0;return(u,h)=>{let f=!!u.ym,p=!f&&u.playing,g=String(u.track||""),v=g.match(/^(\d+)\s+/),m=Number.isInteger(u.trackIndex)?u.trackIndex+1:Number(v?.[1]||1),d=f?"--":String(m).padStart(2,"0"),_=f?"\u042F\u041D\u0414\u0415\u041A\u0421 \u041C\u0423\u0417\u042B\u041A\u0410":String(u.trackTitle||g.slice(v?.[0].length||0)||"\u041D\u041E\u0427\u041D\u041E\u0419 \u042D\u0424\u0418\u0420").trim().toUpperCase(),w=f?"AUX":(u.radioFx??.67)>0?"FM":"\u0427\u0418\u0421\u0422\u041E",x=f?"\u042F\u041D\u0414\u0415\u041A\u0421":p?"PLAY":"\u041F\u0410\u0423\u0417\u0410",L=d+" "+_;if(s!==L||u.time<o){o=u.time,s=L,e.font="bold 59px "+t;let N=e.measureText(_).width;l=N<=r*1.17?Kt(59,Math.floor(59*r/on(1,N))):57,e.font="bold "+l+"px "+t,c=e.measureText(_).width}let E=0,C=85;if(c>r){let N=c-r,V=3.35+(c+C)/94,ie=(u.time-o)%V;E=Math.floor(on(0,Kt(N,(ie-2.05)*94))+on(0,(ie-3.35)*94-N))}let z=Math.round(100*u.volume),T=p?Math.floor(u.time*9):0,S=!f&&u.trackDuration>0?Math.round(r*Kt(1,on(0,u.trackTime/u.trackDuration||0))):0,P=[L,w,x,E,z,h,T,S].join("|");if(a===P)return;a=P,e.fillStyle="#0d0805",e.fillRect(0,0,744,146),e.shadowColor="#ff4c0e",e.shadowBlur=5,e.save(),e.transform(1,0,-.25,1,7,0),Cn(e,"Pioneer",94,28,34,"#f68b4b","900"),e.restore(),Cn(e,w,258,28,32,"#ffb461","bold",t),Cn(e,x,426,28,31,"#ff8640","bold",t),Cn(e,f?"MUSIC":"VOL "+String(z).padStart(2,"0"),632,28,30,h?"#ffd090":"#fb8a40","bold",t),e.shadowBlur=0,e.fillStyle="#693618",e.fillRect(20,49,704,2),e.fillRect(99,64,2,57),e.shadowBlur=6,Cn(e,d,54,93,Kt(58,126/d.length),"#ffa657","bold",t),e.save(),e.beginPath(),e.rect(n,53,r,77),e.clip();let F=c>r?n+c/2-E:n+r/2;Cn(e,_,F,93,l,"#ff9b48","bold",t),c>r&&E>c+C-r&&Cn(e,_,F+c+C,93,l,"#ff9b48","bold",t),e.restore(),e.shadowBlur=0,f||(e.fillStyle="#492510",e.fillRect(n,130,r,3),e.fillStyle="#ed7433",e.fillRect(n,130,S,3));for(let N=0;N<6;N++){let V=h?z*.42-N*7:p?2.5+1.6*Qn(T*1.19+N)+2.4*Oi(Qn(N*3.5-T*.79)):1;for(let ie=0;ie<7;ie++)e.fillStyle=ie<V?ie>4?"#ffb757":"#f58030":"#37200e",e.fillRect(634+15*N,124-10*ie,12,7)}i.needsUpdate=!0}}var Dc;function zf(){return Nc()}function Nc(){if(!Dc){let i=new ws;Dc=Promise.all(Object.entries(yf).map(async([e,t])=>{let n=await i.loadAsync(t);return n.wrapS=n.wrapT=Yt,n.anisotropy=6,n.repeat.setScalar(e==="wood"||e==="veins"?.29:e==="weave"?.69:.39),n.name="\u0421\u0430\u043B\u043E\u043D \xB7 "+e,[e,n]})).then(Object.fromEntries)}return Dc}function Nv(i,e){i.onBeforeCompile=t=>{t.uniforms.portal=e,t.vertexShader=`varying vec3 vInside;
`+t.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vInside=(modelMatrix*vec4(transformed,1.)).xyz;`),t.fragmentShader=`uniform vec3 portal;varying vec3 vInside;
`+t.fragmentShader.replace("#include <opaque_fragment>",`
    float distanceZ=vInside.z-(portal.y+1.8)*.12+vInside.x*portal.x*.071;
    float wash=exp(-distanceZ*distanceZ*39.)*smoothstep(-9.,-6.,portal.y);
    float shadow=1.-smoothstep(-.59,-.185,vInside.y-.15*abs(vInside.x-.31));
    float rim=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),4.);
    outgoingLight+=vec3(.0011,.0013,.0017)*rim;
    outgoingLight*=mix(1.,.861+wash*1.46,portal.z)*(1.-.59*shadow);
    #include <opaque_fragment>`)}}async function zv(i,e){let t=await Nc(),n={},r=new ws,s={mileage:$r(456,120),trip:$r(456,78),lcdMat:$r(744,146),clockMat:$r(420,184),readout:$r(640,54)},o=async a=>{let c=await r.loadAsync("data:image/png;base64,"+a);return c.colorSpace=rn,c.anisotropy=4,c};return await Promise.all(Object.entries(Zr.materials).map(async([a,c])=>{let l={color:c.color,opacity:c.alpha,transparent:c.alpha<1||a==="Frost"||a==="Sheen",side:c.side};if(l.transparent&&(l.depthWrite=!1),c.png&&(l.map=await o(c.png)),c.mask&&(l.alphaMap=await o(c.mask),l.alphaTest=.5),a.startsWith("reflection_")&&(l.map=i[a.slice(11)]),s[a]&&(l.map=s[a]),!c.lit){n[a]=new yn({...l,toneMapped:!1});return}l.roughness=c.rough??.5,l.metalness=c.metal??0,l.envMapIntensity=.32;let u={denim:1.55,matte:.62,plastic:.76,leather:1.25,card:.93,saddle:1.15,carpet:2.08,seat:1.62,pad:1.32,rim:1.16,dark:.54}[a],h=a==="denim"||a==="carpet";u&&(l.normalMap=h?t.weave:t.pores,l.normalScale=new nt(u*1.15,u*1.15),h||(l.map=t.hide,l.roughnessMap=t.rough,l.color=new ot(c.color).multiply(new ot(1.61,1.63,1.81)),l.roughness*=a==="rim"?1.32:a==="leather"?1.34:1.57)),a==="wood"&&(l.map=t.wood,l.normalMap=t.veins,l.color=new ot(.108,.047,.022),l.normalScale=new nt(.64,.64),l.roughness=.254,l.envMapIntensity=.58,l.roughnessMap=t.rough),(a==="green"||a==="firEdge"||a==="firInk")&&(l.normalMap=t.weave,l.normalScale=new nt(1.79,1.79),l.emissive=a==="green"?1537:463883,l.envMapIntensity=.15),(a==="Enamel"||a==="ShiftPattern")&&(l.emissiveMap=l.map,l.emissive=2171169),(a==="rim"||a==="chrome"||a==="edge")&&(l.envMapIntensity=.46);let f=new On(l);if(l.transparent||Nv(f,e),u&&!h){let p=f.onBeforeCompile;f.customProgramCacheKey=()=>"grain-pbr",f.onBeforeCompile=g=>{p(g);let v=ft.normal_fragment_maps.replace("mapN.xy *= normalScale;","mapN.xy=(mapN.xy+vec2(.052,.007))*normalScale;");g.fragmentShader=g.fragmentShader.replace("#include <normal_fragment_maps>",v).replace("#include <roughnessmap_fragment>",ft.roughnessmap_fragment.replace("roughnessFactor *= texelRoughness.g;","roughnessFactor *= clamp(.617+(texelRoughness.g-.617)*2.4,.39,.85);")).replace("#include <map_fragment>",ft.map_fragment.replace("diffuseColor *= sampledDiffuseColor;","diffuseColor.rgb *= max(vec3(.22),sampledDiffuseColor.rgb*1.61-vec3(.351,.344,.299));"))}}n[a]=f})),n}function Fv(i,e){let t=atob(Zr.data),n=new Uint8Array(t.length);for(let m=0;m<t.length;m++)n[m]=t.charCodeAt(m);let r=Jn(n),s=r.buffer,o=r.byteOffset;function a(m,d){o&1&&o++;let _=new m(s,o,d);return o+=_.byteLength,_}let c={},l=[];function u(m,d,_){new Mt().fromArray(_).decompose(m.position,m.quaternion,m.scale),d.add(m)}for(let[m,d]of Object.entries(Zr.nodes)){let _=new Xt;_.name=m,c[m]=_,u(_,c[d.parent]||i,d.m)}for(let[m,d,_,w,x,L,E,C,z,T]of Zr.meshes){let S=new Ct,P=a(Uint16Array,_*3),F=new Float32Array(_*3);for(let R=0;R<P.length;R+=3)F[R]=P[R]/65535*C+x,F[R+1]=P[R+1]/65535*z+L,F[R+2]=P[R+2]/65535*T+E;S.setAttribute("position",new ut(F,3)),S.setAttribute("normal",new ut(a(Int8Array,_*3),3,!0));let N=a(Int16Array,_*2),V=new Float32Array(_*2);for(let R=0;R<V.length;R++)V[R]=N[R]/4096;S.setAttribute("uv",new ut(V,2)),S.setIndex(new ut(a(Uint16Array,w),1));let ie=new ht(S,e[d]);ie.material.isMeshStandardMaterial&&!ie.material.transparent&&(ie.castShadow=!0,ie.receiveShadow=!0),ie.name=m+" \u2022 "+d,c[m].add(ie)}for(let m of Zr.targets){let d=m.node==="consoleFace"&&m.code==="KeyK"&&m.size[0]>.1,_=m.node==="consoleFace"&&Uc.includes(m.code)&&m.size[0]<.03,w=d?[.143,.033,.001]:_?[.0233,.0175,.001]:m.size,x=new ht(new zi(...w),e.black);x.visible=!1,x.userData.code=d?"KeyO":m.code,u(x,c[m.node],m.m),_&&(x.position.z=.021),l.push(x)}let h=new ht(new zi(.074,.086,.024),e.black);h.userData.code="Digit5",h.position.y=-.102,h.visible=!1,c.branch.add(h),l.push(h);let f=[],p=[],g=c.stalks1.children.filter(m=>m.visible&&m.isMesh);function v(m){f.length=0,m.intersectObjects(l,!1,f);let d=f[0]?.object;if(d===h&&!c.branch.visible)return null;if(d?.parent===c.stalks1){let _=f.find(w=>w.object.parent===c.consoleFace&&(w.object.userData.code==="KeyO"||Uc.includes(w.object.userData.code)));if(_&&(p.length=0,m.intersectObjects(g,!1,p),!p.length||p[0].distance>_.distance))return _.object.userData.code}return d?.userData.code??null}return{nodes:c,pick:v}}async function Ff(i,e){let t={value:new $},n=await zv(e,t),{nodes:r,pick:s}=Fv(i,n),{sideGlass:o,branch:a,spd:c,tach:l,temp:u,left:h,right:f,bright:p,controls:g,volume:v,fogKey:m,haz:d,shifter:_,ignition:w,rack:x,wheel:L}=r,{brakeStrip:E,dial:C,rimMat:z,needleMat:T,amber:S,defog:P,hazard:F}=n,N=n.readout.map,V=n.lcdMat.map,ie=n.clockMat.map,R=Uv(V),A=(Je,_e)=>Array.from({length:_e},(we,et)=>r[Je+et]),D=A("warn",4),y=A("win",4),j=A("stalks",2),re=A("rockers",2),Z=A("fans",3),Q=A("littleKeys",6),Y=.172,k=$r(256,256),q=new ht(new Ia(.0218,48),new yn({map:k}));q.position.set(0,-.005,.0355),L.add(q);let B=-1;function U(Je){if(B===Je)return;B=Je,q.visible=!!Je;let _e=k.image.getContext("2d");if(_e.fillStyle="#14171a",_e.fillRect(0,0,256,256),_e.strokeStyle="#cdd4db",_e.lineWidth=8,Je===2){_e.beginPath(),_e.arc(128,128,105,0,Math.PI*2),_e.stroke();for(let we=0;we<3;we++){let et=2*Math.PI*we/3;_e.beginPath(),_e.moveTo(128,128),_e.lineTo(128+104*Math.sin(et),128-104*Math.cos(et)),_e.stroke()}}else Je===1&&(_e.fillStyle="#741709",_e.fillRect(59,38,138,180),_e.strokeRect(59,38,138,180),_e.beginPath(),_e.moveTo(164,69),_e.lineTo(96,105),_e.lineTo(164,158),_e.lineTo(79,180),_e.stroke());k.needsUpdate=!0}let G=await Nf(x,t,await Nc()),ne=Fu(n,G.materials,a),ve=new Ua(12375807,5782827,.5),te=new Fa(16764036,1),Me=new za(16741428,.007,.57,1.45);te.position.set(-.38,.56,-.45),Me.position.set(.015,-.257,-.589),i.add(ve,te,Me),te.castShadow=!0,Object.assign(te.shadow.camera,{near:.075,far:28,left:-1.48,right:1.48,top:1.48,bottom:-1.48}),te.shadow.camera.updateProjectionMatrix(),te.shadow.mapSize.set(1024,1024),te.shadow.bias=-75e-6,te.shadow.normalBias=.00182,te.shadow.radius=2.1;let O=new ot(16759158),Ce=new ot(12771071),ye=new ot(12897249),xe=new ot(14992548);te.shadow.autoUpdate=!1;let fe,Te=-10,ue=-10,I=-10,b=0,X=0,K=-1,le=0,oe=1,Pe=1,be=0,Se=0,Xe=0,Ae=0,De=0,ke="",We="",Fe=null,it=0,$e=0,at=eo(),ee=eo(),Re=eo(),pe=eo(0,0,1),me=new zn,Ne=new zn,ze=new Sn,tt=Je=>Je<=0?0:Je>=1?1:Je*Je*(3-2*Je);function mt(Je,_e,we,et){U(_e.model||0),ne(we,et);let Pt=we.time,Et=!!(_e.running||_e.starting),Tt=Et||we.light;Je=Kt(.066,on(0,Je));let Ft=on(0,Kt(1,we.lamp||0)),tn=we.lampX??-2.7,Nt=we.lampZ??-4.9,ln=we.day||Ft>.004,vn=Oi(_e.speed)<.12&&Oi(_e.yawRate)<.012&&Oi(ue-_e.steer)<.001&&Oi(Ft-I)<.02&&be<=0&&we.radioTouch<=0;te.shadow.needsUpdate=ln&&(!vn||Pt-Te>.14||Pt<.15||fe!==we.day),fe=we.day,te.shadow.needsUpdate&&(Te=Pt,ue=_e.steer,I=Ft),te.intensity=Ft*(2.482+.75*(1-tt((Nt+4.1)*.4))),te.color.lerp(we.cold?Ce:O,Math.min(1,Je*12)),te.position.lerp(at.set(tn,5.2,Nt),Math.min(1,Je*21.5)),t.value.set(tn,Nt,Kt(1,Ft*2.18)),ve.color.lerpColors(ye,xe,(we.light?.174:0)+.24*Ft*(we.cold?0:1)),E.color.setHex(_e.brake>.07?11869198:1508356);let Rt=(we.brightness??1)**1.88;if(ve.intensity=(.778+Ft*.44+(we.light?.06:0))*Rt,ve.groundColor.setHex(8218718),te.intensity*=Rt,we.day){let{x:Ie,y:Be,z:je}=tr,ct=Qn(_e.yaw),rt=Qa(_e.yaw);te.position.set(rt*Ie+ct*je,Be,rt*je-ct*Ie).multiplyScalar(5.2),te.color.setHex(16770758),te.intensity=2.28*Rt,ve.color.setHex(15003647),ve.groundColor.setHex(12044250),ve.intensity=2.85*Rt}Me.intensity=Tt?.0098:96e-5,n.green.color.setHex(2446902).multiplyScalar(.47+.56*Ft),n.green.emissive.setHex(266758).multiplyScalar(.52+.65*Ft);let nn=Tt?_e.starting?.75:1.14:.46;C.color.setScalar(nn),z.color.setHex(16756325).multiplyScalar(nn),T.color.setHex(16731929).multiplyScalar(nn),T.color.multiplyScalar(1.03+Ft*.13),S.color.setHex(15362343).multiplyScalar(nn),c.rotation.z=-(134+Kt(1,Math.hypot(_e.speed,_e.lateral)*3.6/260)*272)*Pc,l.rotation.z=-(169+Kt(1,_e.rpm/7e3)*202)*Pc;let dn=_e.running?Kt(20,(.75+_e.rpm*19e-5+(_e.engineLoad||0)*_e.rpm*.0059)*100/on(5,Oi(_e.speed)*3.6)):0;if(le+=(dn-le)*(1-Math.exp(-Je*4.3)),r.economy.rotation.z=(-137+94*le/20)*Pc,b+=on(0,(_e.distance||0)-on(0,X)),X=_e.distance||0,n.mileage.color.setScalar(nn),n.trip.color.setScalar(nn),K!==Math.floor(b/100)){K=Math.floor(b/100);let Ie=(Be,je,ct)=>{let rt=n[Be].map,gt=rt.image.getContext("2d");gt.fillStyle="#050403",gt.fillRect(0,0,456,120),gt.shadowColor="#ff5604",gt.shadowBlur=6,Cn(gt,je,228,rt.image.height*.52,ct,"#ff883a","bold","Menlo, monospace"),rt.needsUpdate=!0};Ie("mileage",String(241586+Math.floor(b/1e3)),104),Ie("trip",((894+K)/10%1e3).toFixed(1).padStart(5,"0"),73)}u.rotation.z+=(Et?1.55-u.rotation.z:2.49-u.rotation.z)*Je*.077,h.visible=!!((we.turn===-1||we.turn===2)&&we.blink||_e.starting),f.visible=!!((we.turn===1||we.turn===2)&&we.blink||_e.starting),p.visible=we.light===2||!!_e.starting,D[0].visible=!!_e.starting||_e.damage>.53,D[1].visible=!!_e.starting||_e.hand>.1||_e.damage>.28,D[2].visible=!!_e.starting||!!_e.disabled,D[3].visible=!!_e.starting||_e.damage>.73;let st=_e.gear===-1?"R":_e.gear===0?"N":String(_e.gear),Oe=_e.disabled?"\u0420\u0415\u041C\u041E\u041D\u0422 \u2022 "+(we.repairKey||"M"):_e.damage>.3?"CHECK CONTROL":_e.starting?"CHECK":Et?"\u2212 12.5 \xB0C":"",W=st+" "+Oe+" "+we.clock;if(ke!==W){let Ie=N.image.getContext("2d");Ie.fillStyle="#080608",Ie.fillRect(0,0,640,54),Ie.shadowColor="#ff3f18",Ie.shadowBlur=6,Cn(Ie,st,47,29,39,"#ff8c3a","bold","Menlo, Courier New, monospace"),Cn(Ie,Oe,302,29,31,"#ff7334","bold","Menlo, Courier New, monospace"),Cn(Ie,we.clock,550,29,37,"#ff8030","bold","Menlo, Courier New, monospace"),N.needsUpdate=!0,ke=W}if(We!==we.clock){let Ie=ie.image.getContext("2d");Ie.fillStyle="#0a0808",Ie.fillRect(0,0,420,184),Ie.shadowColor="#ff570e",Ie.shadowBlur=7,Cn(Ie,we.clock,210,78,99,"#ff762d","bold","Menlo, Courier New, monospace"),Cn(Ie,"H R   \u2022   M I N",210,149,20,"#e87332"),ie.needsUpdate=!0,We=we.clock}Fe!=null&&Fe!==we.volume&&(it=1.14),it=on(0,it-Je),R(we,it>0&&!we.ym),Fe=we.volume;let M=we.radioTouch||0,H=Uc.indexOf(we.radioKey);M>0&&H>=0&&(oe=H);let se=tt(Kt((.38-M)/.055,(M-.22)/.05));for(let Ie=0;Ie<Q.length;Ie++){let Be=Ie===oe?se:0;Q[Ie].position.z=.018-.0032*Be,n["label_littleKeys"+Ie].color.setScalar(1+Be*.86)}v.rotation.z=2.5-we.volume*5,Z[1].rotation.z=2.14-we.heat*1.395,Z[0].rotation.z=Z[2].rotation.z=.87-we.heat*.69,P.color.setHex(we.defrost?16764007:9322002),m.position.z=we.defrost?.005:.008,F.color.setHex(we.turn===2&&we.blink?16730646:9970713),d.position.z=we.turn===2?.006:.009,re[0].rotation.x=we.light?-.24:.24,re[1].rotation.x=we.light===2?-.25:.25,w.rotation.z=_e.starting?-1.05:_e.running?-.58:0,j[0].rotation.z=Oi(we.turn)===1?-we.turn*.12:0,j[0].rotation.y=we.light===2?-.052:0,j[1].rotation.z=.035*we.wiper+(we.wipe||0)*.045,o.position.y=-.187-we.window*.446;for(let Ie=0;Ie<y.length;Ie++)y[Ie].rotation.x=(Ie%2?we.window:we.window-1)*.17;let ae=on(1,Math.ceil(120*Je)),J=Je/ae;for(let Ie=0;Ie<ae;Ie++)Ae+=J*((-9.81*Qn(Se)-on(-14,Kt(14,_e.ax))*Qa(Se))/.126-2.86*Ae),De+=J*((-9.81*Qn(Xe)-on(-14,Kt(14,_e.az))*Qa(Xe))/.126-3.33*De),Se=Kt(.9,on(-.9,Se+J*Ae)),Xe=Kt(.79,on(-.65,Xe+J*De));a.rotation.set(we.studio?0:Xe,we.studio?-.345:-.295+Qn(Pt*1.43)*.052+Se*.43,we.studio?0:Se,"ZXY"),x.position.y=-.288+(_e.starting?42e-5:_e.running?8e-5:0)*Qn(Pt*82.4);let Ee=_e.handAngle||0;L.rotation.z=Ee,$e=Oi(_e.handRate||0),_e.gear!==Pe&&(be=.57,Pe=_e.gear),be=on(0,be-Je);let Le=tt(Kt(be/.21,(.57-be)/.18)),Ve=tt(Kt((we.radioTouch||0)/.22,(.6-(we.radioTouch||0))/.22)),Ye=_e.gear<0?-.24:(Math.ceil(_e.gear/2)-2)*.206,Ze=_e.gear<0||_e.gear%2?-.17:.17;_.rotation.z+=(-Ye-_.rotation.z)*Kt(1,Je*13),_.rotation.x+=(Ze-_.rotation.x)*Kt(1,Je*13),x.updateMatrix(),me.copy(x.quaternion).invert();for(let Ie=0;Ie<2;Ie++){let Be=G[Ie],{hand:je,sleeve:ct,d:rt}=Be,gt=rt*(Ie?.438:.452),xt=rt*Ee,He=tt((xt-.23)/.69),zt=Ee*(1-.36*He),dt=gt+zt,ce=He*(.092+.125*Kt(1,$e*.18));if(je.position.set(rt*(Y+.021*ce)*Qa(dt),rt*(Y+.021*ce)*Qn(dt),ce*.022),je.rotation.set(0,0,dt),Ie&&(Le||Ve)){let he=tt((on(Le,Ve)-.13)/.87);if(Ve>=Le){Ne.setFromEuler(ze.set(-.13,-.22,.13));let de=Re.set(.016,.033,-.079).applyQuaternion(Ne).applyQuaternion(x.quaternion);at.copy(Q[oe].position),at.z+=.0048,at.applyQuaternion(g.quaternion).add(g.position).sub(de)}else at.set(0,.151,0).applyQuaternion(_.quaternion).add(_.position),Ne.setFromEuler(ze.set(-.44,-.69,.44));at.sub(x.position).applyQuaternion(me),je.position.lerp(at,he),je.position.x+=.067*Qn(he*Lc),je.position.z+=.089*Qn(he*Lc),je.quaternion.slerp(Ne,he)}Be.update?.(Je,_e,we,{release:ce,shifting:Le,radio:Ve,th:dt,steerV:$e}),Re.set(rt*.001,-.075,.082).applyQuaternion(je.quaternion).add(je.position),ct.position.copy(Re),ee.set(rt*.201,-.145,.592).sub(Re),ct.scale.z=ee.length()/.42,ct.quaternion.setFromUnitVectors(pe,ee.normalize())}}return{update:mt,pick:s}}function kf(i,e=()=>[],t=()=>{}){let n=(U,G,ne)=>Math.max(G,Math.min(U,ne)),r=U=>n(U,0,1),s=(U,G,ne,ve)=>U+(G-U)*(1-Math.exp(-ne*ve)),o={wet:[.96,.012,.0024,.085],packed:[.66,.019,.004,.111],loose:[.51,.044,.009,.147],ice:[.24,.009,.0017,.07],slush:[.435,.057,.012,.171]},a=120/3.6;function c(){let U=Math.hypot(y.speed,y.lateral);if(U>a){let G=a/U;y.speed*=G,y.lateral*=G}}let l=1510,u=2450,h=9.81,f=.317,p=3.23,g=[0,4.23,2.52,1.66,1.22,1],v=2.76,m=.54,d=[[-.745,1.346],[.745,1.346],[-.748,-1.414],[.748,-1.414]].map(([U,G])=>({side:U,fwd:G})),_=0,w=0,x=0,L=0,E,C,z,T,S,P,F,N,V,ie,R=0,A=0,D=0,y={wheels:d,reset:Z,repair:Q,ignite:Y,shift:k,step:B,tune:j,model:0};function j(U){y.model=U;let G=[[1510,2450,.317,3.23,.745,1.346,1.414],[970,1375,.302,3.91,.678,1.212,1.212],[2050,3670,.349,2.93,.8,1.52,1.52]][U];l=G[0],u=G[1],f=G[2],p=G[3],v=G[5]+G[6],d.forEach((ne,ve)=>{ne.side=(ve%2?1:-1)*(G[4]+(!U&&ve>=2?.003:0)),ne.fwd=ve<2?G[5]:-G[6]}),Z(y.x,y.z,y.yaw)}function re(){let U=Math.cos(y.yaw),G=Math.sin(y.yaw);for(let ne of d)ne.x=y.x+ne.side*U+ne.fwd*G,ne.z=y.z+ne.side*G-ne.fwd*U,ne.surface=i(ne.x,ne.z)||"packed"}function Z(U=0,G=0,ne=0){Object.assign(y,{x:U,z:G,yaw:ne,gear:1,running:!1,rpm:0,starting:0,distance:0,throttle:0,brake:0,clutch:0,hand:0}),Q()}function Q(){Object.assign(y,{lateral:0,speed:0,steer:0,yawRate:0,ax:0,az:0,pitch:0,roll:0,heave:0,slip:0,drift:0,damage:0,dent:[0,0,0,0,0,0],leftLight:1,rightLight:1,pull:0,disabled:!1,shock:0,shiftTime:0,rumble:0,feedback:0,handAngle:0,handRate:0,bankDrag:0,bankLoad:0}),R=A=D=0,_=w=x=L=E=C=z=T=S=P=F=N=V=ie=0;for(let U of d)Object.assign(U,{load:l*h/4,travel:0,velocity:0,bed:0,rut:0,spray:0,spin:0,phase:0,bank:0,plume:0,shear:0,slip:0,skid:0,locked:!1,damage:0});re()}function Y(){if(y.running||y.starting>0){y.running=!1,y.starting=0;return}y.disabled||(y.starting=.56)}function k(U){if(!U||T>.18)return;let G=n(y.gear+Math.sign(U),-1,5);G===y.gear||G*y.speed<-2||(y.gear=G,T=.246,L=.76)}function q(){let U=Math.cos(y.yaw),G=Math.sin(y.yaw);for(let ne of e(y.x,y.z)){let ve=ne.x-y.x,te=ne.z-y.z,Me=ne.r+.18;if(ve*ve+te*te>(Me+2.63)**2)continue;let O=U*ve+G*te,Ce=G*ve-U*te,ye=y.model===1?.625:y.model===2?.765:.7,xe=n(O,-ye,ye),fe=n(Ce,y.model===1?-2.1:y.model===2?-2.51:-2.24,y.model===1?1.68:y.model===2?2.26:2.12),Te=xe-O,ue=fe-Ce,I=Math.sqrt(Te*Te+ue*ue);if(I>=Me)continue;I>1e-6?(Te/=I,ue/=I):(Te=O>0?-1:1,ue=0);let b=Me-I+1e-4;y.x+=b*(Te*U+ue*G),y.z+=b*(Te*G-ue*U),xe-=Te*.18,fe-=ue*.18;let X=ne.vx||0,K=ne.vz||0,le=ne.kind==="car",oe=y.lateral+y.yawRate*fe-(X*U+K*G),Pe=y.speed-y.yawRate*xe-(X*G-K*U),be=-(Te*oe+ue*Pe);if(be<=0)continue;let Se=fe*Te-xe*ue,Xe=1/l+(le?1/1450:0),Ae=be*1.13/(Xe+Se*Se/u),De=n((ue*oe-Te*Pe)/(Xe+(fe*ue+xe*Te)**2/u),-Ae*.43,Ae*.43),ke=Te*Ae-ue*De,We=ue*Ae+Te*De;y.lateral+=ke/l,y.speed+=We/l,y.yawRate=n(y.yawRate+(fe*ke-xe*We)/u,-4.7,4.7);let Fe=xe<0?-1:1,it=n(fe/1.68,-1,1),$e=r(be/(le?20:17));if(le&&ne.hit&&ne.hit(-(ke*U+We*G)/1450,-(ke*G-We*U)/1450,$e),be<.62||P>0&&$e<y.shock*.8)continue;let at=(ne.kind==="pole"?1.24:1)*$e,ee=(fe>1?0:fe<-.95?4:2)+(xe>0?1:0),Re=.12*at+1.15*at**1.8;y.dent[ee]=r(y.dent[ee]+Re),Math.abs(xe)<.44&&(y.dent[ee^1]=r(y.dent[ee^1]+Re*(1-Math.abs(xe)/.44))),y.damage=r(y.damage+Re*(fe>1?.78:.49));let pe=d[(fe<0?2:0)+(xe>0?1:0)];pe.damage=r(pe.damage+Re*(Math.abs(xe)>.48?1:.45)*(Math.abs(fe)>.6?1:.55)),pe.locked=pe.damage>.88,y.pull=n((d[1].damage-d[0].damage)*.087+(d[3].damage-d[2].damage)*.023,-.085,.085),y.leftLight=1-r((y.dent[0]-.1)*3.25),y.rightLight=1-r((y.dent[1]-.1)*3.25),(y.damage>=.94||y.dent[0]+y.dent[1]>1.5)&&(y.disabled=!0),(y.disabled||at>.79)&&(y.running=!1,y.starting=0),P=.17,y.shock=$e,V+=$e*.15,ie-=$e*it*.53,t($e,Fe,it,ne.kind)}}function B(U,G={}){L-=U,P-=U,T=Math.max(0,T-U),F-=U,y.shiftTime=T,y.shock*=Math.exp(-6.4*U);let ne=Math.abs(y.speed),ve=Math.hypot(y.speed,y.lateral),te=r(G.gas||0),Me=r(G.brake||0),O=!!G.manual,Ce=G.arcade===!0,ye=G.sport===!1?0:1,xe=r(1-Math.abs(y.drift)*4.4-Math.abs(y.yawRate)*.38-y.hand*1.3);if(!O){if(y.gear===0&&T===0&&(y.gear=1),y.gear<0){let st=Me;Me=te,te=st}if(Me>.1&&te<.1&&ne<.55&&T===0?(S+=U,S>(y.gear<0?.12:.36)&&(y.gear=y.gear<0?1:-1,S=0,T=.21,te=Me,Me=0)):S=0,y.gear>0&&T===0){let st=ne*p*g[y.gear]*30/(Math.PI*f);(!(Math.abs(y.drift)>.124||z>.145||G.hand>.3)&&L<=0||st<1260||st>6390)&&(st>2920+2710*te+126*ye&&y.gear<5?k(1):st<1370+1100*te&&y.gear>1&&k(-1))}}E=s(E,te,te>E?7+ye*4.5:13,U),C=s(C,Me,14,U),z=s(z,r(G.hand||0),20,U),y.throttle=E,y.brake=C,y.hand=z;let fe=n(G.steer||0,-1,1),Te=Ce&&!y.disabled?r((y.speed-2.8)/3.7)*(1-.67*y.damage)*(1-r(y.shock*3)):0;if(Ce){R=s(R,fe,fe*R<0?10:fe?12:7,U);let st=y.running&&y.gear>0?E*(1-r(G.clutch||0)):0;D=Math.max(z,D*Math.exp(-U*(st>.3?.87:1.55)));let Oe=r((Math.abs(R)-.28)/.72)*st;A=s(A,Oe,Oe>A?4.7:5.7,U)}else R=A=D=0;let ue=fe*y.lateral>0&&y.speed>1,I=ue?Math.min(.39,Math.abs(y.drift)*.86):0,b=.081+.509/(1+(ne/8.03)**2.13),X=G.wheel?.59:Math.min(.59,b+I),K=fe*X,le=G.wheel?35:K*y.steer<0?15:fe===0?11:9;if(G.keys){let st=Math.sign(fe),Oe=fe*y.steer<-.005;st!==w&&(_=0),w=st,_+=U;let W=r(_/(ue?.28:.375)),M=W*W*(3-2*W),H=Ce?.674+.326*M:.313+.687*M,se=fe*Math.min(.59,b*H+I*(.69+.31*M));if(Ce&&st&&G.trail!==!1){let Ee=r((Math.abs(y.drift)-.135)/.34)*Te;se+=Ee*(n(y.drift+fe*.17,-.55,.55)-se)}if(!st&&G.trail!==!1&&y.speed>1){let Ee=Math.atan2(y.lateral+1.346*y.yawRate,Math.max(3,y.speed)),Le=r((Math.abs(Ee)-.016)/.113);se=n((Ee-.115*Math.tanh(Ee/.117)-y.yawRate*.126)*Le,-.56,.56)}let ae=Ce?32:Oe?28:st===0?21:22,J=(se-y.steer)*ae*ae-x*2*ae;x=Ce?n(x+U*n(J,-38,38),-3.23,3.23):n(x+U*n(J,-19,19),-1.97,1.97),y.steer=n(y.steer+U*x,-.59,.59),!st&&Math.abs(y.steer)<8e-5&&(y.steer=0,x=0)}else{x=_=w=0;let st=K;if(Ce&&!G.wheel&&G.trail!==!1){let Oe=r((Math.abs(y.drift)-.135)/.34)*Te;st+=Oe*(n(y.drift+fe*.17,-.55,.55)-st)}y.steer+=n((st-y.steer)*(1-Math.exp(-le*U)),-U*2.24,U*2.24)}let oe=-.962*Math.tanh(y.steer*3.48),Pe=16.8;y.handRate+=(Pe*Pe*(oe-y.handAngle)-2*Pe*y.handRate)*U,y.handAngle+=y.handRate*U;let be=y.steer+y.pull;y.starting>0&&(y.starting=Math.max(0,y.starting-U),y.starting===0&&(y.running=!0,N=1)),N*=Math.exp(-3*U);let Se=p*(y.gear===-1?-3.89:g[y.gear]),Xe=Math.max(0,(d[2].spin+d[3].spin)*Se*15/Math.PI),Ae=1-r(G.clutch||0),De=y.running&&Se?Ae*r(1-T/.212)*(1-z)*r((Xe-480)/560+E*1.38):0;y.clutch=1-De;let ke=780+N*1220,We=!O&&T>0&&Se!==0,Fe=We?Math.max(ke,Math.abs(y.speed*Se)*30/(Math.PI*f)):!O&&Se&&z<.12&&Ae>.85?780+E*1570:ke+E*5640,it=y.starting>0?225:y.running?Math.max(ke,Xe*De+(1-De)*Fe,ke+E*940*De):0;y.rpm=s(y.rpm,Math.min(6770,it),y.running?13:6,U),y.rpm>6480&&(F=.087);let $e=(y.model===1?.49:y.model===2?1.64:1)*(245-6e-6*(y.rpm-4220)**2)*(1+ye*(.31+.074*r(1-ne/20)));y.firing=y.running&&!y.disabled&&F<=0,y.engineLoad=y.firing?E*(We?r(1-T/.184):1):0;let at=.34+.66*r((a-ve)/1.44);y.engineLoad*=at;let ee=y.engineLoad*$e*(1-.44*y.damage),Re=(1-E)*Math.min(31,Xe*.009),pe=1-r((y.rpm-5670)/860)*.45,me=O?1:y.gear===1?.65+.14*ye:y.gear===-1?.52-.06*ye:y.gear===2?.92+.05*ye:1,Ne=De*(ee*pe*me-Re)*Se*.91/f,ze=n((d[3].spin-d[2].spin)*41,-220-Math.abs(Ne)*.14,220+Math.abs(Ne)*.14),tt=l*h,mt=0,Je=0,_e=0,we=0,et=0,Pt=0,Et=0,Tt=0,Ft=0;for(let st=0;st<4;st++){let Oe=d[st],W=st>=2,M=st&1,[H,se,ae,J]=o[Oe.surface]||o.packed,Ee=Oe.bed+ae*(Math.sin(Oe.x*2.14-Oe.z*1.93)+.56*Math.sin(Oe.x*6.52+Oe.z*6.72)+.24*Math.sin(Oe.z*19.8-Oe.x*14.6)),Le=l*m*((W?1:-1)*y.az/(v*2)+(M?-1:1)*y.ax/2.98),Ve=tt*(W?.244:.256)+Le,Ye=Ee+Le/40500;Oe.velocity+=((Ye-Oe.travel)*830-Oe.velocity*35)*U,Oe.travel+=Oe.velocity*U,Oe.load=Math.max(220,Ve+n(Ee-Oe.travel+Le/40500,-.026,.026)*23800),Et+=Oe.travel*.25,Tt+=(M?-1:1)*Oe.travel*.33,Ft+=(W?1:-1)*Oe.travel*.181;let Ze=W?0:be*(1+(M?1:-1)*be*.24),Ie=Math.cos(Ze),Be=Math.sin(Ze),je=y.lateral+y.yawRate*Oe.fwd,ct=y.speed-y.yawRate*Oe.side,rt=je*Ie-ct*Be,gt=je*Be+ct*Ie,xt=H*Oe.load*(l*h/(4*Oe.load))**.14*(1-Oe.damage*.27),He=n((W?C*.89+z*1.7:C*1.22)+(Oe.locked||y.disabled?1.6:0),0,1.7),zt=W?Ne*.5+(st===2?ze:-ze):0,dt=Oe.spin*f-gt,ce={packed:.355,wet:.12,slush:.365,loose:.31,ice:.11}[Oe.surface]||0,he=xt*(1+ye*ce*(.32+.68*xe));if(Ce&&(mt+=xt/tt,W&&y.gear>0&&zt>0&&(he*=1+(.236+.157*ye)*xe*r((21-ne)/10))),W&&!O&&E>.14&&zt*gt>=-.25){let sr=Math.abs(dt),ar=xe*r((sr-.45-.062*ne)/(.98+.04*ne)),wi=he*(.98-.16*r(sr/5));zt+=(n(zt,-wi,wi)-zt)*ar}let de=He*(4200+350*ye),Ue=zt+dt*25/U;Ue-=n(Ue+gt*l/(4*U),-de,de);let ge=r(Math.abs(dt)/(3+Math.abs(gt)*.55)),qe=Math.atan2(rt,Math.max(3.6,Math.abs(gt))),Qe=W?.385:.224;Oe.shear=s(Oe.shear,qe,Math.max(6.7,Math.abs(gt))/Qe,U);let Ke=Oe.shear/J*(W?1.135:.924),pt=he*(1-.16*ge)*(1-.24*r(Math.abs(Ke)/2)),vt=n(Ue,-pt,pt),Gt=zt-vt,cn=Oe.spin*f+Gt*U/25;Oe.spin=n(cn-n(cn,-de*U/25,de*U/25),-70,83)/f,(Oe.locked||y.disabled)&&(Oe.spin=0),Oe.phase=(Oe.phase+Oe.spin*U)%(Math.PI*2);let St=Math.abs(vt/he),ei=W?ge*E*(1-z):0,Mi=Math.sqrt(Math.max(.064,1-(.323+.09*ei)*St*St))*(1-.047*ge)*(1-(W?z*.695:0)),xn=r((Math.abs(Ke)-1.34)/3.48),Jr=1-(W?.07:.307)*xn,Bi=-xt*Mi*Math.tanh(Ke*1.54)*Jr;W||(et-=Bi*.044/(1+.56*Ke*Ke));let ir=(se*(1-.31*Oe.rut)*Oe.load+Oe.damage*140)*Math.tanh(gt*1.7),rr=Bi*Ie+(vt-ir)*Be,bi=(vt-ir)*Ie-Bi*Be;Je+=rr,_e+=bi,we+=Oe.fwd*rr-Oe.side*bi,Oe.skid=ge,Oe.slip=Math.max(ge,r((Math.abs(qe)-J*.75)/.43)),W&&(Pt=Math.max(Pt,Oe.slip))}if(Je-=y.lateral*ve*1.65,_e-=y.speed*ve*.44,Te>0){let st=y.speed/ve,Oe=y.lateral/ve,W=Je*Oe+_e*st,M=Je*st-_e*Oe,H=r((ve-3.9)/4.5),se=r(Math.abs(y.drift)/.49),ae=R*mt*tt*(1.12+.18*H)*(1-.24*z);M+=(ae-M)*Te*(.39+.32*se);let J=y.running&&y.gear>0?E*Ae*(1-z)*(1-C)*r(1-T/.21):0,Ee=r((22-ve)/9),Le=ne*Se*30/(Math.PI*f),Ve=r((6510-Le)/530),Ye=$e*me*Se*.91/f*Ve,Ze=l*mt*J*(1-.65*y.damage)*(.17+Ee*2.36);W+=Te*se*n(Ze-W,0,Math.max(0,Math.min(Ye,tt*mt*.69)))*J,Je=M*st+W*Oe,_e=W*st-M*Oe;let Ie=.53*A,Be=D*(.609-.456*A),je=R*H*(.079+Ie+Be)*n(1.165-.257*mt,.894,1.061),ct=M/(ve*l),rt=(je+y.drift)*(fe===0?3.17:R*y.drift>0?3.25:3.85),gt=ct+1.52*Math.tanh(rt/1.52),xt=7.6+mt*4.1,He=u*xt*(gt-y.yawRate);we+=Te*.884*(He-we)}if(ve>.001&&y.bankDrag>0){let st=l*Math.min(ve/U,y.bankDrag*(.96+.38*ve)*Math.tanh(ve*1.6));Je-=st*y.lateral/ve,_e-=st*y.speed/ve;let Oe=d[1].bank+d[3].bank-d[0].bank-d[2].bank;we+=n(Oe*st*.076,-960,960)*Math.tanh(y.speed)}let tn=Je/l,Nt=_e/l;y.ax=s(y.ax,tn,8,U),y.az=s(y.az,Nt,8,U),V+=((Et-y.heave)*98-V*13)*U,y.heave+=V*U,ie+=((Ft-y.pitch)*122-ie*14)*U,y.pitch+=ie*U,y.roll=s(y.roll,Tt,9,U),y.feedback=s(y.feedback,n(et/154,-1,1),29,U),y.rumble=s(y.rumble,Math.abs(Et-y.heave)*75,8,U),y.slip=s(y.slip,Pt,9,U);let ln=y.lateral+U*tn,vn=y.speed+U*Nt;y.yawRate+=U*we/u;let Rt=U*y.yawRate,nn=Math.cos(Rt),dn=Math.sin(Rt);if(y.lateral=nn*ln-dn*vn,y.speed=nn*vn+dn*ln,ve<.024&&Math.abs(y.yawRate)<.06&&Math.abs(Ne)<100){y.lateral=y.speed=y.yawRate=0;for(let st of d)st.spin=0}c(),y.yaw+=Rt,y.x+=U*(Math.cos(y.yaw)*y.lateral+Math.sin(y.yaw)*y.speed),y.z+=U*(Math.sin(y.yaw)*y.lateral-Math.cos(y.yaw)*y.speed),y.distance+=ve*U,q(),c(),re(),y.drift=Math.atan2(y.lateral,Math.max(1.5,Math.abs(y.speed)))}return Z(),y}var Of=globalThis.__data.samples;function Bf(i,e={}){let t=(ce,he=0,de=1)=>Math.min(de,Math.max(he,ce)),n=Math.sin,r=Math.random,s=[{title:"NEVA",bpm:86,root:38,swing:.055,chords:[[0,3,7,10,14],[-4,0,3,7,10],[-9,-2,2,5,9],[-2,2,5,9,14]],lead:[15,0,0,14,0,10,0,0,0,7,0,10,0,0,0,0,0,0,0,7,10,0,14,0,12,0,0,0,0,0,0,0]},{title:"VIADUCT",bpm:108,root:33,swing:0,chords:[[0,3,7,10,14],[3,7,10,14,17],[-2,2,5,9,14],[-4,0,3,7,14]],lead:[19,0,0,15,0,0,14,0,12,0,7,0,0,0,10,0,9,0,0,12,0,0,14,0,0,7,0,12,0,0,0,0]},{title:"BLUE HOUR",bpm:71,root:40,swing:.09,chords:[[-4,0,3,7,14],[-2,2,5,7,12],[0,3,7,14,19],[-5,2,5,7,10]],lead:[0,0,7,0,0,0,10,0,0,0,14,0,0,0,0,0,15,0,14,0,0,0,0,0,10,0,0,0,7,0,0,0]}],o,a,c,l,u,h,f,p,g,v,m,d,_,w,x,L,E,C,z,T,S,P,F,N,V,ie,R,A=[],D="",y=0,j=0,re=0,Z,Q,Y,k,q,B,U,G,ne=!1,ve,te,Me,O,Ce,ye,xe,fe=!0,Te=-1,ue,I,b,X,K,le,oe=!1,Pe=!1,be=0,Se=!1,Xe=0,Ae=0,De=0,ke=!1,We=!1,Fe=-1,it=-1,$e=!1,at=!1,ee=0,Re={},pe={},me={},Ne=(ce,he,de)=>{let Ue=t((ce-he)/(de-he));return Ue*Ue*(3-2*Ue)},ze={};for(let[ce,[he,de,Ue]]of Object.entries(Of)){let ge=atob(Ue),qe=new Float32Array(ge.length/2);for(let Qe=0;Qe<qe.length;Qe++)qe[Qe]=(ge.charCodeAt(Qe*2)|ge.charCodeAt(Qe*2+1)<<24>>16)/32768;ze[ce]=[he,qe],me[ce]=de*20}i.playing=!1,i.audioError="",i.radioFx=t(i.radioFx??.67);let tt=ce=>ce.name.replace(/\.[^.]+$/,"")||"AUX",mt=()=>[...s.map(ce=>ce.title),...A.map(tt)];function Je(){let ce=s[y];i.trackIndex=y,i.trackTitle=ce?.title||tt(A[y-s.length]),i.track=String(y+1).padStart(2,"0")+"  "+i.trackTitle,i.trackTime=0,i.trackDuration=ce?7680/ce.bpm:0}Je();let _e=()=>o.currentTime;function we(ce,he,de=.038){Number.isFinite(he)&&ce.goal!==he&&(ce.setTargetAtTime(he,_e(),de),ce.goal=he)}function et(ce,he=0){let de=o.createGain();return de.gain.value=he,ce&&de.connect(ce),de}function Pt(ce,he=0){let de=o.createStereoPanner();return de.pan.value=he,de.connect(ce),de}function Et(ce,he,de,Ue=.75){let ge=o.createBiquadFilter();return ge.type=he,ge.frequency.value=de,ge.Q.value=Ue,ge.connect(ce),ge}function Tt(ce,he,de,Ue){let ge=o.createDelay(1),qe=et(Et(ce,"lowpass",Ue),de);return ge.delayTime.value=he,ge.connect(qe),{d:ge,mix:qe}}function Ft(ce){return o.createPeriodicWave(new Float32Array(ce.length+1),new Float32Array([0,...ce]))}function tn(ce,he){let de=o.createOscillator();return typeof ce=="string"?de.type=ce:de.setPeriodicWave(ce),de.frequency.value=he,de}function Nt(ce){let he=o.createBuffer(1,Math.round(o.sampleRate*2.77),o.sampleRate),de=he.getChannelData(0),Ue=0;for(let ge=0;ge<de.length;ge++)ce&&(Ue*=.991,r()<.0017&&(Ue+=r()*.84)),de[ge]=(r()*2-1)*(ce?Math.min(1,Ue+.024):1);return he}function ln(ce,he=1){let de=o.createBufferSource();return de.buffer=ce,de.loop=!0,de.playbackRate.value=he,de}function vn(ce,he,de,Ue,ge,qe){let Qe=et(ce),Ke=Ue&&Et(Qe,Ue,ge,qe),pt=he===x,vt=pt?ln(he,de):tn(he,de);return vt.connect(Ke||Qe),pt?vt.start(0,r()*he.duration):vt.start(),{n:vt,g:Qe.gain,p:pt?vt.playbackRate:vt.frequency,b:Ke?.frequency}}function Rt(ce,he,de,Ue,ge=.04){we(ce.g,he,ge),we(ce.p,de,ge),ce.b&&we(ce.b,Ue,ge)}function nn(ce,he,de,Ue,ge,qe=.002,Qe=null,Ke=null){let pt=et(he);ce.connect(pt);let vt=pt.gain;vt.setValueAtTime(1e-5,Ue),vt.linearRampToValueAtTime(Math.max(1e-4,de),Ue+qe),vt.exponentialRampToValueAtTime(1e-5,Ue+ge),Ke&&Qe&&(ce.frequency.setValueAtTime(Qe,Ue),ce.frequency.exponentialRampToValueAtTime(Ke,Ue+ge*.52)),ce.buffer?ce.start(Ue,r()*ce.buffer.duration):ce.start(Ue),ce.stop(Ue+ge+.012)}function dn(ce,he,de,Ue,ge,qe="sine",Qe=l,Ke=.002){nn(tn(qe,ce),Qe,de,Ue,ge,Ke,ce,he)}function st(ce,he,de,Ue,ge,qe=l,Qe=.0015,Ke="bandpass"){let pt=ln(x);nn(pt,Et(qe,Ke,ce,he),de,Ue,ge,Qe)}function Oe(ce,he,de=0,Ue=0,ge=ce){let qe=pe[ce],Qe=et(de?Pt(he,de):he),Ke=o.createBufferSource();Ke.buffer=qe,Ke.loop=!0,Ke.connect(Qe),Ke.playbackRate.value=me[ce]?780/me[ce]:1,Ke.start(0,Ue),Re[ge]={n:Ke,g:Qe.gain,p:Ke.playbackRate}}function W(ce,he,de=l,Ue=1,ge=0,qe=0,Qe=0){let Ke=o.createBufferSource(),pt=et(ge?Pt(de,ge):de,he);return Ke.buffer=pe[ce],Ke.playbackRate.value=Ue,Ke.connect(pt),Ke.start(_e()+.002+qe,Qe),pt.gain}function M(){ve=et(c),te=et(ve,1),Ce=o.createDynamicsCompressor(),Ce.threshold.value=-17,Ce.ratio.value=1,Ce.knee.value=9,Ce.attack.value=.012,Ce.release.value=.195,Ce.connect(te),m=et(null,1),Me=et(Ce,1),O=et(Ce),m.connect(Me),ue=Et(O,"lowpass",6650,-1);let ce=(qe,Qe,Ke,pt)=>{let vt=Et(qe,"peaking",Qe,Ke);return vt.gain.value=pt,vt};K=ce(ue,1740,.91,2.7);let he=X=ce(ce(K,550,.84,-1.8),154,.99,3.8),de=o.createWaveShaper();de.curve=Float32Array.from({length:4097},(qe,Qe)=>{let Ke=Qe/2048-1;return .51*Math.tanh(Ke*(2.64+.38*Ke))}),b=Et(he,"highpass",73,-1),de.connect(b),I=Et(de,"lowpass",9100,-1);let Ue=et(I,.69);Ue.channelCount=1,Ue.channelCountMode="explicit",m.connect(Ue),m.connect(et(I,.31));for(let[qe,Qe,Ke]of[[-.66,.0042,.074],[.48,.0073,.057]]){let pt=Tt(Pt(he,qe),Qe,Ke,3250);Ue.connect(pt.d)}ye=Et(O,"highpass",930,-2),le=et(ye),xe=vn(Et(ye,"lowpass",7780,-2),x,1.1,"bandpass",4220,.93);let ge=tn("sine",.59);ge.connect(et(xe.b,575)),ge.start(),H()}function H(){let ce=t(i.radioFx??.67);if(ce===Te)return;let he=ce*ce,de=1+2.45*ce,Ue=.73*10**(-.37*(1-1/de)),ge=(qe,Qe)=>{Te<0?qe.value=Qe:we(qe,Qe,.018)};ge(Me.gain,1-ce),ge(O.gain,ce),ge(Ce.ratio,de),ge(ue.frequency,8120-5140*he),ge(I.frequency,10220-6610*he),ge(b.frequency,52+116*he),ge(X.frequency,136+115*he),ge(X.gain,3.4+2.8*he),ge(K.gain,1.9+3.1*he),ge(te.gain,Ue),ge(xe.g,.004+.025*he),ge(le.gain,.36+.64*he),Te=ce}function se(){let ce=_e()+.002,he=Et(le,"bandpass",1560,1.35),de=ln(x),Ue=et(he);de.connect(Ue),de.start(ce,r()*x.duration),de.stop(ce+.257);for(let[ge,qe,Qe]of[[0,1130,0],[16,2690,.24],[53,5810,.16],[78,3290,.07],[96,2030,.225],[165,3980,.025],[245,2540,0]])he.frequency.linearRampToValueAtTime(qe,ce+ge*.001),Ue.gain.linearRampToValueAtTime(Qe,ce+ge*.001);st(3700,.72,.14,ce+.059,.24,le,.017),dn(1860,910,.024,ce+.032,.21,"sine",le,.018)}function ae(){o=new(globalThis.AudioContext||globalThis.webkitAudioContext)({latencyHint:"interactive"});for(let[de,[Ue,ge]]of Object.entries(ze))(pe[de]=o.createBuffer(1,ge.length,Ue)).copyToChannel(ge,0),delete ze[de];x=Nt(!1),a=o.createDynamicsCompressor(),a.threshold.value=-10,a.ratio.value=5,a.knee.value=10,a.attack.value=.003,a.release.value=.18;let ce=o.createWaveShaper();ce.curve=Float32Array.from({length:4097},(de,Ue)=>.963*Math.tanh((Ue/2048-1)*1.11)),a.connect(ce),ce.connect(o.destination),c=et(Et(a,"highpass",27,.57),i.paused?0:.94),d=et(c,e.motorLevel??1),_=et(c,e.roadLevel??.9),w=et(c,e.fxLevel??.8),l=et(w,1),h=Et(_,"lowpass",1400,.64),u=et(h,.46),f=Et(d,"lowpass",1720,.61),p=et(f,1),T=Et(d,"lowpass",490,.72),g=et(T,.57);for(let[de,Ue,ge,qe]of[[-.67,.0036,.14,3600],[.72,.0087,.118,3020],[.23,.015,.089,1960]]){let Qe=Tt(Pt(w,de),Ue,ge,qe);l.connect(Qe.d)}C=Tt(Pt(d,-.76),.061,.035,1650),z=Tt(Pt(d,.75),.103,.028,1920),p.connect(C.d),g.connect(z.d),p.connect(z.d),g.connect(C.d);for(let de of["idle","low","pull","cruise","manifold","head","intake"])Oe(de,p);for(let de of["idleTail","exhaust","runoff","throat"])Oe(de,g);Oe("wind",u,-.31),Oe("wet",u,.15),Oe("snow",u,-.23),Oe("scrub",u,.14),Oe("granules",u,-.095),Oe("road",_);let he=Et(Et(_,"lowpass",4540,.57),"highpass",372,.59);Oe("snow",he,-.69,1.47,"sprayL"),Oe("snow",he,.63,.37,"sprayR"),Oe("granules",he,-.47,.88,"crushL"),Oe("granules",he,.54,2.39,"crushR"),Oe("up",l,-.59),Oe("down",l,-.61),F=Pt(u,0),v=et(F,1),L=vn(Pt(l,.22),x,.88,"bandpass",460,.8),E=vn(l,x,1,"lowpass",200,.58),P=vn(Pt(u,-.68),x,1,"lowpass",236,.67),M(),Q=Ft([1,.36,.26,.11,.085,.054,.039,.025]),Y=Ft([1,.26,.02,.18,.015,.11,.03,.02,.01]),k=Ft([1,.34,.13,.04]),q=Ft([1,.24,.14,.07,.034,.028,.016]),y>=s.length&&ct()}function J(){if(!o){if(!(globalThis.AudioContext||globalThis.webkitAudioContext))return;ae()}(o.state==="suspended"||o.state==="interrupted")&&o.resume().catch(()=>{})}function Ee(ce,he=1){if(!o)return;let de=_e()+.002,Ue=.958+r()*.08;if(ce==="impact"){if(he=t(he,.04),de-Fe<.118)return;Fe=de,W("impact",.26+1.38*he,l,.87+.16*r(),0,0,.032),he>.28&&W("glass",Math.min(.96,1.25*(he-.27)),l,.84+r()*.22,0,.022),dn(101,33,.04+.38*he,de,.24+.15*he),st(142,.83,.15+he*.76,de,.16+.31*he)}else ce==="washer"?st(2950,.7,.25*he,de+.082,.91,l,.094):ce==="horn"?W("horn",.83*he,p,.955,.012):ce==="door"?W("latch",.52*he,l,Ue,-.51):ce==="relay"?W(Se?"signalOn":"signalOff",.396*he,l,Ue,-.19):ce==="hand"?W("leverB",.41*he,l,.78,.31):W("switch",.31*he,l,Ue,.17)}function Le(){Z&&we(Z.gain,0,.009),Z=et(m,1.57),U=et(Z,.86);let ce=Tt(Pt(Z,.41),G*.75,.21,3600);U.connect(ce.d),B=Tt(Pt(Z,-.53),G,.13,2400),U.connect(B.d)}function Ve(ce,he,de,Ue,ge,qe=U,Qe=.012,Ke=0){let pt=440*2**((he-69)/12),vt=tn(ce,pt);vt.detune.value=Ke;let Gt=et(qe),cn=Gt.gain;vt.connect(Gt),cn.setValueAtTime(1e-5,de),cn.linearRampToValueAtTime(ge,de+Qe),cn.exponentialRampToValueAtTime(ge*.38,de+Ue*.6+Qe),cn.exponentialRampToValueAtTime(1e-5,de+Ue+Qe),vt.start(de),vt.stop(de+Ue+Qe+.01)}function Ye(ce,he){let de=s[y],Ue=ce>>4,ge=ce%16,qe=de.chords[Ue%4],Qe=de.root,Ke=y===1,pt=y===2,vt=Ue>>2,Gt=vt!==4&&(!pt||vt>0);if(ge%2&&(he+=G*de.swing),!ge)for(let St=1;St<5;St++){let ei=Qe+qe[St]+12;Ve(Q,ei,he+St*.01,G*5.15,.046,U,Ke?.14:.31),Ve("sine",ei,he+St*.012,G*5.4,.018,U,.22,-7)}if(!ge||Ke&&ge%4===2||!Ke&&ge===10||!pt&&ge===14&&Ue%2){let St=ge===14,ei=Ke&&ge%4===2;Ve(k,Qe+qe[0]+(ei?12:St?7:0),he+.005,G*(Ke?.48:St?.5:ge?1.6:2.67),ei?.079:.154,Z,.016)}if(Ke&&ge%2===0||!Ke&&ge%4===2&&(!pt||vt>1)){let St=[2,4,3,1,2,4,3,2][ge>>1];Ve(Ke?q:Y,Qe+qe[St]+24,he,G*(Ke?.84:1.75),.048,U,.011)}let cn=de.lead[ce%32];if(cn&&vt!==3&&vt!==7){let St=Qe+cn+24+(Ue%8===7?-5:0);Ve(Y,St,he,G*(pt?3:1.7),.084,U,.012),Ve("sine",St+12,he,G*.59,.018,U,.007,3)}Gt&&((Ke&&ge%4===0||!Ke&&(ge===0||ge===10||Ue%2===1&&ge===7))&&(dn(127,42,.28,he,.35,"sine",Z,.004),st(1500,.85,.09,he,.033,Z)),(ge===4||ge===12)&&(dn(205,112,.076,he,.13,"sine",Z),st(2100,.79,pt?.095:.16,he+.01,.205,Z),st(1260,1.5,.082,he+.021,.13,U)),ge%2===0&&st(7400,.88,ge%4?.059:.032,he,ge%4?.13:.061,Z,.002,"highpass"))}function Ze(ce,he){if(ce.goal===he)return;let de=_e();if(ce.cancelAndHoldAtTime)ce.cancelAndHoldAtTime(de);else{let Ue=ce.value;ce.cancelScheduledValues(de),ce.setValueAtTime(Ue,de)}ce.linearRampToValueAtTime(he,de+(he?.024:.012)),ce.goal=he}function Ie(){if(!V)return;let ce=V,he=ie,de=R,Ue=D;ce.onerror=ce.onended=ce.onloadedmetadata=ce.onplaying=null,V=ie=R=null,D="",Ze(de.gain,0),setTimeout(()=>{ce.pause(),he.disconnect(),de.disconnect(),ce.removeAttribute("src"),ce.load(),URL.revokeObjectURL(Ue)},42)}function Be(){i.audioError="\u0424\u0430\u0439\u043B \u043D\u0435 \u0432\u043E\u0441\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0438\u0442\u0441\u044F. \u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 MP3, AAC \u0438\u043B\u0438 WAV.",i.playing=!1,ne=!1,Ze(ve.gain,0)}function je(){let ce=D;V.play().catch(he=>{ce===D&&he.name!=="AbortError"&&i.playing&&!i.paused&&!i.ym&&Be()})}function ct(){V=new Audio,R=et(m),ie=o.createMediaElementSource(V),ie.connect(R),V.onended=()=>{i.playing&&!i.paused&&!i.ym&&gt(1)},V.onerror=Be,V.onloadedmetadata=()=>{Number.isFinite(V.duration)&&(i.trackDuration=V.duration)},V.onplaying=()=>{V&&zt()},D=URL.createObjectURL(A[y-s.length]),V.src=D}function rt(ce){!Number.isInteger(ce)||ce<0||ce>=s.length+A.length||(J(),Ie(),Z&&Ze(Z.gain,0),Z=null,y=ce,j=0,ne=!1,fe=!0,i.playing=!0,i.audioError="",Je(),o&&(ce>=s.length&&ct(),zt()))}function gt(ce=1){let he=s.length+A.length;rt(((y+ce)%he+he)%he)}function xt(){if(J(),i.playing=!i.playing,i.audioError="",!!o){if(V?.error&&i.playing){rt(y);return}zt()}}function He(ce){ce?.length&&(A=Array.from(ce),rt(s.length))}function zt(){H();let ce=!!i.playing&&!i.paused&&!i.ym,he=_e(),de=y>=s.length;if(ne!==ce)if(ne=ce,de)ce?(Ze(R.gain,1),je()):V.pause();else if(ce){G=60/s[y].bpm;let Qe=fe&&i.volume!==0?.138*Te*Te:0;Le(),re=he+.012+Qe-i.trackTime,j=Math.ceil(i.trackTime*4/G)}else i.trackTime=t(he-re,0,i.trackDuration),Z&&Ze(Z.gain,0),Z=null;let Ue=ce&&(!de||!V.paused&&V.readyState>=3),ge=Ue?t(i.volume??.52):0;if(Ze(ve.gain,ge),Ue&&fe&&(fe=!1,ge&&Te&&se()),de){Number.isFinite(V.currentTime)&&(i.trackTime=V.currentTime);return}if(!ce)return;if(i.trackTime=t(he-re,0,i.trackDuration),i.trackTime>=i.trackDuration){gt(1);return}let qe=G/4;for(re+j*qe<he-.1&&(j=Math.ceil((he-re)/qe));j<512&&re+j*qe<he+.13;)Ye(j,Math.max(re+j*qe,he+.002)),j++}function dt(ce,he){if(!o||(we(c.gain,i.paused?0:.94,.016),zt(),we(d.gain,e.motorLevel??1),we(w.gain,e.fxLevel??.82),we(_.gain,e.roadLevel??.91),i.paused))return;let de=_e(),Ue=i.time??de,ge=Math.sqrt(t(i.window||0)),qe=i.city===!1?0:1,Qe=!!he.running,Ke=he.starting>0,pt=t(i.gas||0),vt=t(he.damage||0),Gt=t(he.rpm||0,650,6900),cn=Math.hypot(he.speed||0,he.lateral||0),St=t(cn/31),ei=t(cn/4),to=qe*Ne(11-Math.abs(he.x||0),0,4)*Ne(14-Math.abs((he.z||0)+5),0,8),Mi=i.exterior?1:0;we(l.gain,Mi?.45:1,.16),we(h.frequency,Mi?9650:1470+ge*10500,.12),we(u.gain,Mi?.985:.492+.61*ge,.12),we(f.frequency,Mi?3550+pt*1500:1370+ge*3500+pt*930,.08),we(T.frequency,Mi?4320+pt*2260:682+ge*4020+pt*1290,.09),we(g.gain,Mi?1.27:.61+.49*ge,.12),we(C.mix.gain,.008+qe*(.042+.058*ge)+to*.192,.15),we(z.mix.gain,.005+qe*(.033+.018*ge)+to*.136,.18),Ke&&!Pe&&(W("key",.295,l,1.08,-.1,0,.16),N=W("start",.635,p,1.07),W("turnover",.465,g,1.22,0,0,.095)),!Qe&&oe&&(W("stop",.449,p,1.03),N&&we(N,0,.055)),Pe&&!Ke&&!Qe&&N&&we(N,0,.04),Pe=Ke,oe=Qe;let xn=(he.engineLoad??pt)*(1-.59*t(he.clutch||0)),Jr=Ne(Gt,1150,4950),Bi=Qe?(.82+.035*n(5.7*de)+.011*n(71*de))*(1-vt*.23):0,ir=1-Ne(Gt,816,1188),rr=1-Ne(Gt,1170,1610),bi=1-Ne(Gt,1500,2760),sr=1-Ne(Gt,2720,4210),ar=he.model===1,wi=he.model===2,Yf=ar?2/3:wi?4/3:1,Kf=Gt*Yf*(1+.0027*n(de*7.2)+.0012*n(de*28.7)+vt*.008*n(70*de)),ti=(hn,ni,Bs=1)=>{let Vs=Re[hn];we(Vs.g,ni*Bi,.039),we(Vs.p,Kf*Bs/me[hn],.031)};ti("idle",.48*ir),ti("idleTail",(ar?.37:wi?.69:.55)*ir,wi?1:2),ti("low",(.51+.21*xn)*(1-ir)*rr),ti("pull",.69*xn*(1-rr)*bi),ti("cruise",.47*(1-.89*xn)*(1-rr)*bi),ti("manifold",(.158+.39*xn)*(1-bi)*sr),ti("head",(.315+.22*xn)*(1-sr),ar?1:.5),ti("exhaust",(.367+.73*xn)*(1-bi)*(.66+.34*sr)*(wi?1.26:ar?.72:1),wi?.5:1),ti("runoff",(.41+.16*Jr)*(1-xn)*(1-bi),.5),Rt(Re.throat,Bi*(.032+.276*Jr+.08*xn)*(.18+xn),.566+.0037*Math.sqrt(Gt)+Gt*1e-4,0,.062),Rt(Re.intake,Bi*xn*(.13+.26*Jr),.67+Gt*131e-6,0,.052),ee>.54&&xn<.39&&Gt>2600&&Qe&&he.shiftTime<.05&&st(400,.63,.138,de,.27,p,.019),ee=xn,he.gear!==be&&Qe&&cn>1.3&&W(he.gear%2?"leverA":"leverB",.289,l,.94+.12*r(),.32),be=he.gear,he.hand>.46&&!We&&Ee("hand"),We=he.hand>.46;let or=0,Ns=0,zs=0,no=0,zc=0;for(let hn of he.wheels||[])switch(zc+=.25*(hn.rut||0),hn.surface){case"ice":no+=.25;break;case"wet":or+=.25;break;case"loose":Ns+=.25;break;case"slush":zs+=.25;break}let Si=t(Math.max(he.slip||0,Math.abs(he.drift||0)*2.5)),Fc=Math.max(0,1-or-no),Fs=t(cn/7+.24*Si);for(let hn=0;hn<2;hn++){let ni=he.wheels?.[2+hn],Bs=hn?"R":"L",Vs=ni&&ni.surface!=="wet"&&ni.surface!=="ice"?1:0,ao=t((ni?.slip??Si)*.77+Math.abs(he.drift||0)*1.47),Oc=t((ni?.plume||0)+(he.wheels?.[hn]?.plume||0)*.6),$f=t((ni?.spray??.65)+Oc*.55),Bc=t((ni?.load??3720)/3750,.52,1.42),Vc=Fs*Oc*.65+Fs*Vs*(.22+.78*$f)*Bc*(.22+.78*ao),Hc=(hn?1.047:.957)+.082*Bc,Gc=hn?1:1+.37*ge;Rt(Re["spray"+Bs],.37*Vc*Gc,(.77+.4*St+.16*ao)*Hc,0,.075),Rt(Re["crush"+Bs],.216*Vc*Gc*(1-.35*St),(.8+.43*St+.075*ao)*Hc,0,.054)}let io=Fs*Fc*(1-.18*zc);Rt(Re.road,ei*(.056+.126*St+.122*or)*(1-.8*no),.73+.41*St,0,.102),Rt(Re.snow,io*(.196+.16*St+.23*zs+.21*Ns+.29*Si),.56+.65*St+.16*Si,0,.077),Rt(Re.wet,Fs*(.495*or+.28*zs+.058*Fc),.73+.51*St,0,.068),Rt(Re.scrub,io*(.048+.465*Si+.21*Ns+.13*zs),.82+.42*Si+.27*St,0,.056),Rt(Re.granules,io*(.24+.18*Ns+.13*Si)*(.96-.51*St),.75+.46*St+.19*Si,0,.05),or>0&&!ke&&cn>4&&st(205,.79,.358,de,.45,_,.034),ke=or>0,Rt(Re.wind,.084+ge*.112+.139*St*St,.96+.21*St,0,.22),Rt(P,(.07+.54*St*St)*(.12+ge),1,128+143*St+30*n(.77*Ue),.12);let Zf=t(i.traffic||0);$e||($e=!0,qe&&Ue<6&&W("passing",.123,v,1.05,0,0,2.2)),Zf>.4&&de-it>6&&(W("passing",.39,v,1.24,0,0,2.96),it=de),we(F.pan,t(i.passSide??.85*Math.tanh(Ue-2.9),-1,1),.12);let ks=t(((i.heat||0)+(i.defrost?1.75:0))/4.3);Rt(L,.227*ks,1,454+ks*625,.22),Rt(E,ks*.29,1,136+160*ks,.23);let ro=i.window-Xe,so=Math.abs(ro)>1e-6;so&&!at&&W("latch",.2,l,1.15,-.62),!so&&at&&(i.window===0||i.window>=1)&&W("latch",.31,l,.98,-.63),at=so,Rt(Re.down,ro>1e-6?.258:0,1.07,0,.032),Rt(Re.up,ro<-1e-6?.27:0,1.12,0,.032),Xe=i.window;let Os=Math.sign((i.wipe||0)-Ae);if(Os!==De){let hn=i.wiper===3?1.5:1;Os>0?W("sweepOut",.286,l,hn*1.066,-.13):Os<0&&W("sweepIn",.24,l,hn*.92,.17),De=Os}Ae=i.wipe||0;let kc=!!(i.turn&&i.blink);Se!==kc&&(Se=kc,Ee("relay"))}return{unlock:J,update:dt,fx:Ee,load:He,next:gt,toggle:xt,tracks:mt,select:rt}}function Vf(i,e){let n=Math.hypot(.37,.39),r=1104,s=Math.random,{sin:o,cos:a,PI:c}=Math,l=new Xt;l.position.set(-.4,-.16,-.89),l.rotation.x=Math.atan2(.39,.37),i.add(l);function u(te,Me){let O=document.createElement("canvas");return O.width=te,O.height=Me,O.getContext("2d")}let h=u(1.5*r,Math.round(n*r)),f=new an(h.canvas);h.translate(0,h.canvas.height),h.scale(r,-r),f.generateMipmaps=!1,f.minFilter=qt;let p=48,g=u(p*24,p*2);for(let te=0;te<24;te++){g.save(),g.translate(p*(te+.5),p*.5);let Me=3+Math.floor(s()*5);g.save(),g.rotate(s()*2*c);for(let Ce=0;Ce<Me;Ce++){let ye=11+s()*11,xe=(fe,Te,ue,I,b,X)=>{g.lineCap="round",g.strokeStyle="rgba(255,66,5,"+X+")",g.lineWidth=b,g.beginPath(),g.moveTo(fe,Te),g.lineTo(ue,I),g.stroke()};xe(0,0,0,ye,.75+s()*1.93,.37+s()*.57);for(let fe=1;fe<7;fe++){let Te=ye*fe/7;for(let ue of[-1,1]){let I=(1-fe/8)*(.47+.48*s())*ye*.55;xe(0,Te,ue*I,Te+I*.8,.54+s()*1.6,.31+s()*.59),fe<4&&xe(ue*I*.61,Te+I*.48,ue*I*.65,Te+I*.91,.71,.51)}}g.rotate(2*c/Me)}g.restore();for(let Ce=0;Ce<39;Ce++){let ye=s()*c*2,xe=s()**1.65*18;g.fillStyle="rgba(255,"+Math.floor(s()*65)+",9,"+(.16+.53*s())+")",g.beginPath(),g.ellipse(xe*a(ye),xe*o(ye),.42+s()*2.84,.56+s()*3.21,ye,0,2*c),g.fill()}g.translate(0,p),g.rotate(s()*.93-.5),g.scale(.71+s()*.288,1);let O=g.createRadialGradient(0,1,0,0,0,p*.46);O.addColorStop(0,"#01ff03ff"),O.addColorStop(.35,"#02ec0dfd"),O.addColorStop(.65,"#009b28fb"),O.addColorStop(.78,"#00557aea"),O.addColorStop(.845,"#001adad0"),O.addColorStop(1,"#00003d00"),g.fillStyle=O,g.fillRect(-23,-23,46,46),g.restore()}function v(te,Me,O,Ce,ye=!1){h.globalAlpha=Ce,h.drawImage(g.canvas,p*Math.floor(s()*24),ye?p:0,p,p,te-O,Me-O,O*2,O*2)}function m(te,Me=0){for(let O=0;O<te;O++){let Ce=s()*1.5,ye=s()*n,xe=s(),fe=s()<.52+.41*Me;v(Ce,ye,65e-5+xe**3*(fe?.00319:.0046),.18+s()*.75,fe)}}function d(te){for(let Me=0;Me<te;Me++){let O=s(),Ce=s(),ye=s()**2.21,xe=89e-5+s()**1.81*.0079,fe=1.5*Ce,Te=.023+.0075*o(11*fe+2)+.0115*o(16*fe-.2)+.0063*o(47*fe)+.005*o(91*fe)+.0065*s(),ue=n-(.014+Te+.108*Math.abs(Ce-.5)**2.6)*ye;O<.44&&(ue=(.019+.667*Te)*ye),O>.78&&(ue=Ce*n,fe=.042*Ce+(.045+.017*o(18*Ce))*ye,O>.89&&(fe=1.5-fe)),v(fe,ue,xe,.23+s()*.734,s()<.267)}}function _(te){h.lineCap="round",h.strokeStyle="rgb(255,52,2)";for(let Me=0;Me<te;Me++){let O=s()*1.5,Ce=s()<.55?0:n,ye=Ce===0?1:-1,xe=(s()-.5)*1.81,fe=.013+s()**2*(ye===1?.02:.041);h.save(),h.translate(O,Ce),h.rotate(xe);for(let Te=0;Te<21;Te++){let ue=Te/21;h.globalAlpha=(.075+.36*s())*(1.13-ue);let I=fe*(.026+s()*.32)*(1-ue);h.lineWidth=37e-5+s()*76e-5,h.beginPath(),h.moveTo(0,ye*fe*ue),h.lineTo((Te%2?1:-1)*I,ye*(fe*ue+I*.86)),h.stroke()}h.restore()}}let w={dayMode:{value:0},behind:e.plate,bloom:e.bloom,px:e.px,canBend:{value:1},lantern:{value:new nt(.38,1.12)},glassPixel:{value:new nt(1/h.canvas.width,1/h.canvas.height)},film:{value:f},smear:{value:0},lamp:{value:0},beam:{value:0},cold:{value:0},traffic:{value:0},mist:{value:0}},x=new bt({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:w,vertexShader:`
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
    `}),L=jn("Glass"),E=L.attributes.position,C=new Float32Array(E.count*2);for(let te=0;te<E.count;te++)C[2*te]=.5+E.getX(te)/1.5,C[2*te+1]=.5+E.getY(te)/n;L.setAttribute("uv",new ut(C,2));let z=new ht(L,x);z.position.set(1.5/2,n/2,0),l.add(z);let T=new an(g.canvas);T.minFilter=qt,T.generateMipmaps=!1;let S=2180,P=new Vr,F=new Zn(new Float32Array(S*4),4).setUsage(Tn),N=new Zn(new Float32Array(S*4),4).setUsage(Tn);P.setAttribute("position",new Lt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),P.setIndex([0,1,2,0,2,3]),P.instanceCount=0,P.setAttribute("water",F),P.setAttribute("freeze",N);let V=new ht(P,new bt({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{...w,flakes:{value:T}},vertexShader:`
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
    `}));V.name="Snow \u2022 melting on windscreen",V.frustumCulled=!1,V.renderOrder=1,l.add(V);let ie=new yn({vertexColors:!0,toneMapped:!1});function R(te,Me,O,Ce,ye){let Te=jn(te<.5?"Blade0":"Blade1"),ue=new ht(Te,ie);ue.position.set(te,-.018,0),ue.rotation.z=Ce,l.add(ue);let I=[];for(let b=0;b<15;b++){let X=Me+s()*(O-Me);I.push([X,88e-5+.0016*s(),.127+.18*s()]),I.push([X+.0025+s()*.001,84e-5,.09+.107*s()]),b%3===0&&I.push([X-.003,.004+s()*.006,.06])}return{x:te,y:-.018,lo:Me,hi:O,extra:.027,start:Ce,end:ye,model:ue,marks:I}}let A=[R(.136,.061,.551,.054,1.644),R(.716,.072,.546,.051,1.967)];function D(te,Me,O){let Ce=te.start+(te.end-te.start)*Me,ye=te.start+(te.end-te.start)*O,xe=ye>Ce?1:-1,{x:fe,y:Te,lo:ue,hi:I,extra:b}=te,X=Math.atan2(b,ue),K=Math.atan2(b,I),le=Math.hypot(I,b),oe=Math.hypot(ue,b);h.save(),h.translate(fe,Te),h.globalCompositeOperation="destination-out",h.globalAlpha=.976,h.beginPath(),h.arc(0,0,le,Ce+K-.009*xe,ye+K+.009*xe,xe<0),h.arc(0,0,oe,ye+X+.009*xe,Ce+X-.009*xe,xe>0),h.closePath(),h.fill(),h.globalCompositeOperation="source-over",h.strokeStyle="#00b5ff";for(let[Pe,be,Se]of te.marks){let Xe=Math.atan2(b,Pe);h.globalAlpha=Se*(.68+.32*s()),h.lineWidth=be,h.beginPath(),h.arc(0,0,Math.hypot(Pe,b),Ce+Xe-.009*xe,ye+Xe+.009*xe,xe<0),h.stroke()}for(let Pe=0;Pe<Math.ceil(Math.abs(Ce-ye)*121);Pe++){let be=Ce+K+s()*(ye-Ce),Se=le+s()*.007;v(Se*a(be),Se*o(be),.001+s()*.004,s()*.55)}if(O>.976&&xe>0||O<.025&&xe<0){h.rotate(ye);for(let Pe=0;Pe<92;Pe++)v(ue+s()*(I-ue),b+xe*s()*.009,.001+s()*.004,.1+s()*.46)}h.restore()}let y=0,j=0,re=0,Z=0,Q=0,Y=.085,k=0,q=-1,B=[],U=new Int16Array(8100);function G(te,Me,O,Ce=!1,ye=!1){if(B.length>=S)return;let xe=s(),fe=!ye&&s()<.415-.217*O,Te=ye?.0016+.007*s():.00181+.00593*xe*xe,ue=fe?.48+4.25*s():0,I=ye?.27+s()*1.7:2.22+s()*4.83,b=Ce?s()*(ue+I):0,X=ye||s()<(Te-.0015)*58;B.push({x:te,y:Me,ox:te,oy:Me,r:Te,snowLife:ue,life:ue+I,age:b,slip:X,wash:ye,seed:s(),phase:s()*c*2,alpha:.64+.33*s(),drag:.19+s()*.84,dx:0,dy:0})}function ne(te,Me,O){let Ce=te.start+(te.end-te.start)*Math.min(Me,O),ye=te.start+(te.end-te.start)*Math.max(Me,O),xe=a(Ce),fe=o(Ce),Te=a(ye),ue=o(ye);for(let I=0;I<B.length;I++){let b=B[I],X=b.x-te.x,K=b.y-te.y,le=X*X+K*K,oe=b.r+.003;le<(te.lo-oe)**2||le>(te.hi+oe)**2||K*xe-X*fe>te.extra-oe&&K*Te-X*ue<te.extra+oe&&(b.life=0)}}function ve(te,Me,O,Ce,ye,xe,fe,Te){let ue=Ce/1.65;for(k+=te*(77+101*O)*(1+Me*.36)*ue;k>=1;k--)G(s()*1.5,s()*n,Me);if(xe>1.08||xe>Z)for(let X of[.32,.94])for(let K=0;K<Math.ceil(242*te);K++){let le=Math.sqrt(s());G(X+le*(s()-.5)*.51,.06+le*(.11+.244*s()),0,!1,!0)}if(re!==Te)for(let X of A)ne(X,re,Te);let I=0,b=Math.min(1,Math.max(-1,-(ye.ax||0)*.05));U.fill(-1);for(let X=0;X<B.length;X++){let K=B[X];K.age+=te*(1+.31*O+Me*(K.age<K.snowLife?3.7:1.04));let le=K.life-K.age;if(le<=0||K.y<0||K.y>n||K.x<0||K.x>1.5)continue;let oe=K.snowLife>0?Math.min(1,Math.max(0,1.31-1.31*K.age/K.snowLife)):0,Pe=K.r*(1+oe*.978)+oe*.0019,be=K.alpha*Math.min(1,le*1.48)*Math.min(1,.53+K.age*8.5);if(oe<.23&&K.slip){let Ae=.53+.47*o(K.age*4.53+K.phase),De=((.017+6.84*K.r)*K.drag*(.1+Ae*1.36)+Me*.016)*(K.wash?2.36:1);K.dy+=(-De+.024*O-K.dy)*Math.min(1,te*11);let ke=(.48*b+.26*o(K.phase+K.age*8.4))*De;K.dx+=(ke-K.dx)*Math.min(1,te*7),K.y+=K.dy*te,K.x+=K.dx*te,fe&&(h.strokeStyle="#00db8a",h.globalAlpha=.22,h.lineCap="round",h.lineWidth=K.r*.515,h.beginPath(),h.moveTo(K.ox,K.oy),h.lineTo(K.x,K.y),h.stroke(),s()<.24&&v(K.ox,K.oy,K.r*.455,.55,!0),K.ox=K.x,K.oy=K.y)}let Se=Math.floor(K.y*100)*150+Math.floor(K.x*100);if(oe<.25&&Se>=0&&Se<U.length){let Ae=U[Se],De=Ae<0?null:B[Ae];if(De&&(De.x-K.x)**2+(De.y-K.y)**2<.42*(De.r+K.r)**2){De.r=Math.min(.0084,Math.hypot(K.r,De.r)),De.slip=De.r>.0055;continue}U[Se]=I}B[I]=K;let Xe=Math.min(.61,Math.abs(K.dy)*7);F.setXYZW(I,K.x,K.y,Pe,Xe),N.setXYZW(I,oe,K.seed,be,-K.dx*5),I++}B.length=I,P.instanceCount=I,F.needsUpdate=N.needsUpdate=!0}return function(Me,O,Ce,ye=1.65){let xe=Number.isFinite(ye)?Math.max(0,Math.min(2.5,ye)):1.65,fe=xe/1.65,Te=O.wipe||0,ue=O.light||0,I=O.lamp||0,b=O.wash||0,X=O.defrost?1:(O.heat||0)*.066;if(w.dayMode.value=O.day?1:0,w.canBend.value=+(O.quality>0),w.lantern.value.set(.294+.063*(O.lampX||0),.924+.052*(O.lampZ||0)),w.lamp.value=I,w.cold.value=O.cold?1:0,w.traffic.value=O.traffic||0,w.beam.value=ue===2?1:ue*.66,ie.color.setScalar(.39+.91*I+.18*ue),Y+=(.12-.108*X-Y)*(1-Math.exp(-Me*(.058+.63*X))),w.mist.value=Y*Math.min(1,fe),Te!==re)for(let be of A)be.model.rotation.z=be.start+(be.end-be.start)*Te;if(Q=b>0?3.8:Math.max(0,Q-Me),!xe&&!Q){z.visible&&(z.visible=V.visible=!1,B.length=P.instanceCount=0,h.clearRect(-.01,-.01,1.5+.02,n+.02),w.smear.value=k=j=y=0),q=0,re=Te,Z=b;return}z.visible=V.visible=!0;let K=xe!==q;if(K){let be=(xe-Math.max(0,q))/1.65;if(be<0){h.globalCompositeOperation="destination-out",h.globalAlpha=Math.min(1,1-xe/q),h.fillRect(0,0,1.5,n),h.globalCompositeOperation="source-over";for(let Se of B)!Se.wash&&s()*q>xe&&(Se.life=0)}else if(be>0){m(1920*be,X),d(11440*be),_(216*be);for(let Se=0;Se<Math.ceil(482*be);Se++)G(s()*1.5,s()*n,X,!0)}q=xe}if(Me<=0&&!K)return;j+=Me,y+=Me;let le=Te!==re,oe=Math.min(1,Math.abs(Ce.speed||0)/24);w.smear.value=le?Math.min(1,fe+b):w.smear.value*Math.exp(-Me*(.87+.96*X));let Pe=j>=.097;if(Pe&&(y>.8-.46*X&&(h.globalCompositeOperation="destination-out",h.globalAlpha=1-Math.exp(-y*(.049+.081*oe+X*.24)),h.fillRect(0,0,1.5,n),h.globalCompositeOperation="source-over",y=0),m(Math.floor((82+193*oe)*fe*j),X),d(Math.floor((204+171*oe)*fe*j)),s()<.49*fe&&!X&&_(1),j=0),ve(Me,X,oe,xe,Ce,b,Pe,Te),!K&&!Pe&&!le&&b===0){Z=b;return}if(b>0&&(b>Z||b>1.08))for(let be of[.32,.94])for(let Se=0;Se<Math.ceil(720*Me);Se++){let Xe=Math.sqrt(s());v(be+Xe*(s()-.5)*.53,.033+Xe*(.115+.24*s()),s()*.009+.001,.63,!0)}if(le)for(let be of A)D(be,re,Te);re=Te,Z=b,f.needsUpdate=!0}}function Hf({s:i,opt:e,action:t,save:n,sound:r,ym:s,bind:o}){let a=B=>document.getElementById(B),c={back:"M6 4h2v16H6z M19 4v16L8 12z",next:"M16 4h2v16h-2z M5 4l11 8-11 8z",play:"M6 3.8v16.4l14-8.2z",pause:"M5 4h5v16H5z M14 4h5v16h-5z",list:"M3 5h14v2H3z M3 11h10v2H3z M3 17h8v2H3z M15 12l7 4.5-7 4.5z",close:"M5 6.4 6.4 5l5.6 5.6L17.6 5 19 6.4 13.4 12l5.6 5.6-1.4 1.4L12 13.4 6.4 19 5 17.6l5.6-5.6z",file:"M2 5h8l2 2h10v13H2z M11 9v3H8v2h3v3h2v-3h3v-2h-3V9z"},l=B=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="'+c[B]+'"/></svg>',u=(B,U,G)=>'<button type="button" id="'+B+'" data-action="'+U+'">'+l(G)+"</button>",h=a("deck");h.innerHTML=`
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
  </div>`;let f=a("dBar"),p=a("dList"),g=a("dTracks"),v=a("dNote"),m=a("dHint"),d=a("pause"),_={Digit5:"\u0421\u043C\u0435\u043D\u0438\u0442\u044C \u0430\u0440\u043E\u043C\u0430\u0442\u0438\u0437\u0430\u0442\u043E\u0440",KeyO:"\u041C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u0430",KeyY:"\u042F\u043D\u0434\u0435\u043A\u0441 \u041C\u0443\u0437\u044B\u043A\u0430 \u0438 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438",KeyK:"\u0418\u0433\u0440\u0430\u0442\u044C",KeyL:"\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0430\u0443\u0434\u0438\u043E\u0444\u0430\u0439\u043B\u044B",BracketLeft:"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0439 \u0442\u0440\u0435\u043A",BracketRight:"\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u0442\u0440\u0435\u043A",Minus:"\u0422\u0438\u0448\u0435",Equal:"\u0413\u0440\u043E\u043C\u0447\u0435",Digit2:"\u042D\u0444\u0444\u0435\u043A\u0442 \u0440\u0430\u0434\u0438\u043E"},w=i.radioFx||.67,x=i.volume||.48,L=r.tracks(),E="",C=-1,z=i.trackIndex,T,S=B=>String(B).padStart(2,"0"),P=B=>Math.floor(B/60)+":"+S(Math.floor(B%60)),F=B=>Math.round(B*100);function N(){for(let[B,U,G]of[["dRange","dFx",i.radioFx],["dLevel","dVol",i.volume]]){let ne=F(G);a(B).value=ne,a(B).style.setProperty("--pos",ne+"%"),a(B).setAttribute("aria-valuetext",ne+"%"),a(U).textContent=ne+"%"}a("dFM").setAttribute("aria-pressed",!!i.radioFx),a("dMute").setAttribute("aria-pressed",!i.volume),a("dMute").setAttribute("aria-label",i.volume?"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A \u043C\u0443\u0437\u044B\u043A\u0438":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A \u043C\u0443\u0437\u044B\u043A\u0438")}function V(B,U){let G=Math.max(0,Math.min(1,F(U)/100));B==="volume"?(i.radioKey=G>i.volume?"Equal":"Minus",i.radioTouch=.6,G&&(x=G)):G&&(w=G),i[B]=e[B]=G,n(),N()}function ie(){V("radioFx",i.radioFx?0:w)}function R(){return p.hidden?!1:(p.hidden=!0,a("dDial").setAttribute("aria-expanded","false"),!0)}function A(B){if(p.hidden)return;g.querySelector("[aria-current]")?.removeAttribute("aria-current");let U=g.children[i.trackIndex];U?.setAttribute("aria-current","true"),B&&U?.scrollIntoView({block:"nearest"})}function D(){if(!R()){if(!g.childElementCount){let B=document.createDocumentFragment();L.forEach((U,G)=>{let ne=document.createElement("button");ne.dataset.track=G,ne.innerHTML="<small>"+S(G+1)+"</small><span></span>"+l("play"),ne.querySelector("span").textContent=U,ne.title=U,B.append(ne)}),g.append(B)}p.hidden=!1,a("dDial").setAttribute("aria-expanded","true"),A(!0)}}function y(){L=r.tracks(),R(),g.replaceChildren(),E=""}function j(B){if(z=i.trackIndex,i.paused||i.deck||i.ym)return;let U=B==="Digit2"?i.radioFx?"\u042D\u0444\u0444\u0435\u043A\u0442 FM   "+F(i.radioFx)+"%":"\u0427\u0438\u0441\u0442\u044B\u0439 \u0437\u0432\u0443\u043A":B==="Minus"||B==="Equal"?"\u0413\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u044C   "+F(i.volume)+"%":i.audioError||(i.playing?"\u25B6  ":"\u2161  ")+i.track;v.textContent=U,v.hidden=!1,clearTimeout(T),T=setTimeout(()=>v.hidden=!0,1950)}function re(){if(i.paused||i.ym||(i.trackIndex!==z&&(j(),A(!0)),!i.deck))return;let B=i.trackTitle,U=[i.trackIndex,i.playing,i.radioFx,i.audioError].join("/");U!==E&&(E=U,a("dPlay").innerHTML=l(i.playing?"pause":"play"),a("dPlay").setAttribute("aria-label",i.playing?"\u041F\u0430\u0443\u0437\u0430":"\u0418\u0433\u0440\u0430\u0442\u044C"),a("dPlay").title=(i.playing?"\u041F\u0430\u0443\u0437\u0430":"\u0418\u0433\u0440\u0430\u0442\u044C")+" \xB7 "+o("KeyK"),a("dCount").textContent=S(i.trackIndex+1)+" / "+S(L.length),a("dSource").textContent=(i.radioFx?"FM":"HI-FI")+(i.playing?"":" \xB7 \u2161"),a("dSong").textContent=i.audioError||B,a("dDial").setAttribute("aria-label",B+" \xB7 \u0421\u043F\u0438\u0441\u043E\u043A \u0442\u0440\u0435\u043A\u043E\u0432"),a("dDial").title=B+" \xB7 \u0421\u043F\u0438\u0441\u043E\u043A \u0442\u0440\u0435\u043A\u043E\u0432",A(!0),C=-1);let G=i.trackTime||0;Math.floor(G*5)!==C&&(C=Math.floor(G*5),a("dTime").textContent=P(G)+(i.trackDuration?" / "+P(i.trackDuration):""),a("dProgress").style.transform="scaleX("+Math.min(1,G/(i.trackDuration||1))+")")}function Z(){if(i.deck&&i.ym){let B=Math.min(.83,(innerWidth-38)/560,(innerHeight-96)/380);a("ySlot").style.setProperty("--scale",Math.max(.25,B))}}function Q(){Y(),R(),v.hidden=!0,h.hidden=!i.deck||i.ym;let B=i.deck&&i.ym;if(d.setAttribute("aria-label",B?"\u041F\u043B\u0435\u0435\u0440 \u042F\u043D\u0434\u0435\u043A\u0441\u0430":"\u041F\u0430\u0443\u0437\u0430"),d.classList.toggle("quick",B),i.paused||(d.hidden=!B),!!i.deck)if(B)a("ym").hidden=!1,a("yReturn").textContent="\u041A \u0440\u0443\u043B\u044E  \xB7  "+o("KeyO"),a("scroller").scrollTop=0,Z();else{for(let U of f.querySelectorAll("button[data-action]")){let G=U.dataset.action,ne=G==="KeyO"?"\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u043C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u0443":_[G];U.title=ne+" \xB7 "+o(G),U.setAttribute("aria-label",ne)}E="",N(),re()}}function Y(B,U){if(m.hidden=!B||!_[U]||i.paused,m.hidden)return;let G=i.ym&&U!=="KeyL"&&U!=="Digit5"?"\u041F\u043B\u0435\u0435\u0440 \u042F\u043D\u0434\u0435\u043A\u0441\u0430":U==="KeyK"&&i.playing?"\u041F\u0430\u0443\u0437\u0430":_[U];m.textContent=G+"  \xB7  "+o(U),m.style.left=Math.max(6,Math.min(innerWidth-m.offsetWidth-6,B.clientX+12))+"px",m.style.top=Math.max(4,B.clientY-39)+"px"}function k(B){if(B.ctrlKey||B.metaKey||!B.deltaY||i.ym||i.paused)return;B.preventDefault();let U=B.target===a("dRange")?"radioFx":"volume",G=Math.min(5,Math.max(1,Math.round(Math.abs(B.deltaY)/20)))/100;V(U,i[U]-Math.sign(B.deltaY)*G),j(U==="volume"?"Equal":"Digit2")}function q(){a("game").focus({preventScroll:!0})}return h.addEventListener("click",B=>{let U=B.target.closest("button");if(U){if(r.unlock(),U.dataset.action)t(U.dataset.action,!0);else if(U.hasAttribute("data-track")){let G=Number(U.dataset.track);i.radioKey=G<i.trackIndex?"BracketLeft":"BracketRight",i.radioTouch=.6,r.select(G),r.fx("click"),R()}else U.id==="dDial"?D():U.id==="dFold"?R():U.id==="dMute"&&V("volume",i.volume?0:x);re(),i.paused||q()}}),a("dRange").oninput=B=>V("radioFx",B.target.value/100),a("dLevel").oninput=B=>V("volume",B.target.value/100),f.addEventListener("wheel",k,{passive:!1}),a("yReturn").onclick=()=>{t("KeyO"),q()},a("yChange").onclick=()=>t("KeyY"),a("yRadio").onclick=()=>{s.disconnect(),Q(),q()},addEventListener("resize",Z),{show:Q,update:re,flip:ie,adjust:V,fold:R,hint:Y,notice:j,library:y,wheel:k}}function Gf(i){let e=String(i??"").trim();if(e.length>4096)return null;/^<iframe\s/i.test(e)&&(e=e.match(/\ssrc\s*=\s*["']([^"']+)["']/i)?.[1]||""),e.startsWith("//")&&(e="https:"+e),/^music\.yandex\./i.test(e)&&(e="https://"+e);let t;try{t=new URL(e)}catch{return null}if(!/^https?:$/.test(t.protocol)||t.username||t.password||t.port||!/^music\.yandex\.(ru|com|by|kz|uz|net|com\.tr)$/.test(t.hostname))return null;let n=t.pathname.replace(/^\/(iframe\/?)?/,"").replace(/\/+$/,"");!n&&t.hash&&(n=t.hash.replace(/^#\/?/,"").split("?")[0]);let r=n.match(/^track\/(\d{1,15})\/(\d{1,15})$/);r&&(n="album/"+r[2]+"/track/"+r[1]);let s=n.match(/^users\/([a-z0-9_@.-]{1,100})\/playlists\/(\d{1,15})$/i);s&&(n="playlist/"+s[1]+"/"+s[2]);let o=n.match(/^artist\/(\d{1,15})(?:\/(?:tracks|albums|info|similar|compilations))?$/);o&&(n="artist/"+o[1]);let a=/^(?:album\/\d{1,15}\/)?track\/\d{1,15}$/.test(n),c=/^album\/\d{1,15}$/.test(n),l=/^playlists\/(?:[a-z]{1,10}\.)?[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(n),u=n.match(/^playlist\/([a-z0-9_@.-]{1,100})\/(\d{1,15})$/i);if(!(o||a||c||l||u)||u&&/^\.+$/.test(u[1]))return null;let h="https://music.yandex.ru/";return{url:h+(u?"users/"+u[1]+"/playlists/"+u[2]:n),src:h+"iframe/"+n,track:a,artist:!!o}}function Wf(i,e,t){let n=v=>document.getElementById(v),r=n("musicUrl"),s=n("yMessage"),o=n("ySlot"),a=n("yLink"),c=n("yVisit"),l="N5-Music-URL",u=null,h=v=>{s.textContent=v};function f(){i.ym=!1,u=null,o.replaceChildren(),o.hidden=!0,n("yStop").hidden=!0,n("yConnect").textContent="\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u044C",n("yStatus").textContent="\u041F\u043E \u0441\u0441\u044B\u043B\u043A\u0435",c.href="https://music.yandex.ru/",c.textContent="\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u042F\u043D\u0434\u0435\u043A\u0441 \u041C\u0443\u0437\u044B\u043A\u0443 \u2197",h("\u0412\u0441\u0442\u0430\u0432\u044C \u0441\u0441\u044B\u043B\u043A\u0443 \u0438\u0437 \u043C\u0435\u043D\u044E \xAB\u041F\u043E\u0434\u0435\u043B\u0438\u0442\u044C\u0441\u044F\xBB. \u0412\u0445\u043E\u0434 \u0432 \u0441\u0432\u043E\u0439 \u0430\u043A\u043A\u0430\u0443\u043D\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u0443 \u042F\u043D\u0434\u0435\u043A\u0441\u0430.")}function p(){f(),t()}function g(){let v=Gf(r.value);if(!v){r.setCustomValidity("\u041D\u0443\u0436\u043D\u0430 \u0441\u0441\u044B\u043B\u043A\u0430 music.yandex.ru \u043D\u0430 \u0438\u0441\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044F, \u0442\u0440\u0435\u043A, \u0430\u043B\u044C\u0431\u043E\u043C \u0438\u043B\u0438 \u043E\u0442\u043A\u0440\u044B\u0442\u044B\u0439 \u043F\u043B\u0435\u0439\u043B\u0438\u0441\u0442."),r.reportValidity();return}if(r.value=v.url,i.playing&&e.toggle(),!u||u.src!==v.src){let m=document.createElement("iframe");m.title="\u041F\u043B\u0435\u0435\u0440 \u042F\u043D\u0434\u0435\u043A\u0441 \u041C\u0443\u0437\u044B\u043A\u0438",m.allow="autoplay; encrypted-media; fullscreen",m.referrerPolicy="no-referrer",m.src=v.src,m.height="414",o.hidden=!1,o.replaceChildren(m),u=m}i.ym=!0,c.href=v.url,c.textContent="\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0432 \u042F\u043D\u0434\u0435\u043A\u0441 \u041C\u0443\u0437\u044B\u043A\u0435 \u2197",n("yStatus").textContent="\u041F\u043B\u0435\u0435\u0440 \u042F\u043D\u0434\u0435\u043A\u0441\u0430",n("yStop").hidden=!1,n("yConnect").textContent="\u0417\u0430\u043C\u0435\u043D\u0438\u0442\u044C",h(v.artist?"\u0412\u044B\u0431\u0435\u0440\u0438 \u043F\u0435\u0441\u043D\u044E \u0432 \u043F\u043B\u0435\u0435\u0440\u0435 \u0438 \u043D\u0430\u0436\u043C\u0438 \u25B6, \u0437\u0430\u0442\u0435\u043C \xAB\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C\xBB. \u0412 \u043F\u043E\u0435\u0437\u0434\u043A\u0435 \u043E\u0442\u043A\u0440\u043E\u0439 \u044D\u0442\u043E\u0442 \u0436\u0435 \u043F\u043B\u0435\u0435\u0440 \u0441 \u043C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u044B.":"\u041D\u0430\u0436\u043C\u0438 \u25B6 \u0432 \u043F\u043B\u0435\u0435\u0440\u0435, \u0437\u0430\u0442\u0435\u043C \xAB\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C\xBB. \u0415\u0441\u043B\u0438 \u043F\u043B\u0435\u0435\u0440 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D, \u043E\u0442\u043A\u0440\u043E\u0439 \u0441\u0441\u044B\u043B\u043A\u0443 \u0443 \u042F\u043D\u0434\u0435\u043A\u0441\u0430. \u0421\u0432\u043E\u0435\u0439 \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u043E\u0439 \u0443\u043F\u0440\u0430\u0432\u043B\u044F\u0439 \u043D\u0430 \u0441\u0430\u0439\u0442\u0435 \u0441\u0435\u0440\u0432\u0438\u0441\u0430.");try{localStorage.setItem(l,v.url)}catch{}t()}f();try{r.value=Gf(localStorage.getItem(l))?.url||""}catch{}return a.onsubmit=v=>{v.preventDefault(),g()},r.oninput=()=>r.setCustomValidity(""),n("yStop").onclick=()=>{r.value="",r.setCustomValidity("");try{localStorage.removeItem(l)}catch{}p()},{disconnect:p}}function qf({garageUI:i,opt:e,preset:t,s:n,car:r,maps:s,save:o,action:a,world:c,resize:l,pause:u,sound:h}){let f=Z=>document.getElementById(Z),p=f("pane"),g=document.querySelector("nav"),v={packed:"\u0423\u043A\u0430\u0442\u0430\u043D\u043D\u044B\u0439 \u0441\u043D\u0435\u0433",loose:"\u0420\u044B\u0445\u043B\u044B\u0439 \u0441\u043D\u0435\u0433",wet:"\u041C\u043E\u043A\u0440\u044B\u0439 \u0430\u0441\u0444\u0430\u043B\u044C\u0442",ice:"\u041B\u0451\u0434",slush:"\u0421\u043D\u0435\u0436\u043D\u0430\u044F \u043A\u0430\u0448\u0430"},m=f("scroller"),d=Wf(n,h,D),_={Digit7:"\u041A\u0430\u0440\u0442\u0430 \u0440\u0430\u0439\u043E\u043D\u0430",Digit6:"\u0413\u0430\u0440\u0430\u0436 \u0438 \u043C\u0430\u0433\u0430\u0437\u0438\u043D",Digit5:"\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430 \u0441\u0430\u043B\u043E\u043D\u0430",Digit4:"\u0421\u043C\u0435\u043D\u0438\u0442\u044C \u0434\u0435\u043D\u044C \u0438 \u043D\u043E\u0447\u044C",Digit3:"\u0421\u043C\u0435\u043D\u0438\u0442\u044C \u0432\u0438\u0434 \u043A\u0430\u043C\u0435\u0440\u044B",Digit1:"\u0412\u0438\u0434 \u0438\u0437 \u0441\u0430\u043B\u043E\u043D\u0430",KeyY:"\u042F\u043D\u0434\u0435\u043A\u0441 \u041C\u0443\u0437\u044B\u043A\u0430",Enter:"\u0417\u0430\u0436\u0438\u0433\u0430\u043D\u0438\u0435",KeyW:"\u0413\u0430\u0437",KeyS:"\u0422\u043E\u0440\u043C\u043E\u0437 \u0438 \u0437\u0430\u0434\u043D\u0438\u0439 \u0445\u043E\u0434",KeyA:"\u041F\u043E\u0432\u043E\u0440\u043E\u0442 \u0432\u043B\u0435\u0432\u043E",KeyD:"\u041F\u043E\u0432\u043E\u0440\u043E\u0442 \u0432\u043F\u0440\u0430\u0432\u043E",Space:"\u0420\u0443\u0447\u043D\u0438\u043A",Period:"\u041F\u0435\u0440\u0435\u0434\u0430\u0447\u0430 \u0432\u044B\u0448\u0435",Comma:"\u041F\u0435\u0440\u0435\u0434\u0430\u0447\u0430 \u043D\u0438\u0436\u0435",ShiftLeft:"\u0421\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0435",KeyU:"\u041F\u043E\u043C\u043E\u0449\u044C \u0441 \u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0430\u043C\u0438",KeyF:"\u0411\u043B\u0438\u0436\u043D\u0438\u0439 \u0441\u0432\u0435\u0442",KeyG:"\u0414\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0432\u0435\u0442",KeyQ:"\u041B\u0435\u0432\u044B\u0439 \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u043D\u0438\u043A",KeyR:"\u041F\u0440\u0430\u0432\u044B\u0439 \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u043D\u0438\u043A",KeyV:"\u0410\u0432\u0430\u0440\u0438\u0439\u043A\u0430",KeyE:"\u041E\u0434\u0438\u043D \u0432\u0437\u043C\u0430\u0445",KeyC:"\u0420\u0435\u0436\u0438\u043C \u0449\u0451\u0442\u043E\u043A",KeyT:"\u041E\u043C\u044B\u0432\u0430\u0442\u0435\u043B\u044C",KeyB:"\u041F\u0435\u0447\u043A\u0430",KeyN:"\u041E\u0431\u0434\u0443\u0432 \u0441\u0442\u0435\u043A\u043B\u0430",KeyZ:"\u041E\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u0441\u0442\u0435\u043A\u043B\u043E",KeyX:"\u041F\u043E\u0434\u043D\u044F\u0442\u044C \u0441\u0442\u0435\u043A\u043B\u043E",KeyJ:"\u0421\u0438\u0433\u043D\u0430\u043B",KeyI:"\u0412\u0437\u0433\u043B\u044F\u0434 \u043D\u0430 \u0434\u043E\u0440\u043E\u0433\u0443",Tab:"\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0432 \u0437\u0435\u0440\u043A\u0430\u043B\u043E, \u043F\u043E\u043A\u0430 \u043D\u0430\u0436\u0430\u0442\u0430",KeyO:"\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u0443",Digit2:"\u042D\u0444\u0444\u0435\u043A\u0442 \u0440\u0430\u0434\u0438\u043E",KeyK:"\u041F\u0443\u0441\u043A \u0438 \u043F\u0430\u0443\u0437\u0430",BracketLeft:"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0439 \u0442\u0440\u0435\u043A",BracketRight:"\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u0442\u0440\u0435\u043A",Minus:"\u0422\u0438\u0448\u0435",Equal:"\u0413\u0440\u043E\u043C\u0447\u0435",KeyL:"\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0430\u0443\u0434\u0438\u043E\u0444\u0430\u0439\u043B\u044B",KeyM:"\u0420\u0435\u043C\u043E\u043D\u0442 \u043D\u0430 \u0434\u043E\u0440\u043E\u0433\u0435",KeyP:"\u0412\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u0434\u043E\u043C\u043E\u0439",Digit0:"\u0412\u044B\u0435\u0445\u0430\u0442\u044C \u043D\u0430 \u043F\u0430\u0440\u043A\u043E\u0432\u043A\u0443",KeyH:"\u041F\u043E\u0434\u0441\u043A\u0430\u0437\u043A\u0438"},w=["\u041F\u043E\u0435\u0437\u0434\u043A\u0430","\u041A\u0430\u043C\u0435\u0440\u0430","\u041A\u043B\u0430\u0432\u0438\u0448\u0438","\u0420\u0443\u043B\u044C","\u041C\u0443\u0437\u044B\u043A\u0430","\u0421\u0430\u043B\u043E\u043D","\u0413\u0430\u0440\u0430\u0436"],x=0,L=null,E=Z=>({Period:">",Comma:"<",ArrowLeft:"\u2190",ArrowRight:"\u2192",ArrowUp:"\u2191",ArrowDown:"\u2193",BracketLeft:"[",BracketRight:"]",Minus:"\u2212",Equal:"+",Space:"\u041F\u0440\u043E\u0431\u0435\u043B",ShiftLeft:"Shift",ShiftRight:"Shift R"})[Z]||Z.replace(/^Key|^Digit/,""),C=Z=>E(s[Z]||Z),z=Hf({s:n,opt:e,action:a,save:o,sound:h,ym:d,bind:C}),T=(Z,Q)=>'<div class="line"><span>'+Z+"</span>"+Q+"</div>",S=(Z,Q)=>'<button id="'+Z+'">'+Q+"</button>",P=(Z,Q)=>'<label class="line">'+Q+'<input type=checkbox data-k="'+Z+'" '+(e[Z]?"checked":"")+"></label>";function F(Z,Q,Y,k,q=1,B=""){return'<label class="slider"><div class="title">'+Q+"<output>"+e[Z]+B+'</output></div><input data-k="'+Z+'" type="range" min="'+Y+'" max="'+k+'" step="'+q+'" value="'+e[Z]+'" data-unit="'+B+'"></label>'}function N(Z,Q,Y,k=0){return T(Q,'<select data-k="'+Z+'">'+Y.map((q,B)=>"<option "+(B+k===e[Z]?"selected":"")+' value="'+(B+k)+'">'+q+"</option>").join("")+"</select>")}function V(Z,Q){return'<label class="slider"><div class="title">'+Q+"<output>"+Math.round(e[Z]*100)+'%</output></div><input type="range" min="0" max="1" step="0.01" value="'+e[Z]+'" data-k="'+Z+'"></label>'}function ie(){let Z=f("map"),Q=Z.getContext("2d");Q.scale(1.14,1.14),Q.translate(344,340),Q.strokeStyle="#1c252b",Q.lineWidth=1;for(let Y=-350;Y<450;Y+=50)Q.beginPath(),Q.moveTo(-400,Y),Q.lineTo(400,Y),Q.moveTo(Y,-400),Q.lineTo(Y,250),Q.stroke();Q.lineCap=Q.lineJoin="round",Q.fillStyle="#525f62",Q.fillRect(22,12,45,43);for(let Y of c.road.paths.slice().reverse()){Q.beginPath();for(let{x:k,z:q}of Y.a)Q.lineTo(k,q);Y.loop&&Q.closePath(),Q.strokeStyle=Y.kind==="forest"?"#94bcb4":"#566368",Q.lineWidth=Y.w*.75,Q.stroke()}Q.strokeStyle="#c2c3b8",Q.lineWidth=3,Q.strokeRect(-21,-11,42,12),Q.font="bold 19px Arial",Q.fillStyle="#c5dcd5",Q.fillText("\u041E\u0431\u044A\u0435\u0437\u0434\u043D\u0430\u044F",-144,-175),Q.fillStyle="#dde2dd",Q.fillText("\u041F\u0430\u0440\u043A\u043E\u0432\u043A\u0430",79,35),Q.fillText("\u0414\u0432\u043E\u0440",20,111),Q.fillStyle="#ff994e",Q.translate(r.x,r.z),Q.rotate(r.yaw),Q.beginPath(),Q.moveTo(0,-18),Q.lineTo(12,11),Q.lineTo(0,7),Q.lineTo(-12,11),Q.closePath(),Q.strokeStyle="#121415",Q.lineWidth=5,Q.stroke(),Q.fill()}let R={cabin:"\u041E\u0431\u0449\u0438\u0439 \u0432\u0438\u0434",wheel:"\u0420\u0443\u043B\u044C",wood:"\u0412\u0441\u0442\u0430\u0432\u043A\u0438",scent:"\u041F\u043E\u0434\u0432\u0435\u0441\u043A\u0430"};function A(){let Z=n.studio,Q=Object.entries(R).map(([k,q])=>'<button data-inspect="'+k+'" class="'+(k===Z?"active":"")+'">'+q+"</button>").join(""),Y="";for(let[k,[q,...B]]of Object.entries(er)){let U=e[k],G=k==="fresh"||k==="texture",ne=B.map(([ve,te],Me)=>{let O=G?te:'<i style="--dye:'+te+'"></i>';return'<button type="button" aria-pressed="'+(U===Me)+'" aria-label="'+q+" \xB7 "+ve+'" title="'+ve+'" data-part="'+k+'" data-number="'+Me+'">'+O+"</button>"}).join("");Y+='<section class="choice"><div class="title"><strong>'+q+"</strong><span>"+B[U][0]+'</span></div><div class="'+(G?"scents":"tones")+'">'+ne+"</div></section>"}p.innerHTML='<div class="inspect">'+Q+"</div>"+Y+'<button id="stockInterior">\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u0437\u0430\u0432\u043E\u0434\u0441\u043A\u043E\u0439 \u0441\u0430\u043B\u043E\u043D</button>'}function D(){let Z=n.studio;n.studio=x===5?Z||"cabin":null,f("pause").classList.toggle("studio",x===5||x===6),i.enter(x===6),f("pause").classList.toggle("garage",x===6),(n.preview||Z||n.studio)&&(n.preview=null,l());let Q=m.scrollTop;g.innerHTML=w.map((q,B)=>'<button data-tab="'+B+'" class="'+(B===x?"active":"")+'">'+q+"</button>").join(""),document.querySelector("time").textContent=n.clock,f("ym").hidden=x!==4,f("pause").classList.toggle("withMusic",x===4);let Y='<div class="pair viewmode daylight" role="group" aria-label="\u0412\u0440\u0435\u043C\u044F \u0441\u0443\u0442\u043E\u043A"><button data-sun="day" aria-pressed="'+n.day+'" class="'+(n.day?"active":"")+'">\u0414\u0435\u043D\u044C</button><button data-sun="night" aria-pressed="'+!n.day+'" class="'+(n.day?"":"active")+'">\u041D\u043E\u0447\u044C</button></div>',k=()=>'<div class="pair viewmode"><button data-view="in" class="'+(n.exterior?"":"active")+'">\u0421\u0430\u043B\u043E\u043D\u3000'+C("Digit1")+'</button><button data-view="out" class="'+(n.exterior?"active":"")+'">\u041E\u0442 \u0442\u0440\u0435\u0442\u044C\u0435\u0433\u043E \u043B\u0438\u0446\u0430\u3000'+C("Digit3")+"</button></div>";if(x===0){let q=r.disabled?"\u041D\u0435\u0442 \u0445\u043E\u0434\u0430":r.damage>.02?"\u041F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u044F "+Math.round(r.damage*100)+"%":r.running?"\u041C\u043E\u0442\u043E\u0440 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442":"\u041C\u043E\u0442\u043E\u0440 \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D";if(p.innerHTML=k()+Y+'<div class="title"><strong>'+i.name()+"</strong><span>"+q+'</span></div><canvas id="map" width=680 height=640></canvas><div class="pair">'+S("repair","\u0420\u0435\u043C\u043E\u043D\u0442")+S("park","\u041D\u0430 \u043F\u0430\u0440\u043A\u043E\u0432\u043A\u0443")+S("home","\u0414\u043E\u043C\u043E\u0439")+"</div><p>"+C("Enter")+" \u0437\u0430\u0436\u0438\u0433\u0430\u043D\u0438\u0435\u3000 "+C("KeyF")+" \u0444\u0430\u0440\u044B\u3000 "+C("KeyE")+" \u0434\u0432\u043E\u0440\u043D\u0438\u043A\u0438<br>"+["KeyW","KeyA","KeyS","KeyD"].map(C).join(" ")+" \u0438\u043B\u0438 \u0441\u0442\u0440\u0435\u043B\u043A\u0438\u3000 "+C("Space")+" \u0440\u0443\u0447\u043D\u0438\u043A\u3000 "+C("KeyH")+" \u043F\u043E\u0434\u0441\u043A\u0430\u0437\u043A\u0438<br>"+C("Digit0")+" \u043F\u0430\u0440\u043A\u043E\u0432\u043A\u0430\u3000 "+C("KeyP")+" \u0434\u0432\u043E\u0440\u3000 "+C("KeyM")+" \u0440\u0435\u043C\u043E\u043D\u0442</p>"+N("quality","\u0413\u0440\u0430\u0444\u0438\u043A\u0430",["\u042D\u043A\u043E\u043D\u043E\u043C\u043D\u0430\u044F","\u041E\u0431\u044B\u0447\u043D\u0430\u044F","\u0412\u044B\u0441\u043E\u043A\u0430\u044F"])+P("adaptive","\u041F\u043E\u0434\u0441\u0442\u0440\u0430\u0438\u0432\u0430\u0442\u044C \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u0435 \u043F\u043E\u0434 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0443")+P("arcade","\u0410\u0440\u043A\u0430\u0434\u043D\u044B\u0439 \u0434\u0440\u0438\u0444\u0442")+P("sport","\u0423\u0441\u043A\u043E\u0440\u0435\u043D\u043D\u044B\u0439 \u0440\u0430\u0437\u0433\u043E\u043D")+P("manual","\u041F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0442\u044C \u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0438 \u0432\u0440\u0443\u0447\u043D\u0443\u044E")+"<p>\u041C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u0430 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043A\u043B\u0430\u0432\u0438\u0448\u0435\u0439 "+C("KeyO")+", \u042F\u043D\u0434\u0435\u043A\u0441 \u041C\u0443\u0437\u044B\u043A\u0430 \u2014 "+C("KeyY")+". \u0423\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0439 "+C("Tab")+", \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043D\u0430\u0437\u0430\u0434. \u0412\u0440\u0430\u0449\u0430\u0439 \u043A\u0430\u043C\u0435\u0440\u0443 \u043C\u044B\u0448\u044C\u044E. \u041F\u0440\u0430\u0432\u044B\u0439 \u043A\u043B\u0438\u043A \u0438\u043B\u0438 "+C("KeyI")+" \u0432\u0435\u0440\u043D\u0451\u0442 \u0432\u0437\u0433\u043B\u044F\u0434 \u043D\u0430 \u0434\u043E\u0440\u043E\u0433\u0443. \u041D\u0430 \u043F\u0440\u0438\u0431\u043E\u0440\u043D\u043E\u0439 \u043F\u0430\u043D\u0435\u043B\u0438 \u043C\u043E\u0436\u043D\u043E \u043D\u0430\u0436\u0438\u043C\u0430\u0442\u044C \u043A\u043D\u043E\u043F\u043A\u0438.</p>",p.insertAdjacentHTML("beforeend",'<p class="credits">\u041C\u043E\u0434\u0435\u043B\u044C <a target="_blank" rel="noopener noreferrer" href="https://sketchfab.com/3d-models/bmw-e34-stance-style-ffe1a3a1bcb34e0bb80f1aa41c9edb46">BMW E34 [stance style]</a> \xB7 Myedsu<br>\u0414\u0438\u0441\u043A\u0438 <a target="_blank" rel="noopener noreferrer" href="https://sketchfab.com/3d-models/bbs-lm-93fbcf56ebab4be99f00b8b1246b6010">BBS LM</a> \xB7 Lexyc16\u3000<a target="_blank" rel="noopener noreferrer" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a><br>\u0414\u043B\u044F \u0438\u0433\u0440\u044B \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u044B \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B, \u0441\u0432\u0435\u0442, \u043F\u043E\u0434\u0432\u0435\u0441\u043A\u0430, \u043D\u043E\u043C\u0435\u0440\u043D\u044B\u0435 \u0437\u043D\u0430\u043A\u0438 \u0438 \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u044F.</p><p class="credits">\u0412\u0410\u0417-2101 \xB7 <a target="_blank" rel="noopener noreferrer" href="https://sketchfab.com/3d-models/vaz-2101-8a6f1eea0c2c4a0fa8dcc793ea48c00b">headless</a> \xB7 <a target="_blank" rel="noopener noreferrer" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a><br>Mercedes-Benz W140 \xB7 <a target="_blank" rel="noopener noreferrer" href="https://github.com/drivesim-org/driving-simulator.blend/tree/312e79f9c1c70b78193965b8e69934f9a77caf85/models/mb_w140">drivesim-org</a> \xB7 <a target="_blank" rel="noopener noreferrer" href="https://github.com/mark222222220/night-five/blob/main/W140-LICENSE.txt">AGPL-3.0-only</a><br>\u0414\u043B\u044F \u043E\u0431\u0435\u0438\u0445 \u043C\u0430\u0448\u0438\u043D \u0430\u0434\u0430\u043F\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u044B \u0441\u0435\u0442\u043A\u0438, \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B, \u043E\u043F\u0442\u0438\u043A\u0430 \u0438 \u043A\u043E\u043B\u0451\u0441\u0430. <a target="_blank" rel="noopener noreferrer" href="https://github.com/mark222222220/night-five/blob/main/VEHICLES.md">\u0418\u0441\u0445\u043E\u0434\u043D\u0438\u043A\u0438 \u0438 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F</a></p>'),ie(),f("map").title="\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043A\u0430\u0440\u0442\u0443 \xB7 "+C("Digit7"),f("map").onclick=()=>u(!0,7),r.damage>0){let B=[r.leftLight<.7&&"\u041B\u0435\u0432\u0430\u044F \u0444\u0430\u0440\u0430 \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0430",r.rightLight<.7&&"\u041F\u0440\u0430\u0432\u0430\u044F \u0444\u0430\u0440\u0430 \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0430",r.wheels.some(U=>U.locked)&&"\u0417\u0430\u043A\u043B\u0438\u043D\u0438\u043B\u043E \u043A\u043E\u043B\u0435\u0441\u043E",Math.abs(r.pull)>.014&&"\u041D\u0430\u0440\u0443\u0448\u0435\u043D\u043E \u0440\u0443\u043B\u0435\u0432\u043E\u0435 \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435",!r.running&&"\u0414\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u044C \u0437\u0430\u0433\u043B\u043E\u0445"].filter(Boolean);B.length&&f("map").insertAdjacentHTML("afterend","<p>"+B.join(" \xB7 ")+"</p>")}f("repair").onclick=()=>{a("KeyM",!0),u(!1)},f("home").onclick=()=>{a("KeyP",!0),u(!1)},f("park").onclick=()=>{a("Digit0",!0),u(!1)},f("map").insertAdjacentHTML("afterend",e.arcade?"<p>\u0414\u043B\u044F \u0434\u0440\u0438\u0444\u0442\u0430 \u0440\u0430\u0437\u0433\u043E\u043D\u0438\u0441\u044C \u043D\u0430 \u043F\u0430\u0440\u043A\u043E\u0432\u043A\u0435, \u0434\u0435\u0440\u0436\u0438 \u0433\u0430\u0437 \u0438 \u043F\u043E\u0432\u0435\u0440\u043D\u0438. \u041A\u043E\u0440\u043E\u0442\u043A\u043E \u043D\u0430\u0436\u043C\u0438 "+C("Space")+", \u0447\u0442\u043E\u0431\u044B \u0443\u0432\u0435\u043B\u0438\u0447\u0438\u0442\u044C \u0443\u0433\u043E\u043B \u0437\u0430\u043D\u043E\u0441\u0430. \u041E\u0442\u043F\u0443\u0441\u0442\u0438 \u0440\u0443\u043B\u044C \u0434\u043B\u044F \u0432\u044B\u0445\u043E\u0434\u0430.</p>":"<p>\u0414\u043B\u044F \u0437\u0430\u043D\u043E\u0441\u0430 \u043D\u0430 \u043F\u0430\u0440\u043A\u043E\u0432\u043A\u0435 \u043D\u0430\u0431\u0435\u0440\u0438 45\u201350 \u043A\u043C/\u0447. \u0423\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u044F \u0433\u0430\u0437, \u043D\u0430\u0436\u043C\u0438 "+C("KeyA")+" \u0438 \u043D\u0430 \u043F\u043E\u043B\u0441\u0435\u043A\u0443\u043D\u0434\u044B \u0437\u0430\u0436\u043C\u0438 "+C("Space")+". \u041E\u0442\u043F\u0443\u0441\u0442\u0438 \u0440\u0443\u0447\u043D\u0438\u043A, \u0447\u0435\u0440\u0435\u0437 \u0441\u0435\u043A\u0443\u043D\u0434\u0443 \u043E\u0442\u043F\u0443\u0441\u0442\u0438 "+C("KeyA")+" \u0438 \u0441\u0431\u0440\u043E\u0441\u044C \u0433\u0430\u0437.</p>")}if(x===1&&(p.innerHTML=k()+Y+F("brightness","\u042F\u0440\u043A\u043E\u0441\u0442\u044C \u043A\u0430\u043C\u0435\u0440\u044B",65,155,5,"%")+F("cabMotion","\u0414\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \u043A\u0430\u043C\u0435\u0440\u044B \u0432 \u0441\u0430\u043B\u043E\u043D\u0435",0,100,1,"%")+P("instruments","\u0421\u043F\u0438\u0434\u043E\u043C\u0435\u0442\u0440 \u0438 \u043E\u0447\u043A\u0438 \u0434\u0440\u0438\u0444\u0442\u0430")+P("mapVisible","\u041C\u0438\u043D\u0438-\u043A\u0430\u0440\u0442\u0430")+(n.exterior?"<h2>\u041A\u0430\u043C\u0435\u0440\u0430 \u0437\u0430 \u043C\u0430\u0448\u0438\u043D\u043E\u0439</h2>"+F("chaseDist","\u0420\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0435",4.7,9.5,.1," \u043C")+F("chaseLift","\u0412\u044B\u0441\u043E\u0442\u0430",1.45,3.8,.05," \u043C")+"<p>\u041F\u043E\u0442\u044F\u043D\u0438 \u043C\u044B\u0448\u044C\u044E, \u0447\u0442\u043E\u0431\u044B \u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043C\u0430\u0448\u0438\u043D\u0443. \u041A\u043E\u043B\u0435\u0441\u043E \u043C\u0435\u043D\u044F\u0435\u0442 \u0440\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0435. \u0423\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0439 "+C("Tab")+", \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043D\u0430\u0437\u0430\u0434.</p>":"")+"<h2>\u042D\u0444\u0444\u0435\u043A\u0442\u044B</h2>"+F("grain","\u0417\u0435\u0440\u043D\u043E \u043F\u043B\u0451\u043D\u043A\u0438",0,2.8,.05)+F("precip","\u041A\u0430\u043F\u043B\u0438 \u0438 \u0441\u043D\u0435\u0433 \u043D\u0430 \u0441\u0442\u0435\u043A\u043B\u0435",0,2.5,.05)+F("blur","\u0421\u043C\u0430\u0437 \u0432 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0438",0,1.5,.05)+"<h2>\u041F\u043E\u0441\u0430\u0434\u043A\u0430</h2>"+F("height","\u0412\u044B\u0441\u043E\u0442\u0430",-6,7,.5," \u0441\u043C")+F("seat","\u0412\u043F\u0435\u0440\u0451\u0434 / \u043D\u0430\u0437\u0430\u0434",-5,10,.5," \u0441\u043C")+F("back","\u0421\u043F\u0438\u043D\u043A\u0430",-6,12,.5,"\xB0")+"<h2>\u041E\u0431\u044A\u0435\u043A\u0442\u0438\u0432 \u0438 \u0432\u0437\u0433\u043B\u044F\u0434</h2>"+F("fov","\u041F\u043E\u043B\u0435 \u0437\u0440\u0435\u043D\u0438\u044F",50,88,1,"\xB0")+F("pitch","\u041D\u0430\u043A\u043B\u043E\u043D \u0433\u043E\u043B\u043E\u0432\u044B",-3,25,.5,"\xB0")+F("sens","\u0427\u0443\u0432\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C \u043C\u044B\u0448\u0438",.25,2.7,.05)+F("motion","\u041F\u043E\u043A\u0430\u0447\u0438\u0432\u0430\u043D\u0438\u0435",0,1.5,.05)+F("shake","\u0422\u0440\u044F\u0441\u043A\u0430 \u043F\u0440\u0438 \u0443\u0434\u0430\u0440\u0435",0,1.5,.05)+F("bank","\u041D\u0430\u043A\u043B\u043E\u043D \u0432 \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u0430\u0445",0,10,.5,"\xB0")+P("lead","\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u0443 \u0432\u044B\u0445\u043E\u0434\u0430 \u0438\u0437 \u0437\u0430\u043D\u043E\u0441\u0430")+"<h2>\u0417\u0435\u0440\u043A\u0430\u043B\u0430</h2>"+[["rear","\u0421\u0430\u043B\u043E\u043D\u043D\u043E\u0435"],["left","\u041B\u0435\u0432\u043E\u0435"],["right","\u041F\u0440\u0430\u0432\u043E\u0435"]].map(([q,B])=>F(q,B+" \u043F\u043E \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u0438",-25,25,1,"\xB0")+F(q+"Y",B+" \u043F\u043E \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u0438",-13,13,1,"\xB0")).join("")+S("defaultCam","\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u0438\u0441\u0445\u043E\u0434\u043D\u0443\u044E \u043F\u043E\u0441\u0430\u0434\u043A\u0443"),f("defaultCam").onclick=()=>{for(let q of p.querySelectorAll("[data-k]"))e[q.dataset.k]=t[q.dataset.k];o(),l(),D()}),x===2&&(p.innerHTML="<h2>\u041A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u0430</h2><p>\u041D\u0430\u0436\u043C\u0438 \u043D\u0430 \u043A\u043B\u0430\u0432\u0438\u0448\u0443 \u0432 \u0441\u043F\u0438\u0441\u043A\u0435 \u0438 \u0437\u0430\u0434\u0430\u0439 \u043D\u043E\u0432\u0443\u044E. Esc \u043E\u0442\u043C\u0435\u043D\u0438\u0442 \u0432\u044B\u0431\u043E\u0440. \u041F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u043A\u043B\u0430\u0432\u0438\u0448 \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u0435\u0442\u0441\u044F \u043F\u0440\u0438 \u0441\u043C\u0435\u043D\u0435 \u044F\u0437\u044B\u043A\u0430.</p>"+Object.entries(_).map(([q,B])=>T(B,'<button data-key="'+q+'">'+(L===q?"\u041D\u0430\u0436\u043C\u0438\u2026":C(q))+"</button>")).join("")+"<p>\u0412 \u0440\u0443\u0447\u043D\u043E\u043C \u0440\u0435\u0436\u0438\u043C\u0435 \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0439 \u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0438 \u043A\u043B\u0430\u0432\u0438\u0448\u0430\u043C\u0438 &lt; \u0438 &gt;. \u041C\u0435\u0436\u0434\u0443 \u043F\u0435\u0440\u0432\u043E\u0439 \u0438 \u0437\u0430\u0434\u043D\u0435\u0439 \u0435\u0441\u0442\u044C \u043D\u0435\u0439\u0442\u0440\u0430\u043B\u044C. \u0423\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0439 \u0441\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0435, \u0447\u0442\u043E\u0431\u044B \u0440\u0430\u0437\u044A\u0435\u0434\u0438\u043D\u0438\u0442\u044C \u0434\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u044C \u0438 \u043A\u043E\u0440\u043E\u0431\u043A\u0443.</p>"+S("resetKey","\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u043A\u043B\u0430\u0432\u0438\u0448\u0438"),f("resetKey").onclick=()=>{for(let q in s)delete s[q];L=null,o(),D()}),x===3){let q=["\u041E\u0441\u044C 1","\u041E\u0441\u044C 2","\u041E\u0441\u044C 3","\u041E\u0441\u044C 4","\u041E\u0441\u044C 5","\u041E\u0441\u044C 6","\u041E\u0441\u044C 7","\u041E\u0441\u044C 8"];p.innerHTML='<h2>\u041A\u043E\u043D\u0442\u0440\u043E\u043B\u043B\u0435\u0440</h2><p id="padinfo"></p>'+F("curve","\u0427\u0443\u0432\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C \u0440\u0443\u043B\u044F",.35,1.65,.05)+F("dead","\u041C\u0451\u0440\u0442\u0432\u0430\u044F \u0437\u043E\u043D\u0430",0,.4,.01)+F("haptic","\u0421\u0438\u043B\u0430 \u0432\u0438\u0431\u0440\u0430\u0446\u0438\u0438",0,1,.05)+P("trail","\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u0445\u043E\u0434 \u0440\u0443\u043B\u044F \u043F\u0440\u0438 \u043E\u0442\u043F\u0443\u0441\u043A\u0430\u043D\u0438\u0438 \u043A\u043B\u0430\u0432\u0438\u0448")+P("wheel","\u0418\u0433\u0440\u043E\u0432\u043E\u0439 \u0440\u0443\u043B\u044C \u0441 \u043F\u0435\u0434\u0430\u043B\u044F\u043C\u0438")+N("steerAxis","\u0420\u0443\u043B\u044C",q)+N("gasAxis","\u0413\u0430\u0437",q)+N("brakeAxis","\u0422\u043E\u0440\u043C\u043E\u0437",q)+N("clutchAxis","\u0421\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0435",["\u041D\u0435\u0442",...q],-1)+P("invert","\u0418\u043D\u0432\u0435\u0440\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0445\u043E\u0434 \u043F\u0435\u0434\u0430\u043B\u0435\u0439")+"<p>\u041D\u0430 \u0433\u0435\u0439\u043C\u043F\u0430\u0434\u0435 \u043B\u0435\u0432\u044B\u0439 \u0441\u0442\u0438\u043A \u0443\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u0442 \u0440\u0443\u043B\u0451\u043C, \u043F\u0440\u0430\u0432\u044B\u0439 \u2014 \u0432\u0437\u0433\u043B\u044F\u0434\u043E\u043C. \u041A\u0440\u0435\u0441\u0442\u043E\u0432\u0438\u043D\u0430 \u0432\u043D\u0438\u0437 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u043C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u0443. \u041F\u043E\u043A\u0430 \u043E\u043D\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u0430, LB \u0438 RB \u043C\u0435\u043D\u044F\u044E\u0442 \u043F\u0435\u0441\u043D\u0438, Y \u0443\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u0442 \u043F\u0430\u0443\u0437\u043E\u0439. RT \u0438 LT \u043E\u0442\u0432\u0435\u0447\u0430\u044E\u0442 \u0437\u0430 \u0433\u0430\u0437 \u0438 \u0442\u043E\u0440\u043C\u043E\u0437. A \u0437\u0430\u043F\u0443\u0441\u043A\u0430\u0435\u0442 \u0434\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u044C, X \u0432\u043A\u043B\u044E\u0447\u0430\u0435\u0442 \u0444\u0430\u0440\u044B, B \u2014 \u0449\u0451\u0442\u043A\u0438, \u043D\u0430\u0436\u0430\u0442\u0438\u0435 \u043F\u0440\u0430\u0432\u043E\u0433\u043E \u0441\u0442\u0438\u043A\u0430 \u2014 \u0440\u0443\u0447\u043D\u0438\u043A. \u0414\u043B\u044F \u0432\u0438\u0431\u0440\u0430\u0446\u0438\u0438 \u043D\u0443\u0436\u043D\u0430 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0430 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430 \u0438 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430. \u0421\u0438\u043B\u043E\u0432\u043E\u0435 \u0441\u043E\u043F\u0440\u043E\u0442\u0438\u0432\u043B\u0435\u043D\u0438\u0435 \u0440\u0443\u043B\u044F \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E.</p>",y()}if(x===4){p.innerHTML='<div class="title" style="margin-bottom:12px"><strong style="font-size:18px">\u041C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u0430</strong>'+S("toDeck","\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0432 \u0438\u0433\u0440\u0435 \xB7 "+C("KeyO"))+'</div><div class="title"><span id="song"></span><b>'+(n.playing?"\u0418\u0433\u0440\u0430\u0435\u0442":"\u041F\u0430\u0443\u0437\u0430")+"</b></div><p>\u041D\u0430\u0436\u043C\u0438 "+C("KeyO")+", \u0447\u0442\u043E\u0431\u044B \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u043C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u0443. \u041D\u0430\u0436\u043C\u0438 \u043D\u0430 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043F\u0435\u0441\u043D\u0438 \u0434\u043B\u044F \u0432\u044B\u0431\u043E\u0440\u0430 \u0438\u0437 \u0441\u043F\u0438\u0441\u043A\u0430. \u041A\u043B\u0430\u0432\u0438\u0448\u0438 "+C("BracketLeft")+" \u0438 "+C("BracketRight")+" \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u044E\u0442 \u0442\u0440\u0435\u043A\u0438, "+C("KeyK")+' \u0432\u043A\u043B\u044E\u0447\u0430\u0435\u0442 \u043F\u0430\u0443\u0437\u0443.</p><div class="pair">'+S("prev","\u041D\u0430\u0437\u0430\u0434")+S("pp",n.playing?"\u041F\u0430\u0443\u0437\u0430":"\u0418\u0433\u0440\u0430\u0442\u044C")+S("next","\u0414\u0430\u043B\u044C\u0448\u0435")+"</div><br>"+V("volume","\u0413\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u044C")+V("radioFx","\u042D\u0444\u0444\u0435\u043A\u0442 \u0440\u0430\u0434\u0438\u043E \xB7 FM")+'<p id="radioHelp">\u041F\u0440\u0438 0% \u0437\u0432\u0443\u043A \u0447\u0438\u0441\u0442\u044B\u0439. \u0427\u0435\u043C \u0432\u044B\u0448\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435, \u0442\u0435\u043C \u0441\u0438\u043B\u044C\u043D\u0435\u0435 \u0438\u0441\u043A\u0430\u0436\u0435\u043D\u0438\u044F \u0438 \u0448\u0443\u043C \u044D\u0444\u0438\u0440\u0430. \u041A\u043B\u0430\u0432\u0438\u0448\u0430 '+C("Digit2")+" \u0432\u043A\u043B\u044E\u0447\u0430\u0435\u0442 \u0438 \u043E\u0442\u043A\u043B\u044E\u0447\u0430\u0435\u0442 \u044D\u0444\u0444\u0435\u043A\u0442.</p>"+S("local","\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0430\u0443\u0434\u0438\u043E\u0444\u0430\u0439\u043B\u044B")+"<h2>\u0417\u0432\u0443\u043A \u0432 \u0441\u0430\u043B\u043E\u043D\u0435</h2>"+F("motorLevel","\u0414\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u044C",0,1.35,.05)+F("roadLevel","\u0414\u043E\u0440\u043E\u0433\u0430 \u0438 \u0432\u0435\u0442\u0435\u0440",0,1.35,.05)+F("fxLevel","\u041C\u0435\u0445\u0430\u043D\u0438\u0437\u043C\u044B \u0438 \u0443\u0434\u0430\u0440\u044B",0,1.35,.05)+"<p>\u041C\u0443\u0437\u044B\u043A\u0430 \u0441 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u0434\u043E \u0437\u0430\u043A\u0440\u044B\u0442\u0438\u044F \u0438\u0433\u0440\u044B. \u0417\u0432\u0443\u043A \u0432\u043E\u0437\u043E\u0431\u043D\u043E\u0432\u0438\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u0432\u044B\u0445\u043E\u0434\u0430 \u0438\u0437 \u043C\u0435\u043D\u044E.</p><p>"+n.audioError+"</p>",f("toDeck").onclick=()=>{u(!1),a("KeyO")},n.ym?(f("song").textContent="\u0412\u0445\u043E\u0434 AUX",f("song").nextElementSibling.textContent="\u042F\u043D\u0434\u0435\u043A\u0441",f("pp").parentElement.hidden=!0,f("pane").querySelector("[data-k=volume]").closest("label").hidden=!0,f("pane").querySelector("[data-k=radioFx]").closest("label").hidden=!0,f("radioHelp").hidden=!0,f("song").parentElement.nextElementSibling.textContent="\u0412 \u0434\u043E\u0440\u043E\u0433\u0435 \u043D\u0430\u0436\u043C\u0438 "+C("KeyO")+", \u0447\u0442\u043E\u0431\u044B \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u043F\u043B\u0435\u0435\u0440 \u042F\u043D\u0434\u0435\u043A\u0441\u0430. \u041E\u043D \u0432\u043E\u0441\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0438\u0442 \u043C\u0443\u0437\u044B\u043A\u0443 \u043D\u0430\u043F\u0440\u044F\u043C\u0443\u044E, \u0431\u0435\u0437 \u044D\u0444\u0444\u0435\u043A\u0442\u0430 FM.",f("local").insertAdjacentHTML("beforebegin",S("radioBack","\u0412\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043A \u043C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u0435")),f("radioBack").onclick=()=>d.disconnect()):f("song").textContent=n.track;for(let[q,B]of[["prev","BracketLeft"],["next","BracketRight"],["pp","KeyK"],["local","KeyL"]])f(q).onclick=()=>{a(B,!0),D()}}x===5&&A(),x===6&&(p.innerHTML=i.html(F)),m.scrollTop=Q}function y(Z){f("padinfo")&&(f("padinfo").textContent=Z?Z.id+" \xB7 "+Z.axes.map((Q,Y)=>Y+1+" = "+Q.toFixed(2)).join("\u3000"):"\u041D\u0430\u0436\u043C\u0438 \u043B\u044E\u0431\u0443\u044E \u043A\u043D\u043E\u043F\u043A\u0443 \u043D\u0430 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0451\u043D\u043D\u043E\u043C \u0433\u0435\u0439\u043C\u043F\u0430\u0434\u0435 \u0438\u043B\u0438 \u0440\u0443\u043B\u0435.")}g.onclick=Z=>{Z.target.dataset.tab&&(x=Number(Z.target.dataset.tab),L=null,m.scrollTop=0,D())},p.onclick=Z=>{let Q=Z.target.closest("button");if(x===6&&Q&&i.click(Q)){D();return}if(Q?.dataset.part){let Y=Q.dataset.part;e[Y]=Number(Q.dataset.number),n.studio={fresh:"scent",texture:"wheel",gloves:"wheel",wrap:"wheel",seam:"wheel",inserts:"wood"}[Y]||"cabin",o(),D();return}if(Q?.dataset.inspect){n.studio=Q.dataset.inspect,D();return}if(Q?.id==="stockInterior"){Object.assign(e,Xa),n.studio="cabin",o(),D();return}if(Z.target.dataset.sun){Z.target.dataset.sun==="day"!==n.day&&a("Digit4",!0);return}if(Z.target.dataset.view){Z.target.dataset.view==="out"!==n.exterior&&(a("Digit3",!0),D());return}Z.target.dataset.key&&(L=Z.target.dataset.key,D())},p.oninput=Z=>{let Q=Z.target,Y=Q.dataset.k;if(Q.id==="customPaint"){i.paint(Q.value),f("paintName").textContent=n.enamel.toUpperCase(),p.querySelectorAll("[data-color]").forEach(k=>k.setAttribute("aria-pressed",String(k.dataset.color===n.enamel)));return}if(Y==="coating"&&i.cover(+Q.value),!!Y){if(Y==="radioFx"||Y==="volume"){z.adjust(Y,Number(Q.value)),Q.parentNode.querySelector("output").textContent=Math.round(100*e[Y])+"%";return}if(e[Y]=Q.type==="checkbox"?Q.checked:Number(Q.value),Y==="arcade"){o(),D();return}Q.type==="range"&&(Q.parentNode.querySelector("output").textContent=Q.value+Q.dataset.unit),n.preview=Y.match(/^(left|rear|right)/)?.[1],n.volume=e.volume,o(),l()}};function j(Z){if(!L)return!1;if(Z!=="Escape"){let Q=Object.keys(_).find(Y=>(s[Y]||Y)===Z);Q&&(s[Q]=s[L]||L),s[L]=Z}return L=null,o(),D(),!0}f("play").onclick=()=>u(!1),f("settings").onclick=()=>u(!0),f("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{f("full").textContent="\u041D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E"}},document.onfullscreenchange=()=>f("full").textContent=document.fullscreenElement?"\u0412 \u043E\u043A\u043D\u043E":"\u0412\u043E \u0432\u0435\u0441\u044C \u044D\u043A\u0440\u0430\u043D";function re(){let Z=Math.hypot(r.speed,r.lateral)*3.6,Q=Z>8&&r.speed>1?Math.round(Math.abs(r.drift)*180/Math.PI):0,Y=Q>=4?"\u3000<strong>\u0417\u0430\u043D\u043E\u0441 "+Q+"\xB0</strong>":"";f("read").innerHTML="<strong>"+Math.round(Z)+" \u043A\u043C/\u0447</strong>\u3000"+(r.gear===0?"N":r.gear<0?"R":r.gear)+"\u3000"+(e.manual?"\u041C\u041A\u041F\u041F":"\u0410\u0432\u0442\u043E")+"\u3000"+v[r.wheels[0].surface]+Y,f("tip").textContent=r.disabled?C("KeyM")+"  \u0440\u0435\u043C\u043E\u043D\u0442":(r.running?"":C("Enter")+"  \u0437\u0430\u0436\u0438\u0433\u0430\u043D\u0438\u0435\u3000"+C("KeyW")+"  \u043F\u043E\u0435\u0445\u0430\u0442\u044C\u3000")+C("KeyF")+"  \u0444\u0430\u0440\u044B\u3000"+C("KeyE")+"  \u0449\u0451\u0442\u043A\u0438\u3000"+C("Digit3")+"  \u043A\u0430\u043C\u0435\u0440\u0430\u3000"+C("Digit4")+(n.day?"  \u043D\u043E\u0447\u044C\u3000":"  \u0434\u0435\u043D\u044C\u3000")+C("Digit5")+"  \u0441\u0430\u043B\u043E\u043D\u3000"+C("KeyO")+"  \u043C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u0430\u3000"+C("Tab")+(n.exterior?"  \u043D\u0430\u0437\u0430\u0434\u3000":"  \u0437\u0435\u0440\u043A\u0430\u043B\u043E\u3000")+C("Digit0")+"  \u043F\u0430\u0440\u043A\u043E\u0432\u043A\u0430\u3000"+C("KeyH")+"  \u0441\u043A\u0440\u044B\u0442\u044C"}return{pad:y,capture:j,refresh:D,status:re,ym:d,deck:z,open(Z=0){x=Z,L=null,f("pause").hidden=!1,D(),m.scrollTop=n.studio==="scent"?m.scrollHeight:0},close(){i.enter(!1),f("pause").hidden=!0,f("pause").classList.remove("studio"),L=null},hud(Z){f("hud").hidden=!Z}}}async function kv(){let i=W=>document.getElementById(W),e=Math.PI/180,t=(W,M,H)=>W+(M-W)*H,n=globalThis.__compact??matchMedia("(pointer:coarse)").matches,r={...Xa,cabMotion:8,instruments:!0,mapVisible:!0,day:!0,brightness:100,seat:1.5,height:0,back:0,fov:66,pitch:9.5,sens:1,motion:.88,bank:5,grain:1.55,precip:1.65,chaseDist:6.1,chaseLift:2.15,exterior:n,blur:n?.1:.55,trail:!0,shake:.84,lead:!0,dead:.09,curve:1,quality:n?0:2,adaptive:!0,manual:!1,rear:0,rearY:0,left:0,leftY:0,right:0,rightY:0,motorLevel:1,fxLevel:.85,roadLevel:.92,volume:.48,radioFx:.67,wheel:!1,steerAxis:0,gasAxis:2,brakeAxis:3,clutchAxis:-1,invert:!0,haptic:.54,arcade:!0,sport:!0},s={};try{s=JSON.parse(localStorage.getItem("N5-03")||"{}")}catch{}let o=s.keys||{},a={...r,...s.opt};zu(a),!s.v32&&a.grain===.6&&(a.grain=r.grain),!s.v33&&a.chaseDist===6.7&&a.chaseLift===2.55&&(a.chaseDist=r.chaseDist,a.chaseLift=r.chaseLift);function c(){try{localStorage.setItem("N5-03",JSON.stringify({opt:a,keys:o,v32:!0,v33:!0}))}catch{}}let l={day:a.day,brightness:a.brightness/100,exterior:a.exterior,time:0,clock:a.day?"12:17":"02:17",light:0,window:0,heat:0,defrost:!1,turn:0,blink:!1,wiper:0,wipe:0,wash:0,sweep:0,lamp:0,cold:!1,traffic:0,paused:!1,playing:!1,volume:a.volume,radioFx:a.radioFx,deck:!1,track:"",radioTouch:0,gas:0,hand:0,quality:a.quality};document.querySelector("#boot b").textContent=globalThis.__compact!=null?"\u041F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u043A\u0430 \u0433\u043E\u0440\u043E\u0434\u0430\u2026":l.clock;function u(){let W=(l.day?737:137)+Math.floor(l.time/60);l.clock=String(Math.floor(W/60)%24).padStart(2,"0")+":"+String(W%60).padStart(2,"0")}let h=i("game").getContext("webgl2",{antialias:!n,powerPreference:"high-performance",alpha:!1});if(!h)throw i("fail").hidden=!1,Error("WebGL 2");let f=new Aa({canvas:i("game"),context:h,antialias:!0});f.autoClear=!1,f.shadowMap.enabled=!0,f.shadowMap.type=nc;let p=Ju(f),g=Zu(f),v=Ku(),m=Bf(l,a),d=new Set,_=!1,w=!1,x=!1,L=null,E=null;function C(W){if(W.metaKey||W.ctrlKey||W.altKey)return;let M=Et(W);["KeyO","KeyY","KeyK","Digit5","Digit6"].includes(z(M))&&!W.repeat&&(E=z(M)),z(M)==="Digit4"&&!W.repeat&&(_=!_),z(M)==="Enter"&&!W.repeat&&(w=!0),z(M)==="Digit0"&&!W.repeat&&(x=!0),["Digit3","Digit1"].includes(z(M))&&!W.repeat&&(L=z(M)),d.add(M);try{m.unlock()}catch{}}function z(W){return Object.keys(o).find(M=>o[M]===W)||W}function T(W){d.delete(Et(W))}function S(){d.clear(),_=w=x=!1,L=E=null}addEventListener("keydown",C,!0),addEventListener("keyup",T,!0),addEventListener("blur",S);let P=zf();P.catch(()=>{});let F=await Df(),N=kf(F.road.surface,F.town.nearby,(W,M,H,se)=>{m.fx("impact",W),Xe=Math.max(Xe,W),Ae=M,De=se});N.reset(0,105,0);let V=Bu(F.town.nearby),ie=Yu(F.scene,F.u),R=ku(F,ie);ie.root.visible=!1;let A=new Fn,D=new Bt(64,1,.015,7),y=new Bt(64,1,.045,315),j={},re=[],Z={};for(let[W,M,H,se]of[["rear",640,180,20],["left",384,220,36],["right",384,220,36]]){let ae=j[W]=new Zt(M,H);Z[W]=ae.texture,re.push({id:W,cam:new Bt(se,M/H,.12,298),tex:ae})}let Q=af(A),Y=await Ff(A,Z),k=Vf(A,p),q=ju(f,A);p.cover(A,D);let B,U,G=0,ne=!0;await P,await ie.ready;let ve=$u(W=>{let M=W/Math.max(B,U);f.setDrawingBufferSize(B,U,M),l.renderWidth=f.domElement.width});function te(){B=innerWidth,U=innerHeight,l.quality=a.quality,l.brightness=a.brightness/100,ve.configure(Math.min(n?a.quality===0?896:1350:1/0,Math.max(B,U)*(devicePixelRatio||1)),a),D.aspect=y.aspect=B/U,ne=!0}addEventListener("resize",te),te();let Me=!1,O=!1,Ce=new Set,ye=!1,xe=-1,fe=0,Te=0,ue=0,I=0,b=0,X=0,K=!1,le=0,oe=null,Pe=[],be=!1,Se=0,Xe=0,Ae=1,De="",ke=0,We=0,Fe=0,it=0,$e=$c(l,N,a,c,te,()=>{at.reset(),V.reset(),v.reset(),Xe=0,_e(!0)}),at=qc($e.reward),ee=Jc(l,N,F,a,we),Re=Au(l,N,a,at),pe=Wc(l,et,()=>m.unlock()),me=qf({garageUI:$e,opt:a,preset:r,s:l,car:N,maps:o,save:c,action:et,world:F,resize:te,pause:we,sound:m}),Ne={KeyW:"ArrowUp",KeyS:"ArrowDown",KeyA:"ArrowLeft",KeyD:"ArrowRight"},ze=W=>pe.down(W)||Ce.has(o[W]||W)||!!Ne[W]&&Ce.has(Ne[W])&&!Object.values(o).includes(Ne[W]);function tt(){N.disabled||!N.running&&!N.starting&&(a.manual||(N.gear=1),N.ignite(),l.light||(l.light=1))}function mt(W){l.deck=W,K=W&&!l.exterior&&!l.ym&&Math.abs(N.speed)<1,K&&(Te=ue=le=0),me.deck.show()}function Je(){mt(!1),Te=ue=le=0,Ce.delete(o.Tab||"Tab")}function _e(W){l.exterior=a.exterior=!!W,Je(),b=X=I=0,V.reset(),ne=!0,c()}function we(W=!l.paused,M=0,H=null){l.paused=W,pe.release(),O=!1,Ce.clear(),We=0,le=0,ne=!0,l.preview=null,l.studio=H,l.atlas=!!W&&M===7,ee.open(l.atlas),l.atlas?(mt(!1),me.close()):l.paused?(mt(!1),me.open(M)):(me.close(),Nt.focus({preventScroll:!0})),m.update(0,N)}function et(W,M=!1){if(M&&(W==="ArrowUp"||W==="ArrowDown")&&(W=W==="ArrowUp"?"Period":"Comma"),W==="Escape"){l.deck?me.deck.fold()||mt(!1):we();return}if(W==="Digit7"){we(!l.atlas,7);return}if(l.paused&&!M)return;if(W==="KeyY"){we(!0,4);return}if(W==="Digit6"){we(!0,6);return}if(W==="Digit5"){we(!0,5,M?"scent":"cabin");return}let H=["KeyK","BracketLeft","BracketRight","Minus","Equal","Digit2"];if(l.ym&&H.includes(W)){mt(!0);return}switch(H.includes(W)&&(l.radioKey=W),W){case"KeyW":case"KeyS":case"ArrowUp":case"ArrowDown":tt();return;case"KeyA":case"KeyD":case"Space":case"ShiftLeft":case"Tab":return;case"Enter":N.ignite();break;case"KeyF":l.light=l.light?0:1;break;case"KeyG":l.light=l.light===2?1:2;break;case"KeyQ":case"KeyR":case"KeyV":{let se=W==="KeyQ"?-1:W==="KeyR"?1:2;l.turn=se===l.turn?0:se,be=!1,Se=l.time;break}case"KeyE":xe<0&&(xe=0);break;case"KeyT":l.wash=1.5,xe=Math.max(xe,0),m.fx("washer");break;case"KeyC":l.wiper=(l.wiper+1)%4,l.wiper&&xe<0&&(xe=0);break;case"KeyB":l.heat=(l.heat+1)%4;break;case"KeyN":l.defrost=!l.defrost;break;case"KeyZ":case"KeyX":ke=W==="KeyZ"?1:0,We=M?0:l.time+.001;break;case"KeyH":ye=!ye,me.hud(ye);return;case"Digit4":l.day=a.day=!l.day,u(),ne=!0,c(),l.paused&&me.refresh();return;case"Digit3":_e(!l.exterior);return;case"Digit1":_e(!1);return;case"KeyO":mt(!l.deck);break;case"Digit2":me.deck.flip();break;case"KeyI":Je();return;case"KeyK":m.toggle(),l.radioTouch=.6;break;case"BracketLeft":case"BracketRight":m.next(W==="BracketLeft"?-1:1),l.radioTouch=.6;break;case"Minus":case"Equal":me.deck.adjust("volume",a.volume+(W==="Minus"?-.05:.05));break;case"KeyL":i("songs").click();return;case"Period":case"Comma":a.manual=!0,N.shift(W==="Period"?1:-1),c();break;case"KeyU":a.manual=!a.manual,c();break;case"KeyJ":m.fx("horn");return;case"KeyM":Pt(!1);break;case"KeyP":Pt(!0);break;case"Digit0":Pt("parking");break;default:return}H.includes(W)&&me.deck.notice(W),m.fx("click")}function Pt(W){if(at.reset(),W==="parking")N.reset(8,50,Math.PI/2),l.light=1,l.turn=0,N.ignite();else if(W)N.reset(0,105,0),l.light=0,l.turn=0;else{let M=null,H=1/0;for(let se of F.road.paths)for(let ae of se.a){let J=(ae.x-N.x)**2+(ae.z-N.z)**2;J<H&&!F.town.nearby(ae.x,ae.z).some(Ee=>(ae.x-Ee.x)**2+(ae.z-Ee.z)**2<(Ee.r+2.45)**2)&&(M=ae,H=J)}if(M){let se=M.yaw;Math.cos(se-N.yaw)<0&&(se+=Math.PI),N.reset(M.x,M.z,se)}else N.reset(0,105,0);N.ignite()}Xe=I=b=X=0,v.reset(),V.reset(),Je(),ne=!0}function Et(W){if(/^Numpad[01234567]$/.test(W.code))return"Digit"+W.code.at(-1);if(W.code&&W.code!=="Unidentified")return W.code==="NumpadEnter"?"Enter":W.code;let M=(W.key||"").toLowerCase(),H="\u0439\u0446\u0443\u043A\u0435\u043D\u0433\u0448\u0449\u0437\u0444\u044B\u0432\u0430\u043F\u0440\u043E\u043B\u0434\u044F\u0447\u0441\u043C\u0438\u0442\u044C".indexOf(M);return H>=0&&M?"Key"+"QWERTYUIOPASDFGHJKLZXCVBNM"[H]:/^[a-z]$/.test(M)?"Key"+M.toUpperCase():["\u0445","\u044A","[","]","-","=","+"].includes(M)?{\u0445:"BracketLeft",\u044A:"BracketRight","[":"BracketLeft","]":"BracketRight","-":"Minus","=":"Equal","+":"Equal"}[M]:/^[01234567]$/.test(M)?"Digit"+M:M===" "?"Space":W.key||""}addEventListener("keydown",W=>{if(W.metaKey||W.altKey||W.ctrlKey)return;let M=Et(W);if(me.capture(M)){W.preventDefault();return}if(O&&["KeyW","KeyS","ArrowUp","ArrowDown","Enter","Digit0","KeyP","KeyM"].includes(z(M))&&we(!1),l.paused&&M!=="Escape"){!W.repeat&&W.target.id!=="musicUrl"&&(z(M)==="Digit7"?(W.preventDefault(),we(!l.atlas,7)):z(M)==="Digit4"&&!l.atlas?(W.preventDefault(),et("Digit4",!0)):z(M)==="Digit6"?(W.preventDefault(),l.garage?we(!1):we(!0,6)):z(M)==="Digit5"?(W.preventDefault(),l.studio?we(!1):we(!0,5)):z(M)==="KeyY"?(W.preventDefault(),we(!1)):z(M)==="KeyO"&&i("toDeck")&&(W.preventDefault(),we(!1),et("KeyO")));return}W.preventDefault();let H=Ce.has(M);Ce.add(M),(!H||["Minus","Equal"].includes(z(M)))&&et(z(M));try{m.unlock()}catch{}},!0),addEventListener("keyup",W=>{let M=Et(W);Ce.delete(M),["KeyX","KeyZ"].includes(z(M))&&We&&(l.time-We>.25&&(ke=l.window),We=0)},!0),i("songs").onchange=W=>{W.target.files.length&&(l.ym&&me.ym.disconnect(),m.load(W.target.files),l.radioKey="KeyL",l.radioTouch=.6,me.deck.library(),l.paused?me.refresh():me.deck.show()),W.target.value=""};let Tt=null,Ft=new ka;function tn(W){return l.exterior?null:(Ft.setFromCamera(new nt(W.clientX/B*2-1,1-W.clientY/U*2),D),Y.pick(Ft))}let Nt=i("game");if(Nt.tabIndex=0,Nt.focus({preventScroll:!0}),removeEventListener("keydown",C,!0),removeEventListener("keyup",T,!0),removeEventListener("blur",S),!document.hidden){_&&et("Digit4"),L&&et(L),x?et("Digit0"):w&&et("Enter");for(let W of d)["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowLeft","ArrowDown","ArrowRight","Space","ShiftLeft"].includes(z(W))&&(Ce.add(W),et(z(W)));E&&et(E)}d.clear(),Nt.oncontextmenu=W=>W.preventDefault();let ln;Nt.addEventListener("wheel",W=>{if(l.paused||W.ctrlKey||W.metaKey)return;if(!l.exterior){!l.ym&&["Equal","Minus","BracketLeft","BracketRight","KeyK","KeyO","KeyL"].includes(tn(W))&&me.deck.wheel(W);return}W.preventDefault();let M=W.deltaY*(W.deltaMode===1?12:1);a.chaseDist=Math.round(100*wt(a.chaseDist+M*.007,4.7,9.5))/100,clearTimeout(ln),ln=setTimeout(c,330)},{passive:!1}),Nt.onpointerleave=()=>me.deck.hint(),Nt.onpointerdown=W=>{if(me.deck.hint(),!l.paused){if(Nt.focus({preventScroll:!0}),m.unlock(),W.button===2){Je();return}Tt={x:W.clientX,y:W.clientY,dist:0},Nt.setPointerCapture(W.pointerId)}},Nt.onpointermove=W=>{if(l.paused)return;if(!Tt){let se=tn(W);Nt.style.cursor=se?"pointer":"grab",me.deck.hint(W,se);return}let M=W.clientX-Tt.x,H=W.clientY-Tt.y;Tt.x=W.clientX,Tt.y=W.clientY,Tt.dist+=Math.abs(M)+Math.abs(H),!(Tt.dist<3)&&(Nt.style.cursor="grabbing",K&&(Te=.14*I,ue=.35*I,K=!1),Te+=M*.0041*a.sens,ue=wt(ue+H*.0035*a.sens,-1.48,1.24),le=W.clientX<5?-1:W.clientX>B-5?1:0)},Nt.onpointerup=W=>{if(!l.paused&&Tt?.dist<4){let M=tn(W);M&&et(M,!0)}Tt=null,le=0,Nt.style.cursor="grab"},Nt.onpointercancel=()=>{Tt=null,le=0},addEventListener("blur",()=>{Ce.clear(),Tt=null,le=0;function W(){(N.running||N.starting)&&!l.paused&&(we(!0),O=!0)}l.ym&&l.deck?setTimeout(()=>{document.hasFocus()||W()},0):W()}),addEventListener("visibilitychange",()=>{document.hidden&&!l.paused&&(we(!0),O=!0),Fe=0});function vn(){try{oe=Array.from(navigator.getGamepads?.()||[]).find(Boolean)}catch{return}if(!oe)return;let W=oe.buttons,M={0:"Enter",1:"KeyE",2:"KeyF",3:"KeyK",4:"Comma",5:"Period",8:"KeyM",9:"Escape",10:"KeyI",12:"KeyG",13:"KeyO",14:"KeyQ",15:"KeyR"};l.deck&&!l.ym&&(M[4]="BracketLeft",M[5]="BracketRight");for(let H in M){let se=W[H]?.pressed;se&&!Pe[H]&&(m.unlock(),et(M[H])),Pe[H]=se}if(G%5===0&&a.haptic&&!l.paused){let H=oe.vibrationActuator,se=wt(.4*N.rumble+Xe+Math.abs(N.feedback||0)*.6),ae=wt(.55*N.slip+.08*N.rumble);if(H?.playEffect&&se+ae>.04)try{H.playEffect("dual-rumble",{duration:95,strongMagnitude:se*a.haptic,weakMagnitude:ae*a.haptic}).catch(()=>{})}catch{}}}function Rt(){let W=oe?.buttons,M=oe?.axes,H=!!oe&&a.wheel,se=Ze=>Math.sign(Ze)*wt((Math.abs(Ze)-a.dead)/(1-a.dead)),ae=Ze=>Ze<0||M?.[Ze]===void 0?0:wt((1+(a.invert?-1:1)*M[Ze])*.5),J=se(M?.[H?a.steerAxis:0]||0),Ee=Number(ze("KeyD"))-Number(ze("KeyA")),Le=ze("KeyD")||ze("KeyA"),Ve=wt((Le?Ee:J)*a.curve,-1,1),Ye=W?.[7]?.value>.05||W?.[6]?.value>.05||H&&ae(a.gasAxis)>.55;return Ye&&!Me&&tt(),Me=Ye,{steer:Ve,keys:!H&&(Le||Math.abs(J)<.001),gas:ze("KeyW")?1:H?ae(a.gasAxis):W?.[7]?.value||0,brake:ze("KeyS")?1:H?ae(a.brakeAxis):W?.[6]?.value||0,hand:ze("Space")?1:W?.[11]?.value||0,clutch:ze("ShiftLeft")?1:H?ae(a.clutchAxis):0,manual:a.manual,wheel:H,arcade:a.arcade,sport:a.sport,trail:a.trail}}function nn(W,M){F.town.tick(W),N.step(W,M),F.pack.tick(N,W),at.tick(N,W),Yc(N,l,a,W),F.pack.convoy(N,F.town.traffic,F.road.surface),(Math.abs(N.x)>306||Math.abs(N.z+60)>306)&&Pt(!1),l.gas=N.throttle,l.hand=N.hand,l.repairKey=(o.KeyM||"KeyM").replace(/^Key|^Digit/,""),l.time+=W,Xe*=Math.exp(-W*5);let H=Ee=>1-Math.exp(-W*Ee);l.turn&&l.turn!==2&&(l.turn*N.steer>.035&&(be=!0),be&&N.steer*l.turn<.012&&(l.turn=0)),l.blink=!!l.turn&&(l.time-Se)%.84<.42,l.window+=wt(ke-l.window,-W*.54,W*.54),l.wash=Math.max(0,l.wash-W),xe<0?(fe-=W,(l.wash>0||l.wiper&&fe<=0)&&(xe=0)):(xe+=W*(l.wiper===3?1.52:1.01),xe>=1&&(xe=-1,fe=l.wiper===1?3.3:.076)),l.wipe=l.sweep=xe<0?0:Math.sin(Math.PI*xe)**2,l.radioTouch=Math.max(0,l.radioTouch-W),K&&(Math.abs(N.speed)>1.4||M.gas>.1)&&(K=!1),I+=((K?1:0)-I)*H(8);let se=ze("Tab")?1:0;X+=((se-b)*21*21-42*X)*W,b+=X*W,Math.abs(se-b)<1e-4&&(b=se,X=0),v.tick(W,N,l),l.exterior&&V.tick(W,N);let ae=oe&&!a.wheel&&oe.axes[2]||0,J=oe&&!a.wheel&&oe.axes[3]||0;Te+=W*a.sens*(le*2.25+(Math.abs(ae)>.18?ae*2.74:0)),Math.abs(J)>.18&&(ue=wt(ue+W*J*2.2,-1.48,1.24)),u()}function dn(W){let M=a.cabMotion*.01,H=Math.sin(N.yaw),se=Math.cos(N.yaw),ae=Xe*a.shake*M,J=a.motion*M,Ee=l.time,Le=v.pose,Ve=1-I,Ye=a.lead?Le.look*M:0,Ze=Le.bank*e*a.bank*M*Ve*(1-.91*b),Ie=Te+Ye,Be=a.pitch*e+ue+J*Le.nod+Ze*Math.sin(Ie)*.66+ae*.047*Math.sin(Ee*77),je=Le.side*J+Ae*ae*.036*Math.sin(Ee*53),ct=a.height*.01+J*(Le.lift+Le.breath)+ae*.039*Math.sin(Ee*78),rt=(a.seat+a.back*.49)*.01+Le.surge*J;je+=.295*$n.smoothstep(-Math.cos(Ie),.15,.98),je=t(je,.255,I),ct=t(ct,0,I),rt=t(rt,0,I);let gt=t(Be,.49,I);Ie=t(Ie,.14,I);let xt=Le.focus*Math.min(1,J*1.15);if(D.fov=y.fov=t(Math.max(a.fov+xt,2*Math.atan(.79/D.aspect)/e),Math.max(30,2*Math.atan(.28/D.aspect)/e),I),b>0){let de=Math.atan2(.248192-je,.48384+rt),Ue=Math.atan2(ct-.12096,Math.hypot(.248192-je,.48384+rt)),ge=de-Ie;Ie+=Math.atan2(Math.sin(ge),Math.cos(ge))*b,gt=t(gt,Ue+.056,b),D.fov=y.fov=t(D.fov,Math.max(24,2*Math.atan(.264/D.aspect)/e),b)}if(D.fov=y.fov=Math.min(114,D.fov),l.paused&&l.preview){let de={left:[-.52,.16],right:[1.24,.11],rear:[.69,-.214]}[l.preview];de&&([Ie,gt]=de,D.fov=y.fov=43,je=ct=rt=0)}if(l.studio&&l.paused){let de=i("pause").getBoundingClientRect(),Ue=de.width>B*.92,ge=Ue?0:de.width,qe=Ue?de.height:0,Qe={cabin:[.01,.021,.081,.254,.39,61,.724],wheel:[0,-.076,.046,0,.399,48,.522],scent:[.059,.022,.005,.381,.066,16,.146],wood:[.242,-.024,.016,.208,.47,41,.397]}[l.studio],Ke,pt;[je,ct,rt,Ie,gt,Ke,pt]=Qe,D.fov=y.fov=Math.min(125,2*Math.atan(Math.max(Math.tan(.5*Ke*e)*U/(U-qe),pt*U/(B-ge)))/e);for(let vt of[D,y])vt.setViewOffset(B,U,ge*.5,qe*.5,B,U)}else(D.view?.enabled||y.view?.enabled)&&(D.clearViewOffset(),y.clearViewOffset());D.updateProjectionMatrix(),y.updateProjectionMatrix(),D.position.set(je,ct,rt),D.rotation.set(-gt,-Ie,l.studio?0:(l.preview?0:Ze*Math.cos(Ie))+ae*.035*Math.sin(Ee*67),"YXZ");let He=l.garage||l.exterior&&!(l.paused&&(l.preview||l.studio));l.garage&&Kc(y,N,l.angle,i("pause").getBoundingClientRect(),B,U,l.carView);let zt=l.garage||He&&V.update(y,N,a,Le,W,Te,ue,ze("Tab"),Xe*a.shake,Ee),dt=(de,Ue,ge,qe)=>de.position.set(N.x+se*Ue-H*qe,ge,N.z+H*Ue+se*qe);He||(dt(y,je-.335,1.254+ct+N.heave*M,rt+.1),y.rotation.set(-gt,-Ie-N.yaw,D.rotation.z+Math.max(-.012,Math.min(.012,N.roll*.21))*J*Math.cos(Ie),"YXZ")),F.update(W,N,l),F.pack.upload(f,N),F.shadows(f,N,l,G),ie.update(W,N,l,He,a),R(f,N,l,He),k(W,l,N,a.precip),q(l),Q(N,l),Y.update(W,N,l,a),m.update(W,N);let ce=a.quality===0?6:3;if(!He)for(let de=0;de<3;de++){let{id:Ue,tex:ge,cam:qe}=re[de];!ne&&G%ce!==de&&!(de===0&&b>.24)||(dt(qe,[0,-.88,.88][de],de?1.13:1.35,de?-.5:1.97),qe.rotation.set(-.114+a[Ue+"Y"]*e,-N.yaw+Math.PI+[0,-.255,.255][de]-a[Ue]*e,0,"YXZ"),F.draw(qe,!0,l.quality),f.setRenderTarget(ge),f.clear(),f.render(F.scene,qe))}let he=ne||zt;ne=!1,F.reflect(f,y,N,l,G),F.draw(y,!1,l.quality),p(F.scene,y,l,W,he?0:a.blur*(He?1:.36),He),He||(f.clearDepth(),f.render(A,D)),g(l,a.grain),ee.update(He,b>.1),Re(y,He,b>.1||l.paused,$e.state.coins),pe.update(),me.deck.update(),ye&&me.status(),i("boot").hidden||(i("boot").hidden=!0)}function st(W){let M=requestAnimationFrame(st);try{Oe(W)}catch(H){cancelAnimationFrame(M),Xf(H)}}function Oe(W){let M=Fe?wt((W-Fe)/1e3,0,.22):.016;if(Fe=W,G++,vn(),l.paused){ne&&dn(0),G%18===0&&me.pad(oe);return}G>=10&&ve.count(M),it+=M;let H=Rt();for(;it+1e-11>=1/120;)nn(1/120,H),it-=1/120;dn(M)}requestAnimationFrame(st)}function Xf(i){let e=document.getElementById("boot"),t=document.getElementById("fail");e.hidden=!0,t.hidden=!1,t.textContent="\u041D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u0438\u0433\u0440\u0443. "+i.message+" ";let n=document.createElement("button");n.textContent="\u0417\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u0437\u0430\u043D\u043E\u0432\u043E",n.onclick=()=>location.reload(),t.appendChild(n),console.error(i)}kv().catch(Xf);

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
