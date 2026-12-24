function Mh(i,e,t){let n=document.createElement("section");n.id="touch",n.setAttribute("aria-label","\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435"),document.getElementById("game").after(n);let r=new Map,s=(a,c)=>{let l=document.createElement("div");l.className=a,n.append(l);for(let[u,h,f]of c){let p=document.createElement("button");p.dataset.drive=u,p.innerText=h,p.setAttribute("aria-label",f||h),l.append(p),p.onpointerdown=g=>{if(g.preventDefault(),!i.paused){if(p.hasPointerCapture?.(g.pointerId)===!1)try{p.setPointerCapture(g.pointerId)}catch{}t(),a!=="tools"&&(r.set(g.pointerId,u),p.classList.add("pressed")),e(u)}},p.onlostpointercapture=p.onpointercancel=p.onpointerup=g=>{r.delete(g.pointerId),p.classList.remove("pressed")},p.oncontextmenu=g=>g.preventDefault()}};s("tools",[["Escape","\u2161","\u041F\u0430\u0443\u0437\u0430"],["Digit6","\u0413\u0430\u0440\u0430\u0436"],["Digit3","\u041A\u0430\u043C\u0435\u0440\u0430"],["KeyO","\u266B","\u041C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u0430"],["KeyM","\u21BB","\u0420\u0435\u043C\u043E\u043D\u0442"]]),s("steer",[["KeyA","\u2039","\u0412\u043B\u0435\u0432\u043E"],["KeyD","\u203A","\u0412\u043F\u0440\u0430\u0432\u043E"]]),s("pedals",[["Space","\u0420\u0443\u0447\u043D\u0438\u043A"],["KeyS","\u0422\u043E\u0440\u043C\u043E\u0437","\u0422\u043E\u0440\u043C\u043E\u0437 \u0438 \u0437\u0430\u0434\u043D\u0438\u0439 \u0445\u043E\u0434"],["KeyW","\u0413\u0430\u0437"]]);function o(){r.clear(),n.querySelectorAll(".pressed").forEach(a=>a.classList.remove("pressed"))}return addEventListener("blur",o),{down:a=>{for(let c of r.values())if(c===a)return!0;return!1},update:()=>{n.hidden=i.paused||i.deck,n.hidden&&r.size&&o()},release:o}}function bh(i){let e={total:0,best:0,pot:0,mult:1,time:0,left:0,result:0,last:0,coins:0,busted:!1,angle:0,points:[0,0,0,0],lastPoints:[0,0,0,0],reset:t,tick:r};function t(){e.time=e.pot=e.left=e.result=e.angle=e.last=e.coins=0,e.points.fill(0),e.busted=!1,e.mult=1}function n(s){let o=Math.floor(e.pot);for(let a=0;a<4;a++)e.lastPoints[a]=e.points[a];t(),!(o<2)&&(e.result=2.2,e.last=o,e.busted=s,s||(e.total+=o,e.best=Math.max(e.best,o),e.coins=i(o)))}function r(s,o){e.result=Math.max(0,e.result-o);let a=Math.hypot(s.speed,s.lateral),c=Math.abs(s.drift)*180/Math.PI;if(s.shock>.105||s.disabled||c>78){e.pot&&n(!0);return}if(a<4.2||s.speed<2.8||c<8||Math.abs(s.yawRate)<.075){e.left=Math.max(0,e.left-o),!e.left&&e.pot&&n(!1);return}e.pot||(e.busted=!1),e.time+=o,e.left=1.5,e.result=0,e.angle=c,e.mult=1+Math.min(4,Math.floor(e.time/1.6));let l=Math.min(1,(c-5)/29)*Math.min(1,(80-c)/24);for(let u=0;u<4;u++){let h=s.wheels[u],f=u<2?s.steer*(1+(u===1?1:-1)*.24):0,p=s.speed-s.yawRate*h.side,g=s.lateral+s.yawRate*h.fwd,v=Math.abs(g*Math.cos(f)-p*Math.sin(f)),d=Math.min(1,v/6),m=Math.min(1.35,h.load/3650)*(1-.36*h.damage),_=o*a*l*m*(1.22+d*7.7+3.1*h.slip)*e.mult;e.pot+=_,e.points[u]+=_}}return e}var Po=[["\u0413\u0440\u0430\u0444\u0438\u0442","#596373"],["\u0427\u0451\u0440\u043D\u044B\u0439 \u043E\u043D\u0438\u043A\u0441","#11141b"],["\u0410\u043B\u044C\u043F\u0438\u0439\u0441\u043A\u0438\u0439 \u0431\u0435\u043B\u044B\u0439","#f0f1ee"],["\u0422\u0438\u0442\u0430\u043D","#a0a9b5"],["\u041A\u0440\u0430\u0441\u043D\u044B\u0439 \u043B\u0430\u043A","#ca172f"],["\u0412\u0438\u0448\u043D\u044F","#690c26"],["\u041C\u0430\u043D\u0434\u0430\u0440\u0438\u043D","#ff6021"],["\u042F\u043D\u0442\u0430\u0440\u044C","#fcb72a"],["\u041C\u0430\u043B\u0430\u0445\u0438\u0442","#126349"],["\u041B\u0430\u0433\u0443\u043D\u0430","#06a6a6"],["\u041A\u043E\u0431\u0430\u043B\u044C\u0442","#1644c9"],["\u0422\u0435\u0445\u043D\u043E-\u0444\u0438\u043E\u043B\u0435\u0442\u043E\u0432\u044B\u0439","#59188d"]];function wh(i){/^#[0-9a-f]{6}$/i.test(i.paint)||(i.paint=Po[0][1]),(!Number.isFinite(i.coating)||i.coating<0||i.coating>100)&&(i.coating=70)}function Sh(i,e,t,n){let r=Math.hypot(i.lateral,i.speed),s=t.coating*.01,o=Math.min(1,r*.033),a=Math.max(i.bankLoad,...i.wheels.map(c=>c.plume));e.powder+=(s*(1-.59*o)-e.powder)*(1-Math.exp(-n*(.014+.043*o))),e.roadSnow+=(s*Math.min(1,.11+.27*i.slip+.87*a)-e.roadSnow)*(1-Math.exp(-n*(.017+.78*a+.07*i.slip)))}function Th(i,e,t,n,r,s,o){let a=n.width>r*.92,c=a?0:n.width,l=a?n.height:0,u=Math.max(.24,(r-c)/(s-l)),h=e.yaw+t,f=Math.max(5.25,5.25/u+1.88)*(o===2?1.09:1);i.position.set(e.x-Math.sin(h)*f,1.14+f*.131,e.z+Math.cos(h)*f),i.fov=Math.min(104,2*Math.atan(Math.max(.36,.45/u)*s/(s-l))*180/Math.PI),i.lookAt(e.x,(o===7?.83:.69)+e.heave,e.z),i.setViewOffset(r,s,c*.5,l*.5,r,s),i.updateProjectionMatrix(),i.updateMatrixWorld()}function Ah(i,e,t){let n=Po.find(r=>r[1]===e.paint)?.[0]||e.paint.toUpperCase();return'<div class="inspect bodyShots">'+[["\u0421\u043F\u0435\u0440\u0435\u0434\u0438",2.43],["\u0421\u0431\u043E\u043A\u0443",1.57],["\u0421\u0437\u0430\u0434\u0438",.67]].map(([r,s])=>`<button data-rotate="${s}" class="${i.angle===s?"active":""}">${r}</button>`).join("")+`</div>
  <div class="title"><strong>\u0426\u0432\u0435\u0442 \u043A\u0443\u0437\u043E\u0432\u0430</strong><span id="paintName">${n}</span></div>
  <div class="lacquers">`+Po.map(([r,s])=>`<button aria-label="${r}" title="${r}" style="--enamel:${s}" data-color="${s}" aria-pressed="${s===e.paint}"></button>`).join("")+`</div><label class="line">\u0421\u0432\u043E\u0439 \u043E\u0442\u0442\u0435\u043D\u043E\u043A<input type="color" id="customPaint" value="${e.paint}"></label>
  `+t("coating","\u0421\u043D\u0435\u0433 \u043D\u0430 \u043A\u0443\u0437\u043E\u0432\u0435",0,100,5,"%")+`<div class="pair"><button data-cover="0">\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u044C</button><button data-cover="100">\u0417\u0430\u0441\u044B\u043F\u0430\u0442\u044C \u0441\u043D\u0435\u0433\u043E\u043C</button></div>
  <p>\u041D\u0430 \u0445\u043E\u0434\u0443 \u0440\u044B\u0445\u043B\u044B\u0439 \u0441\u043D\u0435\u0433 \u0441\u043B\u0435\u0442\u0430\u0435\u0442 \u0441 \u043A\u0440\u044B\u0448\u0438. \u0412 \u0441\u0443\u0433\u0440\u043E\u0431\u0430\u0445 \u043E\u043D \u043D\u0430\u0431\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u0432 \u0430\u0440\u043A\u0438 \u0438 \u043E\u0441\u0435\u0434\u0430\u0435\u0442 \u043D\u0430 \u043F\u043E\u0440\u043E\u0433\u0430\u0445.</p>`}var Si=[["BMW 525i E34","2.5 \xB7 \u0420\u044F\u0434\u043D\u0430\u044F \u0448\u0435\u0441\u0442\u0451\u0440\u043A\u0430",0,"#596373"],["\u0412\u0410\u0417-2101","1.2 \xB7 \u041B\u0451\u0433\u043A\u0438\u0439 \u043A\u0443\u0437\u043E\u0432",120,"#bf4822"],["Mercedes-Benz S 500 W140","5.0 \xB7 V8",480,"#191a22"],["\u0412\u0410\u0417-2109","1.5 \xB7 \u041F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u043F\u0440\u0438\u0432\u043E\u0434",90,"#794043"],["BMW M5 F10","4.4 \xB7 V8",620,"#204579"],["Mercedes-Benz 300 D W123","3.0 \xB7 \u0414\u0438\u0437\u0435\u043B\u044C",260,"#976539"],["Mercedes-Benz 300 SL","3.0 \xB7 \u0420\u044F\u0434\u043D\u0430\u044F \u0448\u0435\u0441\u0442\u0451\u0440\u043A\u0430",750,"#adb5c0"],["\u0412\u0410\u0417-2121 \xAB\u041D\u0438\u0432\u0430\xBB","1.6 \xB7 \u041F\u043E\u043B\u043D\u044B\u0439 \u043F\u0440\u0438\u0432\u043E\u0434",180,"#d7aa41"]],Do=50,Gd=10080*60*1e3;function Eh(i,e,t,n,r,s,o){wh(t);let a=t.garage??={};(!Number.isSafeInteger(a.coins)||a.coins<0)&&(a.coins=0),a.owned=Si.map((S,w)=>!w||a.owned?.[w]===!0),(!Number.isInteger(a.chosen)||!a.owned[a.chosen])&&(a.chosen=0),Number.isSafeInteger(a.until)||(a.until=0),a.colors=Si.map((S,w)=>/^#[0-9a-f]{6}$/i.test(a.colors?.[w])?a.colors[w]:w?S[3]:t.paint);let c=()=>a.until>Date.now(),l=a.chosen,u=-1,h=-1,f=0;function p(S){let w=++f;h=u=-1;let R=o?.(S);if(!R){v(S);return}u=S,R.then(()=>{w!==f||!i.garage||(u=-1,v(S),r(),i.refreshGarage?.())},()=>{w!==f||!i.garage||(u=-1,h=S,i.refreshGarage?.())})}let g=()=>Si[a.chosen][0];function v(S){l=S,i.carView=S,i.enamel=a.colors[S]}function d(S){i.powder=S*.01,i.roadSnow=S*.003,t.coating=S}d(t.coating),v(l),e.tune(l);function m(S){!!i.garage!==S&&(f++,u=h=-1,i.garage=S,i.angle=2.43,v(a.chosen),r())}function _(S){let w=Math.max(1,Math.floor(S*(c()?1.5:1)/25));return a.coins+=w,n(),w}function M(S){/^#[0-9a-f]{6}$/i.test(S)&&(a.colors[l]=i.enamel=S,n(),r())}function x(S){let w=S.dataset;if(w.select!=null)p(+w.select);else if(w.rotate)i.angle=+w.rotate;else if(w.color)M(w.color);else if(w.cover!=null)d(+w.cover);else if(w.pass!=null)!c()&&a.coins>=Do&&(a.coins-=Do,a.until=Date.now()+Gd);else if(w.equip!=null){let R=a.owned[l]?0:Si[l][2];u<0&&h<0&&l!==a.chosen&&R<=a.coins&&(a.coins-=R,a.owned[l]=!0,a.chosen=l,e.tune(l),s())}else return!1;return n(),r(),!0}function D(S){let[w,R,T]=Si[l],E=a.owned[l],L=l===a.chosen,F=T-a.coins,N=new Date(a.until).toLocaleString("ru-RU",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"});return'<div class="wallet"><strong>\u0413\u0430\u0440\u0430\u0436</strong><span>'+a.coins+' \u20B5</span></div><div class="modelList">'+Si.map(([G,ne,P],V)=>'<button data-select="'+V+'" aria-pressed="'+(V===l)+'"><i style="background:'+a.colors[V]+'"></i><strong>'+G+"</strong><em>"+(u===V?"\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430\u2026":h===V?"\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C":a.chosen===V?"\u041D\u0430 \u0434\u043E\u0440\u043E\u0433\u0435":a.owned[V]?"\u041A\u0443\u043F\u043B\u0435\u043D\u043E":P+" \u20B5")+"</em></button>").join("")+"</div>"+(u>=0?'<p role="status">\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u0442\u0441\u044F '+Si[u][0]+"\u2026</p>":h>=0?'<p role="alert">\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C '+Si[h][0]+". \u0412\u044B\u0431\u0435\u0440\u0438 \u043C\u0430\u0448\u0438\u043D\u0443 \u0435\u0449\u0451 \u0440\u0430\u0437.</p>":"")+'<div class="line"><span>'+R+'</span><button class="equip" data-equip '+(u>=0||h>=0||L||!E&&F>0?"disabled":"")+">"+(L?"\u0412\u044B\u0431\u0440\u0430\u043D\u043E":E?"\u0412\u044B\u0431\u0440\u0430\u0442\u044C":F>0?"\u041D\u0443\u0436\u043D\u043E \u0435\u0449\u0451 "+F+" \u20B5":"\u041A\u0443\u043F\u0438\u0442\u044C \u0437\u0430 "+T+" \u20B5")+'</button></div><div class="club"><strong>\u041F\u043E\u0434\u043F\u0438\u0441\u043A\u0430 \xAB\u041A\u043B\u0443\u0431\xBB</strong><span>+50% \u043C\u043E\u043D\u0435\u0442 \u0437\u0430 \u0434\u0440\u0438\u0444\u0442</span><button data-pass '+(c()||a.coins<Do?"disabled":"")+">"+(c()?"\u0414\u043E "+N:"7 \u0434\u043D\u0435\u0439 \xB7 50 \u20B5")+"</button></div><p>\u0417\u0430\u0432\u0435\u0440\u0448\u0438 \u0437\u0430\u043D\u043E\u0441 \u0431\u0435\u0437 \u0443\u0434\u0430\u0440\u0430. \u041A\u0430\u0436\u0434\u044B\u0435 25 \u043E\u0447\u043A\u043E\u0432 \u043F\u0440\u0438\u043D\u043E\u0441\u044F\u0442 \u043C\u043E\u043D\u0435\u0442\u0443. \u041F\u043E\u0434\u043F\u0438\u0441\u043A\u0430 \u0431\u0435\u0437 \u0430\u0432\u0442\u043E\u043F\u0440\u043E\u0434\u043B\u0435\u043D\u0438\u044F. \u041F\u0440\u043E\u0433\u0440\u0435\u0441\u0441 \u0445\u0440\u0430\u043D\u0438\u0442\u0441\u044F \u0432 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435.</p>"+Ah(i,{...t,paint:i.enamel},S)}return{state:a,enter:m,reward:_,html:D,click:x,cover:d,paint:M,name:g}}var or=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z);function Wd(i){let e=[],t=new Map,n=(o,a)=>{let c=or(o,a);o.links.push([a,c]),a.links.push([o,c])};for(let o of i){let a,c;for(let l of o.a){let u={x:l.x,z:l.z,links:[],path:o};c&&n(c,u),a??=u,c=u;let h=Math.floor(u.x/4),f=Math.floor(u.z/4);for(let g=h-1;g<=h+1;g++)for(let v=f-1;v<=f+1;v++)for(let d of t.get(g+v*1024)||[])d.path!==o&&or(d,u)<3.15&&n(u,d);let p=h+f*1024;t.has(p)||t.set(p,[]),t.get(p).push(u),e.push(u)}o.loop&&n(a,c)}function r(o){let a=1/0,c;for(let l of e){let u=(o.x-l.x)**2+(o.z-l.z)**2;u<a&&(a=u,c=l)}return c}function s(o){let a=r(o);for(let l of e)l.d=1/0,l.next=null;a.d=0;let c=[a];for(let l=0;l<c.length;l++){let u=c[l];for(let[h,f]of u.links)u.d+f<h.d-1e-6&&(h.d=u.d+f,h.next=u,c.push(h))}return a}return{nearest:r,route:s}}function Ch(i,e,t,n,r){let{road:s,town:o}=t,{nearest:a,route:c}=Wd(s.paths),l="#ffc58c",u="#eac9a5",h="#eef2f3",f=[["\u0421\u0442\u0430\u0440\u0442",0,105,"\u2302"],["\u041F\u0430\u0440\u043A\u043E\u0432\u043A\u0430",43,49,"P"],["\u041C\u043E\u0441\u0442",0,-5,"\u2261"],["\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439",77,-102,"\u0421"],["\u041B\u0435\u0441",-169.53,-42.37,"\u25B2"]],p=new Path2D;for(let C of s.paths)C.a.forEach((y,$)=>$?p.lineTo(y.x,y.z):p.moveTo(y.x,y.z)),C.loop&&p.closePath();p.rect(22,12,45,43);let g=document.createElement("button");g.id="mini",g.setAttribute("aria-label","\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043A\u0430\u0440\u0442\u0443");let v=document.createElement("canvas");v.width=v.height=428,g.append(v);let d=document.createElement("section");d.id="atlas",d.hidden=g.hidden=!0,d.setAttribute("role","dialog"),d.setAttribute("aria-label","\u041A\u0430\u0440\u0442\u0430 \u0440\u0430\u0439\u043E\u043D\u0430"),d.innerHTML='<div class="paperMap"><canvas width="1280" height="1280" aria-label="\u0421\u0435\u0442\u044C \u0434\u043E\u0440\u043E\u0433"></canvas></div><div class="navList"><small>\u041D\u041E\u0427\u041D\u0410\u042F \u041F\u042F\u0422\u0401\u0420\u041A\u0410\u3000 /\u3000 \u041D\u0410\u0412\u0418\u0413\u0410\u0426\u0418\u042F</small><h2>\u041A\u0430\u0440\u0442\u0430 \u0440\u0430\u0439\u043E\u043D\u0430</h2><p>\u0412\u044B\u0431\u0435\u0440\u0438 \u043C\u0435\u0441\u0442\u043E \u0438\u043B\u0438 \u043D\u0430\u0436\u043C\u0438 \u043D\u0430 \u0434\u043E\u0440\u043E\u0433\u0443.</p><div class="spots">'+f.map(([C,y,$,W],q)=>'<button data-spot="'+q+'"><i>'+W+"</i>"+C+"</button>").join("")+'</div><output></output><button id="clearPath">\u0423\u0431\u0440\u0430\u0442\u044C \u043C\u0430\u0440\u0448\u0440\u0443\u0442</button><button id="returnRoad">\u041A \u0440\u0443\u043B\u044E</button></div>',document.getElementById("game").after(g,d);let m=d.querySelector("canvas"),_=d.querySelector("output"),M=d.querySelector("#clearPath"),x=document.createElement("canvas");x.width=x.height=1792;let D=x.getContext("2d");D.fillStyle="#0a1a24",D.fillRect(0,0,1792,1792),D.scale(2.8,2.8),D.translate(320,380),D.fillStyle="#123334";for(let C of o.allTrees)D.beginPath(),D.arc(C.x,C.z,C.h*.39,0,Math.PI*2),D.fill();D.lineWidth=.25,D.strokeStyle="#7badbd35",D.beginPath();for(let C=-380;C<=340;C+=20)D.moveTo(-320,C),D.lineTo(320,C),D.moveTo(C,-380),D.lineTo(C,260);D.stroke();for(let[C,y,$,W,q]of o.instances)/^(Flat|Garage|Gable)/.test(C)&&(D.save(),D.translate(y,$),D.rotate(W),D.fillStyle=C.startsWith("Garage")?"#395157":"#2c4553",D.fillRect(-6*q,-5.7,12*q,11.4),D.restore());D.fillStyle="#496878",D.fillRect(22,12,45,43),D.lineJoin=D.lineCap="round";for(let C of[0,1,2])for(let y of s.paths){D.beginPath();for(let $ of y.a)D.lineTo($.x,$.z);y.loop&&D.closePath(),D.lineWidth=C===0?y.w+1.6:C===1?y.w*.86:1.04,D.strokeStyle=C===0?"#091620":C===1?y.kind==="forest"?"#557880":"#7893a3":"#eafaff88",D.setLineDash(C===2?[3.5,4]:[]),D.stroke()}D.setLineDash([]);for(let C of[-11,1])D.fillStyle="#0c2434",D.fillRect(-16,C-1.6,32,3.2),D.fillStyle="#8cbbcf",D.fillRect(-16,C-.65,32,1.3);let S=null,w=-1,R=-1,T=null,E=0;function L(C,y){w=C,S=y||{x:f[C][1],z:f[C][2]},S=c(S),T=a(e),E=0,ne()}function F(C,y,$,W,q,Q=h,j="#243f51"){C.beginPath(),C.arc(y,$,W,0,Math.PI*2),C.fillStyle=j,C.fill(),C.strokeStyle=Q,C.lineWidth=W*.11,C.stroke(),C.fillStyle=Q,C.textAlign="center",C.textBaseline="middle",C.font="900 "+W*1.35+"px Arial",C.fillText(q,y,$+.05*W)}function N(C,y){C.beginPath(),C.moveTo(0,-y),C.lineTo(.79*y,.84*y),C.lineTo(0,.54*y),C.lineTo(-.79*y,.84*y),C.closePath(),C.fillStyle=h,C.lineWidth=y*.28,C.strokeStyle="#061115",C.lineJoin="round",C.stroke(),C.fill(),C.shadowColor=l,C.shadowBlur=10,C.fillStyle=l,C.beginPath(),C.moveTo(0,-y*.62),C.lineTo(.51*y,.5*y),C.lineTo(0,.27*y),C.lineTo(-.51*y,.5*y),C.fill(),C.shadowBlur=0}function G(C){if(C.drawImage(x,-320,-380,640,640),S&&T&&Number.isFinite(T.d)){C.lineJoin=C.lineCap="round",C.beginPath();for(let y=T;y;y=y.next)C.lineTo(y.x,y.z);C.strokeStyle="#093a41",C.lineWidth=6,C.stroke(),C.strokeStyle=l,C.lineWidth=3.7,C.stroke()}for(let y of o.traffic)y.route&&(C.beginPath(),C.arc(y.x,y.z,2.75,0,Math.PI*2),C.fillStyle=u,C.fill());C.font="bold 14px Arial",C.textAlign="center",C.fillStyle="#94b6bf",C.fillText("\u041E\u0411\u042A\u0415\u0417\u0414\u041D\u0410\u042F",-100,-257),C.fillText("\u0416\u0418\u041B\u041E\u0419 \u0420\u0410\u0419\u041E\u041D",31,187),C.fillText("\u0421\u0415\u0412\u0415\u0420\u041D\u042B\u0419",106,-145),f.forEach(([,y,$,W],q)=>{q!==w&&(C.save(),C.translate(y,$),F(C,0,0,11,W,q===1?u:h),C.restore())}),S&&(C.save(),C.translate(S.x,S.z),F(C,0,0,12,"\u25C6","#061721",l),C.restore())}function ne(){let C=m.getContext("2d");C.setTransform(2,0,0,2,640,760),G(C),C.save(),C.translate(e.x,e.z),C.rotate(e.yaw),N(C,14),C.restore(),F(C,276,-338,15,"\u0421",h,"#0b1720"),_.textContent=S?(w<0?"\u0422\u043E\u0447\u043A\u0430 \u043D\u0430 \u043A\u0430\u0440\u0442\u0435":f[w][0])+"\u3000\xB7\u3000"+(Number.isFinite(T.d)?Math.round(T.d+or(e,T))+" \u043C":"\u0412\u043D\u0435 \u0441\u0435\u0442\u0438 \u0434\u043E\u0440\u043E\u0433"):"",M.hidden=!S;for(let y of d.querySelectorAll("[data-spot]"))y.setAttribute("aria-pressed",String(+y.dataset.spot===w))}function P(C){d.hidden=!C,C?(T=a(e),ne(),d.querySelector("#returnRoad").focus({preventScroll:!0})):R=-1}d.onclick=C=>{let y=C.target.closest("button");if(y?.dataset.spot!=null&&L(+y.dataset.spot),y===M&&(S=null,w=-1,ne()),y?.id==="returnRoad"&&r(!1),C.target===m){let $=m.getBoundingClientRect();L(-1,{x:(C.clientX-$.left)*640/$.width-320,z:(C.clientY-$.top)*640/$.height-380})}},g.onclick=()=>r(!0,7);function V(C,y){if(g.hidden=i.paused||i.deck||!n.mapVisible||y,g.hidden||(g.classList.toggle("cockpit",!C),R>=0&&i.time-R<.04&&i.time>=R))return;R=i.time,S&&(T=a(e),or(e,S)<9&&(S=null,w=-1,E=i.time+3));let $=!!S||E>i.time;g.classList.toggle("guiding",$);let W=v.getContext("2d"),q=1.09-Math.min(.34,Math.abs(e.speed)*.011);W.setTransform(2,0,0,2,214,214),W.clearRect(-107,-107,214,214),W.save();let Q=W.createRadialGradient(0,0,14,0,0,103);if(Q.addColorStop(0,i.day?"#101e2aba":"#0a142184"),Q.addColorStop(.52,i.day?"#101e2a8c":"#0814205a"),Q.addColorStop(1,"#0a142100"),W.fillStyle=Q,W.fillRect(-107,-107,214,214),W.save(),W.translate(0,11),W.scale(q,q),W.rotate(-e.yaw),W.translate(-e.x,-e.z),W.lineCap=W.lineJoin="round",W.strokeStyle="#09111e70",W.lineWidth=7/q,W.stroke(p),W.strokeStyle=$?"#dee6ed84":"#dee6edb8",W.lineWidth=3.1/q,W.stroke(p),S&&T&&Number.isFinite(T.d)){W.beginPath();for(let k=T;k;k=k.next)W.lineTo(k.x,k.z);W.strokeStyle=l,W.lineWidth=4.8/q,W.stroke(),W.beginPath(),W.arc(S.x,S.z,6/q,0,Math.PI*2),W.fillStyle=l,W.fill()}for(let k of o.traffic)k.route&&or(k,e)<92&&(W.beginPath(),W.arc(k.x,k.z,2.7/q,0,2*Math.PI),W.fillStyle="#eee4d6",W.fill());W.restore();let j=W.createRadialGradient(0,0,42,0,0,104);j.addColorStop(0,"black"),j.addColorStop(1,"transparent"),W.globalCompositeOperation="destination-in",W.fillStyle=j,W.fillRect(-107,-107,214,214),W.restore(),W.save(),W.translate(0,11),W.beginPath(),W.moveTo(0,-12),W.lineTo(9,9),W.lineTo(0,5),W.lineTo(-9,9),W.closePath(),W.fillStyle=$?h:l,W.strokeStyle="#10212aeb",W.lineWidth=3,W.stroke(),W.fill(),W.restore(),W.save(),W.textBaseline="middle",W.textAlign="center",W.fillStyle=h,W.shadowColor="#030812",W.shadowBlur=6,W.shadowOffsetY=1,$?(W.font="500 18px Helvetica Neue, Arial",W.fillText(S?Number.isFinite(T.d)?Math.round(T.d+or(e,T))+" \u043C":"\u0412\u043D\u0435 \u0441\u0435\u0442\u0438":"\u041D\u0430 \u043C\u0435\u0441\u0442\u0435",0,83)):(W.font="500 14px Helvetica Neue, Arial",W.fillText("\u0421",-79*Math.sin(e.yaw),-79*Math.cos(e.yaw))),W.restore()}return{open:P,update:V,get target(){return S},get metres(){return T?.d}}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var qd=0,Rh=1,Xd=2;var Hu=1,Dc=2,ui=3,Li=0,nn=1,Wt=2,Pi=0,Tr=1,Pr=2,Ih=3,Ph=4,Lc=5,di=100,Yd=101,Kd=102,Zd=103,$d=104,Uc=200,lo=201,Jd=202,jd=203,fl=204,xs=205,Qd=206,ep=207,tp=208,np=209,ip=210,rp=211,sp=212,ap=213,op=214,dl=0,pl=1,ml=2,Dr=3,gl=4,vl=5,xl=6,yl=7,Nc=0,lp=1,cp=2,Di=0,hp=1,up=2,fp=3,dp=4,pp=5,mp=6,gp=7;var Gu=300,Lr=301,Ur=302,ys=303,_l=304,co=306,Kt=1e3,er=1001,Ml=1002,_n=1003,vp=1004;var na=1005;var Yt=1006,Lo=1007;var Bn=1008;var gi=1009,Wu=1010,qu=1011,_s=1012,zc=1013,vi=1014,$n=1015,Fs=1016,Fc=1017,kc=1018,Nr=1020,Xu=35902,Yu=1021,Ku=1022,Sn=1023,Zu=1024,$u=1025,Ar=1026,zr=1027,Oc=1028,Bc=1029,qr=1030,Vc=1031;var Hc=1033,Ia=33776,Pa=33777,Da=33778,La=33779,bl=35840,wl=35841,Sl=35842,Tl=35843,Al=36196,El=37492,Cl=37496,Rl=37808,Il=37809,Pl=37810,Dl=37811,Ll=37812,Ul=37813,Nl=37814,zl=37815,Fl=37816,kl=37817,Ol=37818,Bl=37819,Vl=37820,Hl=37821,Ua=36492,Gl=36494,Wl=36495,Ju=36283,ql=36284,Xl=36285,Yl=36286;var Na=2300,Kl=2301,Uo=2302,Dh=2400,Lh=2401,Uh=2402;var xp=3200,yp=3201;var Gc=0,_p=1,Zn="",an="srgb",Xr="srgb-linear",ho="linear",Lt="srgb";var lr=7680;var Nh=519,Mp=512,bp=513,wp=514,uo=515,Sp=516,Tp=517,Ap=518,Ep=519,Zl=35044,En=35048;var zh="300 es",pi=2e3,za=2001,Ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Fh=1234567,ds=Math.PI/180,Ms=180/Math.PI;function Jn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function on(i,e,t){return Math.max(e,Math.min(t,i))}function Wc(i,e){return(i%e+e)%e}function Cp(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Rp(i,e,t){return i!==e?(t-i)/(e-i):0}function ps(i,e,t){return(1-t)*i+t*e}function Ip(i,e,t,n){return ps(i,e,1-Math.exp(-t*n))}function Pp(i,e=1){return e-Math.abs(Wc(i,e*2)-e)}function Dp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Lp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Up(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Np(i,e){return i+Math.random()*(e-i)}function zp(i){return i*(.5-Math.random())}function Fp(i){i!==void 0&&(Fh=i);let e=Fh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function kp(i){return i*ds}function Op(i){return i*Ms}function Bp(i){return(i&i-1)===0&&i!==0}function Vp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Hp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Gp(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+n)/2),u=o((e+n)/2),h=s((e-n)/2),f=o((e-n)/2),p=s((n-e)/2),g=o((n-e)/2);switch(r){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*p,a*l);break;case"YXY":i.set(c*p,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*p,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function On(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Pt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Un={DEG2RAD:ds,RAD2DEG:Ms,generateUUID:Jn,clamp:on,euclideanModulo:Wc,mapLinear:Cp,inverseLerp:Rp,lerp:ps,damp:Ip,pingpong:Pp,smoothstep:Dp,smootherstep:Lp,randInt:Up,randFloat:Np,randFloatSpread:zp,seededRandom:Fp,degToRad:kp,radToDeg:Op,isPowerOfTwo:Bp,ceilPowerOfTwo:Vp,floorPowerOfTwo:Hp,setQuaternionFromProperEuler:Gp,normalize:Pt,denormalize:On},De=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(on(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vt=class i{constructor(e,t,n,r,s,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l)}set(e,t,n,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],p=n[5],g=n[8],v=r[0],d=r[3],m=r[6],_=r[1],M=r[4],x=r[7],D=r[2],S=r[5],w=r[8];return s[0]=o*v+a*_+c*D,s[3]=o*d+a*M+c*S,s[6]=o*m+a*x+c*w,s[1]=l*v+u*_+h*D,s[4]=l*d+u*M+h*S,s[7]=l*m+u*x+h*w,s[2]=f*v+p*_+g*D,s[5]=f*d+p*M+g*S,s[8]=f*m+p*x+g*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*s*u+n*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*s,p=l*s-o*c,g=t*h+n*f+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=h*v,e[1]=(r*l-u*n)*v,e[2]=(a*n-r*o)*v,e[3]=f*v,e[4]=(u*t-r*c)*v,e[5]=(r*s-a*t)*v,e[6]=p*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(No.makeScale(e,t)),this}rotate(e){return this.premultiply(No.makeRotation(-e)),this}translate(e,t){return this.premultiply(No.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},No=new vt;function ju(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function bs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wp(){let i=bs("canvas");return i.style.display="block",i}var kh={};function us(i){i in kh||(kh[i]=!0,console.warn(i))}function qp(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Xp(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Yp(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Ct={enabled:!0,workingColorSpace:Xr,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Lt&&(i.r=mi(i.r),i.g=mi(i.g),i.b=mi(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Lt&&(i.r=Er(i.r),i.g=Er(i.g),i.b=Er(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Zn?ho:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Er(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Oh=[.64,.33,.3,.6,.15,.06],Bh=[.2126,.7152,.0722],Vh=[.3127,.329],Hh=new vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gh=new vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ct.define({[Xr]:{primaries:Oh,whitePoint:Vh,transfer:ho,toXYZ:Hh,fromXYZ:Gh,luminanceCoefficients:Bh,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:Oh,whitePoint:Vh,transfer:Lt,toXYZ:Hh,fromXYZ:Gh,luminanceCoefficients:Bh,outputColorSpaceConfig:{drawingBufferColorSpace:an}}});var cr,$l=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{cr===void 0&&(cr=bs("canvas")),cr.width=e.width,cr.height=e.height;let n=cr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=cr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=bs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=mi(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(mi(t[n]/255)*255):t[n]=mi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Kp=0,Fa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=Jn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(zo(r[o].image)):s.push(zo(r[o]))}else s=zo(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function zo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$l.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Zp=0,Ht=class i extends Ui{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=er,r=er,s=Yt,o=Bn,a=Sn,c=gi,l=i.DEFAULT_ANISOTROPY,u=Zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=Jn(),this.name="",this.source=new Fa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Kt:e.x=e.x-Math.floor(e.x);break;case er:e.x=e.x<0?0:1;break;case Ml:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Kt:e.y=e.y-Math.floor(e.y);break;case er:e.y=e.y<0?0:1;break;case Ml:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=Gu;Ht.DEFAULT_ANISOTROPY=1;var yt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],p=c[5],g=c[9],v=c[2],d=c[6],m=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(g-d)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(g+d)<.1&&Math.abs(l+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,x=(p+1)/2,D=(m+1)/2,S=(u+f)/4,w=(h+v)/4,R=(g+d)/4;return M>x&&M>D?M<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(M),r=S/n,s=w/n):x>D?x<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),n=S/r,s=R/r):D<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(D),n=w/s,r=R/s),this.set(n,r,s,t),this}let _=Math.sqrt((d-g)*(d-g)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(d-g)/_,this.y=(h-v)/_,this.z=(f-u)/_,this.w=Math.acos((l+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jl=class extends Ui{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Ht(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Fa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jt=class extends Jl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ka=class extends Ht{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=_n,this.minFilter=_n,this.wrapR=er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var jl=class extends Ht{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=_n,this.minFilter=_n,this.wrapR=er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let c=n[r+0],l=n[r+1],u=n[r+2],h=n[r+3],f=s[o+0],p=s[o+1],g=s[o+2],v=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=v;return}if(h!==v||c!==f||l!==p||u!==g){let d=1-a,m=c*f+l*p+u*g+h*v,_=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){let D=Math.sqrt(M),S=Math.atan2(D,m*_);d=Math.sin(d*S)/D,a=Math.sin(a*S)/D}let x=a*_;if(c=c*d+f*x,l=l*d+p*x,u=u*d+g*x,h=h*d+v*x,d===1-a){let D=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=D,l*=D,u*=D,h*=D}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],c=n[r+1],l=n[r+2],u=n[r+3],h=s[o],f=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+u*h+c*p-l*f,e[t+1]=c*g+u*f+l*h-a*p,e[t+2]=l*g+u*p+a*f-c*h,e[t+3]=u*g-a*h-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(r/2),h=a(s/2),f=c(n/2),p=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=f*u*h+l*p*g,this._y=l*p*h-f*u*g,this._z=l*u*g+f*p*h,this._w=l*u*h-f*p*g;break;case"YXZ":this._x=f*u*h+l*p*g,this._y=l*p*h-f*u*g,this._z=l*u*g-f*p*h,this._w=l*u*h+f*p*g;break;case"ZXY":this._x=f*u*h-l*p*g,this._y=l*p*h+f*u*g,this._z=l*u*g+f*p*h,this._w=l*u*h-f*p*g;break;case"ZYX":this._x=f*u*h-l*p*g,this._y=l*p*h+f*u*g,this._z=l*u*g-f*p*h,this._w=l*u*h+f*p*g;break;case"YZX":this._x=f*u*h+l*p*g,this._y=l*p*h+f*u*g,this._z=l*u*g-f*p*h,this._w=l*u*h-f*p*g;break;case"XZY":this._x=f*u*h-l*p*g,this._y=l*p*h-f*u*g,this._z=l*u*g+f*p*h,this._w=l*u*h+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-c)*p,this._y=(s-l)*p,this._z=(o-r)*p}else if(n>a&&n>h){let p=2*Math.sqrt(1+n-a-h);this._w=(u-c)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+l)/p}else if(a>h){let p=2*Math.sqrt(1+a-n-h);this._w=(s-l)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+h-n-a);this._w=(o-r)/p,this._x=(s+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(on(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-n*l,this._z=s*u+o*l+n*c-r*a,this._w=o*u-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*n),u=2*(a*t-s*r),h=2*(s*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-s*h,this.z=r+c*h+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Fo.copy(this).projectOnVector(e),this.sub(Fo)}reflect(e){return this.sub(Fo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(on(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fo=new Z,Wh=new Vn,xi=class{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,zn):zn.fromBufferAttribute(s,o),zn.applyMatrix4(e.matrixWorld),this.expandByPoint(zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ia.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ia.copy(n.boundingBox)),ia.applyMatrix4(e.matrixWorld),this.union(ia)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zn),zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(rs),ra.subVectors(this.max,rs),hr.subVectors(e.a,rs),ur.subVectors(e.b,rs),fr.subVectors(e.c,rs),Ti.subVectors(ur,hr),Ai.subVectors(fr,ur),qi.subVectors(hr,fr);let t=[0,-Ti.z,Ti.y,0,-Ai.z,Ai.y,0,-qi.z,qi.y,Ti.z,0,-Ti.x,Ai.z,0,-Ai.x,qi.z,0,-qi.x,-Ti.y,Ti.x,0,-Ai.y,Ai.x,0,-qi.y,qi.x,0];return!ko(t,hr,ur,fr,ra)||(t=[1,0,0,0,1,0,0,0,1],!ko(t,hr,ur,fr,ra))?!1:(sa.crossVectors(Ti,Ai),t=[sa.x,sa.y,sa.z],ko(t,hr,ur,fr,ra))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ai=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],zn=new Z,ia=new xi,hr=new Z,ur=new Z,fr=new Z,Ti=new Z,Ai=new Z,qi=new Z,rs=new Z,ra=new Z,sa=new Z,Xi=new Z;function ko(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Xi.fromArray(i,s);let a=r.x*Math.abs(Xi.x)+r.y*Math.abs(Xi.y)+r.z*Math.abs(Xi.z),c=e.dot(Xi),l=t.dot(Xi),u=n.dot(Xi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var $p=new xi,ss=new Z,Oo=new Z,Ni=class{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):$p.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ss.subVectors(e,this.center);let t=ss.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(ss,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Oo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ss.copy(e.center).add(Oo)),this.expandByPoint(ss.copy(e.center).sub(Oo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},oi=new Z,Bo=new Z,aa=new Z,Ei=new Z,Vo=new Z,oa=new Z,Ho=new Z,ws=class{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(oi.copy(this.origin).addScaledVector(this.direction,t),oi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Bo.copy(e).add(t).multiplyScalar(.5),aa.copy(t).sub(e).normalize(),Ei.copy(this.origin).sub(Bo);let s=e.distanceTo(t)*.5,o=-this.direction.dot(aa),a=Ei.dot(this.direction),c=-Ei.dot(aa),l=Ei.lengthSq(),u=Math.abs(1-o*o),h,f,p,g;if(u>0)if(h=o*c-a,f=o*a-c,g=s*u,h>=0)if(f>=-g)if(f<=g){let v=1/u;h*=v,f*=v,p=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*c)+l;else f=-s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-c),s),p=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-s,-c),s),p=f*(f+2*c)+l):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-c),s),p=-h*h+f*(f+2*c)+l);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Bo).addScaledVector(aa,f),p}intersectSphere(e,t){oi.subVectors(e.center,this.origin);let n=oi.dot(this.direction),r=oi.dot(oi)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,oi)!==null}intersectTriangle(e,t,n,r,s){Vo.subVectors(t,e),oa.subVectors(n,e),Ho.crossVectors(Vo,oa);let o=this.direction.dot(Ho),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ei.subVectors(this.origin,e);let c=a*this.direction.dot(oa.crossVectors(Ei,oa));if(c<0)return null;let l=a*this.direction.dot(Vo.cross(Ei));if(l<0||c+l>o)return null;let u=-a*Ei.dot(Ho);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pt=class i{constructor(e,t,n,r,s,o,a,c,l,u,h,f,p,g,v,d){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l,u,h,f,p,g,v,d)}set(e,t,n,r,s,o,a,c,l,u,h,f,p,g,v,d){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=s,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=h,m[14]=f,m[3]=p,m[7]=g,m[11]=v,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/dr.setFromMatrixColumn(e,0).length(),s=1/dr.setFromMatrixColumn(e,1).length(),o=1/dr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=o*u,p=o*h,g=a*u,v=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=p+g*l,t[5]=f-v*l,t[9]=-a*c,t[2]=v-f*l,t[6]=g+p*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,p=c*h,g=l*u,v=l*h;t[0]=f+v*a,t[4]=g*a-p,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=v+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,p=c*h,g=l*u,v=l*h;t[0]=f-v*a,t[4]=-o*h,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,p=o*h,g=a*u,v=a*h;t[0]=c*u,t[4]=g*l-p,t[8]=f*l+v,t[1]=c*h,t[5]=v*l+f,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,p=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=v-f*h,t[8]=g*h+p,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=p*h+g,t[10]=f-v*h}else if(e.order==="XZY"){let f=o*c,p=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+v,t[5]=o*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=a*u,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jp,e,jp)}lookAt(e,t,n){let r=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Ci.crossVectors(n,bn),Ci.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Ci.crossVectors(n,bn)),Ci.normalize(),la.crossVectors(bn,Ci),r[0]=Ci.x,r[4]=la.x,r[8]=bn.x,r[1]=Ci.y,r[5]=la.y,r[9]=bn.y,r[2]=Ci.z,r[6]=la.z,r[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],p=n[13],g=n[2],v=n[6],d=n[10],m=n[14],_=n[3],M=n[7],x=n[11],D=n[15],S=r[0],w=r[4],R=r[8],T=r[12],E=r[1],L=r[5],F=r[9],N=r[13],G=r[2],ne=r[6],P=r[10],V=r[14],C=r[3],y=r[7],$=r[11],W=r[15];return s[0]=o*S+a*E+c*G+l*C,s[4]=o*w+a*L+c*ne+l*y,s[8]=o*R+a*F+c*P+l*$,s[12]=o*T+a*N+c*V+l*W,s[1]=u*S+h*E+f*G+p*C,s[5]=u*w+h*L+f*ne+p*y,s[9]=u*R+h*F+f*P+p*$,s[13]=u*T+h*N+f*V+p*W,s[2]=g*S+v*E+d*G+m*C,s[6]=g*w+v*L+d*ne+m*y,s[10]=g*R+v*F+d*P+m*$,s[14]=g*T+v*N+d*V+m*W,s[3]=_*S+M*E+x*G+D*C,s[7]=_*w+M*L+x*ne+D*y,s[11]=_*R+M*F+x*P+D*$,s[15]=_*T+M*N+x*V+D*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],p=e[14],g=e[3],v=e[7],d=e[11],m=e[15];return g*(+s*c*h-r*l*h-s*a*f+n*l*f+r*a*p-n*c*p)+v*(+t*c*p-t*l*f+s*o*f-r*o*p+r*l*u-s*c*u)+d*(+t*l*h-t*a*p-s*o*h+n*o*p+s*a*u-n*l*u)+m*(-r*a*u-t*c*h+t*a*f+r*o*h-n*o*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],p=e[11],g=e[12],v=e[13],d=e[14],m=e[15],_=h*d*l-v*f*l+v*c*p-a*d*p-h*c*m+a*f*m,M=g*f*l-u*d*l-g*c*p+o*d*p+u*c*m-o*f*m,x=u*v*l-g*h*l+g*a*p-o*v*p-u*a*m+o*h*m,D=g*h*c-u*v*c-g*a*f+o*v*f+u*a*d-o*h*d,S=t*_+n*M+r*x+s*D;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/S;return e[0]=_*w,e[1]=(v*f*s-h*d*s-v*r*p+n*d*p+h*r*m-n*f*m)*w,e[2]=(a*d*s-v*c*s+v*r*l-n*d*l-a*r*m+n*c*m)*w,e[3]=(h*c*s-a*f*s-h*r*l+n*f*l+a*r*p-n*c*p)*w,e[4]=M*w,e[5]=(u*d*s-g*f*s+g*r*p-t*d*p-u*r*m+t*f*m)*w,e[6]=(g*c*s-o*d*s-g*r*l+t*d*l+o*r*m-t*c*m)*w,e[7]=(o*f*s-u*c*s+u*r*l-t*f*l-o*r*p+t*c*p)*w,e[8]=x*w,e[9]=(g*h*s-u*v*s-g*n*p+t*v*p+u*n*m-t*h*m)*w,e[10]=(o*v*s-g*a*s+g*n*l-t*v*l-o*n*m+t*a*m)*w,e[11]=(u*a*s-o*h*s-u*n*l+t*h*l+o*n*p-t*a*p)*w,e[12]=D*w,e[13]=(u*v*r-g*h*r+g*n*f-t*v*f-u*n*d+t*h*d)*w,e[14]=(g*a*r-o*v*r-g*n*c+t*v*c+o*n*d-t*a*d)*w,e[15]=(o*h*r-u*a*r+u*n*c-t*h*c-o*n*f+t*a*f)*w,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+n,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,h=a+a,f=s*l,p=s*u,g=s*h,v=o*u,d=o*h,m=a*h,_=c*l,M=c*u,x=c*h,D=n.x,S=n.y,w=n.z;return r[0]=(1-(v+m))*D,r[1]=(p+x)*D,r[2]=(g-M)*D,r[3]=0,r[4]=(p-x)*S,r[5]=(1-(f+m))*S,r[6]=(d+_)*S,r[7]=0,r[8]=(g+M)*w,r[9]=(d-_)*w,r[10]=(1-(f+v))*w,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=dr.set(r[0],r[1],r[2]).length(),o=dr.set(r[4],r[5],r[6]).length(),a=dr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Fn.copy(this);let l=1/s,u=1/o,h=1/a;return Fn.elements[0]*=l,Fn.elements[1]*=l,Fn.elements[2]*=l,Fn.elements[4]*=u,Fn.elements[5]*=u,Fn.elements[6]*=u,Fn.elements[8]*=h,Fn.elements[9]*=h,Fn.elements[10]*=h,t.setFromRotationMatrix(Fn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=pi){let c=this.elements,l=2*s/(t-e),u=2*s/(n-r),h=(t+e)/(t-e),f=(n+r)/(n-r),p,g;if(a===pi)p=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===za)p=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=pi){let c=this.elements,l=1/(t-e),u=1/(n-r),h=1/(o-s),f=(t+e)*l,p=(n+r)*u,g,v;if(a===pi)g=(o+s)*h,v=-2*h;else if(a===za)g=s*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},dr=new Z,Fn=new pt,Jp=new Z(0,0,0),jp=new Z(1,1,1),Ci=new Z,la=new Z,bn=new Z,qh=new pt,Xh=new Vn,Tn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],h=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(on(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-on(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(on(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-on(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(on(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-on(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return qh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xh.setFromEuler(this),this.setFromQuaternion(Xh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tn.DEFAULT_ORDER="XYZ";var Ss=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Qp=0,Yh=new Z,pr=new Vn,li=new pt,ca=new Z,as=new Z,em=new Z,tm=new Vn,Kh=new Z(1,0,0),Zh=new Z(0,1,0),$h=new Z(0,0,1),Jh={type:"added"},nm={type:"removed"},mr={type:"childadded",child:null},Go={type:"childremoved",child:null},rn=class i extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=Jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new Z,t=new Tn,n=new Vn,r=new Z(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new pt},normalMatrix:{value:new vt}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ss,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.multiply(pr),this}rotateOnWorldAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.premultiply(pr),this}rotateX(e){return this.rotateOnAxis(Kh,e)}rotateY(e){return this.rotateOnAxis(Zh,e)}rotateZ(e){return this.rotateOnAxis($h,e)}translateOnAxis(e,t){return Yh.copy(e).applyQuaternion(this.quaternion),this.position.add(Yh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kh,e)}translateY(e){return this.translateOnAxis(Zh,e)}translateZ(e){return this.translateOnAxis($h,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ca.copy(e):ca.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),as.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(as,ca,this.up):li.lookAt(ca,as,this.up),this.quaternion.setFromRotationMatrix(li),r&&(li.extractRotation(r.matrixWorld),pr.setFromRotationMatrix(li),this.quaternion.premultiply(pr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jh),mr.child=e,this.dispatchEvent(mr),mr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nm),Go.child=e,this.dispatchEvent(Go),Go.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),li.multiply(e.parent.matrixWorld)),e.applyMatrix4(li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jh),mr.child=e,this.dispatchEvent(mr),mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,e,em),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,tm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};rn.DEFAULT_UP=new Z(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var kn=new Z,ci=new Z,Wo=new Z,hi=new Z,gr=new Z,vr=new Z,jh=new Z,qo=new Z,Xo=new Z,Yo=new Z,Ko=new yt,Zo=new yt,$o=new yt,ji=class i{constructor(e=new Z,t=new Z,n=new Z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),kn.subVectors(e,t),r.cross(kn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){kn.subVectors(r,t),ci.subVectors(n,t),Wo.subVectors(e,t);let o=kn.dot(kn),a=kn.dot(ci),c=kn.dot(Wo),l=ci.dot(ci),u=ci.dot(Wo),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;let f=1/h,p=(l*c-a*u)*f,g=(o*u-a*c)*f;return s.set(1-p-g,g,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(e,t,n,r,s,o,a,c){return this.getBarycoord(e,t,n,r,hi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,hi.x),c.addScaledVector(o,hi.y),c.addScaledVector(a,hi.z),c)}static getInterpolatedAttribute(e,t,n,r,s,o){return Ko.setScalar(0),Zo.setScalar(0),$o.setScalar(0),Ko.fromBufferAttribute(e,t),Zo.fromBufferAttribute(e,n),$o.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Ko,s.x),o.addScaledVector(Zo,s.y),o.addScaledVector($o,s.z),o}static isFrontFacing(e,t,n,r){return kn.subVectors(n,t),ci.subVectors(e,t),kn.cross(ci).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return kn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),kn.cross(ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;gr.subVectors(r,n),vr.subVectors(s,n),qo.subVectors(e,n);let c=gr.dot(qo),l=vr.dot(qo);if(c<=0&&l<=0)return t.copy(n);Xo.subVectors(e,r);let u=gr.dot(Xo),h=vr.dot(Xo);if(u>=0&&h<=u)return t.copy(r);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(gr,o);Yo.subVectors(e,s);let p=gr.dot(Yo),g=vr.dot(Yo);if(g>=0&&p<=g)return t.copy(s);let v=p*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(vr,a);let d=u*g-p*h;if(d<=0&&h-u>=0&&p-g>=0)return jh.subVectors(s,r),a=(h-u)/(h-u+(p-g)),t.copy(r).addScaledVector(jh,a);let m=1/(d+v+f);return o=v*m,a=f*m,t.copy(n).addScaledVector(gr,o).addScaledVector(vr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},ha={h:0,s:0,l:0};function Jo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var rt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=an){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ct.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=Ct.workingColorSpace){if(e=Wc(e,1),t=on(t,0,1),n=on(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Jo(o,s,e+1/3),this.g=Jo(o,s,e),this.b=Jo(o,s,e-1/3)}return Ct.toWorkingColorSpace(this,r),this}setStyle(e,t=an){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=an){let n=Qu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mi(e.r),this.g=mi(e.g),this.b=mi(e.b),this}copyLinearToSRGB(e){return this.r=Er(e.r),this.g=Er(e.g),this.b=Er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=an){return Ct.fromWorkingColorSpace(pn.copy(this),e),Math.round(on(pn.r*255,0,255))*65536+Math.round(on(pn.g*255,0,255))*256+Math.round(on(pn.b*255,0,255))}getHexString(e=an){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.fromWorkingColorSpace(pn.copy(this),t);let n=pn.r,r=pn.g,s=pn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-n)/h+2;break;case s:c=(n-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Ct.workingColorSpace){return Ct.fromWorkingColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=an){Ct.fromWorkingColorSpace(pn.copy(this),e);let t=pn.r,n=pn.g,r=pn.b;return e!==an?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Ri),this.setHSL(Ri.h+e,Ri.s+t,Ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ri),e.getHSL(ha);let n=ps(Ri.h,ha.h,t),r=ps(Ri.s,ha.s,t),s=ps(Ri.l,ha.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new rt;rt.NAMES=Qu;var im=0,yi=class extends Ui{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=Jn(),this.name="",this.blending=Tr,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fl,this.blendDst=xs,this.blendEquation=di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=Dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lr,this.stencilZFail=lr,this.stencilZPass=lr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Tr&&(n.blending=this.blending),this.side!==Li&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==fl&&(n.blendSrc=this.blendSrc),this.blendDst!==xs&&(n.blendDst=this.blendDst),this.blendEquation!==di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Dr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==lr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==lr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==lr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},mn=class extends yi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=Nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Xt=new Z,ua=new De,ct=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Zl,this.updateRanges=[],this.gpuType=$n,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ua.fromBufferAttribute(this,t),ua.applyMatrix3(e),this.setXY(t,ua.x,ua.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=On(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Pt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=On(t,this.array)),t}setX(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=On(t,this.array)),t}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=On(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=On(t,this.array)),t}setW(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),r=Pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),r=Pt(r,this.array),s=Pt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Zl&&(e.usage=this.usage),e}};var Oa=class extends ct{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ba=class extends ct{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var St=class extends ct{constructor(e,t,n){super(new Float32Array(e),t,n)}},rm=0,Dn=new pt,jo=new rn,xr=new Z,wn=new xi,os=new xi,tn=new Z,Tt=class i extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=Jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ju(e)?Ba:Oa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new vt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Dn.makeRotationFromQuaternion(e),this.applyMatrix4(Dn),this}rotateX(e){return Dn.makeRotationX(e),this.applyMatrix4(Dn),this}rotateY(e){return Dn.makeRotationY(e),this.applyMatrix4(Dn),this}rotateZ(e){return Dn.makeRotationZ(e),this.applyMatrix4(Dn),this}translate(e,t,n){return Dn.makeTranslation(e,t,n),this.applyMatrix4(Dn),this}scale(e,t,n){return Dn.makeScale(e,t,n),this.applyMatrix4(Dn),this}lookAt(e){return jo.lookAt(e),jo.updateMatrix(),this.applyMatrix4(jo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xr).negate(),this.translate(xr.x,xr.y,xr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new St(n,3))}else{for(let n=0,r=t.count;n<r;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];wn.setFromBufferAttribute(s),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(e){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];os.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(wn.min,os.min),wn.expandByPoint(tn),tn.addVectors(wn.max,os.max),wn.expandByPoint(tn)):(wn.expandByPoint(os.min),wn.expandByPoint(os.max))}wn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)tn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(tn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)tn.fromBufferAttribute(a,l),c&&(xr.fromBufferAttribute(e,l),tn.add(xr)),r=Math.max(r,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ct(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new Z,c[R]=new Z;let l=new Z,u=new Z,h=new Z,f=new De,p=new De,g=new De,v=new Z,d=new Z;function m(R,T,E){l.fromBufferAttribute(n,R),u.fromBufferAttribute(n,T),h.fromBufferAttribute(n,E),f.fromBufferAttribute(s,R),p.fromBufferAttribute(s,T),g.fromBufferAttribute(s,E),u.sub(l),h.sub(l),p.sub(f),g.sub(f);let L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(L),d.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(L),a[R].add(v),a[T].add(v),a[E].add(v),c[R].add(d),c[T].add(d),c[E].add(d))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let R=0,T=_.length;R<T;++R){let E=_[R],L=E.start,F=E.count;for(let N=L,G=L+F;N<G;N+=3)m(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let M=new Z,x=new Z,D=new Z,S=new Z;function w(R){D.fromBufferAttribute(r,R),S.copy(D);let T=a[R];M.copy(T),M.sub(D.multiplyScalar(D.dot(T))).normalize(),x.crossVectors(S,T);let L=x.dot(c[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,L)}for(let R=0,T=_.length;R<T;++R){let E=_[R],L=E.start,F=E.count;for(let N=L,G=L+F;N<G;N+=3)w(e.getX(N+0)),w(e.getX(N+1)),w(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ct(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let r=new Z,s=new Z,o=new Z,a=new Z,c=new Z,l=new Z,u=new Z,h=new Z;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),v=e.getX(f+1),d=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,d),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,d),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(d,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)tn.fromBufferAttribute(e,t),tn.normalize(),e.setXYZ(t,tn.x,tn.y,tn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),p=0,g=0;for(let v=0,d=c.length;v<d;v++){a.isInterleavedBufferAttribute?p=c[v]*a.data.stride+a.offset:p=c[v]*u;for(let m=0;m<u;m++)f[g++]=l[p++]}return new ct(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],p=e(f,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let p=l[h];u.push(p.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],h=s[l];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qh=new pt,Yi=new ws,fa=new Ni,eu=new Z,da=new Z,pa=new Z,ma=new Z,Qo=new Z,ga=new Z,tu=new Z,va=new Z,at=class extends rn{constructor(e=new Tt,t=new mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){ga.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],h=s[c];u!==0&&(Qo.fromBufferAttribute(h,e),o?ga.addScaledVector(Qo,u):ga.addScaledVector(Qo.sub(t),u))}t.add(ga)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fa.copy(n.boundingSphere),fa.applyMatrix4(s),Yi.copy(e.ray).recast(e.near),!(fa.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(fa,eu)===null||Yi.origin.distanceToSquared(eu)>(e.far-e.near)**2))&&(Qh.copy(s).invert(),Yi.copy(e.ray).applyMatrix4(Qh),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Yi)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let d=f[g],m=o[d.materialIndex],_=Math.max(d.start,p.start),M=Math.min(a.count,Math.min(d.start+d.count,p.start+p.count));for(let x=_,D=M;x<D;x+=3){let S=a.getX(x),w=a.getX(x+1),R=a.getX(x+2);r=xa(this,m,e,n,l,u,h,S,w,R),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=d.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let d=g,m=v;d<m;d+=3){let _=a.getX(d),M=a.getX(d+1),x=a.getX(d+2);r=xa(this,o,e,n,l,u,h,_,M,x),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let d=f[g],m=o[d.materialIndex],_=Math.max(d.start,p.start),M=Math.min(c.count,Math.min(d.start+d.count,p.start+p.count));for(let x=_,D=M;x<D;x+=3){let S=x,w=x+1,R=x+2;r=xa(this,m,e,n,l,u,h,S,w,R),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=d.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let d=g,m=v;d<m;d+=3){let _=d,M=d+1,x=d+2;r=xa(this,o,e,n,l,u,h,_,M,x),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}};function sm(i,e,t,n,r,s,o,a){let c;if(e.side===nn?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,e.side===Li,a),c===null)return null;va.copy(a),va.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(va);return l<t.near||l>t.far?null:{distance:l,point:va.clone(),object:i}}function xa(i,e,t,n,r,s,o,a,c,l){i.getVertexPosition(a,da),i.getVertexPosition(c,pa),i.getVertexPosition(l,ma);let u=sm(i,e,t,n,da,pa,ma,tu);if(u){let h=new Z;ji.getBarycoord(tu,da,pa,ma,h),r&&(u.uv=ji.getInterpolatedAttribute(r,a,c,l,h,new De)),s&&(u.uv1=ji.getInterpolatedAttribute(s,a,c,l,h,new De)),o&&(u.normal=ji.getInterpolatedAttribute(o,a,c,l,h,new Z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new Z,materialIndex:0};ji.getNormal(da,pa,ma,f.normal),u.face=f,u.barycoord=h}return u}var zi=class i extends Tt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,p=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(u,3)),this.setAttribute("uv",new St(h,2));function g(v,d,m,_,M,x,D,S,w,R,T){let E=x/w,L=D/R,F=x/2,N=D/2,G=S/2,ne=w+1,P=R+1,V=0,C=0,y=new Z;for(let $=0;$<P;$++){let W=$*L-N;for(let q=0;q<ne;q++){let Q=q*E-F;y[v]=Q*_,y[d]=W*M,y[m]=G,l.push(y.x,y.y,y.z),y[v]=0,y[d]=0,y[m]=S>0?1:-1,u.push(y.x,y.y,y.z),h.push(q/w),h.push(1-$/R),V+=1}}for(let $=0;$<R;$++)for(let W=0;W<w;W++){let q=f+W+ne*$,Q=f+W+ne*($+1),j=f+(W+1)+ne*($+1),k=f+(W+1)+ne*$;c.push(q,Q,k),c.push(Q,j,k),C+=6}a.addGroup(p,C,T),p+=C,f+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Fr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function yn(i){let e={};for(let t=0;t<i.length;t++){let n=Fr(i[t]);for(let r in n)e[r]=n[r]}return e}function am(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ef(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ct.workingColorSpace}var om={clone:Fr,merge:yn},lm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xt=class extends yi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lm,this.fragmentShader=cm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fr(e.uniforms),this.uniformsGroups=am(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},kr=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=pi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ii=new Z,nu=new De,iu=new De,Ot=class extends kr{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ms*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ds*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ms*2*Math.atan(Math.tan(ds*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z)}getViewSize(e,t){return this.getViewBounds(e,nu,iu),t.subVectors(iu,nu)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ds*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},yr=-90,_r=1,Ts=class extends rn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ot(yr,_r,e,t);r.layers=this.layers,this.add(r);let s=new Ot(yr,_r,e,t);s.layers=this.layers,this.add(s);let o=new Ot(yr,_r,e,t);o.layers=this.layers,this.add(o);let a=new Ot(yr,_r,e,t);a.layers=this.layers,this.add(a);let c=new Ot(yr,_r,e,t);c.layers=this.layers,this.add(c);let l=new Ot(yr,_r,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===pi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===za)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Va=class extends Ht{constructor(e,t,n,r,s,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:Lr,super(e,t,n,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},As=class extends Jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Va(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Yt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new zi(5,5,5),s=new xt({name:"CubemapFromEquirect",uniforms:Fr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:Pi});s.uniforms.tEquirect.value=t;let o=new at(r,s),a=t.minFilter;return t.minFilter===Bn&&(t.minFilter=Yt),new Ts(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},el=new Z,hm=new Z,um=new vt,fi=class{constructor(e=new Z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=el.subVectors(n,t).cross(hm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(el),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||um.getNormalMatrix(e),r=this.coplanarPoint(el).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ki=new Ni,ya=new Z,Es=class{constructor(e=new fi,t=new fi,n=new fi,r=new fi,s=new fi,o=new fi){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=pi){let n=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],c=r[3],l=r[4],u=r[5],h=r[6],f=r[7],p=r[8],g=r[9],v=r[10],d=r[11],m=r[12],_=r[13],M=r[14],x=r[15];if(n[0].setComponents(c-s,f-l,d-p,x-m).normalize(),n[1].setComponents(c+s,f+l,d+p,x+m).normalize(),n[2].setComponents(c+o,f+u,d+g,x+_).normalize(),n[3].setComponents(c-o,f-u,d-g,x-_).normalize(),n[4].setComponents(c-a,f-h,d-v,x-M).normalize(),t===pi)n[5].setComponents(c+a,f+h,d+v,x+M).normalize();else if(t===za)n[5].setComponents(a,h,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(e){return Ki.center.set(0,0,0),Ki.radius=.7071067811865476,Ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ya.x=r.normal.x>0?e.max.x:e.min.x,ya.y=r.normal.y>0?e.max.y:e.min.y,ya.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ya)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function tf(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function fm(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<h.length;p++){let g=h[f],v=h[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,h[f]=v)}h.length=f+1;for(let p=0,g=h.length;p<g;p++){let v=h[p];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var ln=class i extends Tt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(r),l=a+1,u=c+1,h=e/a,f=t/c,p=[],g=[],v=[],d=[];for(let m=0;m<u;m++){let _=m*f-o;for(let M=0;M<l;M++){let x=M*h-s;g.push(x,-_,0),v.push(0,0,1),d.push(M/a),d.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<a;_++){let M=_+l*m,x=_+l*(m+1),D=_+1+l*(m+1),S=_+1+l*m;p.push(M,x,S),p.push(x,D,S)}this.setIndex(p),this.setAttribute("position",new St(g,3)),this.setAttribute("normal",new St(v,3)),this.setAttribute("uv",new St(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},dm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pm=`#ifdef USE_ALPHAHASH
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
#endif`,mm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ym=`#ifdef USE_AOMAP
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
#endif`,_m=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mm=`#ifdef USE_BATCHING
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
#endif`,bm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Am=`#ifdef USE_IRIDESCENCE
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
#endif`,Em=`#ifdef USE_BUMPMAP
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
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Lm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Um=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Nm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,zm=`#define PI 3.141592653589793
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
} // validated`,Fm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,km=`vec3 transformedNormal = objectNormal;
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
#endif`,Om=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ym=`#ifdef USE_ENVMAP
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
#endif`,Km=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zm=`#ifdef USE_ENVMAP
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
#endif`,$m=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e0=`#ifdef USE_GRADIENTMAP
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
}`,t0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,n0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,i0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r0=`uniform bool receiveShadow;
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
#endif`,s0=`#ifdef USE_ENVMAP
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
#endif`,a0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,l0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,c0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,h0=`PhysicalMaterial material;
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
#endif`,u0=`struct PhysicalMaterial {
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
}`,f0=`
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
#endif`,d0=`#if defined( RE_IndirectDiffuse )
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
#endif`,p0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,m0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,y0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,M0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,b0=`#if defined( USE_POINTS_UV )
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
#endif`,w0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,S0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,E0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C0=`#ifdef USE_MORPHTARGETS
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
#endif`,R0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,P0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,D0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,N0=`#ifdef USE_NORMALMAP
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
#endif`,z0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,F0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,k0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,O0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,B0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,V0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,H0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,G0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,W0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,q0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,X0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,K0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,J0=`float getShadowMask() {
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
}`,j0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q0=`#ifdef USE_SKINNING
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
#endif`,eg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tg=`#ifdef USE_SKINNING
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
#endif`,ng=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ig=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ag=`#ifdef USE_TRANSMISSION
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
#endif`,og=`#ifdef USE_TRANSMISSION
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
#endif`,lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dg=`uniform sampler2D t2D;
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xg=`#include <common>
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
}`,yg=`#if DEPTH_PACKING == 3200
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
}`,_g=`#define DISTANCE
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
}`,Mg=`#define DISTANCE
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
}`,bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sg=`uniform float scale;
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
}`,Tg=`uniform vec3 diffuse;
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
}`,Ag=`#include <common>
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
}`,Eg=`uniform vec3 diffuse;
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
}`,Cg=`#define LAMBERT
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
}`,Rg=`#define LAMBERT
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
}`,Ig=`#define MATCAP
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
}`,Pg=`#define MATCAP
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
}`,Dg=`#define NORMAL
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
}`,Lg=`#define NORMAL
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
}`,Ug=`#define PHONG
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
}`,Ng=`#define PHONG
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
}`,zg=`#define STANDARD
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
}`,Fg=`#define STANDARD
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
}`,kg=`#define TOON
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
}`,Og=`#define TOON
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
}`,Bg=`uniform float size;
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
}`,Vg=`uniform vec3 diffuse;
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
}`,Hg=`#include <common>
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
}`,Gg=`uniform vec3 color;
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
}`,Wg=`uniform float rotation;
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
}`,qg=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:dm,alphahash_pars_fragment:pm,alphamap_fragment:mm,alphamap_pars_fragment:gm,alphatest_fragment:vm,alphatest_pars_fragment:xm,aomap_fragment:ym,aomap_pars_fragment:_m,batching_pars_vertex:Mm,batching_vertex:bm,begin_vertex:wm,beginnormal_vertex:Sm,bsdfs:Tm,iridescence_fragment:Am,bumpmap_pars_fragment:Em,clipping_planes_fragment:Cm,clipping_planes_pars_fragment:Rm,clipping_planes_pars_vertex:Im,clipping_planes_vertex:Pm,color_fragment:Dm,color_pars_fragment:Lm,color_pars_vertex:Um,color_vertex:Nm,common:zm,cube_uv_reflection_fragment:Fm,defaultnormal_vertex:km,displacementmap_pars_vertex:Om,displacementmap_vertex:Bm,emissivemap_fragment:Vm,emissivemap_pars_fragment:Hm,colorspace_fragment:Gm,colorspace_pars_fragment:Wm,envmap_fragment:qm,envmap_common_pars_fragment:Xm,envmap_pars_fragment:Ym,envmap_pars_vertex:Km,envmap_physical_pars_fragment:s0,envmap_vertex:Zm,fog_vertex:$m,fog_pars_vertex:Jm,fog_fragment:jm,fog_pars_fragment:Qm,gradientmap_pars_fragment:e0,lightmap_pars_fragment:t0,lights_lambert_fragment:n0,lights_lambert_pars_fragment:i0,lights_pars_begin:r0,lights_toon_fragment:a0,lights_toon_pars_fragment:o0,lights_phong_fragment:l0,lights_phong_pars_fragment:c0,lights_physical_fragment:h0,lights_physical_pars_fragment:u0,lights_fragment_begin:f0,lights_fragment_maps:d0,lights_fragment_end:p0,logdepthbuf_fragment:m0,logdepthbuf_pars_fragment:g0,logdepthbuf_pars_vertex:v0,logdepthbuf_vertex:x0,map_fragment:y0,map_pars_fragment:_0,map_particle_fragment:M0,map_particle_pars_fragment:b0,metalnessmap_fragment:w0,metalnessmap_pars_fragment:S0,morphinstance_vertex:T0,morphcolor_vertex:A0,morphnormal_vertex:E0,morphtarget_pars_vertex:C0,morphtarget_vertex:R0,normal_fragment_begin:I0,normal_fragment_maps:P0,normal_pars_fragment:D0,normal_pars_vertex:L0,normal_vertex:U0,normalmap_pars_fragment:N0,clearcoat_normal_fragment_begin:z0,clearcoat_normal_fragment_maps:F0,clearcoat_pars_fragment:k0,iridescence_pars_fragment:O0,opaque_fragment:B0,packing:V0,premultiplied_alpha_fragment:H0,project_vertex:G0,dithering_fragment:W0,dithering_pars_fragment:q0,roughnessmap_fragment:X0,roughnessmap_pars_fragment:Y0,shadowmap_pars_fragment:K0,shadowmap_pars_vertex:Z0,shadowmap_vertex:$0,shadowmask_pars_fragment:J0,skinbase_vertex:j0,skinning_pars_vertex:Q0,skinning_vertex:eg,skinnormal_vertex:tg,specularmap_fragment:ng,specularmap_pars_fragment:ig,tonemapping_fragment:rg,tonemapping_pars_fragment:sg,transmission_fragment:ag,transmission_pars_fragment:og,uv_pars_fragment:lg,uv_pars_vertex:cg,uv_vertex:hg,worldpos_vertex:ug,background_vert:fg,background_frag:dg,backgroundCube_vert:pg,backgroundCube_frag:mg,cube_vert:gg,cube_frag:vg,depth_vert:xg,depth_frag:yg,distanceRGBA_vert:_g,distanceRGBA_frag:Mg,equirect_vert:bg,equirect_frag:wg,linedashed_vert:Sg,linedashed_frag:Tg,meshbasic_vert:Ag,meshbasic_frag:Eg,meshlambert_vert:Cg,meshlambert_frag:Rg,meshmatcap_vert:Ig,meshmatcap_frag:Pg,meshnormal_vert:Dg,meshnormal_frag:Lg,meshphong_vert:Ug,meshphong_frag:Ng,meshphysical_vert:zg,meshphysical_frag:Fg,meshtoon_vert:kg,meshtoon_frag:Og,points_vert:Bg,points_frag:Vg,shadow_vert:Hg,shadow_frag:Gg,sprite_vert:Wg,sprite_frag:qg},We={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},Kn={basic:{uniforms:yn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:yn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new rt(0)}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:yn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:yn([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:yn([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new rt(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:yn([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:yn([We.points,We.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:yn([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:yn([We.common,We.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:yn([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:yn([We.sprite,We.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distanceRGBA:{uniforms:yn([We.common,We.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distanceRGBA_vert,fragmentShader:ut.distanceRGBA_frag},shadow:{uniforms:yn([We.lights,We.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};Kn.physical={uniforms:yn([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};var _a={r:0,b:0,g:0},Zi=new Tn,Xg=new pt;function Yg(i,e,t,n,r,s,o){let a=new rt(0),c=s===!0?0:1,l,u,h=null,f=0,p=null;function g(_){let M=_.isScene===!0?_.background:null;return M&&M.isTexture&&(M=(_.backgroundBlurriness>0?t:e).get(M)),M}function v(_){let M=!1,x=g(_);x===null?m(a,c):x&&x.isColor&&(m(x,1),M=!0);let D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,o):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function d(_,M){let x=g(M);x&&(x.isCubeTexture||x.mapping===co)?(u===void 0&&(u=new at(new zi(1,1,1),new xt({name:"BackgroundCubeMaterial",uniforms:Fr(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(D,S,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Zi.copy(M.backgroundRotation),Zi.x*=-1,Zi.y*=-1,Zi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Zi.y*=-1,Zi.z*=-1),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Xg.makeRotationFromEuler(Zi)),u.material.toneMapped=Ct.getTransfer(x.colorSpace)!==Lt,(h!==x||f!==x.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,h=x,f=x.version,p=i.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new at(new ln(2,2),new xt({name:"BackgroundMaterial",uniforms:Fr(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Ct.getTransfer(x.colorSpace)!==Lt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,p=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,M){_.getRGB(_a,ef(i)),n.buffers.color.setClear(_a.r,_a.g,_a.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(_,M=1){a.set(_),c=M,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,m(a,c)},render:v,addToRenderList:d}}function Kg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,o=!1;function a(E,L,F,N,G){let ne=!1,P=h(N,F,L);s!==P&&(s=P,l(s.object)),ne=p(E,N,F,G),ne&&g(E,N,F,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(ne||o)&&(o=!1,x(E,L,F,N),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function c(){return i.createVertexArray()}function l(E){return i.bindVertexArray(E)}function u(E){return i.deleteVertexArray(E)}function h(E,L,F){let N=F.wireframe===!0,G=n[E.id];G===void 0&&(G={},n[E.id]=G);let ne=G[L.id];ne===void 0&&(ne={},G[L.id]=ne);let P=ne[N];return P===void 0&&(P=f(c()),ne[N]=P),P}function f(E){let L=[],F=[],N=[];for(let G=0;G<t;G++)L[G]=0,F[G]=0,N[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:N,object:E,attributes:{},index:null}}function p(E,L,F,N){let G=s.attributes,ne=L.attributes,P=0,V=F.getAttributes();for(let C in V)if(V[C].location>=0){let $=G[C],W=ne[C];if(W===void 0&&(C==="instanceMatrix"&&E.instanceMatrix&&(W=E.instanceMatrix),C==="instanceColor"&&E.instanceColor&&(W=E.instanceColor)),$===void 0||$.attribute!==W||W&&$.data!==W.data)return!0;P++}return s.attributesNum!==P||s.index!==N}function g(E,L,F,N){let G={},ne=L.attributes,P=0,V=F.getAttributes();for(let C in V)if(V[C].location>=0){let $=ne[C];$===void 0&&(C==="instanceMatrix"&&E.instanceMatrix&&($=E.instanceMatrix),C==="instanceColor"&&E.instanceColor&&($=E.instanceColor));let W={};W.attribute=$,$&&$.data&&(W.data=$.data),G[C]=W,P++}s.attributes=G,s.attributesNum=P,s.index=N}function v(){let E=s.newAttributes;for(let L=0,F=E.length;L<F;L++)E[L]=0}function d(E){m(E,0)}function m(E,L){let F=s.newAttributes,N=s.enabledAttributes,G=s.attributeDivisors;F[E]=1,N[E]===0&&(i.enableVertexAttribArray(E),N[E]=1),G[E]!==L&&(i.vertexAttribDivisor(E,L),G[E]=L)}function _(){let E=s.newAttributes,L=s.enabledAttributes;for(let F=0,N=L.length;F<N;F++)L[F]!==E[F]&&(i.disableVertexAttribArray(F),L[F]=0)}function M(E,L,F,N,G,ne,P){P===!0?i.vertexAttribIPointer(E,L,F,G,ne):i.vertexAttribPointer(E,L,F,N,G,ne)}function x(E,L,F,N){v();let G=N.attributes,ne=F.getAttributes(),P=L.defaultAttributeValues;for(let V in ne){let C=ne[V];if(C.location>=0){let y=G[V];if(y===void 0&&(V==="instanceMatrix"&&E.instanceMatrix&&(y=E.instanceMatrix),V==="instanceColor"&&E.instanceColor&&(y=E.instanceColor)),y!==void 0){let $=y.normalized,W=y.itemSize,q=e.get(y);if(q===void 0)continue;let Q=q.buffer,j=q.type,k=q.bytesPerElement,J=j===i.INT||j===i.UNSIGNED_INT||y.gpuType===zc;if(y.isInterleavedBufferAttribute){let B=y.data,z=B.stride,X=y.offset;if(B.isInstancedInterleavedBuffer){for(let re=0;re<C.locationSize;re++)m(C.location+re,B.meshPerAttribute);E.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let re=0;re<C.locationSize;re++)d(C.location+re);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let re=0;re<C.locationSize;re++)M(C.location+re,W/C.locationSize,j,$,z*k,(X+W/C.locationSize*re)*k,J)}else{if(y.isInstancedBufferAttribute){for(let B=0;B<C.locationSize;B++)m(C.location+B,y.meshPerAttribute);E.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=y.meshPerAttribute*y.count)}else for(let B=0;B<C.locationSize;B++)d(C.location+B);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let B=0;B<C.locationSize;B++)M(C.location+B,W/C.locationSize,j,$,W*k,W/C.locationSize*B*k,J)}}else if(P!==void 0){let $=P[V];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(C.location,$);break;case 3:i.vertexAttrib3fv(C.location,$);break;case 4:i.vertexAttrib4fv(C.location,$);break;default:i.vertexAttrib1fv(C.location,$)}}}}_()}function D(){R();for(let E in n){let L=n[E];for(let F in L){let N=L[F];for(let G in N)u(N[G].object),delete N[G];delete L[F]}delete n[E]}}function S(E){if(n[E.id]===void 0)return;let L=n[E.id];for(let F in L){let N=L[F];for(let G in N)u(N[G].object),delete N[G];delete L[F]}delete n[E.id]}function w(E){for(let L in n){let F=n[L];if(F[E.id]===void 0)continue;let N=F[E.id];for(let G in N)u(N[G].object),delete N[G];delete F[E.id]}}function R(){T(),o=!0,s!==r&&(s=r,l(s.object))}function T(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:T,dispose:D,releaseStatesOfGeometry:S,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:d,disableUnusedAttributes:_}}function Zg(i,e,t){let n;function r(l){n=l}function s(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=u[g];t.update(p,n,1)}function c(l,u,h,f){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],u[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*f[v];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function $g(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(w){return!(w!==Sn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let R=w===Fs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==gi&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==$n&&!R)}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:D,maxSamples:S}}function Jg(i){let e=this,t=null,n=0,r=!1,s=!1,o=new fi,a=new vt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||n!==0||r;return r=f,n=h.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){let g=h.clippingPlanes,v=h.clipIntersection,d=h.clipShadows,m=i.get(h);if(!r||g===null||g.length===0||s&&!d)s?u(null):l();else{let _=s?0:n,M=_*4,x=m.clippingState||null;c.value=x,x=u(g,f,M,p);for(let D=0;D!==M;++D)x[D]=t[D];m.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,p,g){let v=h!==null?h.length:0,d=null;if(v!==0){if(d=c.value,g!==!0||d===null){let m=p+v*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(d===null||d.length<m)&&(d=new Float32Array(m));for(let M=0,x=p;M!==v;++M,x+=4)o.copy(h[M]).applyMatrix4(_,a),o.normal.toArray(d,x),d[x+3]=o.constant}c.value=d,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,d}}function jg(i){let e=new WeakMap;function t(o,a){return a===ys?o.mapping=Lr:a===_l&&(o.mapping=Ur),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ys||a===_l)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new As(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Fi=class extends kr{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},wr=4,ru=[.125,.215,.35,.446,.526,.582],Qi=20,tl=new Fi,su=new rt,nl=null,il=0,rl=0,sl=!1,Ji=(1+Math.sqrt(5))/2,Mr=1/Ji,au=[new Z(-Ji,Mr,0),new Z(Ji,Mr,0),new Z(-Mr,0,Ji),new Z(Mr,0,Ji),new Z(0,Ji,-Mr),new Z(0,Ji,Mr),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)],Or=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){nl=this._renderer.getRenderTarget(),il=this._renderer.getActiveCubeFace(),rl=this._renderer.getActiveMipmapLevel(),sl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(nl,il,rl),this._renderer.xr.enabled=sl,e.scissorTest=!1,Ma(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Lr||e.mapping===Ur?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),nl=this._renderer.getRenderTarget(),il=this._renderer.getActiveCubeFace(),rl=this._renderer.getActiveMipmapLevel(),sl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Yt,minFilter:Yt,generateMipmaps:!1,type:Fs,format:Sn,colorSpace:Xr,depthBuffer:!1},r=ou(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ou(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qg(s)),this._blurMaterial=e1(s,e,t)}return r}_compileMaterial(e){let t=new at(this._lodPlanes[0],e);this._renderer.compile(t,tl)}_sceneToCubeUV(e,t,n,r){let a=new Ot(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(su),u.toneMapping=Di,u.autoClear=!1;let p=new mn({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),g=new at(new zi,p),v=!1,d=e.background;d?d.isColor&&(p.color.copy(d),e.background=null,v=!0):(p.color.copy(su),v=!0);for(let m=0;m<6;m++){let _=m%3;_===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):_===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));let M=this._cubeSize;Ma(r,_*M,m>2?M:0,M,M),u.setRenderTarget(r),v&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=d}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Lr||e.mapping===Ur;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=cu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lu());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new at(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;Ma(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,tl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=au[(r-s-1)%au.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new at(this._lodPlanes[r],l),f=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Qi-1),v=s/g,d=isFinite(s)?1+Math.floor(u*v):Qi;d>Qi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${Qi}`);let m=[],_=0;for(let w=0;w<Qi;++w){let R=w/v,T=Math.exp(-R*R/2);m.push(T),w===0?_+=T:w<d&&(_+=2*T)}for(let w=0;w<m.length;w++)m[w]=m[w]/_;f.envMap.value=e.texture,f.samples.value=d,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;let x=this._sizeLods[r],D=3*x*(r>M-wr?r-M+wr:0),S=4*(this._cubeSize-x);Ma(t,D,S,3*x,2*x),c.setRenderTarget(t),c.render(h,tl)}};function Qg(i){let e=[],t=[],n=[],r=i,s=i-wr+1+ru.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>i-wr?c=ru[o-i+wr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,v=3,d=2,m=1,_=new Float32Array(v*g*p),M=new Float32Array(d*g*p),x=new Float32Array(m*g*p);for(let S=0;S<p;S++){let w=S%3*2/3-1,R=S>2?0:-1,T=[w,R,0,w+2/3,R,0,w+2/3,R+1,0,w,R,0,w+2/3,R+1,0,w,R+1,0];_.set(T,v*g*S),M.set(f,d*g*S);let E=[S,S,S,S,S,S];x.set(E,m*g*S)}let D=new Tt;D.setAttribute("position",new ct(_,v)),D.setAttribute("uv",new ct(M,d)),D.setAttribute("faceIndex",new ct(x,m)),e.push(D),r>wr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ou(i,e,t){let n=new Jt(i,e,t);return n.texture.mapping=co,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ma(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function e1(i,e,t){let n=new Float32Array(Qi),r=new Z(0,1,0);return new xt({name:"SphericalGaussianBlur",defines:{n:Qi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:qc(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function lu(){return new xt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qc(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function cu(){return new xt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function qc(){return`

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
	`}function t1(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===ys||c===_l,u=c===Lr||c===Ur;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Or(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let p=a.image;return l&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new Or(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function n1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&us("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function i1(i,e,t,n){let r={},s=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let v=f.morphAttributes[g];for(let d=0,m=v.length;d<m;d++)e.remove(v[d])}f.removeEventListener("dispose",o),delete r[f.id];let p=s.get(f);p&&(e.remove(p),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let p=h.morphAttributes;for(let g in p){let v=p[g];for(let d=0,m=v.length;d<m;d++)e.update(v[d],i.ARRAY_BUFFER)}}function l(h){let f=[],p=h.index,g=h.attributes.position,v=0;if(p!==null){let _=p.array;v=p.version;for(let M=0,x=_.length;M<x;M+=3){let D=_[M+0],S=_[M+1],w=_[M+2];f.push(D,S,S,w,w,D)}}else if(g!==void 0){let _=g.array;v=g.version;for(let M=0,x=_.length/3-1;M<x;M+=3){let D=M+0,S=M+1,w=M+2;f.push(D,S,S,w,w,D)}}else return;let d=new(ju(f)?Ba:Oa)(f,1);d.version=v;let m=s.get(h);m&&e.remove(m),s.set(h,d)}function u(h){let f=s.get(h);if(f){let p=h.index;p!==null&&f.version<p.version&&l(h)}else l(h);return s.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function r1(i,e,t){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,p){i.drawElements(n,p,s,f*o),t.update(p,n,1)}function l(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,s,f*o,g),t.update(p,n,g))}function u(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,f,0,g);let d=0;for(let m=0;m<g;m++)d+=p[m];t.update(d,n,1)}function h(f,p,g,v){if(g===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<f.length;m++)l(f[m]/o,p[m],v[m]);else{d.multiDrawElementsInstancedWEBGL(n,p,0,s,f,0,v,0,g);let m=0;for(let _=0;_<g;_++)m+=p[_]*v[_];t.update(m,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function s1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function a1(i,e,t){let n=new WeakMap,r=new yt;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let T=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],M=0;p===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let x=a.attributes.position.count*M,D=1;x>e.maxTextureSize&&(D=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let S=new Float32Array(x*D*4*h),w=new ka(S,x,D,h);w.type=$n,w.needsUpdate=!0;let R=M*4;for(let E=0;E<h;E++){let L=d[E],F=m[E],N=_[E],G=x*D*4*E;for(let ne=0;ne<L.count;ne++){let P=ne*R;p===!0&&(r.fromBufferAttribute(L,ne),S[G+P+0]=r.x,S[G+P+1]=r.y,S[G+P+2]=r.z,S[G+P+3]=0),g===!0&&(r.fromBufferAttribute(F,ne),S[G+P+4]=r.x,S[G+P+5]=r.y,S[G+P+6]=r.z,S[G+P+7]=0),v===!0&&(r.fromBufferAttribute(N,ne),S[G+P+8]=r.x,S[G+P+9]=r.y,S[G+P+10]=r.z,S[G+P+11]=N.itemSize===4?r.w:1)}}f={count:h,texture:w,size:new De(x,D)},n.set(a,f),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function o1(i,e,t,n){let r=new WeakMap;function s(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return h}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var jn=class extends Ht{constructor(e,t,n,r,s,o,a,c,l,u=Ar){if(u!==Ar&&u!==zr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Ar&&(n=vi),n===void 0&&u===zr&&(n=Nr),super(null,r,s,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:_n,this.minFilter=c!==void 0?c:_n,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},nf=new Ht,hu=new jn(1,1),rf=new ka,sf=new jl,af=new Va,uu=[],fu=[],du=new Float32Array(16),pu=new Float32Array(9),mu=new Float32Array(4);function Yr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=uu[r];if(s===void 0&&(s=new Float32Array(r),uu[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function fo(i,e){let t=fu[e];t===void 0&&(t=new Int32Array(e),fu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function l1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function c1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2fv(this.addr,e),Qt(t,e)}}function h1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;i.uniform3fv(this.addr,e),Qt(t,e)}}function u1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4fv(this.addr,e),Qt(t,e)}}function f1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,n))return;mu.set(n),i.uniformMatrix2fv(this.addr,!1,mu),Qt(t,n)}}function d1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,n))return;pu.set(n),i.uniformMatrix3fv(this.addr,!1,pu),Qt(t,n)}}function p1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,n))return;du.set(n),i.uniformMatrix4fv(this.addr,!1,du),Qt(t,n)}}function m1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function g1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2iv(this.addr,e),Qt(t,e)}}function v1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3iv(this.addr,e),Qt(t,e)}}function x1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4iv(this.addr,e),Qt(t,e)}}function y1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function _1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2uiv(this.addr,e),Qt(t,e)}}function M1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3uiv(this.addr,e),Qt(t,e)}}function b1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4uiv(this.addr,e),Qt(t,e)}}function w1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(hu.compareFunction=uo,s=hu):s=nf,t.setTexture2D(e||s,r)}function S1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||sf,r)}function T1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||af,r)}function A1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||rf,r)}function E1(i){switch(i){case 5126:return l1;case 35664:return c1;case 35665:return h1;case 35666:return u1;case 35674:return f1;case 35675:return d1;case 35676:return p1;case 5124:case 35670:return m1;case 35667:case 35671:return g1;case 35668:case 35672:return v1;case 35669:case 35673:return x1;case 5125:return y1;case 36294:return _1;case 36295:return M1;case 36296:return b1;case 35678:case 36198:case 36298:case 36306:case 35682:return w1;case 35679:case 36299:case 36307:return S1;case 35680:case 36300:case 36308:case 36293:return T1;case 36289:case 36303:case 36311:case 36292:return A1}}function C1(i,e){i.uniform1fv(this.addr,e)}function R1(i,e){let t=Yr(e,this.size,2);i.uniform2fv(this.addr,t)}function I1(i,e){let t=Yr(e,this.size,3);i.uniform3fv(this.addr,t)}function P1(i,e){let t=Yr(e,this.size,4);i.uniform4fv(this.addr,t)}function D1(i,e){let t=Yr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function L1(i,e){let t=Yr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function U1(i,e){let t=Yr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function N1(i,e){i.uniform1iv(this.addr,e)}function z1(i,e){i.uniform2iv(this.addr,e)}function F1(i,e){i.uniform3iv(this.addr,e)}function k1(i,e){i.uniform4iv(this.addr,e)}function O1(i,e){i.uniform1uiv(this.addr,e)}function B1(i,e){i.uniform2uiv(this.addr,e)}function V1(i,e){i.uniform3uiv(this.addr,e)}function H1(i,e){i.uniform4uiv(this.addr,e)}function G1(i,e,t){let n=this.cache,r=e.length,s=fo(t,r);jt(n,s)||(i.uniform1iv(this.addr,s),Qt(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||nf,s[o])}function W1(i,e,t){let n=this.cache,r=e.length,s=fo(t,r);jt(n,s)||(i.uniform1iv(this.addr,s),Qt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||sf,s[o])}function q1(i,e,t){let n=this.cache,r=e.length,s=fo(t,r);jt(n,s)||(i.uniform1iv(this.addr,s),Qt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||af,s[o])}function X1(i,e,t){let n=this.cache,r=e.length,s=fo(t,r);jt(n,s)||(i.uniform1iv(this.addr,s),Qt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||rf,s[o])}function Y1(i){switch(i){case 5126:return C1;case 35664:return R1;case 35665:return I1;case 35666:return P1;case 35674:return D1;case 35675:return L1;case 35676:return U1;case 5124:case 35670:return N1;case 35667:case 35671:return z1;case 35668:case 35672:return F1;case 35669:case 35673:return k1;case 5125:return O1;case 36294:return B1;case 36295:return V1;case 36296:return H1;case 35678:case 36198:case 36298:case 36306:case 35682:return G1;case 35679:case 36299:case 36307:return W1;case 35680:case 36300:case 36308:case 36293:return q1;case 36289:case 36303:case 36311:case 36292:return X1}}var Ql=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=E1(t.type)}},ec=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Y1(t.type)}},tc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},al=/(\w+)(\])?(\[|\.)?/g;function gu(i,e){i.seq.push(e),i.map[e.id]=e}function K1(i,e,t){let n=i.name,r=n.length;for(al.lastIndex=0;;){let s=al.exec(n),o=al.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){gu(t,l===void 0?new Ql(a,i,e):new ec(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new tc(a),gu(t,h)),t=h}}}var Cr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);K1(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function vu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Z1=37297,$1=0;function J1(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var xu=new vt;function j1(i){Ct._getMatrix(xu,Ct.workingColorSpace,i);let e=`mat3( ${xu.elements.map(t=>t.toFixed(4))} )`;switch(Ct.getTransfer(i)){case ho:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function yu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+J1(i.getShaderSource(e),o)}else return r}function Q1(i,e){let t=j1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ev(i,e){let t;switch(e){case hp:t="Linear";break;case up:t="Reinhard";break;case fp:t="Cineon";break;case dp:t="ACESFilmic";break;case mp:t="AgX";break;case gp:t="Neutral";break;case pp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ba=new Z;function tv(){Ct.getLuminanceCoefficients(ba);let i=ba.x.toFixed(4),e=ba.y.toFixed(4),t=ba.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fs).join(`
`)}function iv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function rv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function fs(i){return i!==""}function _u(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Mu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var sv=/^[ \t]*#include +<([\w\d./]+)>/gm;function nc(i){return i.replace(sv,ov)}var av=new Map;function ov(i,e){let t=ut[e];if(t===void 0){let n=av.get(e);if(n!==void 0)t=ut[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return nc(t)}var lv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bu(i){return i.replace(lv,cv)}function cv(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function wu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function hv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Hu?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Dc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ui&&(e="SHADOWMAP_TYPE_VSM"),e}function uv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Lr:case Ur:e="ENVMAP_TYPE_CUBE";break;case co:e="ENVMAP_TYPE_CUBE_UV";break}return e}function fv(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ur:e="ENVMAP_MODE_REFRACTION";break}return e}function dv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Nc:e="ENVMAP_BLENDING_MULTIPLY";break;case lp:e="ENVMAP_BLENDING_MIX";break;case cp:e="ENVMAP_BLENDING_ADD";break}return e}function pv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function mv(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=hv(t),l=uv(t),u=fv(t),h=dv(t),f=pv(t),p=nv(t),g=iv(s),v=r.createProgram(),d,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(fs).join(`
`),d.length>0&&(d+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(fs).join(`
`),m.length>0&&(m+=`
`)):(d=[wu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fs).join(`
`),m=[wu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Di?"#define TONE_MAPPING":"",t.toneMapping!==Di?ut.tonemapping_pars_fragment:"",t.toneMapping!==Di?ev("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,Q1("linearToOutputTexel",t.outputColorSpace),tv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fs).join(`
`)),o=nc(o),o=_u(o,t),o=Mu(o,t),a=nc(a),a=_u(a,t),a=Mu(a,t),o=bu(o),a=bu(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,d=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,m=["#define varying in",t.glslVersion===zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=_+d+o,x=_+m+a,D=vu(r,r.VERTEX_SHADER,M),S=vu(r,r.FRAGMENT_SHADER,x);r.attachShader(v,D),r.attachShader(v,S),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function w(L){if(i.debug.checkShaderErrors){let F=r.getProgramInfoLog(v).trim(),N=r.getShaderInfoLog(D).trim(),G=r.getShaderInfoLog(S).trim(),ne=!0,P=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(ne=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,D,S);else{let V=yu(r,D,"vertex"),C=yu(r,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+F+`
`+V+`
`+C)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(N===""||G==="")&&(P=!1);P&&(L.diagnostics={runnable:ne,programLog:F,vertexShader:{log:N,prefix:d},fragmentShader:{log:G,prefix:m}})}r.deleteShader(D),r.deleteShader(S),R=new Cr(r,v),T=rv(r,v)}let R;this.getUniforms=function(){return R===void 0&&w(this),R};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=r.getProgramParameter(v,Z1)),E},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$1++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=D,this.fragmentShader=S,this}var gv=0,ic=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new rc(e),t.set(e,n)),n}},rc=class{constructor(e){this.id=gv++,this.code=e,this.usedTimes=0}};function vv(i,e,t,n,r,s,o){let a=new Ss,c=new ic,l=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures,p=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(T){return l.add(T),T===0?"uv":`uv${T}`}function d(T,E,L,F,N){let G=F.fog,ne=N.geometry,P=T.isMeshStandardMaterial?F.environment:null,V=(T.isMeshStandardMaterial?t:e).get(T.envMap||P),C=V&&V.mapping===co?V.image.height:null,y=g[T.type];T.precision!==null&&(p=r.getMaxPrecision(T.precision),p!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",p,"instead."));let $=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,W=$!==void 0?$.length:0,q=0;ne.morphAttributes.position!==void 0&&(q=1),ne.morphAttributes.normal!==void 0&&(q=2),ne.morphAttributes.color!==void 0&&(q=3);let Q,j,k,J;if(y){let we=Kn[y];Q=we.vertexShader,j=we.fragmentShader}else Q=T.vertexShader,j=T.fragmentShader,c.update(T),k=c.getVertexShaderID(T),J=c.getFragmentShaderID(T);let B=i.getRenderTarget(),z=i.state.buffers.depth.getReversed(),X=N.isInstancedMesh===!0,re=N.isBatchedMesh===!0,xe=!!T.map,H=!!T.matcap,ae=!!V,U=!!T.aoMap,ge=!!T.lightMap,oe=!!T.bumpMap,de=!!T.normalMap,ce=!!T.displacementMap,Me=!!T.emissiveMap,ue=!!T.metalnessMap,I=!!T.roughnessMap,A=T.anisotropy>0,Y=T.clearcoat>0,K=T.dispersion>0,fe=T.iridescence>0,he=T.sheen>0,Re=T.transmission>0,Se=A&&!!T.anisotropyMap,Ee=Y&&!!T.clearcoatMap,qe=Y&&!!T.clearcoatNormalMap,Te=Y&&!!T.clearcoatRoughnessMap,Ue=fe&&!!T.iridescenceMap,Be=fe&&!!T.iridescenceThicknessMap,Xe=he&&!!T.sheenColorMap,Fe=he&&!!T.sheenRoughnessMap,et=!!T.specularMap,Je=!!T.specularColorMap,st=!!T.specularIntensityMap,ie=Re&&!!T.transmissionMap,Ie=Re&&!!T.thicknessMap,ye=!!T.gradientMap,_e=!!T.alphaMap,ke=T.alphaTest>0,ze=!!T.alphaHash,nt=!!T.extensions,dt=Di;T.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(dt=i.toneMapping);let it={shaderID:y,shaderType:T.type,shaderName:T.name,vertexShader:Q,fragmentShader:j,defines:T.defines,customVertexShaderID:k,customFragmentShaderID:J,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:p,batching:re,batchingColor:re&&N._colorsTexture!==null,instancing:X,instancingColor:X&&N.instanceColor!==null,instancingMorph:X&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:B===null?i.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Xr,alphaToCoverage:!!T.alphaToCoverage,map:xe,matcap:H,envMap:ae,envMapMode:ae&&V.mapping,envMapCubeUVHeight:C,aoMap:U,lightMap:ge,bumpMap:oe,normalMap:de,displacementMap:f&&ce,emissiveMap:Me,normalMapObjectSpace:de&&T.normalMapType===_p,normalMapTangentSpace:de&&T.normalMapType===Gc,metalnessMap:ue,roughnessMap:I,anisotropy:A,anisotropyMap:Se,clearcoat:Y,clearcoatMap:Ee,clearcoatNormalMap:qe,clearcoatRoughnessMap:Te,dispersion:K,iridescence:fe,iridescenceMap:Ue,iridescenceThicknessMap:Be,sheen:he,sheenColorMap:Xe,sheenRoughnessMap:Fe,specularMap:et,specularColorMap:Je,specularIntensityMap:st,transmission:Re,transmissionMap:ie,thicknessMap:Ie,gradientMap:ye,opaque:T.transparent===!1&&T.blending===Tr&&T.alphaToCoverage===!1,alphaMap:_e,alphaTest:ke,alphaHash:ze,combine:T.combine,mapUv:xe&&v(T.map.channel),aoMapUv:U&&v(T.aoMap.channel),lightMapUv:ge&&v(T.lightMap.channel),bumpMapUv:oe&&v(T.bumpMap.channel),normalMapUv:de&&v(T.normalMap.channel),displacementMapUv:ce&&v(T.displacementMap.channel),emissiveMapUv:Me&&v(T.emissiveMap.channel),metalnessMapUv:ue&&v(T.metalnessMap.channel),roughnessMapUv:I&&v(T.roughnessMap.channel),anisotropyMapUv:Se&&v(T.anisotropyMap.channel),clearcoatMapUv:Ee&&v(T.clearcoatMap.channel),clearcoatNormalMapUv:qe&&v(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&v(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Ue&&v(T.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&v(T.iridescenceThicknessMap.channel),sheenColorMapUv:Xe&&v(T.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&v(T.sheenRoughnessMap.channel),specularMapUv:et&&v(T.specularMap.channel),specularColorMapUv:Je&&v(T.specularColorMap.channel),specularIntensityMapUv:st&&v(T.specularIntensityMap.channel),transmissionMapUv:ie&&v(T.transmissionMap.channel),thicknessMapUv:Ie&&v(T.thicknessMap.channel),alphaMapUv:_e&&v(T.alphaMap.channel),vertexTangents:!!ne.attributes.tangent&&(de||A),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!ne.attributes.uv&&(xe||_e),fog:!!G,useFog:T.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:z,skinning:N.isSkinnedMesh===!0,morphTargets:ne.morphAttributes.position!==void 0,morphNormals:ne.morphAttributes.normal!==void 0,morphColors:ne.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:q,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:dt,decodeVideoTexture:xe&&T.map.isVideoTexture===!0&&Ct.getTransfer(T.map.colorSpace)===Lt,decodeVideoTextureEmissive:Me&&T.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(T.emissiveMap.colorSpace)===Lt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Wt,flipSided:T.side===nn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:nt&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&T.extensions.multiDraw===!0||re)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return it.vertexUv1s=l.has(1),it.vertexUv2s=l.has(2),it.vertexUv3s=l.has(3),l.clear(),it}function m(T){let E=[];if(T.shaderID?E.push(T.shaderID):(E.push(T.customVertexShaderID),E.push(T.customFragmentShaderID)),T.defines!==void 0)for(let L in T.defines)E.push(L),E.push(T.defines[L]);return T.isRawShaderMaterial===!1&&(_(E,T),M(E,T),E.push(i.outputColorSpace)),E.push(T.customProgramCacheKey),E.join()}function _(T,E){T.push(E.precision),T.push(E.outputColorSpace),T.push(E.envMapMode),T.push(E.envMapCubeUVHeight),T.push(E.mapUv),T.push(E.alphaMapUv),T.push(E.lightMapUv),T.push(E.aoMapUv),T.push(E.bumpMapUv),T.push(E.normalMapUv),T.push(E.displacementMapUv),T.push(E.emissiveMapUv),T.push(E.metalnessMapUv),T.push(E.roughnessMapUv),T.push(E.anisotropyMapUv),T.push(E.clearcoatMapUv),T.push(E.clearcoatNormalMapUv),T.push(E.clearcoatRoughnessMapUv),T.push(E.iridescenceMapUv),T.push(E.iridescenceThicknessMapUv),T.push(E.sheenColorMapUv),T.push(E.sheenRoughnessMapUv),T.push(E.specularMapUv),T.push(E.specularColorMapUv),T.push(E.specularIntensityMapUv),T.push(E.transmissionMapUv),T.push(E.thicknessMapUv),T.push(E.combine),T.push(E.fogExp2),T.push(E.sizeAttenuation),T.push(E.morphTargetsCount),T.push(E.morphAttributeCount),T.push(E.numDirLights),T.push(E.numPointLights),T.push(E.numSpotLights),T.push(E.numSpotLightMaps),T.push(E.numHemiLights),T.push(E.numRectAreaLights),T.push(E.numDirLightShadows),T.push(E.numPointLightShadows),T.push(E.numSpotLightShadows),T.push(E.numSpotLightShadowsWithMaps),T.push(E.numLightProbes),T.push(E.shadowMapType),T.push(E.toneMapping),T.push(E.numClippingPlanes),T.push(E.numClipIntersection),T.push(E.depthPacking)}function M(T,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reverseDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),T.push(a.mask)}function x(T){let E=g[T.type],L;if(E){let F=Kn[E];L=om.clone(F.uniforms)}else L=T.uniforms;return L}function D(T,E){let L;for(let F=0,N=u.length;F<N;F++){let G=u[F];if(G.cacheKey===E){L=G,++L.usedTimes;break}}return L===void 0&&(L=new mv(i,E,T,s),u.push(L)),L}function S(T){if(--T.usedTimes===0){let E=u.indexOf(T);u[E]=u[u.length-1],u.pop(),T.destroy()}}function w(T){c.remove(T)}function R(){c.dispose()}return{getParameters:d,getProgramCacheKey:m,getUniforms:x,acquireProgram:D,releaseProgram:S,releaseShaderCache:w,programs:u,dispose:R}}function xv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function yv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Su(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Tu(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h,f,p,g,v,d){let m=i[e];return m===void 0?(m={id:h.id,object:h,geometry:f,material:p,groupOrder:g,renderOrder:h.renderOrder,z:v,group:d},i[e]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=p,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=v,m.group=d),e++,m}function a(h,f,p,g,v,d){let m=o(h,f,p,g,v,d);p.transmission>0?n.push(m):p.transparent===!0?r.push(m):t.push(m)}function c(h,f,p,g,v,d){let m=o(h,f,p,g,v,d);p.transmission>0?n.unshift(m):p.transparent===!0?r.unshift(m):t.unshift(m)}function l(h,f){t.length>1&&t.sort(h||yv),n.length>1&&n.sort(f||Su),r.length>1&&r.sort(f||Su)}function u(){for(let h=e,f=i.length;h<f;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function _v(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new Tu,i.set(n,[o])):r>=s.length?(o=new Tu,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Mv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Z,color:new rt};break;case"SpotLight":t={position:new Z,direction:new Z,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Z,color:new rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Z,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":t={color:new rt,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[e.id]=t,t}}}function bv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var wv=0;function Sv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Tv(i){let e=new Mv,t=bv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new Z);let r=new Z,s=new pt,o=new pt;function a(l){let u=0,h=0,f=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let p=0,g=0,v=0,d=0,m=0,_=0,M=0,x=0,D=0,S=0,w=0;l.sort(Sv);for(let T=0,E=l.length;T<E;T++){let L=l[T],F=L.color,N=L.intensity,G=L.distance,ne=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=F.r*N,h+=F.g*N,f+=F.b*N;else if(L.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(L.sh.coefficients[P],N);w++}else if(L.isDirectionalLight){let P=e.get(L);if(P.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let V=L.shadow,C=t.get(L);C.shadowIntensity=V.intensity,C.shadowBias=V.bias,C.shadowNormalBias=V.normalBias,C.shadowRadius=V.radius,C.shadowMapSize=V.mapSize,n.directionalShadow[p]=C,n.directionalShadowMap[p]=ne,n.directionalShadowMatrix[p]=L.shadow.matrix,_++}n.directional[p]=P,p++}else if(L.isSpotLight){let P=e.get(L);P.position.setFromMatrixPosition(L.matrixWorld),P.color.copy(F).multiplyScalar(N),P.distance=G,P.coneCos=Math.cos(L.angle),P.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),P.decay=L.decay,n.spot[v]=P;let V=L.shadow;if(L.map&&(n.spotLightMap[D]=L.map,D++,V.updateMatrices(L),L.castShadow&&S++),n.spotLightMatrix[v]=V.matrix,L.castShadow){let C=t.get(L);C.shadowIntensity=V.intensity,C.shadowBias=V.bias,C.shadowNormalBias=V.normalBias,C.shadowRadius=V.radius,C.shadowMapSize=V.mapSize,n.spotShadow[v]=C,n.spotShadowMap[v]=ne,x++}v++}else if(L.isRectAreaLight){let P=e.get(L);P.color.copy(F).multiplyScalar(N),P.halfWidth.set(L.width*.5,0,0),P.halfHeight.set(0,L.height*.5,0),n.rectArea[d]=P,d++}else if(L.isPointLight){let P=e.get(L);if(P.color.copy(L.color).multiplyScalar(L.intensity),P.distance=L.distance,P.decay=L.decay,L.castShadow){let V=L.shadow,C=t.get(L);C.shadowIntensity=V.intensity,C.shadowBias=V.bias,C.shadowNormalBias=V.normalBias,C.shadowRadius=V.radius,C.shadowMapSize=V.mapSize,C.shadowCameraNear=V.camera.near,C.shadowCameraFar=V.camera.far,n.pointShadow[g]=C,n.pointShadowMap[g]=ne,n.pointShadowMatrix[g]=L.shadow.matrix,M++}n.point[g]=P,g++}else if(L.isHemisphereLight){let P=e.get(L);P.skyColor.copy(L.color).multiplyScalar(N),P.groundColor.copy(L.groundColor).multiplyScalar(N),n.hemi[m]=P,m++}}d>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=We.LTC_FLOAT_1,n.rectAreaLTC2=We.LTC_FLOAT_2):(n.rectAreaLTC1=We.LTC_HALF_1,n.rectAreaLTC2=We.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let R=n.hash;(R.directionalLength!==p||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==d||R.hemiLength!==m||R.numDirectionalShadows!==_||R.numPointShadows!==M||R.numSpotShadows!==x||R.numSpotMaps!==D||R.numLightProbes!==w)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=d,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=x+D-S,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=w,R.directionalLength=p,R.pointLength=g,R.spotLength=v,R.rectAreaLength=d,R.hemiLength=m,R.numDirectionalShadows=_,R.numPointShadows=M,R.numSpotShadows=x,R.numSpotMaps=D,R.numLightProbes=w,n.version=wv++)}function c(l,u){let h=0,f=0,p=0,g=0,v=0,d=u.matrixWorldInverse;for(let m=0,_=l.length;m<_;m++){let M=l[m];if(M.isDirectionalLight){let x=n.directional[h];x.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(d),h++}else if(M.isSpotLight){let x=n.spot[p];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(d),x.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(d),p++}else if(M.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(d),o.identity(),s.copy(M.matrixWorld),s.premultiply(d),o.extractRotation(s),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(d),f++}else if(M.isHemisphereLight){let x=n.hemi[v];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(d),v++}}}return{setup:a,setupView:c,state:n}}function Au(i){let e=new Tv(i),t=[],n=[];function r(u){l.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function Av(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Au(i),e.set(r,[a])):s>=o.length?(a=new Au(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Cs=class extends yi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=xp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sc=class extends yi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Ev=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cv=`uniform sampler2D shadow_pass;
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
}`;function Rv(i,e,t){let n=new Es,r=new De,s=new De,o=new yt,a=new Cs({depthPacking:yp}),c=new sc,l={},u=t.maxTextureSize,h={[Li]:nn,[nn]:Li,[Wt]:Wt},f=new xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:Ev,fragmentShader:Cv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new Tt;g.setAttribute("position",new ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new at(g,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hu;let m=this.type;this.render=function(S,w,R){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||S.length===0)return;let T=i.getRenderTarget(),E=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Pi),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let N=m!==ui&&this.type===ui,G=m===ui&&this.type!==ui;for(let ne=0,P=S.length;ne<P;ne++){let V=S[ne],C=V.shadow;if(C===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(C.autoUpdate===!1&&C.needsUpdate===!1)continue;r.copy(C.mapSize);let y=C.getFrameExtents();if(r.multiply(y),s.copy(C.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/y.x),r.x=s.x*y.x,C.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/y.y),r.y=s.y*y.y,C.mapSize.y=s.y)),C.map===null||N===!0||G===!0){let W=this.type!==ui?{minFilter:_n,magFilter:_n}:{};C.map!==null&&C.map.dispose(),C.map=new Jt(r.x,r.y,W),C.map.texture.name=V.name+".shadowMap",C.camera.updateProjectionMatrix()}i.setRenderTarget(C.map),i.clear();let $=C.getViewportCount();for(let W=0;W<$;W++){let q=C.getViewport(W);o.set(s.x*q.x,s.y*q.y,s.x*q.z,s.y*q.w),F.viewport(o),C.updateMatrices(V,W),n=C.getFrustum(),x(w,R,C.camera,V,this.type)}C.isPointLightShadow!==!0&&this.type===ui&&_(C,R),C.needsUpdate=!1}m=this.type,d.needsUpdate=!1,i.setRenderTarget(T,E,L)};function _(S,w){let R=e.update(v);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Jt(r.x,r.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(w,null,R,f,v,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(w,null,R,p,v,null)}function M(S,w,R,T){let E=null,L=R.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)E=L;else if(E=R.isPointLight===!0?c:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let F=E.uuid,N=w.uuid,G=l[F];G===void 0&&(G={},l[F]=G);let ne=G[N];ne===void 0&&(ne=E.clone(),G[N]=ne,w.addEventListener("dispose",D)),E=ne}if(E.visible=w.visible,E.wireframe=w.wireframe,T===ui?E.side=w.shadowSide!==null?w.shadowSide:w.side:E.side=w.shadowSide!==null?w.shadowSide:h[w.side],E.alphaMap=w.alphaMap,E.alphaTest=w.alphaTest,E.map=w.map,E.clipShadows=w.clipShadows,E.clippingPlanes=w.clippingPlanes,E.clipIntersection=w.clipIntersection,E.displacementMap=w.displacementMap,E.displacementScale=w.displacementScale,E.displacementBias=w.displacementBias,E.wireframeLinewidth=w.wireframeLinewidth,E.linewidth=w.linewidth,R.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let F=i.properties.get(E);F.light=R}return E}function x(S,w,R,T,E){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&E===ui)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,S.matrixWorld);let N=e.update(S),G=S.material;if(Array.isArray(G)){let ne=N.groups;for(let P=0,V=ne.length;P<V;P++){let C=ne[P],y=G[C.materialIndex];if(y&&y.visible){let $=M(S,y,T,E);S.onBeforeShadow(i,S,w,R,N,$,C),i.renderBufferDirect(R,null,N,$,S,C),S.onAfterShadow(i,S,w,R,N,$,C)}}}else if(G.visible){let ne=M(S,G,T,E);S.onBeforeShadow(i,S,w,R,N,ne,null),i.renderBufferDirect(R,null,N,ne,S,null),S.onAfterShadow(i,S,w,R,N,ne,null)}}let F=S.children;for(let N=0,G=F.length;N<G;N++)x(F[N],w,R,T,E)}function D(S){S.target.removeEventListener("dispose",D);for(let R in l){let T=l[R],E=S.target.uuid;E in T&&(T[E].dispose(),delete T[E])}}}var Iv={[dl]:pl,[ml]:xl,[gl]:yl,[Dr]:vl,[pl]:dl,[xl]:ml,[yl]:gl,[vl]:Dr};function Pv(i,e){function t(){let ie=!1,Ie=new yt,ye=null,_e=new yt(0,0,0,0);return{setMask:function(ke){ye!==ke&&!ie&&(i.colorMask(ke,ke,ke,ke),ye=ke)},setLocked:function(ke){ie=ke},setClear:function(ke,ze,nt,dt,it){it===!0&&(ke*=dt,ze*=dt,nt*=dt),Ie.set(ke,ze,nt,dt),_e.equals(Ie)===!1&&(i.clearColor(ke,ze,nt,dt),_e.copy(Ie))},reset:function(){ie=!1,ye=null,_e.set(-1,0,0,0)}}}function n(){let ie=!1,Ie=!1,ye=null,_e=null,ke=null;return{setReversed:function(ze){if(Ie!==ze){let nt=e.get("EXT_clip_control");Ie?nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.ZERO_TO_ONE_EXT):nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.NEGATIVE_ONE_TO_ONE_EXT);let dt=ke;ke=null,this.setClear(dt)}Ie=ze},getReversed:function(){return Ie},setTest:function(ze){ze?B(i.DEPTH_TEST):z(i.DEPTH_TEST)},setMask:function(ze){ye!==ze&&!ie&&(i.depthMask(ze),ye=ze)},setFunc:function(ze){if(Ie&&(ze=Iv[ze]),_e!==ze){switch(ze){case dl:i.depthFunc(i.NEVER);break;case pl:i.depthFunc(i.ALWAYS);break;case ml:i.depthFunc(i.LESS);break;case Dr:i.depthFunc(i.LEQUAL);break;case gl:i.depthFunc(i.EQUAL);break;case vl:i.depthFunc(i.GEQUAL);break;case xl:i.depthFunc(i.GREATER);break;case yl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=ze}},setLocked:function(ze){ie=ze},setClear:function(ze){ke!==ze&&(Ie&&(ze=1-ze),i.clearDepth(ze),ke=ze)},reset:function(){ie=!1,ye=null,_e=null,ke=null,Ie=!1}}}function r(){let ie=!1,Ie=null,ye=null,_e=null,ke=null,ze=null,nt=null,dt=null,it=null;return{setTest:function(we){ie||(we?B(i.STENCIL_TEST):z(i.STENCIL_TEST))},setMask:function(we){Ie!==we&&!ie&&(i.stencilMask(we),Ie=we)},setFunc:function(we,Ae,Ze){(ye!==we||_e!==Ae||ke!==Ze)&&(i.stencilFunc(we,Ae,Ze),ye=we,_e=Ae,ke=Ze)},setOp:function(we,Ae,Ze){(ze!==we||nt!==Ae||dt!==Ze)&&(i.stencilOp(we,Ae,Ze),ze=we,nt=Ae,dt=Ze)},setLocked:function(we){ie=we},setClear:function(we){it!==we&&(i.clearStencil(we),it=we)},reset:function(){ie=!1,Ie=null,ye=null,_e=null,ke=null,ze=null,nt=null,dt=null,it=null}}}let s=new t,o=new n,a=new r,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,p=[],g=null,v=!1,d=null,m=null,_=null,M=null,x=null,D=null,S=null,w=new rt(0,0,0),R=0,T=!1,E=null,L=null,F=null,N=null,G=null,ne=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,V=0,C=i.getParameter(i.VERSION);C.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(C)[1]),P=V>=1):C.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(C)[1]),P=V>=2);let y=null,$={},W=i.getParameter(i.SCISSOR_BOX),q=i.getParameter(i.VIEWPORT),Q=new yt().fromArray(W),j=new yt().fromArray(q);function k(ie,Ie,ye,_e){let ke=new Uint8Array(4),ze=i.createTexture();i.bindTexture(ie,ze),i.texParameteri(ie,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(ie,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let nt=0;nt<ye;nt++)ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?i.texImage3D(Ie,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,ke):i.texImage2D(Ie+nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ke);return ze}let J={};J[i.TEXTURE_2D]=k(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=k(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=k(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=k(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),B(i.DEPTH_TEST),o.setFunc(Dr),oe(!1),de(Rh),B(i.CULL_FACE),U(Pi);function B(ie){u[ie]!==!0&&(i.enable(ie),u[ie]=!0)}function z(ie){u[ie]!==!1&&(i.disable(ie),u[ie]=!1)}function X(ie,Ie){return h[ie]!==Ie?(i.bindFramebuffer(ie,Ie),h[ie]=Ie,ie===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Ie),ie===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Ie),!0):!1}function re(ie,Ie){let ye=p,_e=!1;if(ie){ye=f.get(Ie),ye===void 0&&(ye=[],f.set(Ie,ye));let ke=ie.textures;if(ye.length!==ke.length||ye[0]!==i.COLOR_ATTACHMENT0){for(let ze=0,nt=ke.length;ze<nt;ze++)ye[ze]=i.COLOR_ATTACHMENT0+ze;ye.length=ke.length,_e=!0}}else ye[0]!==i.BACK&&(ye[0]=i.BACK,_e=!0);_e&&i.drawBuffers(ye)}function xe(ie){return g!==ie?(i.useProgram(ie),g=ie,!0):!1}let H={[di]:i.FUNC_ADD,[Yd]:i.FUNC_SUBTRACT,[Kd]:i.FUNC_REVERSE_SUBTRACT};H[Zd]=i.MIN,H[$d]=i.MAX;let ae={[Uc]:i.ZERO,[lo]:i.ONE,[Jd]:i.SRC_COLOR,[fl]:i.SRC_ALPHA,[ip]:i.SRC_ALPHA_SATURATE,[tp]:i.DST_COLOR,[Qd]:i.DST_ALPHA,[jd]:i.ONE_MINUS_SRC_COLOR,[xs]:i.ONE_MINUS_SRC_ALPHA,[np]:i.ONE_MINUS_DST_COLOR,[ep]:i.ONE_MINUS_DST_ALPHA,[rp]:i.CONSTANT_COLOR,[sp]:i.ONE_MINUS_CONSTANT_COLOR,[ap]:i.CONSTANT_ALPHA,[op]:i.ONE_MINUS_CONSTANT_ALPHA};function U(ie,Ie,ye,_e,ke,ze,nt,dt,it,we){if(ie===Pi){v===!0&&(z(i.BLEND),v=!1);return}if(v===!1&&(B(i.BLEND),v=!0),ie!==Lc){if(ie!==d||we!==T){if((m!==di||x!==di)&&(i.blendEquation(i.FUNC_ADD),m=di,x=di),we)switch(ie){case Tr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pr:i.blendFunc(i.ONE,i.ONE);break;case Ih:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ph:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",ie);break}else switch(ie){case Tr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ih:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ph:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",ie);break}_=null,M=null,D=null,S=null,w.set(0,0,0),R=0,d=ie,T=we}return}ke=ke||Ie,ze=ze||ye,nt=nt||_e,(Ie!==m||ke!==x)&&(i.blendEquationSeparate(H[Ie],H[ke]),m=Ie,x=ke),(ye!==_||_e!==M||ze!==D||nt!==S)&&(i.blendFuncSeparate(ae[ye],ae[_e],ae[ze],ae[nt]),_=ye,M=_e,D=ze,S=nt),(dt.equals(w)===!1||it!==R)&&(i.blendColor(dt.r,dt.g,dt.b,it),w.copy(dt),R=it),d=ie,T=!1}function ge(ie,Ie){ie.side===Wt?z(i.CULL_FACE):B(i.CULL_FACE);let ye=ie.side===nn;Ie&&(ye=!ye),oe(ye),ie.blending===Tr&&ie.transparent===!1?U(Pi):U(ie.blending,ie.blendEquation,ie.blendSrc,ie.blendDst,ie.blendEquationAlpha,ie.blendSrcAlpha,ie.blendDstAlpha,ie.blendColor,ie.blendAlpha,ie.premultipliedAlpha),o.setFunc(ie.depthFunc),o.setTest(ie.depthTest),o.setMask(ie.depthWrite),s.setMask(ie.colorWrite);let _e=ie.stencilWrite;a.setTest(_e),_e&&(a.setMask(ie.stencilWriteMask),a.setFunc(ie.stencilFunc,ie.stencilRef,ie.stencilFuncMask),a.setOp(ie.stencilFail,ie.stencilZFail,ie.stencilZPass)),Me(ie.polygonOffset,ie.polygonOffsetFactor,ie.polygonOffsetUnits),ie.alphaToCoverage===!0?B(i.SAMPLE_ALPHA_TO_COVERAGE):z(i.SAMPLE_ALPHA_TO_COVERAGE)}function oe(ie){E!==ie&&(ie?i.frontFace(i.CW):i.frontFace(i.CCW),E=ie)}function de(ie){ie!==qd?(B(i.CULL_FACE),ie!==L&&(ie===Rh?i.cullFace(i.BACK):ie===Xd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):z(i.CULL_FACE),L=ie}function ce(ie){ie!==F&&(P&&i.lineWidth(ie),F=ie)}function Me(ie,Ie,ye){ie?(B(i.POLYGON_OFFSET_FILL),(N!==Ie||G!==ye)&&(i.polygonOffset(Ie,ye),N=Ie,G=ye)):z(i.POLYGON_OFFSET_FILL)}function ue(ie){ie?B(i.SCISSOR_TEST):z(i.SCISSOR_TEST)}function I(ie){ie===void 0&&(ie=i.TEXTURE0+ne-1),y!==ie&&(i.activeTexture(ie),y=ie)}function A(ie,Ie,ye){ye===void 0&&(y===null?ye=i.TEXTURE0+ne-1:ye=y);let _e=$[ye];_e===void 0&&(_e={type:void 0,texture:void 0},$[ye]=_e),(_e.type!==ie||_e.texture!==Ie)&&(y!==ye&&(i.activeTexture(ye),y=ye),i.bindTexture(ie,Ie||J[ie]),_e.type=ie,_e.texture=Ie)}function Y(){let ie=$[y];ie!==void 0&&ie.type!==void 0&&(i.bindTexture(ie.type,null),ie.type=void 0,ie.texture=void 0)}function K(){try{i.compressedTexImage2D.apply(i,arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function fe(){try{i.compressedTexImage3D.apply(i,arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function he(){try{i.texSubImage2D.apply(i,arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function Re(){try{i.texSubImage3D.apply(i,arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function Se(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function Ee(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function qe(){try{i.texStorage2D.apply(i,arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function Te(){try{i.texStorage3D.apply(i,arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function Ue(){try{i.texImage2D.apply(i,arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function Be(){try{i.texImage3D.apply(i,arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function Xe(ie){Q.equals(ie)===!1&&(i.scissor(ie.x,ie.y,ie.z,ie.w),Q.copy(ie))}function Fe(ie){j.equals(ie)===!1&&(i.viewport(ie.x,ie.y,ie.z,ie.w),j.copy(ie))}function et(ie,Ie){let ye=l.get(Ie);ye===void 0&&(ye=new WeakMap,l.set(Ie,ye));let _e=ye.get(ie);_e===void 0&&(_e=i.getUniformBlockIndex(Ie,ie.name),ye.set(ie,_e))}function Je(ie,Ie){let _e=l.get(Ie).get(ie);c.get(Ie)!==_e&&(i.uniformBlockBinding(Ie,_e,ie.__bindingPointIndex),c.set(Ie,_e))}function st(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},y=null,$={},h={},f=new WeakMap,p=[],g=null,v=!1,d=null,m=null,_=null,M=null,x=null,D=null,S=null,w=new rt(0,0,0),R=0,T=!1,E=null,L=null,F=null,N=null,G=null,Q.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:B,disable:z,bindFramebuffer:X,drawBuffers:re,useProgram:xe,setBlending:U,setMaterial:ge,setFlipSided:oe,setCullFace:de,setLineWidth:ce,setPolygonOffset:Me,setScissorTest:ue,activeTexture:I,bindTexture:A,unbindTexture:Y,compressedTexImage2D:K,compressedTexImage3D:fe,texImage2D:Ue,texImage3D:Be,updateUBOMapping:et,uniformBlockBinding:Je,texStorage2D:qe,texStorage3D:Te,texSubImage2D:he,texSubImage3D:Re,compressedTexSubImage2D:Se,compressedTexSubImage3D:Ee,scissor:Xe,viewport:Fe,reset:st}}function Eu(i,e,t,n){let r=Dv(n);switch(t){case Yu:return i*e;case Zu:return i*e;case $u:return i*e*2;case Oc:return i*e/r.components*r.byteLength;case Bc:return i*e/r.components*r.byteLength;case qr:return i*e*2/r.components*r.byteLength;case Vc:return i*e*2/r.components*r.byteLength;case Ku:return i*e*3/r.components*r.byteLength;case Sn:return i*e*4/r.components*r.byteLength;case Hc:return i*e*4/r.components*r.byteLength;case Ia:case Pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Da:case La:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wl:case Tl:return Math.max(i,16)*Math.max(e,8)/4;case bl:case Sl:return Math.max(i,8)*Math.max(e,8)/2;case Al:case El:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Il:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Pl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case zl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case kl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Vl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Hl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ua:case Gl:case Wl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ju:case ql:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Xl:case Yl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Dv(i){switch(i){case gi:case Wu:return{byteLength:1,components:1};case _s:case qu:case Fs:return{byteLength:2,components:1};case Fc:case kc:return{byteLength:2,components:4};case vi:case zc:case $n:return{byteLength:4,components:1};case Xu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Lv(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new De,u=new WeakMap,h,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,A){return p?new OffscreenCanvas(I,A):bs("canvas")}function v(I,A,Y){let K=1,fe=ue(I);if((fe.width>Y||fe.height>Y)&&(K=Y/Math.max(fe.width,fe.height)),K<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let he=Math.floor(K*fe.width),Re=Math.floor(K*fe.height);h===void 0&&(h=g(he,Re));let Se=A?g(he,Re):h;return Se.width=he,Se.height=Re,Se.getContext("2d").drawImage(I,0,0,he,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+he+"x"+Re+")."),Se}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),I;return I}function d(I){return I.generateMipmaps}function m(I){i.generateMipmap(I)}function _(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(I,A,Y,K,fe=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let he=A;if(A===i.RED&&(Y===i.FLOAT&&(he=i.R32F),Y===i.HALF_FLOAT&&(he=i.R16F),Y===i.UNSIGNED_BYTE&&(he=i.R8)),A===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(he=i.R8UI),Y===i.UNSIGNED_SHORT&&(he=i.R16UI),Y===i.UNSIGNED_INT&&(he=i.R32UI),Y===i.BYTE&&(he=i.R8I),Y===i.SHORT&&(he=i.R16I),Y===i.INT&&(he=i.R32I)),A===i.RG&&(Y===i.FLOAT&&(he=i.RG32F),Y===i.HALF_FLOAT&&(he=i.RG16F),Y===i.UNSIGNED_BYTE&&(he=i.RG8)),A===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(he=i.RG8UI),Y===i.UNSIGNED_SHORT&&(he=i.RG16UI),Y===i.UNSIGNED_INT&&(he=i.RG32UI),Y===i.BYTE&&(he=i.RG8I),Y===i.SHORT&&(he=i.RG16I),Y===i.INT&&(he=i.RG32I)),A===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(he=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(he=i.RGB16UI),Y===i.UNSIGNED_INT&&(he=i.RGB32UI),Y===i.BYTE&&(he=i.RGB8I),Y===i.SHORT&&(he=i.RGB16I),Y===i.INT&&(he=i.RGB32I)),A===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(he=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(he=i.RGBA16UI),Y===i.UNSIGNED_INT&&(he=i.RGBA32UI),Y===i.BYTE&&(he=i.RGBA8I),Y===i.SHORT&&(he=i.RGBA16I),Y===i.INT&&(he=i.RGBA32I)),A===i.RGB&&Y===i.UNSIGNED_INT_5_9_9_9_REV&&(he=i.RGB9_E5),A===i.RGBA){let Re=fe?ho:Ct.getTransfer(K);Y===i.FLOAT&&(he=i.RGBA32F),Y===i.HALF_FLOAT&&(he=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(he=Re===Lt?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(he=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(he=i.RGB5_A1)}return(he===i.R16F||he===i.R32F||he===i.RG16F||he===i.RG32F||he===i.RGBA16F||he===i.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function x(I,A){let Y;return I?A===null||A===vi||A===Nr?Y=i.DEPTH24_STENCIL8:A===$n?Y=i.DEPTH32F_STENCIL8:A===_s&&(Y=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===vi||A===Nr?Y=i.DEPTH_COMPONENT24:A===$n?Y=i.DEPTH_COMPONENT32F:A===_s&&(Y=i.DEPTH_COMPONENT16),Y}function D(I,A){return d(I)===!0||I.isFramebufferTexture&&I.minFilter!==_n&&I.minFilter!==Yt?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function S(I){let A=I.target;A.removeEventListener("dispose",S),R(A),A.isVideoTexture&&u.delete(A)}function w(I){let A=I.target;A.removeEventListener("dispose",w),E(A)}function R(I){let A=n.get(I);if(A.__webglInit===void 0)return;let Y=I.source,K=f.get(Y);if(K){let fe=K[A.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&T(I),Object.keys(K).length===0&&f.delete(Y)}n.remove(I)}function T(I){let A=n.get(I);i.deleteTexture(A.__webglTexture);let Y=I.source,K=f.get(Y);delete K[A.__cacheKey],o.memory.textures--}function E(I){let A=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(A.__webglFramebuffer[K]))for(let fe=0;fe<A.__webglFramebuffer[K].length;fe++)i.deleteFramebuffer(A.__webglFramebuffer[K][fe]);else i.deleteFramebuffer(A.__webglFramebuffer[K]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[K])}else{if(Array.isArray(A.__webglFramebuffer))for(let K=0;K<A.__webglFramebuffer.length;K++)i.deleteFramebuffer(A.__webglFramebuffer[K]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let K=0;K<A.__webglColorRenderbuffer.length;K++)A.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[K]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let Y=I.textures;for(let K=0,fe=Y.length;K<fe;K++){let he=n.get(Y[K]);he.__webglTexture&&(i.deleteTexture(he.__webglTexture),o.memory.textures--),n.remove(Y[K])}n.remove(I)}let L=0;function F(){L=0}function N(){let I=L;return I>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+r.maxTextures),L+=1,I}function G(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function ne(I,A){let Y=n.get(I);if(I.isVideoTexture&&ce(I),I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){let K=I.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(Y,I,A);return}}t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+A)}function P(I,A){let Y=n.get(I);if(I.version>0&&Y.__version!==I.version){j(Y,I,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+A)}function V(I,A){let Y=n.get(I);if(I.version>0&&Y.__version!==I.version){j(Y,I,A);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+A)}function C(I,A){let Y=n.get(I);if(I.version>0&&Y.__version!==I.version){k(Y,I,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+A)}let y={[Kt]:i.REPEAT,[er]:i.CLAMP_TO_EDGE,[Ml]:i.MIRRORED_REPEAT},$={[_n]:i.NEAREST,[vp]:i.NEAREST_MIPMAP_NEAREST,[na]:i.NEAREST_MIPMAP_LINEAR,[Yt]:i.LINEAR,[Lo]:i.LINEAR_MIPMAP_NEAREST,[Bn]:i.LINEAR_MIPMAP_LINEAR},W={[Mp]:i.NEVER,[Ep]:i.ALWAYS,[bp]:i.LESS,[uo]:i.LEQUAL,[wp]:i.EQUAL,[Ap]:i.GEQUAL,[Sp]:i.GREATER,[Tp]:i.NOTEQUAL};function q(I,A){if(A.type===$n&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Yt||A.magFilter===Lo||A.magFilter===na||A.magFilter===Bn||A.minFilter===Yt||A.minFilter===Lo||A.minFilter===na||A.minFilter===Bn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,y[A.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,y[A.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,y[A.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,$[A.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,$[A.minFilter]),A.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,W[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===_n||A.minFilter!==na&&A.minFilter!==Bn||A.type===$n&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Q(I,A){let Y=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",S));let K=A.source,fe=f.get(K);fe===void 0&&(fe={},f.set(K,fe));let he=G(A);if(he!==I.__cacheKey){fe[he]===void 0&&(fe[he]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),fe[he].usedTimes++;let Re=fe[I.__cacheKey];Re!==void 0&&(fe[I.__cacheKey].usedTimes--,Re.usedTimes===0&&T(A)),I.__cacheKey=he,I.__webglTexture=fe[he].texture}return Y}function j(I,A,Y){let K=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(K=i.TEXTURE_3D);let fe=Q(I,A),he=A.source;t.bindTexture(K,I.__webglTexture,i.TEXTURE0+Y);let Re=n.get(he);if(he.version!==Re.__version||fe===!0){t.activeTexture(i.TEXTURE0+Y);let Se=Ct.getPrimaries(Ct.workingColorSpace),Ee=A.colorSpace===Zn?null:Ct.getPrimaries(A.colorSpace),qe=A.colorSpace===Zn||Se===Ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);let Te=v(A.image,!1,r.maxTextureSize);Te=Me(A,Te);let Ue=s.convert(A.format,A.colorSpace),Be=s.convert(A.type),Xe=M(A.internalFormat,Ue,Be,A.colorSpace,A.isVideoTexture);q(K,A);let Fe,et=A.mipmaps,Je=A.isVideoTexture!==!0,st=Re.__version===void 0||fe===!0,ie=he.dataReady,Ie=D(A,Te);if(A.isDepthTexture)Xe=x(A.format===zr,A.type),st&&(Je?t.texStorage2D(i.TEXTURE_2D,1,Xe,Te.width,Te.height):t.texImage2D(i.TEXTURE_2D,0,Xe,Te.width,Te.height,0,Ue,Be,null));else if(A.isDataTexture)if(et.length>0){Je&&st&&t.texStorage2D(i.TEXTURE_2D,Ie,Xe,et[0].width,et[0].height);for(let ye=0,_e=et.length;ye<_e;ye++)Fe=et[ye],Je?ie&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,Fe.width,Fe.height,Ue,Be,Fe.data):t.texImage2D(i.TEXTURE_2D,ye,Xe,Fe.width,Fe.height,0,Ue,Be,Fe.data);A.generateMipmaps=!1}else Je?(st&&t.texStorage2D(i.TEXTURE_2D,Ie,Xe,Te.width,Te.height),ie&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te.width,Te.height,Ue,Be,Te.data)):t.texImage2D(i.TEXTURE_2D,0,Xe,Te.width,Te.height,0,Ue,Be,Te.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Je&&st&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,Xe,et[0].width,et[0].height,Te.depth);for(let ye=0,_e=et.length;ye<_e;ye++)if(Fe=et[ye],A.format!==Sn)if(Ue!==null)if(Je){if(ie)if(A.layerUpdates.size>0){let ke=Eu(Fe.width,Fe.height,A.format,A.type);for(let ze of A.layerUpdates){let nt=Fe.data.subarray(ze*ke/Fe.data.BYTES_PER_ELEMENT,(ze+1)*ke/Fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,ze,Fe.width,Fe.height,1,Ue,nt)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,Fe.width,Fe.height,Te.depth,Ue,Fe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ye,Xe,Fe.width,Fe.height,Te.depth,0,Fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Je?ie&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,Fe.width,Fe.height,Te.depth,Ue,Be,Fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ye,Xe,Fe.width,Fe.height,Te.depth,0,Ue,Be,Fe.data)}else{Je&&st&&t.texStorage2D(i.TEXTURE_2D,Ie,Xe,et[0].width,et[0].height);for(let ye=0,_e=et.length;ye<_e;ye++)Fe=et[ye],A.format!==Sn?Ue!==null?Je?ie&&t.compressedTexSubImage2D(i.TEXTURE_2D,ye,0,0,Fe.width,Fe.height,Ue,Fe.data):t.compressedTexImage2D(i.TEXTURE_2D,ye,Xe,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Je?ie&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,Fe.width,Fe.height,Ue,Be,Fe.data):t.texImage2D(i.TEXTURE_2D,ye,Xe,Fe.width,Fe.height,0,Ue,Be,Fe.data)}else if(A.isDataArrayTexture)if(Je){if(st&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,Xe,Te.width,Te.height,Te.depth),ie)if(A.layerUpdates.size>0){let ye=Eu(Te.width,Te.height,A.format,A.type);for(let _e of A.layerUpdates){let ke=Te.data.subarray(_e*ye/Te.data.BYTES_PER_ELEMENT,(_e+1)*ye/Te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,_e,Te.width,Te.height,1,Ue,Be,ke)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Te.width,Te.height,Te.depth,Ue,Be,Te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Xe,Te.width,Te.height,Te.depth,0,Ue,Be,Te.data);else if(A.isData3DTexture)Je?(st&&t.texStorage3D(i.TEXTURE_3D,Ie,Xe,Te.width,Te.height,Te.depth),ie&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Te.width,Te.height,Te.depth,Ue,Be,Te.data)):t.texImage3D(i.TEXTURE_3D,0,Xe,Te.width,Te.height,Te.depth,0,Ue,Be,Te.data);else if(A.isFramebufferTexture){if(st)if(Je)t.texStorage2D(i.TEXTURE_2D,Ie,Xe,Te.width,Te.height);else{let ye=Te.width,_e=Te.height;for(let ke=0;ke<Ie;ke++)t.texImage2D(i.TEXTURE_2D,ke,Xe,ye,_e,0,Ue,Be,null),ye>>=1,_e>>=1}}else if(et.length>0){if(Je&&st){let ye=ue(et[0]);t.texStorage2D(i.TEXTURE_2D,Ie,Xe,ye.width,ye.height)}for(let ye=0,_e=et.length;ye<_e;ye++)Fe=et[ye],Je?ie&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,Ue,Be,Fe):t.texImage2D(i.TEXTURE_2D,ye,Xe,Ue,Be,Fe);A.generateMipmaps=!1}else if(Je){if(st){let ye=ue(Te);t.texStorage2D(i.TEXTURE_2D,Ie,Xe,ye.width,ye.height)}ie&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ue,Be,Te)}else t.texImage2D(i.TEXTURE_2D,0,Xe,Ue,Be,Te);d(A)&&m(K),Re.__version=he.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function k(I,A,Y){if(A.image.length!==6)return;let K=Q(I,A),fe=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+Y);let he=n.get(fe);if(fe.version!==he.__version||K===!0){t.activeTexture(i.TEXTURE0+Y);let Re=Ct.getPrimaries(Ct.workingColorSpace),Se=A.colorSpace===Zn?null:Ct.getPrimaries(A.colorSpace),Ee=A.colorSpace===Zn||Re===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let qe=A.isCompressedTexture||A.image[0].isCompressedTexture,Te=A.image[0]&&A.image[0].isDataTexture,Ue=[];for(let _e=0;_e<6;_e++)!qe&&!Te?Ue[_e]=v(A.image[_e],!0,r.maxCubemapSize):Ue[_e]=Te?A.image[_e].image:A.image[_e],Ue[_e]=Me(A,Ue[_e]);let Be=Ue[0],Xe=s.convert(A.format,A.colorSpace),Fe=s.convert(A.type),et=M(A.internalFormat,Xe,Fe,A.colorSpace),Je=A.isVideoTexture!==!0,st=he.__version===void 0||K===!0,ie=fe.dataReady,Ie=D(A,Be);q(i.TEXTURE_CUBE_MAP,A);let ye;if(qe){Je&&st&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,et,Be.width,Be.height);for(let _e=0;_e<6;_e++){ye=Ue[_e].mipmaps;for(let ke=0;ke<ye.length;ke++){let ze=ye[ke];A.format!==Sn?Xe!==null?Je?ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ke,0,0,ze.width,ze.height,Xe,ze.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ke,et,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Je?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ke,0,0,ze.width,ze.height,Xe,Fe,ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ke,et,ze.width,ze.height,0,Xe,Fe,ze.data)}}}else{if(ye=A.mipmaps,Je&&st){ye.length>0&&Ie++;let _e=ue(Ue[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,et,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(Te){Je?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Ue[_e].width,Ue[_e].height,Xe,Fe,Ue[_e].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,et,Ue[_e].width,Ue[_e].height,0,Xe,Fe,Ue[_e].data);for(let ke=0;ke<ye.length;ke++){let nt=ye[ke].image[_e].image;Je?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ke+1,0,0,nt.width,nt.height,Xe,Fe,nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ke+1,et,nt.width,nt.height,0,Xe,Fe,nt.data)}}else{Je?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Xe,Fe,Ue[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,et,Xe,Fe,Ue[_e]);for(let ke=0;ke<ye.length;ke++){let ze=ye[ke];Je?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ke+1,0,0,Xe,Fe,ze.image[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ke+1,et,Xe,Fe,ze.image[_e])}}}d(A)&&m(i.TEXTURE_CUBE_MAP),he.__version=fe.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function J(I,A,Y,K,fe,he){let Re=s.convert(Y.format,Y.colorSpace),Se=s.convert(Y.type),Ee=M(Y.internalFormat,Re,Se,Y.colorSpace),qe=n.get(A),Te=n.get(Y);if(Te.__renderTarget=A,!qe.__hasExternalTextures){let Ue=Math.max(1,A.width>>he),Be=Math.max(1,A.height>>he);fe===i.TEXTURE_3D||fe===i.TEXTURE_2D_ARRAY?t.texImage3D(fe,he,Ee,Ue,Be,A.depth,0,Re,Se,null):t.texImage2D(fe,he,Ee,Ue,Be,0,Re,Se,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),de(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,fe,Te.__webglTexture,0,oe(A)):(fe===i.TEXTURE_2D||fe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,fe,Te.__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function B(I,A,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,I),A.depthBuffer){let K=A.depthTexture,fe=K&&K.isDepthTexture?K.type:null,he=x(A.stencilBuffer,fe),Re=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=oe(A);de(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se,he,A.width,A.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se,he,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,he,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,I)}else{let K=A.textures;for(let fe=0;fe<K.length;fe++){let he=K[fe],Re=s.convert(he.format,he.colorSpace),Se=s.convert(he.type),Ee=M(he.internalFormat,Re,Se,he.colorSpace),qe=oe(A);Y&&de(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,qe,Ee,A.width,A.height):de(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qe,Ee,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function z(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(A.depthTexture);K.__renderTarget=A,(!K.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),ne(A.depthTexture,0);let fe=K.__webglTexture,he=oe(A);if(A.depthTexture.format===Ar)de(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,fe,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,fe,0);else if(A.depthTexture.format===zr)de(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,fe,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,fe,0);else throw new Error("Unknown depthTexture format")}function X(I){let A=n.get(I),Y=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let K=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),K){let fe=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,K.removeEventListener("dispose",fe)};K.addEventListener("dispose",fe),A.__depthDisposeCallback=fe}A.__boundDepthTexture=K}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");z(A.__webglFramebuffer,I)}else if(Y){A.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[K]),A.__webglDepthbuffer[K]===void 0)A.__webglDepthbuffer[K]=i.createRenderbuffer(),B(A.__webglDepthbuffer[K],I,!1);else{let fe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=A.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,he)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),B(A.__webglDepthbuffer,I,!1);else{let K=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,fe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function re(I,A,Y){let K=n.get(I);A!==void 0&&J(K.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&X(I)}function xe(I){let A=I.texture,Y=n.get(I),K=n.get(A);I.addEventListener("dispose",w);let fe=I.textures,he=I.isWebGLCubeRenderTarget===!0,Re=fe.length>1;if(Re||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=A.version,o.memory.textures++),he){Y.__webglFramebuffer=[];for(let Se=0;Se<6;Se++)if(A.mipmaps&&A.mipmaps.length>0){Y.__webglFramebuffer[Se]=[];for(let Ee=0;Ee<A.mipmaps.length;Ee++)Y.__webglFramebuffer[Se][Ee]=i.createFramebuffer()}else Y.__webglFramebuffer[Se]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Se=0;Se<A.mipmaps.length;Se++)Y.__webglFramebuffer[Se]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Re)for(let Se=0,Ee=fe.length;Se<Ee;Se++){let qe=n.get(fe[Se]);qe.__webglTexture===void 0&&(qe.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&de(I)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Se=0;Se<fe.length;Se++){let Ee=fe[Se];Y.__webglColorRenderbuffer[Se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[Se]);let qe=s.convert(Ee.format,Ee.colorSpace),Te=s.convert(Ee.type),Ue=M(Ee.internalFormat,qe,Te,Ee.colorSpace,I.isXRRenderTarget===!0),Be=oe(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Be,Ue,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,Y.__webglColorRenderbuffer[Se])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),B(Y.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),q(i.TEXTURE_CUBE_MAP,A);for(let Se=0;Se<6;Se++)if(A.mipmaps&&A.mipmaps.length>0)for(let Ee=0;Ee<A.mipmaps.length;Ee++)J(Y.__webglFramebuffer[Se][Ee],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ee);else J(Y.__webglFramebuffer[Se],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0);d(A)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let Se=0,Ee=fe.length;Se<Ee;Se++){let qe=fe[Se],Te=n.get(qe);t.bindTexture(i.TEXTURE_2D,Te.__webglTexture),q(i.TEXTURE_2D,qe),J(Y.__webglFramebuffer,I,qe,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,0),d(qe)&&m(i.TEXTURE_2D)}t.unbindTexture()}else{let Se=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Se=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Se,K.__webglTexture),q(Se,A),A.mipmaps&&A.mipmaps.length>0)for(let Ee=0;Ee<A.mipmaps.length;Ee++)J(Y.__webglFramebuffer[Ee],I,A,i.COLOR_ATTACHMENT0,Se,Ee);else J(Y.__webglFramebuffer,I,A,i.COLOR_ATTACHMENT0,Se,0);d(A)&&m(Se),t.unbindTexture()}I.depthBuffer&&X(I)}function H(I){let A=I.textures;for(let Y=0,K=A.length;Y<K;Y++){let fe=A[Y];if(d(fe)){let he=_(I),Re=n.get(fe).__webglTexture;t.bindTexture(he,Re),m(he),t.unbindTexture()}}}let ae=[],U=[];function ge(I){if(I.samples>0){if(de(I)===!1){let A=I.textures,Y=I.width,K=I.height,fe=i.COLOR_BUFFER_BIT,he=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(I),Se=A.length>1;if(Se)for(let Ee=0;Ee<A.length;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Ee=0;Ee<A.length;Ee++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(fe|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(fe|=i.STENCIL_BUFFER_BIT)),Se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[Ee]);let qe=n.get(A[Ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qe,0)}i.blitFramebuffer(0,0,Y,K,0,0,Y,K,fe,i.NEAREST),c===!0&&(ae.length=0,U.length=0,ae.push(i.COLOR_ATTACHMENT0+Ee),I.depthBuffer&&I.resolveDepthBuffer===!1&&(ae.push(he),U.push(he),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ae))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Se)for(let Ee=0;Ee<A.length;Ee++){t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,Re.__webglColorRenderbuffer[Ee]);let qe=n.get(A[Ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,qe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let A=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function oe(I){return Math.min(r.maxSamples,I.samples)}function de(I){let A=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ce(I){let A=o.render.frame;u.get(I)!==A&&(u.set(I,A),I.update())}function Me(I,A){let Y=I.colorSpace,K=I.format,fe=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Y!==Xr&&Y!==Zn&&(Ct.getTransfer(Y)===Lt?(K!==Sn||fe!==gi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),A}function ue(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=F,this.setTexture2D=ne,this.setTexture2DArray=P,this.setTexture3D=V,this.setTextureCube=C,this.rebindTextures=re,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=X,this.setupFrameBufferTexture=J,this.useMultisampledRTT=de}function Uv(i,e){function t(n,r=Zn){let s,o=Ct.getTransfer(r);if(n===gi)return i.UNSIGNED_BYTE;if(n===Fc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===kc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wu)return i.BYTE;if(n===qu)return i.SHORT;if(n===_s)return i.UNSIGNED_SHORT;if(n===zc)return i.INT;if(n===vi)return i.UNSIGNED_INT;if(n===$n)return i.FLOAT;if(n===Fs)return i.HALF_FLOAT;if(n===Yu)return i.ALPHA;if(n===Ku)return i.RGB;if(n===Sn)return i.RGBA;if(n===Zu)return i.LUMINANCE;if(n===$u)return i.LUMINANCE_ALPHA;if(n===Ar)return i.DEPTH_COMPONENT;if(n===zr)return i.DEPTH_STENCIL;if(n===Oc)return i.RED;if(n===Bc)return i.RED_INTEGER;if(n===qr)return i.RG;if(n===Vc)return i.RG_INTEGER;if(n===Hc)return i.RGBA_INTEGER;if(n===Ia||n===Pa||n===Da||n===La)if(o===Lt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ia)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Da)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===La)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ia)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Da)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===La)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bl||n===wl||n===Sl||n===Tl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===bl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Tl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Al||n===El||n===Cl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Al||n===El)return o===Lt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Cl)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Rl||n===Il||n===Pl||n===Dl||n===Ll||n===Ul||n===Nl||n===zl||n===Fl||n===kl||n===Ol||n===Bl||n===Vl||n===Hl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Rl)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Il)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pl)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Dl)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ll)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ul)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nl)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zl)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fl)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kl)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ol)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bl)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vl)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hl)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ua||n===Gl||n===Wl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Ua)return o===Lt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Gl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ju||n===ql||n===Xl||n===Yl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ua)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ql)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Nr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ac=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Vt=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Nv={type:"move"},ms=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let d=t.getJointPose(v,n),m=this._getHandJoint(l,v);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Nv)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Vt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},zv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fv=`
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

}`,oc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new Ht,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new xt({vertexShader:zv,fragmentShader:Fv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new at(new ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lc=class extends Ui{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,p=null,g=null,v=new oc,d=t.getContextAttributes(),m=null,_=null,M=[],x=[],D=new De,S=null,w=new Ot;w.viewport=new yt;let R=new Ot;R.viewport=new yt;let T=[w,R],E=new ac,L=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let k=M[j];return k===void 0&&(k=new ms,M[j]=k),k.getTargetRaySpace()},this.getControllerGrip=function(j){let k=M[j];return k===void 0&&(k=new ms,M[j]=k),k.getGripSpace()},this.getHand=function(j){let k=M[j];return k===void 0&&(k=new ms,M[j]=k),k.getHandSpace()};function N(j){let k=x.indexOf(j.inputSource);if(k===-1)return;let J=M[k];J!==void 0&&(J.update(j.inputSource,j.frame,l||o),J.dispatchEvent({type:j.type,data:j.inputSource}))}function G(){r.removeEventListener("select",N),r.removeEventListener("selectstart",N),r.removeEventListener("selectend",N),r.removeEventListener("squeeze",N),r.removeEventListener("squeezestart",N),r.removeEventListener("squeezeend",N),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",ne);for(let j=0;j<M.length;j++){let k=x[j];k!==null&&(x[j]=null,M[j].disconnect(k))}L=null,F=null,v.reset(),e.setRenderTarget(m),p=null,f=null,h=null,r=null,_=null,Q.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",N),r.addEventListener("selectstart",N),r.addEventListener("selectend",N),r.addEventListener("squeeze",N),r.addEventListener("squeezestart",N),r.addEventListener("squeezeend",N),r.addEventListener("end",G),r.addEventListener("inputsourceschange",ne),d.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(D),r.renderState.layers===void 0){let k={antialias:d.antialias,alpha:!0,depth:d.depth,stencil:d.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,k),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Jt(p.framebufferWidth,p.framebufferHeight,{format:Sn,type:gi,colorSpace:e.outputColorSpace,stencilBuffer:d.stencil})}else{let k=null,J=null,B=null;d.depth&&(B=d.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,k=d.stencil?zr:Ar,J=d.stencil?Nr:vi);let z={colorFormat:t.RGBA8,depthFormat:B,scaleFactor:s};h=new XRWebGLBinding(r,t),f=h.createProjectionLayer(z),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Jt(f.textureWidth,f.textureHeight,{format:Sn,type:gi,depthTexture:new jn(f.textureWidth,f.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,k),stencilBuffer:d.stencil,colorSpace:e.outputColorSpace,samples:d.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),Q.setContext(r),Q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function ne(j){for(let k=0;k<j.removed.length;k++){let J=j.removed[k],B=x.indexOf(J);B>=0&&(x[B]=null,M[B].disconnect(J))}for(let k=0;k<j.added.length;k++){let J=j.added[k],B=x.indexOf(J);if(B===-1){for(let X=0;X<M.length;X++)if(X>=x.length){x.push(J),B=X;break}else if(x[X]===null){x[X]=J,B=X;break}if(B===-1)break}let z=M[B];z&&z.connect(J)}}let P=new Z,V=new Z;function C(j,k,J){P.setFromMatrixPosition(k.matrixWorld),V.setFromMatrixPosition(J.matrixWorld);let B=P.distanceTo(V),z=k.projectionMatrix.elements,X=J.projectionMatrix.elements,re=z[14]/(z[10]-1),xe=z[14]/(z[10]+1),H=(z[9]+1)/z[5],ae=(z[9]-1)/z[5],U=(z[8]-1)/z[0],ge=(X[8]+1)/X[0],oe=re*U,de=re*ge,ce=B/(-U+ge),Me=ce*-U;if(k.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Me),j.translateZ(ce),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),z[10]===-1)j.projectionMatrix.copy(k.projectionMatrix),j.projectionMatrixInverse.copy(k.projectionMatrixInverse);else{let ue=re+ce,I=xe+ce,A=oe-Me,Y=de+(B-Me),K=H*xe/I*ue,fe=ae*xe/I*ue;j.projectionMatrix.makePerspective(A,Y,K,fe,ue,I),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function y(j,k){k===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(k.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let k=j.near,J=j.far;v.texture!==null&&(v.depthNear>0&&(k=v.depthNear),v.depthFar>0&&(J=v.depthFar)),E.near=R.near=w.near=k,E.far=R.far=w.far=J,(L!==E.near||F!==E.far)&&(r.updateRenderState({depthNear:E.near,depthFar:E.far}),L=E.near,F=E.far),w.layers.mask=j.layers.mask|2,R.layers.mask=j.layers.mask|4,E.layers.mask=w.layers.mask|R.layers.mask;let B=j.parent,z=E.cameras;y(E,B);for(let X=0;X<z.length;X++)y(z[X],B);z.length===2?C(E,w,R):E.projectionMatrix.copy(w.projectionMatrix),$(j,E,B)};function $(j,k,J){J===null?j.matrix.copy(k.matrixWorld):(j.matrix.copy(J.matrixWorld),j.matrix.invert(),j.matrix.multiply(k.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(k.projectionMatrix),j.projectionMatrixInverse.copy(k.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Ms*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(j){c=j,f!==null&&(f.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(E)};let W=null;function q(j,k){if(u=k.getViewerPose(l||o),g=k,u!==null){let J=u.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let B=!1;J.length!==E.cameras.length&&(E.cameras.length=0,B=!0);for(let X=0;X<J.length;X++){let re=J[X],xe=null;if(p!==null)xe=p.getViewport(re);else{let ae=h.getViewSubImage(f,re);xe=ae.viewport,X===0&&(e.setRenderTargetTextures(_,ae.colorTexture,f.ignoreDepthValues?void 0:ae.depthStencilTexture),e.setRenderTarget(_))}let H=T[X];H===void 0&&(H=new Ot,H.layers.enable(X),H.viewport=new yt,T[X]=H),H.matrix.fromArray(re.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray(re.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set(xe.x,xe.y,xe.width,xe.height),X===0&&(E.matrix.copy(H.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),B===!0&&E.cameras.push(H)}let z=r.enabledFeatures;if(z&&z.includes("depth-sensing")){let X=h.getDepthInformation(J[0]);X&&X.isValid&&X.texture&&v.init(e,X,r.renderState)}}for(let J=0;J<M.length;J++){let B=x[J],z=M[J];B!==null&&z!==void 0&&z.update(B,k,l||o)}W&&W(j,k),k.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:k}),g=null}let Q=new tf;Q.setAnimationLoop(q),this.setAnimationLoop=function(j){W=j},this.dispose=function(){}}},$i=new Tn,kv=new pt;function Ov(i,e){function t(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function n(d,m){m.color.getRGB(d.fogColor.value,ef(i)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function r(d,m,_,M,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(d,m):m.isMeshToonMaterial?(s(d,m),h(d,m)):m.isMeshPhongMaterial?(s(d,m),u(d,m)):m.isMeshStandardMaterial?(s(d,m),f(d,m),m.isMeshPhysicalMaterial&&p(d,m,x)):m.isMeshMatcapMaterial?(s(d,m),g(d,m)):m.isMeshDepthMaterial?s(d,m):m.isMeshDistanceMaterial?(s(d,m),v(d,m)):m.isMeshNormalMaterial?s(d,m):m.isLineBasicMaterial?(o(d,m),m.isLineDashedMaterial&&a(d,m)):m.isPointsMaterial?c(d,m,_,M):m.isSpriteMaterial?l(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,t(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===nn&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,t(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===nn&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,t(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,t(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);let _=e.get(m),M=_.envMap,x=_.envMapRotation;M&&(d.envMap.value=M,$i.copy(x),$i.x*=-1,$i.y*=-1,$i.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),d.envMapRotation.value.setFromMatrix4(kv.makeRotationFromEuler($i)),d.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,d.aoMapTransform))}function o(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform))}function a(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function c(d,m,_,M){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*_,d.scale.value=M*.5,m.map&&(d.map.value=m.map,t(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function l(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function u(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function h(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function f(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function p(d,m,_){d.ior.value=m.ior,m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===nn&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=_.texture,d.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,m){m.matcap&&(d.matcap.value=m.matcap)}function v(d,m){let _=e.get(m).light;d.referencePosition.value.setFromMatrixPosition(_.matrixWorld),d.nearDistance.value=_.shadow.camera.near,d.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Bv(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,M){let x=M.program;n.uniformBlockBinding(_,x)}function l(_,M){let x=r[_.id];x===void 0&&(g(_),x=u(_),r[_.id]=x,_.addEventListener("dispose",d));let D=M.program;n.updateUBOMapping(_,D);let S=e.render.frame;s[_.id]!==S&&(f(_),s[_.id]=S)}function u(_){let M=h();_.__bindingPointIndex=M;let x=i.createBuffer(),D=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,D,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,x),x}function h(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let M=r[_.id],x=_.uniforms,D=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,w=x.length;S<w;S++){let R=Array.isArray(x[S])?x[S]:[x[S]];for(let T=0,E=R.length;T<E;T++){let L=R[T];if(p(L,S,T,D)===!0){let F=L.__offset,N=Array.isArray(L.value)?L.value:[L.value],G=0;for(let ne=0;ne<N.length;ne++){let P=N[ne],V=v(P);typeof P=="number"||typeof P=="boolean"?(L.__data[0]=P,i.bufferSubData(i.UNIFORM_BUFFER,F+G,L.__data)):P.isMatrix3?(L.__data[0]=P.elements[0],L.__data[1]=P.elements[1],L.__data[2]=P.elements[2],L.__data[3]=0,L.__data[4]=P.elements[3],L.__data[5]=P.elements[4],L.__data[6]=P.elements[5],L.__data[7]=0,L.__data[8]=P.elements[6],L.__data[9]=P.elements[7],L.__data[10]=P.elements[8],L.__data[11]=0):(P.toArray(L.__data,G),G+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(_,M,x,D){let S=_.value,w=M+"_"+x;if(D[w]===void 0)return typeof S=="number"||typeof S=="boolean"?D[w]=S:D[w]=S.clone(),!0;{let R=D[w];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return D[w]=S,!0}else if(R.equals(S)===!1)return R.copy(S),!0}return!1}function g(_){let M=_.uniforms,x=0,D=16;for(let w=0,R=M.length;w<R;w++){let T=Array.isArray(M[w])?M[w]:[M[w]];for(let E=0,L=T.length;E<L;E++){let F=T[E],N=Array.isArray(F.value)?F.value:[F.value];for(let G=0,ne=N.length;G<ne;G++){let P=N[G],V=v(P),C=x%D,y=C%V.boundary,$=C+y;x+=y,$!==0&&D-$<V.storage&&(x+=D-$),F.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=x,x+=V.storage}}}let S=x%D;return S>0&&(x+=D-S),_.__size=x,_.__cache={},this}function v(_){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),M}function d(_){let M=_.target;M.removeEventListener("dispose",d);let x=o.indexOf(M.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function m(){for(let _ in r)i.deleteBuffer(r[_]);o=[],r={},s={}}return{bind:c,update:l,dispose:m}}var Ha=class{constructor(e={}){let{canvas:t=Wp(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),v=new Int32Array(4),d=null,m=null,_=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=an,this.toneMapping=Di,this.toneMappingExposure=1;let x=this,D=!1,S=0,w=0,R=null,T=-1,E=null,L=new yt,F=new yt,N=null,G=new rt(0),ne=0,P=t.width,V=t.height,C=1,y=null,$=null,W=new yt(0,0,P,V),q=new yt(0,0,P,V),Q=!1,j=new Es,k=!1,J=!1,B=new pt,z=new pt,X=new Z,re=new yt,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},H=!1;function ae(){return R===null?C:1}let U=n;function ge(b,O){return t.getContext(b,O)}try{let b={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",ze,!1),U===null){let O="webgl2";if(U=ge(O,b),U===null)throw ge(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let oe,de,ce,Me,ue,I,A,Y,K,fe,he,Re,Se,Ee,qe,Te,Ue,Be,Xe,Fe,et,Je,st,ie;function Ie(){oe=new n1(U),oe.init(),Je=new Uv(U,oe),de=new $g(U,oe,e,Je),ce=new Pv(U,oe),de.reverseDepthBuffer&&f&&ce.buffers.depth.setReversed(!0),Me=new s1(U),ue=new xv,I=new Lv(U,oe,ce,ue,de,Je,Me),A=new jg(x),Y=new t1(x),K=new fm(U),st=new Kg(U,K),fe=new i1(U,K,Me,st),he=new o1(U,fe,K,Me),Xe=new a1(U,de,I),Te=new Jg(ue),Re=new vv(x,A,Y,oe,de,st,Te),Se=new Ov(x,ue),Ee=new _v,qe=new Av(oe),Be=new Yg(x,A,Y,ce,he,p,c),Ue=new Rv(x,he,de),ie=new Bv(U,Me,de,ce),Fe=new Zg(U,oe,Me),et=new r1(U,oe,Me),Me.programs=Re.programs,x.capabilities=de,x.extensions=oe,x.properties=ue,x.renderLists=Ee,x.shadowMap=Ue,x.state=ce,x.info=Me}Ie();let ye=new lc(x,U);this.xr=ye,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let b=oe.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=oe.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return C},this.setPixelRatio=function(b){b!==void 0&&(C=b,this.setSize(P,V,!1))},this.getSize=function(b){return b.set(P,V)},this.setSize=function(b,O,se=!0){if(ye.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=b,V=O,t.width=Math.floor(b*C),t.height=Math.floor(O*C),se===!0&&(t.style.width=b+"px",t.style.height=O+"px"),this.setViewport(0,0,b,O)},this.getDrawingBufferSize=function(b){return b.set(P*C,V*C).floor()},this.setDrawingBufferSize=function(b,O,se){P=b,V=O,C=se,t.width=Math.floor(b*se),t.height=Math.floor(O*se),this.setViewport(0,0,b,O)},this.getCurrentViewport=function(b){return b.copy(L)},this.getViewport=function(b){return b.copy(W)},this.setViewport=function(b,O,se,le){b.isVector4?W.set(b.x,b.y,b.z,b.w):W.set(b,O,se,le),ce.viewport(L.copy(W).multiplyScalar(C).round())},this.getScissor=function(b){return b.copy(q)},this.setScissor=function(b,O,se,le){b.isVector4?q.set(b.x,b.y,b.z,b.w):q.set(b,O,se,le),ce.scissor(F.copy(q).multiplyScalar(C).round())},this.getScissorTest=function(){return Q},this.setScissorTest=function(b){ce.setScissorTest(Q=b)},this.setOpaqueSort=function(b){y=b},this.setTransparentSort=function(b){$=b},this.getClearColor=function(b){return b.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor.apply(Be,arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha.apply(Be,arguments)},this.clear=function(b=!0,O=!0,se=!0){let le=0;if(b){let te=!1;if(R!==null){let Ce=R.texture.format;te=Ce===Hc||Ce===Vc||Ce===Bc}if(te){let Ce=R.texture.type,Le=Ce===gi||Ce===vi||Ce===_s||Ce===Nr||Ce===Fc||Ce===kc,Oe=Be.getClearColor(),Ve=Be.getClearAlpha(),Ke=Oe.r,Pe=Oe.g,He=Oe.b;Le?(g[0]=Ke,g[1]=Pe,g[2]=He,g[3]=Ve,U.clearBufferuiv(U.COLOR,0,g)):(v[0]=Ke,v[1]=Pe,v[2]=He,v[3]=Ve,U.clearBufferiv(U.COLOR,0,v))}else le|=U.COLOR_BUFFER_BIT}O&&(le|=U.DEPTH_BUFFER_BIT),se&&(le|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),Ee.dispose(),qe.dispose(),ue.dispose(),A.dispose(),Y.dispose(),he.dispose(),st.dispose(),ie.dispose(),Re.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",At),ye.removeEventListener("sessionend",bt),Et.stop()};function _e(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function ke(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let b=Me.autoReset,O=Ue.enabled,se=Ue.autoUpdate,le=Ue.needsUpdate,te=Ue.type;Ie(),Me.autoReset=b,Ue.enabled=O,Ue.autoUpdate=se,Ue.needsUpdate=le,Ue.type=te}function ze(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function nt(b){let O=b.target;O.removeEventListener("dispose",nt),dt(O)}function dt(b){it(b),ue.remove(b)}function it(b){let O=ue.get(b).programs;O!==void 0&&(O.forEach(function(se){Re.releaseProgram(se)}),b.isShaderMaterial&&Re.releaseShaderCache(b))}this.renderBufferDirect=function(b,O,se,le,te,Ce){O===null&&(O=xe);let Le=te.isMesh&&te.matrixWorld.determinant()<0,Oe=Gt(b,O,se,le,te);ce.setMaterial(le,Le);let Ve=se.index,Ke=1;if(le.wireframe===!0){if(Ve=fe.getWireframeAttribute(se),Ve===void 0)return;Ke=2}let Pe=se.drawRange,He=se.attributes.position,Qe=Pe.start*Ke,ot=(Pe.start+Pe.count)*Ke;Ce!==null&&(Qe=Math.max(Qe,Ce.start*Ke),ot=Math.min(ot,(Ce.start+Ce.count)*Ke)),Ve!==null?(Qe=Math.max(Qe,0),ot=Math.min(ot,Ve.count)):He!=null&&(Qe=Math.max(Qe,0),ot=Math.min(ot,He.count));let tt=ot-Qe;if(tt<0||tt===1/0)return;st.setup(te,le,Oe,se,Ve);let _t,mt=Fe;if(Ve!==null&&(_t=K.get(Ve),mt=et,mt.setIndex(_t)),te.isMesh)le.wireframe===!0?(ce.setLineWidth(le.wireframeLinewidth*ae()),mt.setMode(U.LINES)):mt.setMode(U.TRIANGLES);else if(te.isLine){let Ge=le.linewidth;Ge===void 0&&(Ge=1),ce.setLineWidth(Ge*ae()),te.isLineSegments?mt.setMode(U.LINES):te.isLineLoop?mt.setMode(U.LINE_LOOP):mt.setMode(U.LINE_STRIP)}else te.isPoints?mt.setMode(U.POINTS):te.isSprite&&mt.setMode(U.TRIANGLES);if(te.isBatchedMesh)if(te._multiDrawInstances!==null)mt.renderMultiDrawInstances(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount,te._multiDrawInstances);else if(oe.get("WEBGL_multi_draw"))mt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let Ge=te._multiDrawStarts,Dt=te._multiDrawCounts,ft=te._multiDrawCount,pe=Ve?K.get(Ve).bytesPerElement:1,me=ue.get(le).currentProgram.getUniforms();for(let ve=0;ve<ft;ve++)me.setValue(U,"_gl_DrawID",ve),mt.render(Ge[ve]/pe,Dt[ve])}else if(te.isInstancedMesh)mt.renderInstances(Qe,tt,te.count);else if(se.isInstancedBufferGeometry){let Ge=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Dt=Math.min(se.instanceCount,Ge);mt.renderInstances(Qe,tt,Dt)}else mt.render(Qe,tt)};function we(b,O,se){b.transparent===!0&&b.side===Wt&&b.forceSinglePass===!1?(b.side=nn,b.needsUpdate=!0,It(b,O,se),b.side=Li,b.needsUpdate=!0,It(b,O,se),b.side=Wt):It(b,O,se)}this.compile=function(b,O,se=null){se===null&&(se=b),m=qe.get(se),m.init(O),M.push(m),se.traverseVisible(function(te){te.isLight&&te.layers.test(O.layers)&&(m.pushLight(te),te.castShadow&&m.pushShadow(te))}),b!==se&&b.traverseVisible(function(te){te.isLight&&te.layers.test(O.layers)&&(m.pushLight(te),te.castShadow&&m.pushShadow(te))}),m.setupLights();let le=new Set;return b.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let Ce=te.material;if(Ce)if(Array.isArray(Ce))for(let Le=0;Le<Ce.length;Le++){let Oe=Ce[Le];we(Oe,se,te),le.add(Oe)}else we(Ce,se,te),le.add(Ce)}),M.pop(),m=null,le},this.compileAsync=function(b,O,se=null){let le=this.compile(b,O,se);return new Promise(te=>{function Ce(){if(le.forEach(function(Le){ue.get(Le).currentProgram.isReady()&&le.delete(Le)}),le.size===0){te(b);return}setTimeout(Ce,10)}oe.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let Ae=null;function Ze(b){Ae&&Ae(b)}function At(){Et.stop()}function bt(){Et.start()}let Et=new tf;Et.setAnimationLoop(Ze),typeof self<"u"&&Et.setContext(self),this.setAnimationLoop=function(b){Ae=b,ye.setAnimationLoop(b),b===null?Et.stop():Et.start()},ye.addEventListener("sessionstart",At),ye.addEventListener("sessionend",bt),this.render=function(b,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(O),O=ye.getCamera()),b.isScene===!0&&b.onBeforeRender(x,b,O,R),m=qe.get(b,M.length),m.init(O),M.push(m),z.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),j.setFromProjectionMatrix(z),J=this.localClippingEnabled,k=Te.init(this.clippingPlanes,J),d=Ee.get(b,_.length),d.init(),_.push(d),ye.enabled===!0&&ye.isPresenting===!0){let Ce=x.xr.getDepthSensingMesh();Ce!==null&&Nt(Ce,O,-1/0,x.sortObjects)}Nt(b,O,0,x.sortObjects),d.finish(),x.sortObjects===!0&&d.sort(y,$),H=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,H&&Be.addToRenderList(d,b),this.info.render.frame++,k===!0&&Te.beginShadows();let se=m.state.shadowsArray;Ue.render(se,b,O),k===!0&&Te.endShadows(),this.info.autoReset===!0&&this.info.reset();let le=d.opaque,te=d.transmissive;if(m.setupLights(),O.isArrayCamera){let Ce=O.cameras;if(te.length>0)for(let Le=0,Oe=Ce.length;Le<Oe;Le++){let Ve=Ce[Le];Ut(le,te,b,Ve)}H&&Be.render(b);for(let Le=0,Oe=Ce.length;Le<Oe;Le++){let Ve=Ce[Le];en(d,b,Ve,Ve.viewport)}}else te.length>0&&Ut(le,te,b,O),H&&Be.render(b),en(d,b,O);R!==null&&(I.updateMultisampleRenderTarget(R),I.updateRenderTargetMipmap(R)),b.isScene===!0&&b.onAfterRender(x,b,O),st.resetDefaultState(),T=-1,E=null,M.pop(),M.length>0?(m=M[M.length-1],k===!0&&Te.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?d=_[_.length-1]:d=null};function Nt(b,O,se,le){if(b.visible===!1)return;if(b.layers.test(O.layers)){if(b.isGroup)se=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(O);else if(b.isLight)m.pushLight(b),b.castShadow&&m.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||j.intersectsSprite(b)){le&&re.setFromMatrixPosition(b.matrixWorld).applyMatrix4(z);let Le=he.update(b),Oe=b.material;Oe.visible&&d.push(b,Le,Oe,se,re.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||j.intersectsObject(b))){let Le=he.update(b),Oe=b.material;if(le&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),re.copy(b.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),re.copy(Le.boundingSphere.center)),re.applyMatrix4(b.matrixWorld).applyMatrix4(z)),Array.isArray(Oe)){let Ve=Le.groups;for(let Ke=0,Pe=Ve.length;Ke<Pe;Ke++){let He=Ve[Ke],Qe=Oe[He.materialIndex];Qe&&Qe.visible&&d.push(b,Le,Qe,se,re.z,He)}}else Oe.visible&&d.push(b,Le,Oe,se,re.z,null)}}let Ce=b.children;for(let Le=0,Oe=Ce.length;Le<Oe;Le++)Nt(Ce[Le],O,se,le)}function en(b,O,se,le){let te=b.opaque,Ce=b.transmissive,Le=b.transparent;m.setupLightsView(se),k===!0&&Te.setGlobalState(x.clippingPlanes,se),le&&ce.viewport(L.copy(le)),te.length>0&&un(te,O,se),Ce.length>0&&un(Ce,O,se),Le.length>0&&un(Le,O,se),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function Ut(b,O,se,le){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[le.id]===void 0&&(m.state.transmissionRenderTarget[le.id]=new Jt(1,1,{generateMipmaps:!0,type:oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float")?Fs:gi,minFilter:Bn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ct.workingColorSpace}));let Ce=m.state.transmissionRenderTarget[le.id],Le=le.viewport||L;Ce.setSize(Le.z,Le.w);let Oe=x.getRenderTarget();x.setRenderTarget(Ce),x.getClearColor(G),ne=x.getClearAlpha(),ne<1&&x.setClearColor(16777215,.5),x.clear(),H&&Be.render(se);let Ve=x.toneMapping;x.toneMapping=Di;let Ke=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),m.setupLightsView(le),k===!0&&Te.setGlobalState(x.clippingPlanes,le),un(b,se,le),I.updateMultisampleRenderTarget(Ce),I.updateRenderTargetMipmap(Ce),oe.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let He=0,Qe=O.length;He<Qe;He++){let ot=O[He],tt=ot.object,_t=ot.geometry,mt=ot.material,Ge=ot.group;if(mt.side===Wt&&tt.layers.test(le.layers)){let Dt=mt.side;mt.side=nn,mt.needsUpdate=!0,Mn(tt,se,le,_t,mt,Ge),mt.side=Dt,mt.needsUpdate=!0,Pe=!0}}Pe===!0&&(I.updateMultisampleRenderTarget(Ce),I.updateRenderTargetMipmap(Ce))}x.setRenderTarget(Oe),x.setClearColor(G,ne),Ke!==void 0&&(le.viewport=Ke),x.toneMapping=Ve}function un(b,O,se){let le=O.isScene===!0?O.overrideMaterial:null;for(let te=0,Ce=b.length;te<Ce;te++){let Le=b[te],Oe=Le.object,Ve=Le.geometry,Ke=le===null?Le.material:le,Pe=Le.group;Oe.layers.test(se.layers)&&Mn(Oe,O,se,Ve,Ke,Pe)}}function Mn(b,O,se,le,te,Ce){b.onBeforeRender(x,O,se,le,te,Ce),b.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),te.onBeforeRender(x,O,se,le,b,Ce),te.transparent===!0&&te.side===Wt&&te.forceSinglePass===!1?(te.side=nn,te.needsUpdate=!0,x.renderBufferDirect(se,O,le,te,b,Ce),te.side=Li,te.needsUpdate=!0,x.renderBufferDirect(se,O,le,te,b,Ce),te.side=Wt):x.renderBufferDirect(se,O,le,te,b,Ce),b.onAfterRender(x,O,se,le,te,Ce)}function It(b,O,se){O.isScene!==!0&&(O=xe);let le=ue.get(b),te=m.state.lights,Ce=m.state.shadowsArray,Le=te.state.version,Oe=Re.getParameters(b,te.state,Ce,O,se),Ve=Re.getProgramCacheKey(Oe),Ke=le.programs;le.environment=b.isMeshStandardMaterial?O.environment:null,le.fog=O.fog,le.envMap=(b.isMeshStandardMaterial?Y:A).get(b.envMap||le.environment),le.envMapRotation=le.environment!==null&&b.envMap===null?O.environmentRotation:b.envMapRotation,Ke===void 0&&(b.addEventListener("dispose",nt),Ke=new Map,le.programs=Ke);let Pe=Ke.get(Ve);if(Pe!==void 0){if(le.currentProgram===Pe&&le.lightsStateVersion===Le)return gn(b,Oe),Pe}else Oe.uniforms=Re.getUniforms(b),b.onBeforeCompile(Oe,x),Pe=Re.acquireProgram(Oe,Ve),Ke.set(Ve,Pe),le.uniforms=Oe.uniforms;let He=le.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(He.clippingPlanes=Te.uniform),gn(b,Oe),le.needsLights=ee(b),le.lightsStateVersion=Le,le.needsLights&&(He.ambientLightColor.value=te.state.ambient,He.lightProbe.value=te.state.probe,He.directionalLights.value=te.state.directional,He.directionalLightShadows.value=te.state.directionalShadow,He.spotLights.value=te.state.spot,He.spotLightShadows.value=te.state.spotShadow,He.rectAreaLights.value=te.state.rectArea,He.ltc_1.value=te.state.rectAreaLTC1,He.ltc_2.value=te.state.rectAreaLTC2,He.pointLights.value=te.state.point,He.pointLightShadows.value=te.state.pointShadow,He.hemisphereLights.value=te.state.hemi,He.directionalShadowMap.value=te.state.directionalShadowMap,He.directionalShadowMatrix.value=te.state.directionalShadowMatrix,He.spotShadowMap.value=te.state.spotShadowMap,He.spotLightMatrix.value=te.state.spotLightMatrix,He.spotLightMap.value=te.state.spotLightMap,He.pointShadowMap.value=te.state.pointShadowMap,He.pointShadowMatrix.value=te.state.pointShadowMatrix),le.currentProgram=Pe,le.uniformsList=null,Pe}function sn(b){if(b.uniformsList===null){let O=b.currentProgram.getUniforms();b.uniformsList=Cr.seqWithValue(O.seq,b.uniforms)}return b.uniformsList}function gn(b,O){let se=ue.get(b);se.outputColorSpace=O.outputColorSpace,se.batching=O.batching,se.batchingColor=O.batchingColor,se.instancing=O.instancing,se.instancingColor=O.instancingColor,se.instancingMorph=O.instancingMorph,se.skinning=O.skinning,se.morphTargets=O.morphTargets,se.morphNormals=O.morphNormals,se.morphColors=O.morphColors,se.morphTargetsCount=O.morphTargetsCount,se.numClippingPlanes=O.numClippingPlanes,se.numIntersection=O.numClipIntersection,se.vertexAlphas=O.vertexAlphas,se.vertexTangents=O.vertexTangents,se.toneMapping=O.toneMapping}function Gt(b,O,se,le,te){O.isScene!==!0&&(O=xe),I.resetTextureUnits();let Ce=O.fog,Le=le.isMeshStandardMaterial?O.environment:null,Oe=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Xr,Ve=(le.isMeshStandardMaterial?Y:A).get(le.envMap||Le),Ke=le.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,Pe=!!se.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),He=!!se.morphAttributes.position,Qe=!!se.morphAttributes.normal,ot=!!se.morphAttributes.color,tt=Di;le.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(tt=x.toneMapping);let _t=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,mt=_t!==void 0?_t.length:0,Ge=ue.get(le),Dt=m.state.lights;if(k===!0&&(J===!0||b!==E)){let $e=b===E&&le.id===T;Te.setState(le,b,$e)}let ft=!1;le.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==Dt.state.version||Ge.outputColorSpace!==Oe||te.isBatchedMesh&&Ge.batching===!1||!te.isBatchedMesh&&Ge.batching===!0||te.isBatchedMesh&&Ge.batchingColor===!0&&te.colorTexture===null||te.isBatchedMesh&&Ge.batchingColor===!1&&te.colorTexture!==null||te.isInstancedMesh&&Ge.instancing===!1||!te.isInstancedMesh&&Ge.instancing===!0||te.isSkinnedMesh&&Ge.skinning===!1||!te.isSkinnedMesh&&Ge.skinning===!0||te.isInstancedMesh&&Ge.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&Ge.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&Ge.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&Ge.instancingMorph===!1&&te.morphTexture!==null||Ge.envMap!==Ve||le.fog===!0&&Ge.fog!==Ce||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==Te.numPlanes||Ge.numIntersection!==Te.numIntersection)||Ge.vertexAlphas!==Ke||Ge.vertexTangents!==Pe||Ge.morphTargets!==He||Ge.morphNormals!==Qe||Ge.morphColors!==ot||Ge.toneMapping!==tt||Ge.morphTargetsCount!==mt)&&(ft=!0):(ft=!0,Ge.__version=le.version);let pe=Ge.currentProgram;ft===!0&&(pe=It(le,O,te));let me=!1,ve=!1,Ne=!1,be=pe.getUniforms(),Ye=Ge.uniforms;if(ce.useProgram(pe.program)&&(me=!0,ve=!0,Ne=!0),le.id!==T&&(T=le.id,ve=!0),me||E!==b){ce.buffers.depth.getReversed()?(B.copy(b.projectionMatrix),Xp(B),Yp(B),be.setValue(U,"projectionMatrix",B)):be.setValue(U,"projectionMatrix",b.projectionMatrix),be.setValue(U,"viewMatrix",b.matrixWorldInverse);let ht=be.map.cameraPosition;ht!==void 0&&ht.setValue(U,X.setFromMatrixPosition(b.matrixWorld)),de.logarithmicDepthBuffer&&be.setValue(U,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&be.setValue(U,"isOrthographic",b.isOrthographicCamera===!0),E!==b&&(E=b,ve=!0,Ne=!0)}if(te.isSkinnedMesh){be.setOptional(U,te,"bindMatrix"),be.setOptional(U,te,"bindMatrixInverse");let $e=te.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),be.setValue(U,"boneTexture",$e.boneTexture,I))}te.isBatchedMesh&&(be.setOptional(U,te,"batchingTexture"),be.setValue(U,"batchingTexture",te._matricesTexture,I),be.setOptional(U,te,"batchingIdTexture"),be.setValue(U,"batchingIdTexture",te._indirectTexture,I),be.setOptional(U,te,"batchingColorTexture"),te._colorsTexture!==null&&be.setValue(U,"batchingColorTexture",te._colorsTexture,I));let je=se.morphAttributes;if((je.position!==void 0||je.normal!==void 0||je.color!==void 0)&&Xe.update(te,se,pe),(ve||Ge.receiveShadow!==te.receiveShadow)&&(Ge.receiveShadow=te.receiveShadow,be.setValue(U,"receiveShadow",te.receiveShadow)),le.isMeshGouraudMaterial&&le.envMap!==null&&(Ye.envMap.value=Ve,Ye.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1),le.isMeshStandardMaterial&&le.envMap===null&&O.environment!==null&&(Ye.envMapIntensity.value=O.environmentIntensity),ve&&(be.setValue(U,"toneMappingExposure",x.toneMappingExposure),Ge.needsLights&&zt(Ye,Ne),Ce&&le.fog===!0&&Se.refreshFogUniforms(Ye,Ce),Se.refreshMaterialUniforms(Ye,le,C,V,m.state.transmissionRenderTarget[b.id]),Cr.upload(U,sn(Ge),Ye,I)),le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(Cr.upload(U,sn(Ge),Ye,I),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&be.setValue(U,"center",te.center),be.setValue(U,"modelViewMatrix",te.modelViewMatrix),be.setValue(U,"normalMatrix",te.normalMatrix),be.setValue(U,"modelMatrix",te.matrixWorld),le.isShaderMaterial||le.isRawShaderMaterial){let $e=le.uniformsGroups;for(let ht=0,gt=$e.length;ht<gt;ht++){let qt=$e[ht];ie.update(qt,pe),ie.bind(qt,pe)}}return pe}function zt(b,O){b.ambientLightColor.needsUpdate=O,b.lightProbe.needsUpdate=O,b.directionalLights.needsUpdate=O,b.directionalLightShadows.needsUpdate=O,b.pointLights.needsUpdate=O,b.pointLightShadows.needsUpdate=O,b.spotLights.needsUpdate=O,b.spotLightShadows.needsUpdate=O,b.rectAreaLights.needsUpdate=O,b.hemisphereLights.needsUpdate=O}function ee(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(b,O,se){ue.get(b.texture).__webglTexture=O,ue.get(b.depthTexture).__webglTexture=se;let le=ue.get(b);le.__hasExternalTextures=!0,le.__autoAllocateDepthBuffer=se===void 0,le.__autoAllocateDepthBuffer||oe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),le.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,O){let se=ue.get(b);se.__webglFramebuffer=O,se.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(b,O=0,se=0){R=b,S=O,w=se;let le=!0,te=null,Ce=!1,Le=!1;if(b){let Ve=ue.get(b);if(Ve.__useDefaultFramebuffer!==void 0)ce.bindFramebuffer(U.FRAMEBUFFER,null),le=!1;else if(Ve.__webglFramebuffer===void 0)I.setupRenderTarget(b);else if(Ve.__hasExternalTextures)I.rebindTextures(b,ue.get(b.texture).__webglTexture,ue.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let He=b.depthTexture;if(Ve.__boundDepthTexture!==He){if(He!==null&&ue.has(He)&&(b.width!==He.image.width||b.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(b)}}let Ke=b.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(Le=!0);let Pe=ue.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Pe[O])?te=Pe[O][se]:te=Pe[O],Ce=!0):b.samples>0&&I.useMultisampledRTT(b)===!1?te=ue.get(b).__webglMultisampledFramebuffer:Array.isArray(Pe)?te=Pe[se]:te=Pe,L.copy(b.viewport),F.copy(b.scissor),N=b.scissorTest}else L.copy(W).multiplyScalar(C).floor(),F.copy(q).multiplyScalar(C).floor(),N=Q;if(ce.bindFramebuffer(U.FRAMEBUFFER,te)&&le&&ce.drawBuffers(b,te),ce.viewport(L),ce.scissor(F),ce.setScissorTest(N),Ce){let Ve=ue.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ve.__webglTexture,se)}else if(Le){let Ve=ue.get(b.texture),Ke=O||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ve.__webglTexture,se||0,Ke)}T=-1},this.readRenderTargetPixels=function(b,O,se,le,te,Ce,Le){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=ue.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Le!==void 0&&(Oe=Oe[Le]),Oe){ce.bindFramebuffer(U.FRAMEBUFFER,Oe);try{let Ve=b.texture,Ke=Ve.format,Pe=Ve.type;if(!de.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!de.textureTypeReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=b.width-le&&se>=0&&se<=b.height-te&&U.readPixels(O,se,le,te,Je.convert(Ke),Je.convert(Pe),Ce)}finally{let Ve=R!==null?ue.get(R).__webglFramebuffer:null;ce.bindFramebuffer(U.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(b,O,se,le,te,Ce,Le){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=ue.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Le!==void 0&&(Oe=Oe[Le]),Oe){let Ve=b.texture,Ke=Ve.format,Pe=Ve.type;if(!de.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!de.textureTypeReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=b.width-le&&se>=0&&se<=b.height-te){ce.bindFramebuffer(U.FRAMEBUFFER,Oe);let He=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,He),U.bufferData(U.PIXEL_PACK_BUFFER,Ce.byteLength,U.STREAM_READ),U.readPixels(O,se,le,te,Je.convert(Ke),Je.convert(Pe),0);let Qe=R!==null?ue.get(R).__webglFramebuffer:null;ce.bindFramebuffer(U.FRAMEBUFFER,Qe);let ot=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await qp(U,ot,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,He),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Ce),U.deleteBuffer(He),U.deleteSync(ot),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,O=null,se=0){b.isTexture!==!0&&(us("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,b=arguments[1]);let le=Math.pow(2,-se),te=Math.floor(b.image.width*le),Ce=Math.floor(b.image.height*le),Le=O!==null?O.x:0,Oe=O!==null?O.y:0;I.setTexture2D(b,0),U.copyTexSubImage2D(U.TEXTURE_2D,se,0,0,Le,Oe,te,Ce),ce.unbindTexture()},this.copyTextureToTexture=function(b,O,se=null,le=null,te=0){b.isTexture!==!0&&(us("WebGLRenderer: copyTextureToTexture function signature has changed."),le=arguments[0]||null,b=arguments[1],O=arguments[2],te=arguments[3]||0,se=null);let Ce,Le,Oe,Ve,Ke,Pe,He,Qe,ot,tt=b.isCompressedTexture?b.mipmaps[te]:b.image;se!==null?(Ce=se.max.x-se.min.x,Le=se.max.y-se.min.y,Oe=se.isBox3?se.max.z-se.min.z:1,Ve=se.min.x,Ke=se.min.y,Pe=se.isBox3?se.min.z:0):(Ce=tt.width,Le=tt.height,Oe=tt.depth||1,Ve=0,Ke=0,Pe=0),le!==null?(He=le.x,Qe=le.y,ot=le.z):(He=0,Qe=0,ot=0);let _t=Je.convert(O.format),mt=Je.convert(O.type),Ge;O.isData3DTexture?(I.setTexture3D(O,0),Ge=U.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(I.setTexture2DArray(O,0),Ge=U.TEXTURE_2D_ARRAY):(I.setTexture2D(O,0),Ge=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,O.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,O.unpackAlignment);let Dt=U.getParameter(U.UNPACK_ROW_LENGTH),ft=U.getParameter(U.UNPACK_IMAGE_HEIGHT),pe=U.getParameter(U.UNPACK_SKIP_PIXELS),me=U.getParameter(U.UNPACK_SKIP_ROWS),ve=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,tt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,tt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ve),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ke),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Pe);let Ne=b.isDataArrayTexture||b.isData3DTexture,be=O.isDataArrayTexture||O.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){let Ye=ue.get(b),je=ue.get(O),$e=ue.get(Ye.__renderTarget),ht=ue.get(je.__renderTarget);ce.bindFramebuffer(U.READ_FRAMEBUFFER,$e.__webglFramebuffer),ce.bindFramebuffer(U.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let gt=0;gt<Oe;gt++)Ne&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ue.get(b).__webglTexture,te,Pe+gt),b.isDepthTexture?(be&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ue.get(O).__webglTexture,te,ot+gt),U.blitFramebuffer(Ve,Ke,Ce,Le,He,Qe,Ce,Le,U.DEPTH_BUFFER_BIT,U.NEAREST)):be?U.copyTexSubImage3D(Ge,te,He,Qe,ot+gt,Ve,Ke,Ce,Le):U.copyTexSubImage2D(Ge,te,He,Qe,ot+gt,Ve,Ke,Ce,Le);ce.bindFramebuffer(U.READ_FRAMEBUFFER,null),ce.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else be?b.isDataTexture||b.isData3DTexture?U.texSubImage3D(Ge,te,He,Qe,ot,Ce,Le,Oe,_t,mt,tt.data):O.isCompressedArrayTexture?U.compressedTexSubImage3D(Ge,te,He,Qe,ot,Ce,Le,Oe,_t,tt.data):U.texSubImage3D(Ge,te,He,Qe,ot,Ce,Le,Oe,_t,mt,tt):b.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,te,He,Qe,Ce,Le,_t,mt,tt.data):b.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,te,He,Qe,tt.width,tt.height,_t,tt.data):U.texSubImage2D(U.TEXTURE_2D,te,He,Qe,Ce,Le,_t,mt,tt);U.pixelStorei(U.UNPACK_ROW_LENGTH,Dt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ft),U.pixelStorei(U.UNPACK_SKIP_PIXELS,pe),U.pixelStorei(U.UNPACK_SKIP_ROWS,me),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ve),te===0&&O.generateMipmaps&&U.generateMipmap(Ge),ce.unbindTexture()},this.copyTextureToTexture3D=function(b,O,se=null,le=null,te=0){return b.isTexture!==!0&&(us("WebGLRenderer: copyTextureToTexture3D function signature has changed."),se=arguments[0]||null,le=arguments[1]||null,b=arguments[2],O=arguments[3],te=arguments[4]||0),us('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,O,se,le,te)},this.initRenderTarget=function(b){ue.get(b).__webglFramebuffer===void 0&&I.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?I.setTextureCube(b,0):b.isData3DTexture?I.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?I.setTexture2DArray(b,0):I.setTexture2D(b,0),ce.unbindTexture()},this.resetState=function(){S=0,w=0,R=null,ce.reset(),st.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ct._getUnpackColorSpace()}};var An=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ga=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Zl,this.updateRanges=[],this.version=0,this.uuid=Jn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},xn=new Z,Wa=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=On(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Pt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=On(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=On(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=On(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=On(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),r=Pt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),r=Pt(r,this.array),s=Pt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new ct(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Hn=class extends Ht{constructor(e=null,t=1,n=1,r,s,o,a,c,l=_n,u=_n,h,f){super(null,o,a,c,l,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qn=class extends ct{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},br=new pt,Cu=new pt,wa=[],Ru=new xi,Vv=new pt,ls=new at,cs=new Ni,Br=class extends at{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Qn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Vv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,br),Ru.copy(e.boundingBox).applyMatrix4(br),this.boundingBox.union(Ru)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ni),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,br),cs.copy(e.boundingSphere).applyMatrix4(br),this.boundingSphere.union(cs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ls.geometry=this.geometry,ls.material=this.material,ls.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cs.copy(this.boundingSphere),cs.applyMatrix4(n),e.ray.intersectsSphere(cs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,br),Cu.multiplyMatrices(n,br),ls.matrixWorld=Cu,ls.raycast(e,wa);for(let o=0,a=wa.length;o<a;o++){let c=wa[o];c.instanceId=s,c.object=this,t.push(c)}wa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Qn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Hn(new Float32Array(r*this.count),r,this.count,Oc,$n));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var cc=class extends yi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Iu=new pt,hc=new ws,Sa=new Ni,Ta=new Z,Vr=class extends rn{constructor(e=new Tt,t=new cc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(r),Sa.radius+=s,e.ray.intersectsSphere(Sa)===!1)return;Iu.copy(r).invert(),hc.copy(e.ray).applyMatrix4(Iu);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let g=f,v=p;g<v;g++){let d=l.getX(g);Ta.fromBufferAttribute(h,d),Pu(Ta,d,c,r,e,t,this)}}else{let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=f,v=p;g<v;g++)Ta.fromBufferAttribute(h,g),Pu(Ta,g,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Pu(i,e,t,n,r,s,o){let a=hc.distanceSqToPoint(i);if(a<t){let c=new Z;hc.closestPointToPoint(i,c),c.applyMatrix4(n);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var cn=class extends Ht{constructor(e,t,n,r,s,o,a,c,l){super(e,t,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);let u=n[r],f=n[r+1]-u,p=(o-u)/f;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new De:new Z);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new Z,r=[],s=[],o=[],a=new Z,c=new pt;for(let p=0;p<=e;p++){let g=p/e;r[p]=this.getTangentAt(g,new Z)}s[0]=new Z,o[0]=new Z;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(on(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(on(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],p*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Rs=class extends Ln{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new De){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,p=l-this.aY;c=f*u-p*h+this.aX,l=f*h+p*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},uc=class extends Rs{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Xc(){let i=0,e=0,t=0,n=0;function r(s,o,a,c){i=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,h){let f=(o-s)/l-(a-s)/(l+u)+(a-o)/u,p=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,p*=u,r(o,a,f,p)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var Aa=new Z,ol=new Xc,ll=new Xc,cl=new Xc,Is=class extends Ln{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new Z){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(Aa.subVectors(r[0],r[1]).add(r[0]),l=Aa);let h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Aa.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Aa),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),p),v=Math.pow(h.distanceToSquared(f),p),d=Math.pow(f.distanceToSquared(u),p);v<1e-4&&(v=1),g<1e-4&&(g=v),d<1e-4&&(d=v),ol.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,g,v,d),ll.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,g,v,d),cl.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,g,v,d)}else this.curveType==="catmullrom"&&(ol.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),ll.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),cl.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(ol.calc(c),ll.calc(c),cl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Z().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Du(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,c=i*a;return(2*t-2*n+s+o)*c+(-3*t+3*n-2*s-o)*a+s*i+t}function Hv(i,e){let t=1-i;return t*t*e}function Gv(i,e){return 2*(1-i)*i*e}function Wv(i,e){return i*i*e}function gs(i,e,t,n){return Hv(i,e)+Gv(i,t)+Wv(i,n)}function qv(i,e){let t=1-i;return t*t*t*e}function Xv(i,e){let t=1-i;return 3*t*t*i*e}function Yv(i,e){return 3*(1-i)*i*i*e}function Kv(i,e){return i*i*i*e}function vs(i,e,t,n,r){return qv(i,e)+Xv(i,t)+Yv(i,n)+Kv(i,r)}var Xa=class extends Ln{constructor(e=new De,t=new De,n=new De,r=new De){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new De){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(vs(e,r.x,s.x,o.x,a.x),vs(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fc=class extends Ln{constructor(e=new Z,t=new Z,n=new Z,r=new Z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Z){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(vs(e,r.x,s.x,o.x,a.x),vs(e,r.y,s.y,o.y,a.y),vs(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ya=class extends Ln{constructor(e=new De,t=new De){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new De){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new De){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dc=class extends Ln{constructor(e=new Z,t=new Z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new Z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ka=class extends Ln{constructor(e=new De,t=new De,n=new De){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new De){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(gs(e,r.x,s.x,o.x),gs(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pc=class extends Ln{constructor(e=new Z,t=new Z,n=new Z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Z){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(gs(e,r.x,s.x,o.x),gs(e,r.y,s.y,o.y),gs(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Za=class extends Ln{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new De){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return n.set(Du(a,c.x,l.x,u.x,h.x),Du(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new De().fromArray(r))}return this}},mc=Object.freeze({__proto__:null,ArcCurve:uc,CatmullRomCurve3:Is,CubicBezierCurve:Xa,CubicBezierCurve3:fc,EllipseCurve:Rs,LineCurve:Ya,LineCurve3:dc,QuadraticBezierCurve:Ka,QuadraticBezierCurve3:pc,SplineCurve:Za}),gc=class extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new mc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new mc[r.type]().fromJSON(r))}return this}},Ps=class extends gc{constructor(e){super(),this.type="Path",this.currentPoint=new De,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ya(this.currentPoint.clone(),new De(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Ka(this.currentPoint.clone(),new De(e,t),new De(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new Xa(this.currentPoint.clone(),new De(e,t),new De(n,r),new De(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Za(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,r,s,o,a,c),this}absellipse(e,t,n,r,s,o,a,c){let l=new Rs(e,t,n,r,s,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var $a=class i extends Tt{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],c=[],l=new Z,u=new De;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let p=n+h/t*r;l.x=e*Math.cos(p),l.y=e*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new St(o,3)),this.setAttribute("normal",new St(a,3)),this.setAttribute("uv",new St(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var Rr=class extends Ps{constructor(e){super(e),this.uuid=Jn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Ps().fromJSON(r))}return this}},Zv={triangulate:function(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=of(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l,u,h,f,p;if(n&&(s=ex(i,e,s,t)),i.length>80*t){a=l=i[0],c=u=i[1];for(let g=t;g<r;g+=t)h=i[g],f=i[g+1],h<a&&(a=h),f<c&&(c=f),h>l&&(l=h),f>u&&(u=f);p=Math.max(l-a,u-c),p=p!==0?32767/p:0}return Ds(s,o,t,a,c,p,0),o}};function of(i,e,t,n,r){let s,o;if(r===ux(i,e,t,n)>0)for(s=e;s<t;s+=n)o=Lu(s,i[s],i[s+1],o);else for(s=t-n;s>=e;s-=n)o=Lu(s,i[s],i[s+1],o);return o&&po(o,o.next)&&(Us(o),o=o.next),o}function tr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(po(t,t.next)||Bt(t.prev,t,t.next)===0)){if(Us(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ds(i,e,t,n,r,s,o){if(!i)return;!o&&s&&sx(i,n,r,s);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,s?Jv(i,n,r,s):$v(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),Us(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=jv(tr(i),e,t),Ds(i,e,t,n,r,s,2)):o===2&&Qv(i,e,t,n,r,s):Ds(tr(i),e,t,n,r,s,1);break}}}function $v(i){let e=i.prev,t=i,n=i.next;if(Bt(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=r<s?r<o?r:o:s<o?s:o,h=a<c?a<l?a:l:c<l?c:l,f=r>s?r>o?r:o:s>o?s:o,p=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=p&&Sr(r,a,s,c,o,l,g.x,g.y)&&Bt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Jv(i,e,t,n){let r=i.prev,s=i,o=i.next;if(Bt(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,u=r.y,h=s.y,f=o.y,p=a<c?a<l?a:l:c<l?c:l,g=u<h?u<f?u:f:h<f?h:f,v=a>c?a>l?a:l:c>l?c:l,d=u>h?u>f?u:f:h>f?h:f,m=vc(p,g,e,t,n),_=vc(v,d,e,t,n),M=i.prevZ,x=i.nextZ;for(;M&&M.z>=m&&x&&x.z<=_;){if(M.x>=p&&M.x<=v&&M.y>=g&&M.y<=d&&M!==r&&M!==o&&Sr(a,u,c,h,l,f,M.x,M.y)&&Bt(M.prev,M,M.next)>=0||(M=M.prevZ,x.x>=p&&x.x<=v&&x.y>=g&&x.y<=d&&x!==r&&x!==o&&Sr(a,u,c,h,l,f,x.x,x.y)&&Bt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;M&&M.z>=m;){if(M.x>=p&&M.x<=v&&M.y>=g&&M.y<=d&&M!==r&&M!==o&&Sr(a,u,c,h,l,f,M.x,M.y)&&Bt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;x&&x.z<=_;){if(x.x>=p&&x.x<=v&&x.y>=g&&x.y<=d&&x!==r&&x!==o&&Sr(a,u,c,h,l,f,x.x,x.y)&&Bt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function jv(i,e,t){let n=i;do{let r=n.prev,s=n.next.next;!po(r,s)&&lf(r,n,n.next,s)&&Ls(r,s)&&Ls(s,r)&&(e.push(r.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),Us(n),Us(n.next),n=i=s),n=n.next}while(n!==i);return tr(n)}function Qv(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&lx(o,a)){let c=cf(o,a);o=tr(o,o.next),c=tr(c,c.next),Ds(o,e,t,n,r,s,0),Ds(c,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function ex(i,e,t,n){let r=[],s,o,a,c,l;for(s=0,o=e.length;s<o;s++)a=e[s]*n,c=s<o-1?e[s+1]*n:i.length,l=of(i,a,c,n,!1),l===l.next&&(l.steiner=!0),r.push(ox(l));for(r.sort(tx),s=0;s<r.length;s++)t=nx(r[s],t);return t}function tx(i,e){return i.x-e.x}function nx(i,e){let t=ix(i,e);if(!t)return e;let n=cf(t,i);return tr(n,n.next),tr(t,t.next)}function ix(i,e){let t=e,n=-1/0,r,s=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=s&&f>n&&(n=f,r=t.x<t.next.x?t:t.next,f===s))return r}t=t.next}while(t!==e);if(!r)return null;let a=r,c=r.x,l=r.y,u=1/0,h;t=r;do s>=t.x&&t.x>=c&&s!==t.x&&Sr(o<l?s:n,o,c,l,o<l?n:s,o,t.x,t.y)&&(h=Math.abs(o-t.y)/(s-t.x),Ls(t,i)&&(h<u||h===u&&(t.x>r.x||t.x===r.x&&rx(r,t)))&&(r=t,u=h)),t=t.next;while(t!==a);return r}function rx(i,e){return Bt(i.prev,i,e.prev)<0&&Bt(e.next,i,i.next)<0}function sx(i,e,t,n){let r=i;do r.z===0&&(r.z=vc(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,ax(r)}function ax(i){let e,t,n,r,s,o,a,c,l=1;do{for(t=i,i=null,s=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(r=t,t=t.nextZ,a--):(r=n,n=n.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;t=n}s.nextZ=null,l*=2}while(o>1);return i}function vc(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function ox(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Sr(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function lx(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!cx(i,e)&&(Ls(i,e)&&Ls(e,i)&&hx(i,e)&&(Bt(i.prev,i,e.prev)||Bt(i,e.prev,e))||po(i,e)&&Bt(i.prev,i,i.next)>0&&Bt(e.prev,e,e.next)>0)}function Bt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function po(i,e){return i.x===e.x&&i.y===e.y}function lf(i,e,t,n){let r=Ca(Bt(i,e,t)),s=Ca(Bt(i,e,n)),o=Ca(Bt(t,n,i)),a=Ca(Bt(t,n,e));return!!(r!==s&&o!==a||r===0&&Ea(i,t,e)||s===0&&Ea(i,n,e)||o===0&&Ea(t,i,n)||a===0&&Ea(t,e,n))}function Ea(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ca(i){return i>0?1:i<0?-1:0}function cx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&lf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ls(i,e){return Bt(i.prev,i,i.next)<0?Bt(i,e,i.next)>=0&&Bt(i,i.prev,e)>=0:Bt(i,e,i.prev)<0||Bt(i,i.next,e)<0}function hx(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function cf(i,e){let t=new xc(i.i,i.x,i.y),n=new xc(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Lu(i,e,t,n){let r=new xc(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Us(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function xc(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ux(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var Ir=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];Uu(e),Nu(n,e);let o=e.length;t.forEach(Uu);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,Nu(n,t[c]);let a=Zv.triangulate(n,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function Uu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Nu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ja=class i extends Tt{constructor(e=new Rr([new De(.5,.5),new De(-.5,.5),new De(-.5,-.5),new De(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new St(r,3)),this.setAttribute("uv",new St(s,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,d=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:fx,M,x=!1,D,S,w,R;m&&(M=m.getSpacedPoints(u),x=!0,f=!1,D=m.computeFrenetFrames(u,!1),S=new Z,w=new Z,R=new Z),f||(d=0,p=0,g=0,v=0);let T=a.extractPoints(l),E=T.shape,L=T.holes;if(!Ir.isClockWise(E)){E=E.reverse();for(let H=0,ae=L.length;H<ae;H++){let U=L[H];Ir.isClockWise(U)&&(L[H]=U.reverse())}}let N=Ir.triangulateShape(E,L),G=E;for(let H=0,ae=L.length;H<ae;H++){let U=L[H];E=E.concat(U)}function ne(H,ae,U){return ae||console.error("THREE.ExtrudeGeometry: vec does not exist"),H.clone().addScaledVector(ae,U)}let P=E.length,V=N.length;function C(H,ae,U){let ge,oe,de,ce=H.x-ae.x,Me=H.y-ae.y,ue=U.x-H.x,I=U.y-H.y,A=ce*ce+Me*Me,Y=ce*I-Me*ue;if(Math.abs(Y)>Number.EPSILON){let K=Math.sqrt(A),fe=Math.sqrt(ue*ue+I*I),he=ae.x-Me/K,Re=ae.y+ce/K,Se=U.x-I/fe,Ee=U.y+ue/fe,qe=((Se-he)*I-(Ee-Re)*ue)/(ce*I-Me*ue);ge=he+ce*qe-H.x,oe=Re+Me*qe-H.y;let Te=ge*ge+oe*oe;if(Te<=2)return new De(ge,oe);de=Math.sqrt(Te/2)}else{let K=!1;ce>Number.EPSILON?ue>Number.EPSILON&&(K=!0):ce<-Number.EPSILON?ue<-Number.EPSILON&&(K=!0):Math.sign(Me)===Math.sign(I)&&(K=!0),K?(ge=-Me,oe=ce,de=Math.sqrt(A)):(ge=ce,oe=Me,de=Math.sqrt(A/2))}return new De(ge/de,oe/de)}let y=[];for(let H=0,ae=G.length,U=ae-1,ge=H+1;H<ae;H++,U++,ge++)U===ae&&(U=0),ge===ae&&(ge=0),y[H]=C(G[H],G[U],G[ge]);let $=[],W,q=y.concat();for(let H=0,ae=L.length;H<ae;H++){let U=L[H];W=[];for(let ge=0,oe=U.length,de=oe-1,ce=ge+1;ge<oe;ge++,de++,ce++)de===oe&&(de=0),ce===oe&&(ce=0),W[ge]=C(U[ge],U[de],U[ce]);$.push(W),q=q.concat(W)}for(let H=0;H<d;H++){let ae=H/d,U=p*Math.cos(ae*Math.PI/2),ge=g*Math.sin(ae*Math.PI/2)+v;for(let oe=0,de=G.length;oe<de;oe++){let ce=ne(G[oe],y[oe],ge);B(ce.x,ce.y,-U)}for(let oe=0,de=L.length;oe<de;oe++){let ce=L[oe];W=$[oe];for(let Me=0,ue=ce.length;Me<ue;Me++){let I=ne(ce[Me],W[Me],ge);B(I.x,I.y,-U)}}}let Q=g+v;for(let H=0;H<P;H++){let ae=f?ne(E[H],q[H],Q):E[H];x?(w.copy(D.normals[0]).multiplyScalar(ae.x),S.copy(D.binormals[0]).multiplyScalar(ae.y),R.copy(M[0]).add(w).add(S),B(R.x,R.y,R.z)):B(ae.x,ae.y,0)}for(let H=1;H<=u;H++)for(let ae=0;ae<P;ae++){let U=f?ne(E[ae],q[ae],Q):E[ae];x?(w.copy(D.normals[H]).multiplyScalar(U.x),S.copy(D.binormals[H]).multiplyScalar(U.y),R.copy(M[H]).add(w).add(S),B(R.x,R.y,R.z)):B(U.x,U.y,h/u*H)}for(let H=d-1;H>=0;H--){let ae=H/d,U=p*Math.cos(ae*Math.PI/2),ge=g*Math.sin(ae*Math.PI/2)+v;for(let oe=0,de=G.length;oe<de;oe++){let ce=ne(G[oe],y[oe],ge);B(ce.x,ce.y,h+U)}for(let oe=0,de=L.length;oe<de;oe++){let ce=L[oe];W=$[oe];for(let Me=0,ue=ce.length;Me<ue;Me++){let I=ne(ce[Me],W[Me],ge);x?B(I.x,I.y+M[u-1].y,M[u-1].x+U):B(I.x,I.y,h+U)}}}j(),k();function j(){let H=r.length/3;if(f){let ae=0,U=P*ae;for(let ge=0;ge<V;ge++){let oe=N[ge];z(oe[2]+U,oe[1]+U,oe[0]+U)}ae=u+d*2,U=P*ae;for(let ge=0;ge<V;ge++){let oe=N[ge];z(oe[0]+U,oe[1]+U,oe[2]+U)}}else{for(let ae=0;ae<V;ae++){let U=N[ae];z(U[2],U[1],U[0])}for(let ae=0;ae<V;ae++){let U=N[ae];z(U[0]+P*u,U[1]+P*u,U[2]+P*u)}}n.addGroup(H,r.length/3-H,0)}function k(){let H=r.length/3,ae=0;J(G,ae),ae+=G.length;for(let U=0,ge=L.length;U<ge;U++){let oe=L[U];J(oe,ae),ae+=oe.length}n.addGroup(H,r.length/3-H,1)}function J(H,ae){let U=H.length;for(;--U>=0;){let ge=U,oe=U-1;oe<0&&(oe=H.length-1);for(let de=0,ce=u+d*2;de<ce;de++){let Me=P*de,ue=P*(de+1),I=ae+ge+Me,A=ae+oe+Me,Y=ae+oe+ue,K=ae+ge+ue;X(I,A,Y,K)}}}function B(H,ae,U){c.push(H),c.push(ae),c.push(U)}function z(H,ae,U){re(H),re(ae),re(U);let ge=r.length/3,oe=_.generateTopUV(n,r,ge-3,ge-2,ge-1);xe(oe[0]),xe(oe[1]),xe(oe[2])}function X(H,ae,U,ge){re(H),re(ae),re(ge),re(ae),re(U),re(ge);let oe=r.length/3,de=_.generateSideWallUV(n,r,oe-6,oe-3,oe-2,oe-1);xe(de[0]),xe(de[1]),xe(de[3]),xe(de[1]),xe(de[2]),xe(de[3])}function re(H){r.push(c[H*3+0]),r.push(c[H*3+1]),r.push(c[H*3+2])}function xe(H){s.push(H.x),s.push(H.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return dx(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new mc[r.type]().fromJSON(r)),new i(n,e.options)}},fx={generateTopUV:function(i,e,t,n,r){let s=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[r*3],u=e[r*3+1];return[new De(s,o),new De(a,c),new De(l,u)]},generateSideWallUV:function(i,e,t,n,r,s){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[r*3],p=e[r*3+1],g=e[r*3+2],v=e[s*3],d=e[s*3+1],m=e[s*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new De(o,1-c),new De(l,1-h),new De(f,1-g),new De(v,1-m)]:[new De(a,1-c),new De(u,1-h),new De(p,1-g),new De(d,1-m)]}};function dx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ja=class i extends Tt{constructor(e=.5,t=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);let a=[],c=[],l=[],u=[],h=e,f=(t-e)/r,p=new Z,g=new De;for(let v=0;v<=r;v++){for(let d=0;d<=n;d++){let m=s+d/n*o;p.x=h*Math.cos(m),p.y=h*Math.sin(m),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,u.push(g.x,g.y)}h+=f}for(let v=0;v<r;v++){let d=v*(n+1);for(let m=0;m<n;m++){let _=m+d,M=_,x=_+n+1,D=_+n+2,S=_+1;a.push(M,x,S),a.push(x,D,S)}}this.setIndex(a),this.setAttribute("position",new St(c,3)),this.setAttribute("normal",new St(l,3)),this.setAttribute("uv",new St(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Qa=class i extends Tt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new Z,f=new Z,p=[],g=[],v=[],d=[];for(let m=0;m<=n;m++){let _=[],M=m/n,x=0;m===0&&o===0?x=.5/t:m===n&&c===Math.PI&&(x=-.5/t);for(let D=0;D<=t;D++){let S=D/t;h.x=-e*Math.cos(r+S*s)*Math.sin(o+M*a),h.y=e*Math.cos(o+M*a),h.z=e*Math.sin(r+S*s)*Math.sin(o+M*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),d.push(S+x,1-M),_.push(l++)}u.push(_)}for(let m=0;m<n;m++)for(let _=0;_<t;_++){let M=u[m][_+1],x=u[m][_],D=u[m+1][_],S=u[m+1][_+1];(m!==0||o>0)&&p.push(M,x,S),(m!==n-1||c<Math.PI)&&p.push(x,D,S)}this.setIndex(p),this.setAttribute("position",new St(g,3)),this.setAttribute("normal",new St(v,3)),this.setAttribute("uv",new St(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Gn=class extends yi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gc,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var eo=class extends yi{static get type(){return"MeshPhongMaterial"}constructor(e){super(),this.isMeshPhongMaterial=!0,this.color=new rt(16777215),this.specular=new rt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gc,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=Nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Ra(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function px(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Hr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yc=class extends Hr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dh,endingEnd:Dh}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Lh:s=e,a=2*t-n;break;case Uh:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Lh:o=e,c=2*n-t;break;case Uh:o=1,c=n+r[1]-r[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(r-t),v=g*g,d=v*g,m=-f*d+2*f*v-f*g,_=(1+f)*d+(-1.5-2*f)*v+(-.5+f)*g+1,M=(-1-p)*d+(1.5+p)*v+.5*g,x=p*d-p*v;for(let D=0;D!==a;++D)s[D]=m*o[u+D]+_*o[l+D]+M*o[c+D]+x*o[h+D];return s}},_c=class extends Hr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(r-t),h=1-u;for(let f=0;f!==a;++f)s[f]=o[l+f]*h+o[c+f]*u;return s}},Mc=class extends Hr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Wn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ra(t,this.TimeBufferType),this.values=Ra(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ra(e.times,Array),values:Ra(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _c(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Na:t=this.InterpolantFactoryMethodDiscrete;break;case Kl:t=this.InterpolantFactoryMethodLinear;break;case Uo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Na;case this.InterpolantFactoryMethodLinear:return Kl;case this.InterpolantFactoryMethodSmooth:return Uo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&px(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Uo,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let h=a*n,f=h-n,p=h+n;for(let g=0;g!==n;++g){let v=t[h+g];if(v!==t[f+g]||v!==t[p+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[h+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=Kl;var nr=class extends Wn{constructor(e,t,n){super(e,t,n)}};nr.prototype.ValueTypeName="bool";nr.prototype.ValueBufferType=Array;nr.prototype.DefaultInterpolation=Na;nr.prototype.InterpolantFactoryMethodLinear=void 0;nr.prototype.InterpolantFactoryMethodSmooth=void 0;var bc=class extends Wn{};bc.prototype.ValueTypeName="color";var wc=class extends Wn{};wc.prototype.ValueTypeName="number";var Sc=class extends Hr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)Vn.slerpFlat(s,0,o,l-a,o,l,c);return s}},to=class extends Wn{InterpolantFactoryMethodLinear(e){return new Sc(this.times,this.values,this.getValueSize(),e)}};to.prototype.ValueTypeName="quaternion";to.prototype.InterpolantFactoryMethodSmooth=void 0;var ir=class extends Wn{constructor(e,t,n){super(e,t,n)}};ir.prototype.ValueTypeName="string";ir.prototype.ValueBufferType=Array;ir.prototype.DefaultInterpolation=Na;ir.prototype.InterpolantFactoryMethodLinear=void 0;ir.prototype.InterpolantFactoryMethodSmooth=void 0;var Tc=class extends Wn{};Tc.prototype.ValueTypeName="vector";var zu={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ac=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let p=l[h],g=l[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null}}},mx=new Ac,Gr=class{constructor(e){this.manager=e!==void 0?e:mx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Gr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ec=class extends Gr{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=zu.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a=bs("img");function c(){u(),zu.add(e,this),t&&t(this),s.manager.itemEnd(e)}function l(h){u(),r&&r(h),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}};var Ns=class extends Gr{constructor(e){super(e)}load(e,t,n,r){let s=new Ht,o=new Ec(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},zs=class extends rn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},no=class extends zs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new rt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},hl=new pt,Fu=new Z,ku=new Z,io=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Es,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Fu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Fu),ku.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ku),t.updateMatrixWorld(),hl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(hl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ou=new pt,hs=new Z,ul=new Z,Cc=class extends io{constructor(){super(new Ot(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new De(4,2),this._viewportCount=6,this._viewports=[new yt(2,1,1,1),new yt(0,1,1,1),new yt(3,1,1,1),new yt(1,1,1,1),new yt(3,0,1,1),new yt(1,0,1,1)],this._cubeDirections=[new Z(1,0,0),new Z(-1,0,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,1,0),new Z(0,-1,0)],this._cubeUps=[new Z(0,1,0),new Z(0,1,0),new Z(0,1,0),new Z(0,1,0),new Z(0,0,1),new Z(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),hs.setFromMatrixPosition(e.matrixWorld),n.position.copy(hs),ul.copy(n.position),ul.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ul),n.updateMatrixWorld(),r.makeTranslation(-hs.x,-hs.y,-hs.z),Ou.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ou)}},ro=class extends zs{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Cc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Rc=class extends io{constructor(){super(new Fi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},so=class extends zs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new Rc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Wr=class extends Tt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Yc="\\[\\]\\.:\\/",gx=new RegExp("["+Yc+"]","g"),Kc="[^"+Yc+"]",vx="[^"+Yc.replace("\\.","")+"]",xx=/((?:WC+[\/:])*)/.source.replace("WC",Kc),yx=/(WCOD+)?/.source.replace("WCOD",vx),_x=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kc),Mx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kc),bx=new RegExp("^"+xx+yx+_x+Mx+"$"),wx=["material","materials","bones","map"],Ic=class{constructor(e,t,n){let r=n||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ft=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(gx,"")}static parseTrackName(e){let t=bx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);wx.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=Ic;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dy=new Float32Array(1);var Bu=new pt,ao=class{constructor(e,t,n=0,r=1/0){this.ray=new ws(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Ss,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Bu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bu),this}intersectObject(e,t=!0,n=[]){return Pc(e,this,n,t),n.sort(Vu),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Pc(e[r],this,n,t);return n.sort(Vu),n}};function Vu(i,e){return i.distance-e.distance}function Pc(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let o=0,a=s.length;o<a;o++)Pc(s[o],e,t,!0)}}var oo=class{constructor(){this.type="ShapePath",this.color=new rt,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new Ps,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,r){return this.currentPath.quadraticCurveTo(e,t,n,r),this}bezierCurveTo(e,t,n,r,s,o){return this.currentPath.bezierCurveTo(e,t,n,r,s,o),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(m){let _=[];for(let M=0,x=m.length;M<x;M++){let D=m[M],S=new Rr;S.curves=D.curves,_.push(S)}return _}function n(m,_){let M=_.length,x=!1;for(let D=M-1,S=0;S<M;D=S++){let w=_[D],R=_[S],T=R.x-w.x,E=R.y-w.y;if(Math.abs(E)>Number.EPSILON){if(E<0&&(w=_[S],T=-T,R=_[D],E=-E),m.y<w.y||m.y>R.y)continue;if(m.y===w.y){if(m.x===w.x)return!0}else{let L=E*(m.x-w.x)-T*(m.y-w.y);if(L===0)return!0;if(L<0)continue;x=!x}}else{if(m.y!==w.y)continue;if(R.x<=m.x&&m.x<=w.x||w.x<=m.x&&m.x<=R.x)return!0}}return x}let r=Ir.isClockWise,s=this.subPaths;if(s.length===0)return[];let o,a,c,l=[];if(s.length===1)return a=s[0],c=new Rr,c.curves=a.curves,l.push(c),l;let u=!r(s[0].getPoints());u=e?!u:u;let h=[],f=[],p=[],g=0,v;f[g]=void 0,p[g]=[];for(let m=0,_=s.length;m<_;m++)a=s[m],v=a.getPoints(),o=r(v),o=e?!o:o,o?(!u&&f[g]&&g++,f[g]={s:new Rr,p:v},f[g].s.curves=a.curves,u&&g++,p[g]=[]):p[g].push({h:a,p:v[0]});if(!f[0])return t(s);if(f.length>1){let m=!1,_=0;for(let M=0,x=f.length;M<x;M++)h[M]=[];for(let M=0,x=f.length;M<x;M++){let D=p[M];for(let S=0;S<D.length;S++){let w=D[S],R=!0;for(let T=0;T<f.length;T++)n(w.p,f[T].p)&&(M!==T&&_++,R?(R=!1,h[T].push(w)):m=!0);R&&h[M].push(w)}}_>0&&m===!1&&(p=h)}let d;for(let m=0,_=f.length;m<_;m++){c=f[m].s,l.push(c),d=p[m];for(let M=0,x=d.length;M<x;M++)c.holes.push(d[M].h)}return l}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var mo=class{constructor(e){this.isFont=!0,this.type="Font",this.data=e}generateShapes(e,t=100){let n=[],r=Sx(e,t,this.data);for(let s=0,o=r.length;s<o;s++)n.push(...r[s].toShapes());return n}};function Sx(i,e,t){let n=Array.from(i),r=e/t.resolution,s=(t.boundingBox.yMax-t.boundingBox.yMin+t.underlineThickness)*r,o=[],a=0,c=0;for(let l=0;l<n.length;l++){let u=n[l];if(u===`
`)a=0,c-=s;else{let h=Tx(u,r,a,c,t);a+=h.offsetX,o.push(h.path)}}return o}function Tx(i,e,t,n,r){let s=r.glyphs[i]||r.glyphs["?"];if(!s){console.error('THREE.Font: character "'+i+'" does not exists in font family '+r.familyName+".");return}let o=new oo,a,c,l,u,h,f,p,g;if(s.o){let v=s._cachedOutline||(s._cachedOutline=s.o.split(" "));for(let d=0,m=v.length;d<m;)switch(v[d++]){case"m":a=v[d++]*e+t,c=v[d++]*e+n,o.moveTo(a,c);break;case"l":a=v[d++]*e+t,c=v[d++]*e+n,o.lineTo(a,c);break;case"q":l=v[d++]*e+t,u=v[d++]*e+n,h=v[d++]*e+t,f=v[d++]*e+n,o.quadraticCurveTo(h,f,l,u);break;case"b":l=v[d++]*e+t,u=v[d++]*e+n,h=v[d++]*e+t,f=v[d++]*e+n,p=v[d++]*e+t,g=v[d++]*e+n,o.bezierCurveTo(h,f,p,g,l,u);break}}return{offsetX:s.ha*e,path:o}}var hf={glyphs:{0:{x_min:51,x_max:779,ha:828,o:"m 415 -26 q 142 129 242 -26 q 51 476 51 271 q 141 825 51 683 q 415 984 242 984 q 687 825 585 984 q 779 476 779 682 q 688 131 779 271 q 415 -26 587 -26 m 415 137 q 529 242 485 137 q 568 477 568 338 q 530 713 568 619 q 415 821 488 821 q 303 718 344 821 q 262 477 262 616 q 301 237 262 337 q 415 137 341 137 "},1:{x_min:197.609375,x_max:628,ha:828,o:"m 628 0 l 434 0 l 434 674 l 197 674 l 197 810 q 373 837 318 810 q 468 984 450 876 l 628 984 l 628 0 "},2:{x_min:64,x_max:764,ha:828,o:"m 764 685 q 675 452 764 541 q 484 325 637 415 q 307 168 357 250 l 754 168 l 754 0 l 64 0 q 193 301 64 175 q 433 480 202 311 q 564 673 564 576 q 519 780 564 737 q 416 824 475 824 q 318 780 358 824 q 262 633 270 730 l 80 633 q 184 903 80 807 q 415 988 276 988 q 654 907 552 988 q 764 685 764 819 "},3:{x_min:61,x_max:767,ha:828,o:"m 767 290 q 653 51 767 143 q 402 -32 548 -32 q 168 48 262 -32 q 61 300 61 140 l 250 300 q 298 173 250 219 q 405 132 343 132 q 514 169 471 132 q 563 282 563 211 q 491 405 563 369 q 343 432 439 432 l 343 568 q 472 592 425 568 q 534 701 534 626 q 493 793 534 758 q 398 829 453 829 q 306 789 344 829 q 268 669 268 749 l 80 669 q 182 909 80 823 q 410 986 274 986 q 633 916 540 986 q 735 719 735 840 q 703 608 735 656 q 615 522 672 561 q 727 427 687 486 q 767 290 767 369 "},4:{x_min:53,x_max:775.21875,ha:828,o:"m 775 213 l 660 213 l 660 0 l 470 0 l 470 213 l 53 213 l 53 384 l 416 958 l 660 958 l 660 370 l 775 370 l 775 213 m 474 364 l 474 786 l 204 363 l 474 364 "},5:{x_min:59,x_max:767,ha:828,o:"m 767 319 q 644 59 767 158 q 382 -29 533 -29 q 158 43 247 -29 q 59 264 59 123 l 252 264 q 295 165 252 201 q 400 129 339 129 q 512 172 466 129 q 564 308 564 220 q 514 437 564 387 q 398 488 464 488 q 329 472 361 488 q 271 420 297 456 l 93 428 l 157 958 l 722 958 l 722 790 l 295 790 l 271 593 q 348 635 306 621 q 431 649 389 649 q 663 551 560 649 q 767 319 767 453 "},6:{x_min:57,x_max:771,ha:828,o:"m 744 734 l 544 734 q 500 802 533 776 q 425 828 466 828 q 315 769 359 828 q 264 571 264 701 q 451 638 343 638 q 691 537 602 638 q 771 315 771 449 q 683 79 771 176 q 420 -29 586 -29 q 134 123 227 -29 q 57 455 57 250 q 184 865 57 721 q 452 988 293 988 q 657 916 570 988 q 744 734 744 845 m 426 128 q 538 178 498 128 q 578 300 578 229 q 538 422 578 372 q 415 479 493 479 q 303 430 342 479 q 264 313 264 381 q 308 184 264 240 q 426 128 352 128 "},7:{x_min:65.28125,x_max:762.5,ha:828,o:"m 762 808 q 521 435 604 626 q 409 0 438 244 l 205 0 q 313 422 227 234 q 548 789 387 583 l 65 789 l 65 958 l 762 958 l 762 808 "},8:{x_min:57,x_max:770,ha:828,o:"m 625 516 q 733 416 697 477 q 770 284 770 355 q 675 69 770 161 q 415 -29 574 -29 q 145 65 244 -29 q 57 273 57 150 q 93 413 57 350 q 204 516 130 477 q 112 609 142 556 q 83 718 83 662 q 177 905 83 824 q 414 986 272 986 q 650 904 555 986 q 745 715 745 822 q 716 608 745 658 q 625 516 688 558 m 414 590 q 516 624 479 590 q 553 706 553 659 q 516 791 553 755 q 414 828 480 828 q 311 792 348 828 q 275 706 275 757 q 310 624 275 658 q 414 590 345 590 m 413 135 q 527 179 487 135 q 564 279 564 218 q 525 386 564 341 q 411 436 482 436 q 298 387 341 436 q 261 282 261 344 q 300 178 261 222 q 413 135 340 135 "},9:{x_min:58,x_max:769,ha:828,o:"m 769 492 q 646 90 769 232 q 384 -33 539 -33 q 187 35 271 -33 q 83 224 98 107 l 282 224 q 323 154 286 182 q 404 127 359 127 q 513 182 471 127 q 563 384 563 248 q 475 335 532 355 q 372 315 418 315 q 137 416 224 315 q 58 642 58 507 q 144 877 58 781 q 407 984 239 984 q 694 827 602 984 q 769 492 769 699 m 416 476 q 525 521 488 476 q 563 632 563 566 q 521 764 563 709 q 403 826 474 826 q 297 773 337 826 q 258 649 258 720 q 295 530 258 577 q 416 476 339 476 "},"+":{x_min:43,x_max:784,ha:828,o:"m 784 353 l 483 353 l 483 0 l 343 0 l 343 353 l 43 353 l 43 489 l 343 489 l 343 840 l 483 840 l 483 489 l 784 489 l 784 353 "}},resolution:1e3,boundingBox:{yMin:-333,xMin:-162,yMax:1216,xMax:1681},underlineThickness:50,familyName:"Night Five Figures"};var{clamp:Ax,smoothstep:Zc}=Un;function Ex(){let i=new mo(hf),e={};for(let t of"+0123456789"){let n=new Ja(i.generateShapes(t,1),{depth:.29,curveSegments:5,bevelThickness:.024,bevelSize:.018,bevelSegments:2});n.center(),n.applyMatrix4(new pt().makeShear(0,0,.115,0,0,0)),e[t]=n}return e}function uf(i,e){return new xt({transparent:!0,uniforms:{opacity:i,accent:{value:e}},vertexShader:`varying vec3 N; varying vec3 local;
   void main(){
    local=position;N=normal;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,fragmentShader:`varying vec3 N; varying vec3 local;
   uniform float opacity,accent;
   void main(){
    vec3 n=normalize(N);
    float face=smoothstep(.72,.999,n.z);
    float bevel=smoothstep(.01,.65,n.z)*(1.-face);
    vec3 front=mix(vec3(.94,.975,1.),vec3(1.,.686,.32),accent);
    vec3 metal=mix(vec3(.126,.219,.329),vec3(.31,.145,.048),accent);
    vec3 side=metal*(1.12+.6*n.y+.3*n.x);
    side+=bevel*(.36+.44*n.y+.15*n.x);
    gl_FragColor=vec4(mix(side,front*(.948+.12*local.y),face),opacity);
   }`})}function ff(i,e){let t=new An,n=new Vt,r=new Vt;t.add(n),n.add(r);let s={value:0},o=uf(s,0),a=uf(s,1),c=Ex(),l=[],u=new at(new ln(1,1),new xt({transparent:!0,depthWrite:!1,uniforms:{opacity:s},vertexShader:`varying vec2 q;
   void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 q;uniform float opacity;
   void main(){gl_FragColor=vec4(.02,.045,.086,(1.-smoothstep(.0,1.,length(q)))*opacity*.68);}`}));u.renderOrder=-2,r.add(u);let h=new mn({transparent:!0,depthWrite:!1,color:16762248}),f=new at(new ja(.084,.137,20),h),p=new at(new ln(1,.039),h);n.add(f,p);let g=new Z,v=new Z,d=new Z,m=new Z,_=-1,M=0,x="";function D(w){if(x!==w){for(x=w;l.length<x.length;){let R=new at(c[0],l.length?o:a);l.push(R),r.add(R)}l.forEach((R,T)=>{R.visible=T<x.length,R.visible&&(R.geometry=c[x[T]],R.position.set((T-(x.length-1)*.5)*.8,0,0),R.scale.setScalar(T?1:.75))}),u.scale.set(x.length*.88+2,2.52,1),u.position.set(0,-.08,-.21)}}function S(w,R,T,E,L){let F=R.pot>0,N=F?Zc(R.time,0,.22):Zc(R.result,1.1,1.92);if(n.visible=E&&N>0,!n.visible){_=-1,M=0;return}g.setFromMatrixPosition(e[2].matrixWorld),v.setFromMatrixPosition(e[3].matrixWorld);let G=g.distanceTo(w.position)-v.distanceTo(w.position),ne=G>0?3:2;if(_<0||L?(_=ne,M=1):ne!==_&&Math.abs(G)>.055?(M=Math.max(0,M-T*12),M||(_=ne)):M=Math.min(1,M+T*9),n.position.copy(_===2?g:v),d.copy(n.position).applyMatrix4(w.matrixWorldInverse),d.z>-.3){n.visible=!1;return}let P=-2*d.z/(innerHeight*w.projectionMatrix.elements[5]),V=Ax(.171,Math.min(18,innerWidth/26)*P,34*P),C=_===2?-1:1;m.subVectors(v,g).normalize().transformDirection(w.matrixWorldInverse);let y=C*(m.x>=0?1:-1);n.quaternion.copy(w.quaternion),n.scale.setScalar(V),s.value=N*Zc(M,0,1),h.opacity=s.value*.86,D("+"+Math.floor(F?R.pot:R.last));let $=y*(1.1+.47*Math.abs(m.x)),W=-.89+.44*(1-N),q=Math.hypot($,W);p.scale.x=q-.22,p.rotation.z=Math.atan2(W,$),p.position.set($*.53,W*.53,0),r.position.set($+y*(.28+x.length*.396),W-.12,.06),r.rotation.set(-.29,y*.34+.11*m.z,-.042*y,"YXZ"),i.clearDepth(),i.render(t,w)}return{draw:S,anchor:n,caption:r,get hub(){return _},get text(){return x},get alpha(){return s.value}}}var $c=(i,e,t)=>Math.max(e,Math.min(i,t)),ks=i=>(i=$c(i,0,1),i*i*(3-2*i)),Cx=new Intl.NumberFormat("ru-RU",{maximumFractionDigits:0}),Os=i=>Cx.format(Math.floor(i)),df="#f2f5f4",pf="#ced9df",go="#ffc18c",mf='"Helvetica Neue",Arial,sans-serif';function Kr(i,e,t,n,r,s,o=500,a="center"){i.textAlign=a,i.fillStyle=s,i.font=o+" "+r+"px "+mf,i.fillText(n,e,t)}function gf(i,e,t,n,r,s){i.save(),i.translate(e,t),i.scale(n,r);let o=i.createRadialGradient(0,0,0,0,0,1);o.addColorStop(0,"rgba(9,17,27,"+s+")"),o.addColorStop(.52,"rgba(9,17,27,"+s*.64+")"),o.addColorStop(1,"rgba(9,17,27,0)"),i.fillStyle=o,i.fillRect(-1,-1,2,2),i.restore()}function Rx(i,e,t,n,r,s){i.clearRect(0,0,232,134),gf(i,123,76,120,67,r?.68:.34),i.save(),i.shadowColor="#080e18",i.shadowBlur=6,i.shadowOffsetY=1,Kr(i,143,84,String(t),s?59:66,df,300,"right"),Kr(i,159,57,String(n),21,go,500,"left"),Kr(i,158,82,"\u043A\u043C/\u0447",15,pf,400,"left"),i.shadowBlur=2;let o=53,a=140,c=$c(e.rpm/7e3,0,1),l=c>.865;i.fillStyle="#dae5e85e",i.fillRect(o,100,a,1.3),i.fillStyle=l?"#ff8b67":go,i.fillRect(o,99.5,c*a,2);for(let u=0;u<=7;u++)i.fillStyle=u>5?"#ffad88c2":"#eef4f69c",i.fillRect(o+u*20,94,1.25,3);i.fillStyle="#d2e3edb0",i.fillRect(o,106,e.throttle*64,1.25),i.fillStyle="#ff9979",i.fillRect(o+a,106,-Math.max(e.hand,e.brake)*64,1.25),i.restore()}function Ix(i,e,t,n){i.clearRect(0,0,362,99);let r=e.pot>0;if(!r&&!e.result)return;let s=r?ks(e.time/.24):ks(e.result/.53)*(n?ks((1.14-e.result)/.21):1),o=n&&r,a=o?Math.round(e.angle)+"\xB0":Os(r?e.pot:e.last),c=r?"\xD7"+e.mult:e.busted?"\u0421\u0440\u044B\u0432":"+"+Os(e.coins)+" \u20B5",l=o?"":r?Math.round(e.angle)+"\xB0":e.busted?"\u0417\u0430\u043D\u043E\u0441":"\u0418\u0442\u043E\u0433";i.save(),i.globalAlpha=s,gf(i,181,49,180,50,t?.63:.36),i.shadowColor="#080e17",i.shadowBlur=6,i.shadowOffsetY=1;let u=o?22:a.length>7?26:33;i.font="500 "+u+"px "+mf;let h=Math.max(22,i.measureText(a).width/2);Kr(i,o?160:181,o?58:59,a,u,df),Kr(i,181-h-15,57,l,17,pf,400,"right"),Kr(i,o?193:181+h+15,57,c,19,e.busted?"#ff9b80":go,500,"left");let f=r?e.left/1.5:e.result/(n?1.14:2.2),p=o?47:h+55;i.fillStyle="#ecf2fa47",i.fillRect(181-p,73,p*2,1.5),i.fillStyle=r?"#e1ebefd2":go,i.fillRect(181-p*f,73,p*f*2,1.5),i.restore()}function vf(i,e,t,n,r,s){let o=document.createElement("div");o.id="telemetry",o.hidden=!0,document.getElementById("game").after(o);function a(_,M,x){let D=document.createElement("canvas"),S=D.getContext("2d");return D.width=_*2,D.height=M*2,D.className=x,S.scale(2,2),o.appendChild(D),S}let c=a(232,134,"rpm"),l=a(362,99,"combo"),u=document.createElement("div");u.id="balance",o.append(u);let h=ff(s,r),f="",p="",g="",v=-1,d="";function m(_,M,x,D){if(o.hidden=i.paused||!t.instruments||i.deck||x,o.hidden){h.draw(_,n,0,!1,!0),v=-1;return}let S=innerWidth,w=innerHeight,R=[S,w,M,i.day].join(),T=f!==R||v<0||i.time-v>.22||v>i.time,E=$c(i.time-v,0,.1);v=i.time,f!==R&&(f=R,o.classList.toggle("interior",!M),o.classList.toggle("day",i.day));let L=Math.round(Math.hypot(e.speed,e.lateral)*3.6),F=e.gear<0?"R":e.gear||"N",N=[L,F,M,i.day,e.rpm/35|0,e.throttle*30|0,e.brake*30|0,e.hand*30|0].join();N!==p&&(Rx(c,e,L,F,i.day,!M),p=N);let G=[M,i.day,n.pot|0,n.mult,n.left*70|0,n.last,n.result*60|0,n.busted,n.coins,Math.round(n.angle),Math.min(16,n.time*65|0)].join();G!==g&&(Ix(l,n,i.day,M),g=G);let ne=D+"|"+n.total;d!==ne&&(u.textContent=(n.total?Os(n.total)+" \u043E\u0447\u043A.    ":"")+Os(D)+" \u20B5",d=ne),u.style.opacity=String(n.result&&!n.busted?ks((2.2-n.result)/.24)*ks(n.result/.74):0),h.draw(_,n,E,M,T)}return Object.assign(m,{figures:h})}/*!
fflate - fast JavaScript compression/decompression
<https://101arrowz.github.io/fflate>
Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
version 0.8.2
*/var Rn=Uint8Array,Zr=Uint16Array,Px=Int32Array,xf=new Rn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),yf=new Rn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Dx=new Rn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),_f=function(i,e){for(var t=new Zr(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var r=new Px(t[30]),n=1;n<30;++n)for(var s=t[n];s<t[n+1];++s)r[s]=s-t[n]<<5|n;return{b:t,r}},Mf=_f(xf,2),bf=Mf.b,Lx=Mf.r;bf[28]=258,Lx[258]=28;var wf=_f(yf,0),Ux=wf.b,wy=wf.r,Qc=new Zr(32768);for(Rt=0;Rt<32768;++Rt)_i=(Rt&43690)>>1|(Rt&21845)<<1,_i=(_i&52428)>>2|(_i&13107)<<2,_i=(_i&61680)>>4|(_i&3855)<<4,Qc[Rt]=((_i&65280)>>8|(_i&255)<<8)>>1;var _i,Rt,Bs=(function(i,e,t){for(var n=i.length,r=0,s=new Zr(e);r<n;++r)i[r]&&++s[i[r]-1];var o=new Zr(e);for(r=1;r<e;++r)o[r]=o[r-1]+s[r-1]<<1;var a;if(t){a=new Zr(1<<e);var c=15-e;for(r=0;r<n;++r)if(i[r])for(var l=r<<4|i[r],u=e-i[r],h=o[i[r]-1]++<<u,f=h|(1<<u)-1;h<=f;++h)a[Qc[h]>>c]=l}else for(a=new Zr(n),r=0;r<n;++r)i[r]&&(a[r]=Qc[o[i[r]-1]++]>>15-i[r]);return a}),Vs=new Rn(288);for(Rt=0;Rt<144;++Rt)Vs[Rt]=8;var Rt;for(Rt=144;Rt<256;++Rt)Vs[Rt]=9;var Rt;for(Rt=256;Rt<280;++Rt)Vs[Rt]=7;var Rt;for(Rt=280;Rt<288;++Rt)Vs[Rt]=8;var Rt,Sf=new Rn(32);for(Rt=0;Rt<32;++Rt)Sf[Rt]=5;var Rt;var Nx=Bs(Vs,9,1);var zx=Bs(Sf,5,1),Jc=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},qn=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},jc=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},Fx=function(i){return(i+7)/8|0},kx=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new Rn(i.subarray(e,t))};var Ox=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Cn=function(i,e,t){var n=new Error(e||Ox[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,Cn),!t)throw n;return n},Tf=function(i,e,t,n){var r=i.length,s=n?n.length:0;if(!r||e.f&&!e.l)return t||new Rn(0);var o=!t,a=o||e.i!=2,c=e.i;o&&(t=new Rn(r*3));var l=function(xe){var H=t.length;if(xe>H){var ae=new Rn(Math.max(H*2,xe));ae.set(t),t=ae}},u=e.f||0,h=e.p||0,f=e.b||0,p=e.l,g=e.d,v=e.m,d=e.n,m=r*8;do{if(!p){u=qn(i,h,1);var _=qn(i,h+1,3);if(h+=3,_)if(_==1)p=Nx,g=zx,v=9,d=5;else if(_==2){var S=qn(i,h,31)+257,w=qn(i,h+10,15)+4,R=S+qn(i,h+5,31)+1;h+=14;for(var T=new Rn(R),E=new Rn(19),L=0;L<w;++L)E[Dx[L]]=qn(i,h+L*3,7);h+=w*3;for(var F=Jc(E),N=(1<<F)-1,G=Bs(E,F,1),L=0;L<R;){var ne=G[qn(i,h,N)];h+=ne&15;var M=ne>>4;if(M<16)T[L++]=M;else{var P=0,V=0;for(M==16?(V=3+qn(i,h,3),h+=2,P=T[L-1]):M==17?(V=3+qn(i,h,7),h+=3):M==18&&(V=11+qn(i,h,127),h+=7);V--;)T[L++]=P}}var C=T.subarray(0,S),y=T.subarray(S);v=Jc(C),d=Jc(y),p=Bs(C,v,1),g=Bs(y,d,1)}else Cn(1);else{var M=Fx(h)+4,x=i[M-4]|i[M-3]<<8,D=M+x;if(D>r){c&&Cn(0);break}a&&l(f+x),t.set(i.subarray(M,D),f),e.b=f+=x,e.p=h=D*8,e.f=u;continue}if(h>m){c&&Cn(0);break}}a&&l(f+131072);for(var $=(1<<v)-1,W=(1<<d)-1,q=h;;q=h){var P=p[jc(i,h)&$],Q=P>>4;if(h+=P&15,h>m){c&&Cn(0);break}if(P||Cn(2),Q<256)t[f++]=Q;else if(Q==256){q=h,p=null;break}else{var j=Q-254;if(Q>264){var L=Q-257,k=xf[L];j=qn(i,h,(1<<k)-1)+bf[L],h+=k}var J=g[jc(i,h)&W],B=J>>4;J||Cn(3),h+=J&15;var y=Ux[B];if(B>3){var k=yf[B];y+=jc(i,h)&(1<<k)-1,h+=k}if(h>m){c&&Cn(0);break}a&&l(f+131072);var z=f+j;if(f<y){var X=s-y,re=Math.min(y,z);for(X+f<0&&Cn(3);f<re;++f)t[f]=n[X+f]}for(;f<z;++f)t[f]=t[f-y]}}e.l=p,e.p=q,e.b=f,e.f=u,p&&(u=1,e.m=v,e.d=g,e.n=d)}while(!u);return f!=t.length&&o?kx(t,0,f):t.subarray(0,f)};var Bx=new Rn(0);var Vx=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&Cn(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},Hx=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0};var Gx=function(i,e){return((i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31)&&Cn(6,"invalid zlib data"),(i[1]>>5&1)==+!e&&Cn(6,"invalid zlib data: "+(i[1]&32?"need":"unexpected")+" dictionary"),(i[1]>>3&4)+2};function Af(i,e){var t=Vx(i);return t+8>i.length&&Cn(6,"invalid gzip data"),Tf(i.subarray(t,-8),{i:2},e&&e.out||new Rn(Hx(i)),e&&e.dictionary)}function ei(i,e){return Tf(i.subarray(Gx(i,e&&e.dictionary),-4),{i:2},e&&e.out,e&&e.dictionary)}var Wx=typeof TextDecoder<"u"&&new TextDecoder,qx=0;try{Wx.decode(Bx,{stream:!0}),qx=1}catch{}var eh=globalThis.__data.designs;var rr={interior:["\u041E\u0431\u0438\u0432\u043A\u0430 \u0441\u0430\u043B\u043E\u043D\u0430",["\u0413\u0440\u0430\u0444\u0438\u0442","#38383a"],["\u041A\u043E\u043D\u044C\u044F\u043A","#a45a2e"],["\u0411\u043E\u0440\u0434\u043E\u0432\u0430\u044F","#762531"],["\u041F\u0435\u0441\u043E\u0447\u043D\u0430\u044F","#ccae8a"],["\u041E\u043A\u0435\u0430\u043D","#2e4e6a"],["\u041E\u043B\u0438\u0432\u0430","#566149"]],inserts:["\u0412\u0441\u0442\u0430\u0432\u043A\u0438",["\u041E\u0440\u0435\u0445","#824530"],["\u0427\u0451\u0440\u043D\u044B\u0439 \u044F\u0441\u0435\u043D\u044C","#312e2e"],["\u0410\u043B\u044E\u043C\u0438\u043D\u0438\u0439","#b6c0c6"],["\u041A\u0430\u0440\u0431\u043E\u043D","#4b535c"]],wrap:["\u041A\u043E\u0436\u0430 \u0440\u0443\u043B\u044F",["\u0427\u0451\u0440\u043D\u0430\u044F","#2b292a"],["\u0428\u043E\u043A\u043E\u043B\u0430\u0434","#693921"],["\u0411\u043E\u0440\u0434\u043E\u0432\u0430\u044F","#862031"],["\u0414\u044B\u043C\u0447\u0430\u0442\u0430\u044F","#636873"],["\u0421\u043B\u043E\u043D\u043E\u0432\u0430\u044F \u043A\u043E\u0441\u0442\u044C","#d4c3a6"]],seam:["\u0421\u0442\u0440\u043E\u0447\u043A\u0430",["\u041B\u044C\u043D\u044F\u043D\u0430\u044F","#998777"],["\u041A\u0440\u0430\u0441\u043D\u0430\u044F","#eb3535"],["\u0417\u043E\u043B\u043E\u0442\u0430\u044F","#e29948"],["\u0413\u043E\u043B\u0443\u0431\u0430\u044F","#419cc5"],["\u0411\u0435\u043B\u0430\u044F","#ece2d5"]],gloves:["\u041F\u0435\u0440\u0447\u0430\u0442\u043A\u0438",["\u0413\u0440\u0430\u0444\u0438\u0442","#484445"],["\u041E\u0440\u0435\u0445\u043E\u0432\u044B\u0435","#ae5a2c"],["\u041A\u0440\u0430\u0441\u043D\u044B\u0435","#bf1c29"],["\u0427\u0451\u0440\u043D\u044B\u0435","#201f24"],["\u041A\u0440\u0435\u043C\u043E\u0432\u044B\u0435","#d6c6a9"],["\u0421\u0438\u043D\u0438\u0435","#274e98"]],texture:["\u0424\u0430\u043A\u0442\u0443\u0440\u0430 \u043F\u0435\u0440\u0447\u0430\u0442\u043E\u043A",["\u0413\u043B\u0430\u0434\u043A\u0430\u044F \u043A\u043E\u0436\u0430","\u041A\u043E\u0436\u0430"],["\u041F\u0435\u0440\u0444\u043E\u0440\u0430\u0446\u0438\u044F","\u041F\u0435\u0440\u0444\u043E\u0440\u0430\u0446\u0438\u044F"],["\u0417\u0430\u043C\u0448\u0430","\u0417\u0430\u043C\u0448\u0430"]],jacket:["\u0420\u0443\u043A\u0430\u0432\u0430",["\u0422\u0451\u043C\u043D\u043E-\u0441\u0438\u043D\u0438\u0435","#303540"],["\u0427\u0451\u0440\u043D\u044B\u0435","#191a1e"],["\u0425\u0430\u043A\u0438","#56604a"],["\u0421\u0432\u0435\u0442\u043B\u044B\u0435","#a59d90"],["\u0412\u0438\u043D\u043D\u044B\u0435","#692437"]],fresh:["\u0410\u0440\u043E\u043C\u0430\u0442\u0438\u0437\u0430\u0442\u043E\u0440",["\u0425\u0432\u043E\u044F","\u0401\u043B\u043E\u0447\u043A\u0430"],["\u0412\u0438\u0448\u043D\u044F","\u0412\u0438\u0448\u043D\u0438"],["\u041D\u043E\u0447\u043D\u043E\u0439 \u0434\u0436\u0430\u0437","\u0412\u0438\u043D\u0438\u043B"],["\u041A\u0435\u0434\u0440","\u0424\u043B\u0430\u043A\u043E\u043D"],["\u0426\u0438\u0442\u0440\u0443\u0441","\u041A\u0430\u0441\u0441\u0435\u0442\u0430"],["\u0411\u0435\u0437 \u043F\u043E\u0434\u0432\u0435\u0441\u043A\u0438","\u0421\u043D\u044F\u0442\u044C"]]},vo=Object.fromEntries(Object.keys(rr).map(i=>[i,0]));function Ef(i){for(let e in rr)(!Number.isInteger(i[e])||i[e]<0||i[e]>=rr[e].length-1)&&(i[e]=0)}function th(i,e){return new rt(rr[i][1+e][1])}function Xx(i,e){let t=ei(Uint8Array.from(atob(e),a=>a.charCodeAt(0))),n=new DataView(t.buffer,t.byteOffset,t.byteLength),r=new Tt,s=new Float32Array(3*i),o=new Int8Array(3*i);for(let a=0;a<i;a++)for(let c=0;c<3;c++)s[3*a+c]=n.getInt16(9*a+2*c,!0)/1e5,o[3*a+c]=n.getInt8(9*a+6+c);return r.setAttribute("position",new ct(s,3)),r.setAttribute("normal",new ct(o,3,!0)),r.setIndex(new ct(new Uint16Array(t.slice(9*i+i%2).buffer),1)),r}var Yx=[];function nh(i,e=!1){let t=i.children.filter(o=>!o.userData.code),n={},r=-1,s;return(o,a)=>{if(o!==r){if(s&&(s.visible=!1),!e){i.visible=o!==5;for(let c of t)c.visible=o===0||c.name.endsWith("\u2022 thread")}if(r=o,s=n[o],!s&&eh[o-1]){s=n[o]=new Vt,s.name="\u0410\u0440\u043E\u043C\u0430\u0442\u0438\u0437\u0430\u0442\u043E\u0440 \u2022 "+rr.fresh[o+1][1],i.add(s);let c=Yx[o]??=[];eh[o-1].forEach(([l,u,h,f,p,g],v)=>{let d=c[v]??=Xx(p,g),m=e?new mn({color:u}):new Gn({color:u,roughness:h,metalness:f,envMapIntensity:.35,emissive:u,emissiveIntensity:.047}),_=new at(d,m);_.castShadow=_.receiveShadow=!e,_.name=l,_.userData.color=u,s.add(_)})}s&&(s.visible=!0)}if(e&&s&&s.userData.day!==a){for(let c of s.children)c.material.color.setHex(c.userData.color).multiplyScalar(a?.68:.17);s.userData.day=a}}}function Kx(i){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d"),n=t.createImageData(512,512),r=8;for(let o=0;o<512;o++)for(let a=0;a<512;a++){let c=(o*512+a)*4;r=Math.imul(r,1664525)+1013904223>>>0;let l=r/4294967296,u=a+o+512>>3,h=o-a+512>>3,f=(u+h*3)%4<2,p=(f?a+o+512:o-a+512)%8,g=i?88+(f?38:4)+57*Math.sin(Math.PI*p/8)+13*(p%2)+l*7:174+14*Math.sin(o*4.4)+9*Math.sin(o*17.64)+17*l+9*Math.sin(a*.027+o*7.3);n.data[c]=n.data[c+1]=n.data[c+2]=g,n.data[c+3]=255}t.putImageData(n,0,0);let s=new cn(e);return s.wrapS=s.wrapT=Kt,s.anisotropy=6,s.repeat.set(i?3:1,i?3:1),s}function Cf(i,e,t){let n=nh(t),r=Object.fromEntries(Object.keys(i).map(h=>[h,i[h].color.clone()])),s=i.wood.map,o=i.wood.normalMap,a=[],c=(h,f)=>{let p=th(h,f),g=th(h,0);return p.setRGB(p.r/g.r,p.g/g.g,p.b/g.b)},l=(h,f,p=1)=>i[h].color.copy(r[h]).multiply(f.clone().lerp(new rt(1,1,1),1-p)),u="";return(h,f)=>{if(!f)return;let p=f,g=[p.interior,p.inserts,p.wrap,p.seam,p.gloves,p.texture,p.jacket,p.fresh].join("/");if(g===u)return;u=g;let v=c("interior",p.interior);for(let D of["card","seat","saddle","leather"])l(D,v);for(let D of["matte","plastic","carpet"])l(D,v,D==="matte"?.52:D==="plastic"?.14:.3);for(let D of["rim","pad"])l(D,c("wrap",p.wrap),D==="rim"?1:.71);l("stitch",c("seam",p.seam));let d=i.wood,m=p.inserts;d.map=m<2?s:a[m]??=Kx(m===3),d.normalMap=o,d.normalScale.setScalar([.64,.52,.085,.16][m]),d.metalness=[0,.05,.67,.29][m],d.roughness=[.263,.29,.315,.225][m],d.envMapIntensity=m===2?.94:.49,d.color.copy(m===0?r.wood:th("inserts",m)).multiplyScalar([1,1.39,1.85,.94][m]);let[_,M,x]=e;_.color.copy(c("gloves",p.gloves)),_.userData.finish.value=p.texture,_.normalScale.setScalar(p.texture===2?.32:.74),_.roughness=p.texture===2?1:[.93,.77,.71,.89,.76,.82][p.gloves],M.color.copy(c("jacket",p.jacket)),x.color.copy(c("seam",p.seam)),n(p.fresh,h.day)}}function Rf(i,e){let t=new As(256,{generateMipmaps:!0,minFilter:Bn}),n=new Ts(.32,298,t),r=[0,5,1,4,2,3],{root:s,uniforms:o}=e,a=i.u,c=new Z,l=new Z,u=[];i.scene.traverse(_=>{(_.isPoints||_.renderOrder===5)&&u.push(_)});let h=-1,f=-1,p=-1,g=0,v=0,d=Array.from({length:6},()=>new Z);o.facePos.value=d;function m(_,M,x,D){if(!D||!x.quality){o.live.value=0,f=-1;return}c.set(M.x,1.08,M.z);let S=x.time,w=c.distanceTo(l),R=h!==x.day||f<0||w>7||Math.abs(p-S)>2,T=x.light+(M.brake>.1?10:0);if(!R&&!(T!==f)&&S>=p&&S-p<(w<.022?.32:x.quality===1?.066:.018))return;v||(n.coordinateSystem=_.coordinateSystem,n.updateCoordinateSystem());let L=_.getRenderTarget(),F=a.wetActive.value;s.visible=!1;for(let G of u)G.userData.oldState=G.visible,G.visible=!1;a.wetActive.value=0,n.position.copy(c),n.updateMatrixWorld(!0);let N=R?6:1;try{for(let G=0;G<N;G++){let ne=r[g++%6],P=n.children[ne];d[ne].copy(c),i.draw(P,!0,0),t.texture.generateMipmaps=G===N-1,_.setRenderTarget(t,ne),_.clear(),_.render(i.scene,P)}}finally{_.setRenderTarget(L),s.visible=!0;for(let G of u)G.visible=G.userData.oldState;a.wetActive.value=F}o.live.value=1,o.street.value=t.texture,l.copy(c),h=x.day,f=T,p=S,v+=N}return m}var Xn=(i,e,t)=>Math.min(t,Math.max(e,i)),xo=i=>Math.atan2(Math.sin(i),Math.cos(i)),If=Math.PI/180;function Pf(i){let e=null,t=0,n=0,r=0,s=0,o=!1;function a(){e=null,n=t=r=0,o=!1,s=0}function c(u,h){let f=Xn(h.speed*.24,0,1),p=h.yaw+Xn(h.drift,-1,1)*.52*f;e==null&&(e=p);let g=10.4;t+=u*(xo(p-e)*g**2-t*(g*1.76)),e+=u*t,e=h.yaw+Xn(xo(e-h.yaw),-1.08,1.08)}function l(u,h,f,p,g,v,d,m,_,M){e===null&&(e=h.yaw);let x=Math.hypot(h.speed,h.lateral),D=Xn(x/27,0,1),S=Xn(x/5,0,1),w=v+(m?Math.PI:0),R=e+w,T=-Math.sin(R),E=Math.cos(R),L=f.chaseDist+.48*D+.21*Math.min(.84,Math.abs(h.drift)),F=Xn(Math.atan2(f.chaseLift-.88,L)+d,-.036,1.05),N=Math.min(L,L*Math.cos(F)*1.045),G=N,ne=i(h.x,h.z);for(let z of ne){let X=z.x-h.x,re=z.z-h.z,xe=T*X+E*re,H=z.r+(z.kind==="tree"?.51:.32),ae=Math.abs(T*re-E*X);if(xe<=0||xe>N+H||ae>=H)continue;let U=xe-Math.sqrt(H*H-ae*ae);z.kind==="car"&&U>1.45&&1.46+Math.tan(F)*U>1.87||(G=Math.min(G,Math.max(.36,U)))}let V=m!==o||!n||!g?1:1-Math.exp(-g*5.4);n=n>=G?G:n+(G-n)*V;let C=Xn((3.93-n)/2.16,0,1);r=C>=r?C:r+(C-r)*V;let $=Math.abs(h.x+T*n)<32&&Math.abs(h.z+E*n+5)<7.8?5.33:9.55,W=Xn(.88+Math.tan(F)*n+r*2.88+.34*h.heave+.088*D+.11*_*Math.sin(M*46),.83,$),q=Xn(Math.abs(xo(w)),0,Math.PI),Q=1.22+.24*D+.095*S+r*.05-.21*Math.sin(q),j=48.5+(f.fov-66)*.6+6.6*D+r*12+Math.max(0,1.44-u.aspect)*14,k=2*Math.atan((1.66+1.47*Math.sin(q))/(Math.hypot(n,W-1)*u.aspect))/If,J=Xn(Math.max(j,k),40,102);u.fov=J,u.position.set(h.x+T*n,W,h.z+E*n),u.rotation.set(-Math.atan2(W-Q,n+.67)-.012*f.motion*Xn(h.az*.15,-1,1),-R,p.bank*If*f.bank*.42*Math.cos(w)+_*.019*Math.sin(M*60),"YXZ"),u.updateProjectionMatrix(),u.updateMatrixWorld();let B=m!==o||Math.abs(xo(R-s))>.47;return s=R,o=m,B}return{tick:c,update:l,reset:a}}var Df=globalThis.__data.vaz;var Lf=globalThis.__data.w140;var Uf=globalThis.__data.samara;var Nf=globalThis.__data.m5;var zf=globalThis.__data.w123;var Ff=globalThis.__data.gullwing;var ih=globalThis.__data.niva;var sr=new Z(-.395,.496,-.865).normalize(),yo=`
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
`;function kf(i,e,t,n,r,s){let o=new Fi(-66,66,44,-44,.5,232),a=new Z,c=new Z,l=new Z,u=new Z,h=new Z,f=new Z;u.crossVectors(new Z(0,1,0),sr).normalize(),h.crossVectors(sr,u);let p=132/s.width,g=-10;return(v,d,m)=>{let _=e.pose.value;a.set(_.x,3,_.y);let M=a.distanceToSquared(l)>16,x=d.quality===0?.19:d.quality===1?.11:.075;if(!m&&!M&&d.time-g<x)return;l.copy(a),g=d.time;for(let S of[u,h]){let w=a.dot(S);a.addScaledVector(S,Math.round(w/p)*p-w)}c.copy(a).addScaledVector(sr,115),o.position.copy(c),o.lookAt(a),o.updateMatrixWorld(!0),e.sunProject.value.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),s.viewport.set(0,0,s.width,s.height),s.scissor.copy(s.viewport);let D=v.getRenderTarget();try{v.setRenderTarget(s),v.clear(),o.layers.set(1),i.overrideMaterial=n,v.render(i,o),t.draw(o,!0,0,a),o.layers.set(3),i.overrideMaterial=r,v.render(i,o)}finally{i.overrideMaterial=null,v.setRenderTarget(D)}}}var Of=globalThis.__data.model;var Bf=globalThis.__data.maps;var Zx=[Df,Lf,Uf,Nf,zf,Ff,ih];function Vf([i,e],t=!1){let n=atob(e),r=new Uint8Array(n.length);for(let f=0;f<r.length;f++)r[f]=n.charCodeAt(f);let s=t?ei(r).slice():r,o=new DataView(s.buffer),a=new Float32Array(i*3),c=new Int8Array(i*3),l=new Uint8Array(i*4),u=new Uint16Array(i*2);for(let f=0,p=0;f<i;f++,p+=17){for(let g=0;g<3;g++)a[f*3+g]=o.getInt16(p+2*g,!0)*1e-4,c[f*3+g]=o.getInt8(p+6+g);for(let g=0;g<4;g++)l[f*4+g]=s[p+9+g];s[p+9]===179&&s[p+10]===173&&s[p+11]===162&&s[p+12]===0&&(l[4*f+3]=27),u[f*2]=o.getUint16(p+13,!0),u[f*2+1]=o.getUint16(p+15,!0)}let h=new Tt;return h.setAttribute("position",new ct(a,3)),h.setAttribute("normal",new ct(c,3,!0)),h.setAttribute("pigment",new ct(l,4)),h.setAttribute("uv",new ct(u,2,!0)),h.setIndex(new ct(new(i>65535?Uint32Array:Uint16Array)(s.buffer.slice(i*17)),1)),h}function ki(i){let e=document.createElement("canvas");e.width=1024,e.height=512;let t=e.getContext("2d");t.fillStyle="#eeeedd",t.fillRect(0,0,1024,228),t.fillStyle="#0c1012",t.strokeStyle=t.fillStyle,t.lineWidth=7,t.beginPath(),t.roundRect(7,7,1010,214,13),t.stroke(),t.fillRect(772,7,6,214),t.textAlign="center";function n(s,o,a,c,l){t.save(),t.translate(o,a),t.font="bold 100px Arial",t.scale(c/t.measureText(s).width,l/70),t.fillText(s,0,0),t.restore()}n("\u041A",106,188,86,118);for(let[s,o]of[...i].entries())n(o,237+s*116,188,111,155);n("\u0415",570,188,90,118),n("\u0410",683,188,100,118),n("82",893,126,150,102),n("RUS",846,191,96,39);for(let[s,o]of["#fffeef","#194287","#d51d1e"].entries())t.fillStyle=o,t.fillRect(909,148+s*14,71,14);t.lineWidth=2,t.strokeRect(909,148,71,42),t.translate(134,375),t.fillStyle="#090c0f",t.fillRect(-134,-134,268,268);for(let s=0;s<4;s++)t.beginPath(),t.moveTo(0,0),t.arc(0,0,88,s*Math.PI/2,(s+1)*Math.PI/2),t.closePath(),t.lineWidth=2,t.strokeStyle="#ddd",t.stroke(),t.fillStyle=s%2?"#f5f4ed":"#1481d9",t.fill();t.fillStyle="#fff";for(let s=0;s<3;s++)t.save(),t.rotate((s-1)*.719),n("BMW"[s],0,-94,32,27),t.restore();let r=new cn(e);return r.anisotropy=4,r}var $x=`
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
 }`,Jx=yo+`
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
 }`;function Hf(i,e){let t=new Vt,n=new Vt;t.name="BMW \u2022 525i",t.visible=!1,i.add(t),t.add(n);let r=e;r||i.traverse(S=>{S.material?.uniforms?.probeMap&&(r=S.material.uniforms)});let s=[],o=[ki("525"),ki("001"),ki("500"),ki("009"),ki("005"),ki("123"),ki("300"),ki("212")],a={...Object.fromEntries(["dayMode","solar","brightness","sunMap","sunProject","lampDepth"].map(S=>[S,r[S]])),...Object.fromEntries(["prisms","badge","airFreshener","headNormal","rimLabel"].map((S,w)=>{let R=new Ht,T=new Image;return T.src=Bf[w],s.push(T.decode().then(()=>{R.image=T,R.needsUpdate=!0})),R.anisotropy=4,[S,{value:R}]})),enamelColor:{value:new rt},powderLevel:{value:0},roadSnow:{value:0},seriesId:{value:0},livery:{value:null},surfaceMap:{value:null},aroma:{value:0},street:{value:null},live:{value:0},facePos:{value:Array.from({length:6},()=>new Z)},salt:r?.salt??{value:null},probeMap:r?.probeMap??{value:null},lamps:r?.lamps??{value:Array.from({length:12},()=>new yt)},beamPower:{value:new Z},signals:{value:new yt},run:{value:new yt},drivetrain:{value:new yt},marks:{value:o[0]},pane:{value:0},country:{value:0},dentL:{value:new Z},dentR:{value:new Z}},c=new Vt;n.add(c),jx(c,a);let l=Of.map(S=>Vf(S)),u=[],h=[l],f=[[.745,1.346,1.414,.32,1,1],[.678,1.212,1.212,.302,.96,.926],[.8,1.52,1.52,.349,1.043,1.13],[.699,1.23,1.23,.295,.927,.877],[.814,1.484,1.484,.344,1.062,1.052],[.72,1.4,1.4,.325,1,1.015],[.703,1.207,1.207,.343,.906,.963],[.738,1.1,1.1,.353,.94,.81]],p=-1,g=[],v=[];for(let S=0;S<4;S++){let w=new xt({vertexShader:$x,fragmentShader:Jx,uniforms:a,defines:S>=2?{WHEEL:1}:{},side:Wt,transparent:S===1,depthWrite:S!==1,forceSinglePass:!0});for(let R=0;R<(S>=2?4:1);R++){let T=new at(l[S],w);T.layers.enable(2),S>=2?(t.add(T),(S===2?g:v).push(T),T.scale.x=R%2?1:-1):(u.push(T),n.add(T))}}let d=new at(new ln(3.2,6.1),new xt({transparent:!0,depthWrite:!1,vertexShader:`varying vec2 q;
   void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 q;
   void main(){
    vec2 d=abs(q);
    float t=1.-smoothstep(.067,.321,length((d-vec2(.748,1.38))*vec2(1.235,.89)));
    float a=1.-smoothstep(.01,.71,length(max(vec2(.0),d-vec2(.49,1.799))));
    gl_FragColor=vec4(.008,.012,.02,max(a*.83,t*.939));
   }`}));d.position.set(0,.038,.044),d.rotation.x=-Math.PI*.5,d.renderOrder=-2,t.add(d);let m=new Vt;m.position.set(0,1.281,-.211),n.add(m);let _=nh(m,!0);function M(S,w,R,T,E){if(t.visible=!!T,!T)return;let L=R.carView||0,[F,N,G,ne,P,V]=f[L];if(p!==L){let y=h[L]??=Zx[L-1].map($=>Vf($,!0));u.forEach(($,W)=>$.geometry=y[W]),g.forEach($=>$.geometry=y[2]),v.forEach($=>$.visible=L===0),c.scale.set(P,[1,.93,1,.928,1.05,.993,.86,1.08][L],V),c.position.z=[0,.121,-.045,0,.135,.115,.235,.026][L],d.scale.set(P,V,1),a.seriesId.value=L,a.marks.value=o[L],p=L}a.enamelColor.value.set(R.enamel||"#596373").convertLinearToSRGB(),a.powderLevel.value=R.powder??.55,a.roadSnow.value=R.roadSnow??.1,a.aroma.value=E?.fresh||0,_(a.aroma.value,R.day),t.position.set(w.x,.002,w.z),t.rotation.y=-w.yaw,n.position.y=w.heave??0,n.rotation.set(w.pitch,0,-w.roll,"ZXY");for(let y=0;y<g.length;y++){let $=g[y],W=w.wheels[y];$.position.set((y%2?1:-1)*(F+(!L&&y>=2?.003:0)),ne+(W.travel||0)*.43,y>=2?G:-N);let q=y<2?-w.steer:0,Q=(.026+(W.damage||0)*.17)*(y%2?1:-1);$.rotation.set(-(W.phase||0),q,Q,"YZX"),v[y].position.copy($.position),v[y].rotation.set(0,q,Q,"YZX")}a.drivetrain.value.set(R.time||0,w.speed,w.lateral,w.rpm);let C=w.dent;a.dentL.value.set(C[0],C[2],C[4]),a.dentR.value.set(C[1],C[3],C[5]),a.run.value.set(R.light?1:0,w.brake,w.gear<0?1:0,w.running?1:0),a.signals.value.set(R.blink&&(R.turn<0||R.turn===2)?1:0,R.blink&&(R.turn>0||R.turn===2)?1:0,0,0),a.beamPower.value.set(R.light?w.leftLight:0,R.light?w.rightLight:0,R.light===2?1:0),a.pane.value=R.window||0,a.country.value=Math.min(1,Math.max(0,(Math.hypot(w.x,w.z)-124)/62))}let x;function D(S){let w=globalThis.__garageModel?.(S);return S!==7?w:(x||(x=Promise.resolve(w).then(async()=>{await Promise.all(["livery","surfaceMap"].map(async(R,T)=>{let E=new Image;E.src=ih[0][T+2],await E.decode();let L=new Ht(E);L.anisotropy=4,L.needsUpdate=!0,a[R].value=L}))}).catch(R=>{throw x=null,R})),x)}return{root:t,update:M,prepare:D,uniforms:a,wheels:g,brakes:v,ready:Promise.all(s)}}function jx(i,e){let t=[];for(let u of[-1,1])t.push([u*.582,.597,-2.041,0],[u*.407,.597,-2.077,1],[u*.699,.597,-2.012,2]),t.push([u*.67,.728,2.413,3],[u*.696,.843,2.399,4],[u*.411,.774,2.422,5]);t.push([0,1.04,1.65,6]);for(let u=0;u<32;u++)t.push([u%2?-.546:-.628,.31,2.435,7+u]);let n=new Tt,r=[],s=[],o=[];for(let[u,h,f,p]of t)for(let[g,v]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])r.push(u,h,f),o.push(g,v),s.push(p);n.setAttribute("position",new St(r,3)),n.setAttribute("uv",new St(o,2)),n.setAttribute("variant",new St(s,1));let a=new xt({transparent:!0,blending:Pr,depthWrite:!1,uniforms:e,vertexShader:`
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
  }`}),c=new xt({vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,uniforms:e,transparent:!0,depthWrite:!1});n.addGroup(0,78,0),n.addGroup(78,192,1);let l=new at(n,[a,c]);l.frustumCulled=!1,l.renderOrder=2,l.layers.enable(2),i.add(l)}function Gf(){let i=Array.from({length:8},()=>({x:0,v:0})),e={side:0,lift:0,surge:0,nod:0,bank:0,look:0,focus:0,breath:0},t=(o,a=-1,c=1)=>Math.min(c,Math.max(a,o));function n(){for(let o of i)o.x=o.v=0;for(let o of Object.keys(e))e[o]=0}function r(o,a,c,l,u){let h=i[o];return h.v+=((a-h.x)*c*c-2*l*c*h.v)*u,h.x+=h.v*u,h.x}function s(o,a,c){let l=Math.hypot(a.speed,a.lateral),u=t((l-.25)/5,0,1),h=t(a.speed*.28,0,1),f=t(a.ax*.154),p=t(a.az*.146),g=t(a.yawRate*1.61),v=t(a.drift,-.89,.89)*h,d=Math.tanh(a.steer*6.25)*h,m=(f*.87+g*.41)*u,_=Math.tanh(m*1.17);e.side=r(0,-.062*_+.012*d,10.5,.76,o),e.surge=r(1,.069*p-.009*_*_,11.7,.77,o),e.lift=r(2,-.012*_*_-.008*p*p-a.heave*.535,13,.73,o),e.nod=r(3,-.054*p-.37*a.pitch-.008*Math.abs(m),11.2,.79,o),e.bank=r(4,_,10.8,.716,o);let M=t((.174*a.yawRate+.036*d)*h+.745*v,-.572,.572);e.look=r(5,M,12.8,.865,o),e.focus=r(6,t((l-3.4)/22,0,1)*4.64+Math.min(1.36,Math.abs(v)*2.4),6.4,.91,o);let x=c.time,D=a.running?23e-5*Math.sin(x*75):0;e.breath=D+.00143*Math.sin(x*1.43)+42e-5*Math.sin(x*2.87)}return{pose:e,tick:s,reset:n}}function Wf(i){let e=new kr,t=new An,n={value:0},r={value:new De},s={value:1},o=17014,a=()=>(o=Math.imul(o,1664525)+1013904223>>>0)>>>24,c=new Uint8Array(256*256*2);for(let g=0;g<c.length;g++)c[g]=a();let l=new Hn(c,256,256,qr);l.minFilter=l.magFilter=_n,l.wrapS=l.wrapT=Kt,l.needsUpdate=!0;let u=new xt({uniforms:{noise:{value:l},strength:n,offset:r,scale:s},transparent:!0,depthWrite:!1,depthTest:!1,blending:Lc,blendEquation:di,blendSrc:lo,blendDst:xs,blendSrcAlpha:Uc,blendDstAlpha:lo,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
    }`}),h=new Tt;h.setAttribute("position",new St([-1,-1,0,3,-1,0,-1,3,0],3));let f=new at(h,u);f.frustumCulled=!1,t.add(f);let p=-1;return(g,v)=>{if(v<=0)return;let d=Math.floor(g.time*24);d!==p&&(r.value.set(a(),a()),p=d),s.value=Math.min(1.25,1e3/i.domElement.height),n.value=v*(g.day?.32:1),i.render(t,e)}}function qf(i){let e=[1152,1600,2240],t=[2240,1888,1584,1360,1200],n=2240,r=2240,s=0,o=!1,a=2,c=[],l=0,u=0,h=0;function f(){let v=Math.min(n,r);v!==s&&(s=v,i(s))}function p(v,d){let m=!!d.adaptive&&d.quality!==0,_=Math.min(v,e[d.quality]);(r!==_||o!==m||a!==d.quality)&&(r=_,o=m,a=d.quality,n=2240,h=.5,u=0,c=[],l=0),s=0,f()}function g(v){if(!o||!(v>0))return;if(h>0){h-=v;return}if(l+=v,c.push(Math.min(.15,v)),l<.84||c.length<9)return;c.sort((M,x)=>M-x);let d=c[Math.floor(.5*c.length)],m=c[Math.floor(.75*c.length)],_=l;if(l=0,c.length=0,d>.0368||d>.031&&m>.045){let M=s*(d>.062?.69:d>.048?.82:.94),x=t.find(D=>D<M)??1200;x<s&&(n=x,h=.48,f()),u=0}else m<.025&&s<r?(u+=_,u>3.7&&(n=t.filter(M=>M>s*1.055).at(-1)??2240,h=.57,u=0,f())):u=0}return{configure:p,count:g,value:()=>s}}function Xf(i){let e=new De,t=new An,n=new at(new ln(2,2)),r=new Fi(-1,1,1,-1,0,1);n.frustumCulled=!1,t.add(n);let s=new Jt(2,2,{samples:2,depthBuffer:!0,depthTexture:new jn(2,2)}),o=new Jt(2,2,{depthBuffer:!1}),a=o.clone(),c=new An,l=null;function u(x,D){x.updateMatrixWorld(!0),l=D;let S=[],w=[];if(x.traverse(L=>{if(!L.isMesh||!L.visible||L.parent.name!=="shell"||!/^shell • (matte|dark|plastic|carpet|wood|card|case|metal|black|leather|seat)$/.test(L.name))return;let F=L.material,N=L.geometry;if(F.transparent||F.alphaTest||F.side===nn||!N.index)return;let G=N.attributes.position,ne=new Z,P=S.length/3;for(let V=0;V<G.count;V++)ne.fromBufferAttribute(G,V).applyMatrix4(L.matrixWorld),S.push(ne.x,ne.y,ne.z);for(let V of N.index.array)w.push(P+V)}),!w.length)return;let R=new Tt;R.setAttribute("position",new St(S,3)),R.setIndex(w);let T=new xt({colorWrite:!1,depthTest:!0,depthWrite:!0,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"void main(){gl_FragDepth=0.;gl_FragColor=vec4(0.);}"}),E=new at(R,T);E.frustumCulled=!1,c.add(E)}let h=new pt,f=new pt,p=!1,g={dayMode:{value:0},previous:{value:new pt},shutter:{value:0},plate:{value:s.texture},depthMap:{value:s.depthTexture},glow:{value:o.texture},pixel:{value:new De(1,1)},dir:{value:new De},t:{value:0},pass:{value:0}};function v(x){return new xt({depthWrite:!1,depthTest:!1,uniforms:g,vertexShader:"varying vec2 tc;void main(){gl_Position=vec4(position.xy,0.,1.);tc=uv;}",fragmentShader:`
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
 }`),m=v(`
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
 }`);function _(x,D){i.setRenderTarget(D),i.clear(),n.material=x,i.render(t,r)}return Object.assign((x,D,S,w=0,R=0,T=S.exterior)=>{if(i.getDrawingBufferSize(e),S.quality===0){p=!1,i.setRenderTarget(null),i.clear(),i.render(x,D);return}let E=e.x,L=e.y;(s.width!==E||s.height!==L)&&(s.setSize(E,L),o.setSize(Math.ceil(E/4),Math.ceil(L/4)),a.setSize(o.width,o.height),g.pixel.value.set(1/E,1/L)),i.setRenderTarget(s),i.clear(),l&&!T&&i.render(c,l),i.render(x,D),f.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),g.shutter.value=p&&w>0&&w<.15&&!S.paused?Math.min(.68,R*.011/w):0,g.shutter.value>0&&g.previous.value.copy(f).invert().premultiply(h),h.copy(f),p=!0,g.dayMode.value=S.day?1:0,g.t.value=S.time,g.plate.value=s.texture,g.pass.value=0,g.dir.value.set(2.8/L,0),_(d,a),g.plate.value=a.texture,g.pass.value=1,g.dir.value.set(0,3.45/L),_(d,o),g.plate.value=s.texture,_(m,null)},{cover:u,depthOnly:c,plate:{value:s.texture},bloom:{value:o.texture},px:g.pixel})}function Yf(i,e){let t=document.createElement("canvas");t.width=1024,t.height=512;let n=t.getContext("2d");n.fillStyle="#101218",n.fillRect(0,0,1024,512);function r(c,l,u,h,f,p=15){n.fillStyle=f,n.shadowColor=f,n.shadowBlur=p,n.fillRect(c,l,u,h)}r(-20,159,198,123,"#253242"),r(245,192,162,96,"#273346"),r(452,192,130,91,"#1e2736"),r(658,159,209,123,"#2b3946"),r(892,159,172,123,"#293544"),r(616,248,239,22,"#536372",23),r(259,242,125,20,"#626267",27);for(let c of[2,299,542,731,894,961])r(c,203,41,3,c===299?"#99b6cd":"#dab284",45),r(c+13,206,5,72,"#79624765",28);r(346,302,70,2,"#d15216",17),r(648,292,162,3,"#f07323",18),n.shadowBlur=0,n.fillStyle="#11141a";for(let c of[84,288,473,802])n.save(),n.translate(c,180),n.rotate(.3),n.fillRect(0,-20,24,130),n.restore();let s=new cn(t);s.mapping=ys,s.colorSpace=an;let o=new Or(i),a=o.fromEquirectangular(s);return e.environment=a.texture,o.dispose(),s.dispose(),c=>{e.environmentIntensity=(c.day?6.85:1.04+(c.lamp||0)*1.82+(c.traffic||0)*.34)*(c.brightness??1)**1.8,e.environmentRotation.y=.39*Math.sin((c.lampZ||0)*.15)}}var Kf=globalThis.__data.parts,Zf=globalThis.__data.payload;var _o={};function ti(i){if(!_o[i])throw Error("\u041C\u043E\u0434\u0435\u043B\u044C "+i);return _o[i]}async function $f(){let i=atob(Zf),e=new Uint8Array(i.length);for(let n=0;n<i.length;n++)e[n]=i.charCodeAt(n);let t=ei(e).slice().buffer;for(let[n,[r,s,o]]of Object.entries(Kf)){let a=_o[n]=new Tt;n.endsWith("L1")&&(_o[n.replace("L1","L0")]??=a);let c=new Float32Array(t,r,s*5),l=new Int16Array(t,r,s*10),u=new Float32Array(s*3),h=new Float32Array(s*3),f=new Float32Array(s*2),p=new Uint8Array(s),g=new Float32Array(s*3),v=[5718325,2176041,3756355,16316401,11115400,4667699,12241114,7895414,14934743,789776,16011563,2110537,1853306,2171945,4999752,4478311].map(d=>new rt(d));for(let d=0;d<s;d++){let m=l[d*10+9];m>=32&&(f[d*2]=(m-32)%101/100,f[d*2+1]=Math.floor((m-32)/101)/100,m=16),p[d]=m;for(let _=0;_<3;_++)u[d*3+_]=c[d*5+_],h[d*3+_]=l[d*10+_+6]/32767;(v[m]||v[3]).toArray(g,d*3)}a.setAttribute("position",new ct(u,3)),a.setAttribute("normal",new ct(h,3)),a.setAttribute("uv",new ct(f,2)),a.setAttribute("bark",new ct(p,1)),a.setAttribute("color",new ct(g,3)),a.setIndex(new ct(new Uint32Array(t,r+s*20,o),1)),a.computeBoundingSphere()}}function Jf(i,e,t){let n=[],r=new rn,s=new Z,o=new Z;for(let p=0;p<7;p++)for(let g=0;g<3;g++){let v=new Br(ti((p<3?"Spruce"+p:p<5?"Birch"+(p-3):"Thicket"+(p-5))+"L"+g),t,[190,740,3600][g]);v.frustumCulled=!1,v.instanceMatrix.setUsage(En),v.count=0,v.userData.trees=!0,n.push(v),i.add(v)}let a=e.map(({x:p,z:g,h:v,evergreen:d,shrub:m,variant:_},M)=>{let x=d?M%3:3+M%2,D=v/(d?12:10);return m&&(x=5+_,D=v),r.position.set(p,m?.17:-.24,g),r.scale.set(D,D,D),r.rotation.set(.016*Math.sin(p*5.7),p*12.86,.013*Math.sin(g*12.2)),r.updateMatrix(),{m:r.matrix.clone(),x:p,z:g,t:x*3}}),c=[],l=118;function u(p,g=118){l=g+4,c=a.filter(v=>(v.x-p.x)**2+(v.z-p.z)**2<(l+13)**2)}function h(p,g,v){let d=n[p.t+g];d.count>=d.instanceMatrix.count||(d.setMatrixAt(d.count,p.m),d.instanceMatrix.array[16*d.count+3]=v,d.count++)}function f(p,g,v,d){p.getWorldDirection(s);let m=p.matrixWorld.elements[12],_=p.matrixWorld.elements[14],M=Math.cos(Math.min(3.12,Math.atan(Math.tan(Math.abs(p.fov)*Math.PI/360)*p.aspect)+.19+Math.abs(Math.asin(Math.max(-1,Math.min(1,s.y))))));d&&(m=d.x,_=d.z,M=-2);let x=d?85:g?Math.min(l,135):l;for(let D of n)D.count=0;for(let D of c){let S=D.x-m,w=D.z-_,R=Math.hypot(S,w),T=D.t>=15;if(R>x||R>5&&S*s.x+w*s.z<M*R-6)continue;if(g){h(D,R<(d?36:20)?1:2,1);continue}let E=T?16:[14,21,26][v],L=T?49:[48,64,78][v],F=T?Math.min(x,108):x;if(R>=F)continue;if(R>F-23&&T){h(D,2,1-Un.smoothstep(R,F-23,F));continue}if(R<E){h(D,0,1);continue}if(R>=L+18){h(D,2,1);continue}if(R>=E+9&&R<L){h(D,1,1);continue}let N=R<L?0:1,G=N?L:E,ne=1-Un.smoothstep(R,G,G+(N?18:9));ne>0&&h(D,N,ne),ne<1&&h(D,N+1,ne===0?1:-ne)}for(let D of n)D.visible=D.count>0,D.visible&&(D.instanceMatrix.clearUpdateRanges(),D.instanceMatrix.addUpdateRange(0,16*D.count),D.instanceMatrix.needsUpdate=!0)}return{draw:f,gather:u}}var Mt=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),rh=31794;function lt(){return rh=Math.imul(rh,1664525)+1013904223>>>0,rh/4294967296}var Hs=640,jf=-60;function $r(i,e=i){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function Mo(i){let e=new cn(i);return e.wrapS=e.wrapT=Kt,e}function Qf(){let i=[];function e(v,d=11,m=!1,_="street"){let M=new Is(v.map(([w,R])=>new Z(w,0,R)),m);M.arcLengthDivisions=1200;let x=M.getLength();function D(w,R=0){let T=m?(w/x%1+1)%1:Mt(w/x),E=M.getPointAt(T),L=M.getTangentAt(T);return{x:E.x-L.z*R,z:E.z+L.x*R,yaw:Math.atan2(L.x,-L.z)}}let S=Array.from({length:Math.ceil(x/2)+1},(w,R)=>D(R*2));return i.push({a:S,at:D,len:x,w:d,loop:m,kind:_}),i.at(-1)}let t=e([[0,105],[0,60],[0,-15],[0,-79],[-7,-135],[11,-204],[2,-263],[-60,-303],[-126,-287],[-172,-229],[-222,-206],[-259,-145],[-236,-81],[-173,-47],[-154,16],[-202,98],[-190,155],[-133,194],[-61,188],[-11,157],[0,132]],11.8,!0,"forest"),n=e([[0,48],[0,1],[0,-46],[17,-91],[76,-102],[144,-85],[177,-40],[179,42],[160,110],[95,139],[31,141],[0,128],[0,97]],13.5,!0);e([[-112,50],[-58,50],[0,50],[69,50],[114,43],[180,25]],11),e([[-112,50],[-137,16],[-137,-28],[-109,-77],[-60,-87],[0,-79],[46,-60],[77,-18],[80,50],[91,139]],11),e([[-66,50],[-69,8],[-64,-55],[-56,-86]],8),e([[-80,50],[-84,88],[-70,128],[-25,143],[-2,134]],9),e([[80,0],[131,-10],[178,-16]],9),e([[0,1],[37,1],[80,0]],9),e([[80,87],[121,87],[163,96]],9);let r=globalThis.__compact?1536:3200,s=$r(r),o=s.getContext("2d",{willReadFrequently:!0});o.fillStyle="rgb(0,255,0)",o.fillRect(0,0,r,r),o.setTransform(r/Hs,0,0,r/Hs,r/2,r*(.5-jf/Hs)),o.lineJoin=o.lineCap="round";function a(v,d,m,_=0,M=0){o.beginPath();for(let{x,z:D,yaw:S}of v){let w=_+(M?(lt()-.5)*M:0);o.lineTo(x+w*Math.cos(S),D+w*Math.sin(S))}o.strokeStyle=m,o.lineWidth=d,o.stroke()}for(let[v,d]of[[6,15],[3.2,34],[1.3,48],[0,105]]){for(let{a:m,w:_}of i)a(m,_+v,"rgb("+d+",255,0)",0,v?.55:.28);o.fillStyle="rgb("+d+",255,0)",o.fillRect(22-v/2,12-v/2,45+v,43+v)}for(let[v,d,m,_]of[[[[0,35],[0,-26]],0,12,239],[[[91,47],[122,40],[135,36]],0,9,230],[[[-67,11],[-65,-30]],0,6,176]])a(v.map(([M,x])=>({x:M,z:x,yaw:0})),m,"rgb("+_+",255,0)",0,.65);for(let v of[t,n]){let d=v.a.filter(({x:m,z:_})=>v===t?_<-237&&m<0&&m>-150:_>27&&_<105&&m>152);a(d,v.w-.7,"rgb(173,255,0)",0,.42)}let c=o.getImageData(0,0,r,r).data;for(let{a:v,w:d}of i)for(let m of[-1,1])for(let _ of[-1,1]){let M=m*d*.185+_*.756;for(let x=0;x<4;x++)a(v,[.87,.46,.29,.16][x],"rgba(115,255,240,.19)",M,[.46,.21,.06,.04][x])}function l(v,d){let m=Math.floor((.5+v/Hs)*r),_=Math.floor((.5+(d-jf)/Hs)*r);return m<0||m>=r||_<0||_>=r?0:c[(m+_*r)*4]}let u=[];function h(v,d,m,_,M){u.push({x:v,z:d,axisX:m,axisZ:_,half:M}),o.save(),o.translate(v,d),o.rotate(Math.atan2(-m,_)),o.globalCompositeOperation="lighten";let x=Math.sin(47*v+23*d)*.26;function D(S,w,R,T,E){for(let[L,F]of[[.88,36],[.47,58],[.22,87],[0,102]])o.lineWidth=E+L,o.strokeStyle="rgb("+F+",0,"+Math.floor(F*.86)+")",o.beginPath(),o.moveTo(S,w),o.quadraticCurveTo(.5*(S+R)+x,.5*(w+T)+x*.56,R,T),o.stroke()}D(-M,.04,M,.04,1.85),D(0,-.8,2.26*x,4.18,1.64),o.restore()}function f(v,d){let m=l(v,d);if(m<77&&v>-166&&v<252&&d>-159)for(let _ of u){let M=v-_.x,x=d-_.z;if(M*M+x*x>64)continue;let D=M*_.axisZ-x*_.axisX,S=M*_.axisX+x*_.axisZ;if(Math.abs(D)<.87&&S<4.4&&S>-.85||Math.abs(S)<.92&&Math.abs(D)<_.half)return"packed"}return m<18?"loose":m<77?"slush":m>123?Math.abs(v)<8&&d<44&&d>-34||v>80&&v<144&&d>26&&d<56?m>164?"wet":"packed":"ice":"packed"}function p(v,d,m,_=m,M=.7,x=0){o.save(),o.translate(v,d),o.rotate(x),o.scale(m,_);let D=o.createRadialGradient(0,0,0,0,0,1);D.addColorStop(0,"rgba(255,0,255,"+M+")"),D.addColorStop(.45,"rgba(255,0,255,"+M*.75+")"),D.addColorStop(1,"rgba(255,0,255,0)"),o.globalCompositeOperation="multiply",o.fillStyle=D,o.fillRect(-1,-1,2,2),o.restore()}let g=Mo(s);return g.flipY=!1,g.anisotropy=4,{paths:i,ring:n,bypass:t,read:l,surface:f,ao:p,map:g,clearWalk:h}}function ed(i){let e=[],t=[0,0,0,0,0,0];for(let r=0;r<6;r+=2){let s=r===0,o=r===2,a=ti("Panel"+r/2).clone(),c=new eo({color:2898244,specular:10464173,shininess:34,side:Wt,vertexColors:!0,emissive:395789}),l=a.attributes.position,u=l.array.slice(),h=new ct(new Float32Array(l.count*3),3);a.setAttribute("color",h);let f=new at(a,c);f.frustumCulled=!1,i.add(f),e.push((p,g,v)=>{if(c.color.set(v?.enamel||"#596373").multiplyScalar(.64),s&&c.color.lerp(new rt(13096416),.48*(v?.powder||0)),!(!g&&t[r]===p.dent[r]&&t[r+1]===p.dent[r+1])){t[r]=p.dent[r],t[r+1]=p.dent[r+1];for(let d=0;d<l.count;d++){let m=u[3*d]-.335,_=o?(1.82-u[3*d+2])/3.7:s?(-u[3*d+2]-1.014)/1.38:(u[3*d+2]-1.555)/1.38,M=0,x=1,D=0;if(o){let S=m<0?t[2]:t[3],w=Math.exp(-((_-.53)**2)*34);l.setXYZ(d,.335+m*(1-S*w*.24),-.91+Math.abs(m)*.19+.036*w*S,1.82-_*3.7)}else{for(let S of[-1,1]){let w=t[r+(S===1?1:0)],R=m-S*.608,T=Math.exp(-R*R*8.4),E=Math.exp(-((_-.75-.23*R)**2)*26);M+=w*(.364*T+.065)*_*_*_;let L=1-Math.abs(Math.sin(44*_-15*R+Math.cos(m*17)*.65));D+=w*(T+.21)*E*(.218+.046*L-.043*Math.sin(R*12)),w>.01&&Math.abs(_-.845+.058*Math.cos(m*8))<.012&&T>.7&&(x=4.1)}l.setXYZ(d,u[3*d],u[3*d+1]+D,u[3*d+2]+(s?M:-M))}h.setXYZ(d,x,x,x)}l.needsUpdate=h.needsUpdate=!0,a.computeVertexNormals()}})}let n=!0;return(r,s)=>{for(let o of e)o(r,n,s);n=!1}}function td(i,e){let n=new Wr,r=new Qn(new Float32Array(896),4).setUsage(En),s=new Qn(new Float32Array(896),4).setUsage(En);n.setAttribute("position",new St([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),n.setIndex([0,1,2,1,3,2]),n.setAttribute("centerSize",r),n.setAttribute("phase",s),n.instanceCount=0;let o=new xt({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:`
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
   }`}),a=new at(n,o);a.name="\u0421\u043D\u0435\u0436\u043D\u0430\u044F \u0432\u0437\u0432\u0435\u0441\u044C",a.frustumCulled=!1,a.renderOrder=3.7,i.add(a);let c=Array.from({length:224},()=>({})),l=[0,0,0,0],u=0,h=75441,f=()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296;function p(g,v,d,m){m&&(u=0,l.fill(0));let _=Math.sin(v.yaw),M=Math.cos(v.yaw),x=Math.hypot(v.speed,v.lateral);for(let D=0;D<4;D++){let S=v.wheels[D],w=S.side>0?1:-1,R=D>=2,T=S.surface;if(T==="wet"||T==="ice"||S.spray<.005)continue;let E=T==="loose"||T==="slush",L=v.lateral+S.fwd*v.yawRate,F=S.spin*.317-v.speed,N=Mt(Math.abs(L)*.158+S.slip*.36),G=Mt((Math.abs(F)*.092+N*.81)*(R?1:.57)),ne=Mt((x-.92)/9.65+.32*G),P=Mt(S.spray*1.05+.15*(1-S.rut));if(ne<.025)continue;let V=Mt((.18+P*.34+G*.61+.16*N+(E?.18:0))*(R?1.14:.77)),C=d.quality===0?.55:1;l[D]+=g*ne*(R?22:11)*(1+.51*V)*C;let y=Math.floor(l[D]);l[D]-=y;for(let $=0;$<y&&u<224;$++){let W=c[u++],q=g*($+f())/y,Q=f(),j=f(),k=-Math.sign(v.speed)*(.77+1.46*f())-.181*Mt(F,-18,18)+.058*v.speed,J=w*(.61+1.54*f()+V*.44)+.75*L;W.vx=M*J+_*k,W.vz=_*J-M*k,W.x=S.x-(M*L+_*v.speed)*q+w*.095*M,W.z=S.z-(_*L-M*v.speed)*q+w*.095*_,W.y=.057+f()*.105,W.vy=(.72+1.78*j+2.27*G)*(R?1:.82),W.time=0,W.life=(.89+f()*.61+.79*V)*(R?1:.82),W.radius=.124+.16*Q,W.alpha=ne*(.167+.305*V)*(.89+.39*f())*(R?1:.81)/Math.sqrt(C),W.angle=f(),W.power=V}}for(let D=0;D<u;){let S=c[D];S.time+=g;let w=S.time/S.life;if(w>=1){c[D]=c[--u],c[u]=S;continue}let R=Math.exp(-2.61*g);S.vx*=R,S.vz*=R,S.x+=g*(S.vx+.42*w),S.z+=g*S.vz,S.vy=S.vy*R-.74*g,S.y+=S.vy*g;let T=S.radius+(.87+.79*S.power)*(1-Math.exp(-1.41*S.time));r.setXYZW(D,S.x,S.y,S.z,T),s.setXYZW(D,w,S.alpha*(1-w)**1.58*Mt(.23+S.time*13),S.angle,S.power),D++}n.instanceCount=u,a.visible=u>0,u&&(r.needsUpdate=!0,s.needsUpdate=!0)}return p}function nd(i,e){let t=td(i,e),n=2070,r=new Tt,s=new Float32Array(n*3),o=new Float32Array(n*4),a=new ct(s,3).setUsage(En),c=new ct(o,4).setUsage(En);r.setAttribute("position",a),r.setAttribute("particle",c);let l=new xt({uniforms:e,depthWrite:!1,transparent:!0,vertexShader:`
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
 `}),u=new Vr(r,l);u.name="\u0412\u044B\u0431\u0440\u043E\u0441 \u0438\u0437-\u043F\u043E\u0434 \u043A\u043E\u043B\u0451\u0441",i.add(u),u.frustumCulled=!1,u.renderOrder=4;let h=new De;u.onBeforeRender=M=>{let x=M.getRenderTarget();e.pixels.value=x?x.height:M.getDrawingBufferSize(h).y};let f=Array.from({length:n},()=>({})),p=[0,0,0,0],g,v,d=0,m=202702,_=()=>(m=Math.imul(m,1664525)+1013904223>>>0)/4294967296;return(M,x,D)=>{let S=Math.hypot(g-x.x,v-x.z)>Math.max(4.7,M*Math.hypot(x.speed,x.lateral)*1.42);t(M,x,D,S),S&&(d=0),g=x.x,v=x.z;let w=Math.cos(x.yaw),R=Math.sin(x.yaw),T=Math.hypot(x.speed,x.lateral),E=Mt((T-1.65)/13);if(E>.001)for(let L=0;L<4;L++){let F=x.wheels[L],N=L%2?1:-1,G=F.plume||0,ne=Mt(F.spray+G),P=Mt(F.slip+Math.abs(x.drift)*.83);if(F.surface==="wet"||F.surface==="ice"||ne<.018)continue;let V=F.surface==="slush"||F.surface==="loose",C=Mt((.25+.72*ne+.5*P)*(L>=2?1.12:.69));p[L]+=M*E*C*(296+P*485+G*860)*(D.quality===0?.38:1);let y=Math.floor(p[L]);p[L]-=y;for(let $=0;$<y&&d<n;$++){let W=f[d++],q=_()<.067,Q=F.spin*.318,j=_()-.5,k=-Math.sign(x.speed)*(_()*2.81+.64)+x.speed*(q?.07:.21)-.39*Mt(Q-x.speed,-21,21),J=N*(.52+1.5*_()+.79*C)+.62*(x.lateral+x.yawRate*F.fwd)+.74*j,B=_()*M;W.x=F.x+(_()-.5)*.215-(R*x.speed+w*x.lateral)*B,W.z=F.z+(_()-.5)*.215+(w*x.speed-R*x.lateral)*B;let z=G>.04&&_()<.74;if(z){let X=L<2?.74:-.78;W.x+=w*N*.17+R*X,W.z+=R*N*.17-w*X,J+=N*G*(1.6+3*_()),k+=x.speed*.22}W.y=(z?.31+G*.22:V?.14:.057)+_()*.043,W.vx=w*J+R*k,W.vz=R*J-w*k,W.vy=(q?.56+_()*.91:.46+_()*2.73)*(.62+C*.71+P*.79),W.age=0,W.duration=q?.58+_()*.83:.42+_()*.46,W.radius=(q?.22+.34*_():.005+_()**2*.058)*(z?1+G*.93:1),W.alpha=q?.17+.27*C:.48+.44*_(),W.flake=+q,W.random=_(),W.stuck=!1}}for(let L=0;L<d;){let F=f[L];if(F.age+=M,F.age>=F.duration||F.y<-.015||F.stuck){f[L]=f[--d],f[d]=F;continue}let N=F.flake,G=1-F.age/F.duration,ne=1/(1+M*(N?2.86:.86));F.vx*=ne,F.vz*=ne,F.x+=M*(F.vx+(N?.47:0)),F.z+=M*F.vz,F.vy=(F.vy-(N?.58:9.81)*M)*ne,F.y+=F.vy*M,F.y<.013&&F.vy<0&&(F.age<.45&&!N&&F.vy<-1.1?(F.vy*=-.24,F.y=.014,F.vx*=.51,F.vz*=.51):F.stuck=!0),a.setXYZ(L,F.x,F.y,F.z),c.setXYZW(L,F.radius+(N?1.94*F.age:0),F.alpha*G*(N?G:1),N,F.random),L++}r.setDrawRange(0,d),u.visible=d>0,d&&(a.clearUpdateRanges(),a.addUpdateRange(0,d*3),a.needsUpdate=!0,c.clearUpdateRanges(),c.addUpdateRange(0,d*4),c.needsUpdate=!0)}}var Oi=768,Gs=3,ah=2,sh=Gs*ah;function id(i,e,t,n,r,s){let o=new Ot(146,1,.22,22);o.rotation.set(-Math.PI/2,0,0);let a=new jn(Oi*Gs,Oi*ah,vi);a.compareFunction=uo,a.minFilter=a.magFilter=Yt;let c=new Jt(Oi*Gs,Oi*ah,{depthTexture:a});c.scissorTest=!0,e.lampDepth={value:a};let l=Array.from({length:12},()=>new Z);e.lampTile={value:l};let u=Array.from({length:sh},(d,m)=>({i:m,x:m%Gs,y:m/Gs|0,source:null,stamp:0})),h=[];function f(d,m,_,M){m.source=_,m.stamp=M,o.position.set(_.x,_.y,_.z),o.updateMatrixWorld(),c.viewport.set(m.x*Oi,m.y*Oi,Oi,Oi),c.scissor.copy(c.viewport),d.setRenderTarget(c),d.clear(),o.layers.set(1),i.overrideMaterial=r,d.render(i,o),n.draw(o,!0,0),o.layers.set(3),i.overrideMaterial=s,d.render(i,o),i.overrideMaterial=null,d.setRenderTarget(null)}let p=kf(i,e,n,r,s,c),g=!1,v=!1;return(d,m,_)=>{if(e.sunMap.value=Number(m.day),m.day){p(d,m,!v),v=!0;return}if(v){for(let w of u)w.source=null;v=g=!1}let M=m.quality===2?6:m.quality===1?4:0;for(let w of l)w.set(0,0,0);if(!M&&g)return;let x=t.lamps;h.length=0;for(let w of t.traffic)if(!(!w.route&&!w.free)&&(w.mesh.visible&&(h.push(w.mesh),w.mesh.visible=!1),w.free&&!w.route&&!w.invalidated)){for(let R of u)R.source&&(R.source.x-w.x)**2+(R.source.z-w.z)**2<576&&(R.source=null);w.invalidated=!0}let D=x.slice(0,12).filter(w=>w.d<(w.y<4?361:2025)).sort((w,R)=>{let T=E=>(E.d+1)/Math.abs(E.k)**1.48;return T(w)-T(R)}).slice(0,M),S=g?1:sh;for(let w of D){if(!S||u.some(T=>T.source===w))continue;let R=u.find(T=>!T.source);R||(R=u.filter(T=>!D.includes(T.source)).sort((T,E)=>T.stamp-E.stamp)[0]),R&&(f(d,R,w,m.time),S--)}!g&&S===sh&&(d.setRenderTarget(c),d.clear(),d.setRenderTarget(null));for(let w of u){let R=w.source,T=x.indexOf(R);if(!R||T<0||T>11)continue;let E=Math.min(1,Math.max(0,((R.y<4?19:45)-Math.sqrt(R.d))/6));g&&_>5&&w.stamp>.25&&(E*=Math.min(1,(m.time-w.stamp)*6+Math.abs(R.d<100?.25:0))),l[T].set(w.x,w.y,E)}for(let w of h)w.visible=!0;g=!0}}var rd=`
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
 }`;var Jr=32,Mi=128,Ws=16,bo=Mi*Ws,sd=Mi*Mi*4,jr=(i,e)=>i+e*2048,ad={packed:.069,loose:.166,slush:.114,wet:0,ice:0},Yn=i=>i<=0?0:i>=1?1:i*i*(3-2*i);function od(i,e,t){let n=new Uint8Array(2048);function r(k,J){let B=new Hn(J,k,k,qr);return B.wrapS=B.wrapT=Kt,B.magFilter=B.minFilter=Yt,B.needsUpdate=!0,B}let s=r(512,new Uint8Array(512*512*2)),o=r(32,n);e.bankField={value:s};let a=new Map,c=new Array(Ws*Ws).fill(null),l=new Hn(new Uint8Array(bo*bo*4),bo,bo);l.wrapS=l.wrapT=Kt,l.magFilter=l.minFilter=Yt,l.generateMipmaps=!1,l.needsUpdate=!0,e.packedSnow={value:l};let u=new Uint8Array(sd),h=new Hn(u,Mi,Mi),f=new De,p=1/0,g=1/0,v=!0,d=[],m=[],_=[],M=0;function x(k,J){let B=jr(k,J),z=a.get(B);if(!z){if(a.size>=1730){let X=a.keys().next().value;a.delete(X)}z={key:B,x:k,z:J,pixels:new Uint8Array(sd),dirty:!0},a.set(B,z),v=!0}return z.dirty||(a.delete(B),a.set(B,z),z.dirty=!0),z}function D(k,J,B=0){let z=Math.floor(k*.25),X=Math.floor(J*.25),re=a.get(jr(z,X));if(!re)return 0;let xe=Math.floor(k*Jr)&127,H=Math.floor(J*Jr)&127;return re.pixels[(H*Mi+xe)*4+B]/255}function S(k,J){return D(k,J,1)*.08-D(k,J)*.19}function w(k,J,B,z,X,re,xe,H,ae,U){let ge=Math.min(1,H*6.88),oe=0,de=k*Jr-.5,ce=J*Jr-.5,Me=Math.floor(de),ue=Math.floor(ce),I=.112+.012*re+.021*xe,A=1/0,Y,K=X*255/.19;for(let fe=ue-8;fe<=ue+8;fe++){let he=(fe-ce)/Jr;for(let Re=Me-8;Re<=Me+8;Re++){let Se=(Re-de)/Jr,Ee=z*Se-B*he;if(Math.abs(Ee)>.127)continue;let qe=B*Se+z*he,Te=Math.abs(qe);if(Te>I+.119)continue;let Ue=jr(Re>>7,fe>>7);Ue!==A&&(A=Ue,Y=x(Re>>7,fe>>7).pixels);let Be=((Re&127)+Mi*(fe&127))*4,Xe=((Re*1597334677^fe*3812015801)>>>23)/512,Fe=(((Re>>1)*374761393^(fe>>1)*668265263)>>>23)/512,et=I+.017*(Fe-.47)+.008*Xe,Je=Yn((.123-Math.abs(Ee))*14.87),st=Je*Yn((et-Te)*26.4),ie=Y[Be];if(st>.001){let ye=(ae+Ee-.84*Te+.022*Math.sign(qe))*7.93,_e=1-Yn((Math.abs(ye-Math.round(ye))-.061)/.205),ke=(1-Yn(Math.abs(Te-.052)*53))*.76,ze=Math.max(ke*.91,_e)*(.95-.82*xe),nt=st*(.88+.083*re+.054*Xe)*(.98-.156*ze),dt=K*nt,it=Math.max(ie,Math.max(dt*.34,ie+(dt-ie)*.609*ge)),we=Math.max(0,Math.round(it)-ie);we>0&&(Y[Be]=it+.5,Y[Be+1]*=1-.95*st,Y[Be+2]=Mt(st*(.05+.94*ze)+.03*Xe)*255,Y[Be+3]=Math.max(Y[Be+3],Math.min(255,Math.round(251*it/K))),oe+=we)}let Ie=Te-et-.009-.047*Xe-.018*Fe;if(Math.abs(Ie)<.106&&st<.5){let _e=(1-Yn(Math.abs(Ie)*10.43))*Je*(.21+.69*Xe+.22*Fe)*(.56+.42*xe+.26*re),ke=Math.min(250,X*(U?992:1430)*_e);Y[Be+1]=Math.max(Y[Be+1],ke*(1-Yn(ie/K*1.52)))}}}return oe/255}let R=NaN,T=NaN,E=0;function L(k,J,B=0){let z=a.get(jr(Math.floor(k*.25),Math.floor(J*.25)));return z?.bank?z.bank[2*((Math.floor(k*8)&31)+32*(Math.floor(J*8)&31))+B]/255:0}function F(k,J){if(!t)return 0;let B=t.read(k,J);if(B>85)return 0;let z=Yn((88-B)/74);return B<77&&t.surface(k,J)==="packed"?0:z*(.84+.16*Math.cos(.89*k+1.23*J))}function N(k,J){return F(k,J)*(1-L(k,J))+.36*L(k,J,1)}function G(k,J){let B=Math.cos(k.yaw),z=Math.sin(k.yaw),X=k.speed>=0?1:-1,re=k.lateral>0?1:-1,xe=Math.hypot(k.speed,k.lateral),H=0,ae=0,U=0;for(let[ue,I]of k.wheels.entries()){let A=F(I.x,I.z),Y=I.fwd*X>0,K=I.side*re>0,fe=Y?X*2.39:I.fwd,he=K?re*1.04:I.side,Re=Y?N(k.x+B*I.side+z*fe,k.z+z*I.side-B*fe):0,Se=K?N(k.x+B*he+z*I.fwd,k.z+z*he-B*I.fwd):0,Ee=Math.min(1,(Re*Math.abs(k.speed)+Se*Math.abs(k.lateral))/Math.max(.5,xe));I.bank+=(A*.24+Ee*.76-I.bank)*Math.min(1,J*14),I.plume=Math.max(I.plume*Math.exp(-J*9),Ee*Math.min(1,xe*.32)),ae+=I.bank*.25,U+=A*.25,H+=Ee}k.bankDrag+=(Math.min(1,U*.21+ae*.28+H*.374)-k.bankDrag)*Math.min(1,J*10),k.bankLoad=U;let ge=Math.hypot(k.x-R,k.z-T);if(!(ge<1.6)){R=k.x,T=k.z,E=k.yaw;return}if(ge+2*Math.abs(k.yaw-E)<.095||(R=k.x,T=k.z,E=k.yaw,U<.001&&H<.001))return;let oe=Math.ceil((1.45*Math.abs(B)+2.42*Math.abs(z))*8),de=Math.ceil((1.45*Math.abs(z)+2.42*Math.abs(B))*8),ce=Math.floor(k.x*8),Me=Math.floor(k.z*8);for(let ue=Me-de;ue<=Me+de;ue++)for(let I=ce-oe;I<=ce+oe;I++){let A=(I+.5)*.125,Y=(ue+.5)*.125,K=A-k.x,fe=Y-k.z,he=Math.abs(B*K+z*fe),Re=Math.abs(z*K-B*fe);if(he>1.41||Re>2.42)continue;let Se=F(A,Y);if(!Se)continue;let Ee=((I*374761393^ue*668265263)>>>23)/512,qe=he-.91+.057*(Ee-.5),Te=Math.max(qe,Re-2.19)+.2*Yn((he-.65)*4)*Yn((Re-1.89)*3),Ue=Yn((.149-Te)*4.67),Be=(1-Yn(Math.abs(Te-.222)*4.1))*Se;if(Ue+Be<.003)continue;let Xe=x(I>>5,ue>>5),Fe=Xe.bank??=new Uint8Array(2048),et=((I&31)+(ue&31)*32)*2;Fe[et]=Math.max(Fe[et],Math.round(Ue*(241+Ee*14))),Fe[et+1]=Math.max(Fe[et+1],Be*(86+149*Ee)*Math.min(1,.15+.76*H))*(1-Ue)}}function ne(k,J){G(k,J);for(let B=0;B<4;B++){let z=k.wheels[B],X=d[B]??={x:z.x,z:z.z,dir:k.yaw,phase:0},re=k.yaw+(B<2?k.steer:0),xe=z.x-X.x,H=z.z-X.z,ae=Math.sqrt(xe*xe+H*H),U=ad[z.surface]||0,ge=Math.cos(re),oe=Math.sin(re),de=Math.max(-.17,Math.min(.055,S(z.x,z.z))),ce=k.speed<-.08?-1:1,Me=D(z.x+ce*oe*.124,z.z-ce*ge*.124,3);if(z.rut=(z.rut||0)+((U?Me:0)-(z.rut||0))*Math.min(1,J*26),z.bed=(z.bed||0)+((U?de*.49+.121*F(z.x,z.z):0)-(z.bed||0))*Math.min(1,J*16),z.spray=(z.spray||0)*Math.exp(-J*11),!(ae<.019)){if(ae<1.8&&U){let ue=Math.ceil(ae/.044),I=ae/ue,A=(xe*oe-H*ge)/ue,Y=Mt(z.load/3690,.37,1.91),K=Mt(z.slip+Math.abs(k.drift)*.57+(z.locked?.5:0)),fe=0;for(let he=1;he<=ue;he++)X.phase+=A,fe+=w(X.x+xe*he/ue,X.z+H*he/ue,ge,oe,U,Y,K,I,X.phase,z.surface==="slush");M+=fe,z.spray=Math.min(1.6,z.spray+fe*.018+.012*K)}X.x=z.x,X.z=z.z}}}let P=new WeakMap;function V(k,J,B){for(let z of J){if(!(z.route||z.free))continue;if((z.x-k.x)**2+(z.z-k.z)**2>2304){P.delete(z);continue}let re=P.get(z);re||P.set(z,re=[]);let xe=Math.cos(z.yaw),H=Math.sin(z.yaw);for(let ae=0;ae<4;ae++){let U=ae%2?.756:-.756,ge=ae<2?1.317:-1.343,oe=z.x+U*xe+ge*H,de=z.z+U*H-ge*xe,ce=re[ae]??={x:oe,z:de,phase:0},Me=oe-ce.x,ue=de-ce.z,I=Math.hypot(Me,ue);if(I<.032)continue;let A=B(oe,de),Y=ad[A]||0;if(Y&&I<1.75){let K=Math.ceil(I/.062),fe=I/K;for(let he=1;he<=K;he++)ce.phase+=(Me*H-ue*xe)/K,M+=w(ce.x+Me*he/K,ce.z+ue*he/K,xe,H,Y,.91,z.free?.49:0,fe,ce.phase,A==="slush")}ce.x=oe,ce.z=de}}}function C(k,J){let B=Math.round(J.x/4)-8,z=Math.round(J.z/4)-8;if(p!==B||g!==z||v){p=B,g=z,v=!1;for(let X=z;X<z+Ws;X++)for(let re=B;re<B+Ws;re++){let xe=(re&15)+16*(X&15),H=a.get(jr(re,X))||null;c[xe]!==H&&(H?(c[xe]=H,H.dirty=!0):c[xe]=!1)}}for(let X=0;X<c.length;X++){let re=c[X];re===null||re&&!re.dirty||(h.image.data=re?re.pixels:u,f.set((X&15)*Mi,(X>>4)*Mi),k.copyTextureToTexture(h,l,null,f),o.image.data=re?.bank||n,f.set((X&15)*32,(X>>4)*32),k.copyTextureToTexture(o,s,null,f),re?re.dirty=!1:c[X]=null)}}let y=new pt,$=new Z;function W(k){for(let[J,B]of[["Road1",300],["Road0",90],["Drift0",600],["Drift1",240],["Drift2",96],["Horizon",680]]){let z=J==="Horizon"?new ln(20.1,20.1,17,17).rotateX(-Math.PI/2):ti(J),X=new Br(z,k,B);X.frustumCulled=!1,X.instanceMatrix.setUsage(En),X.count=0,i.add(X),m.push(X)}}let q=140;function Q(k,J,B=118){q=B+14;let z=Math.ceil((q+16)/20);_.length=0;let X=Math.floor(k.x/20),re=Math.floor(k.z/20);for(let xe=re-z;xe<=re+z;xe++)for(let H=X-z;H<=X+z;H++){if(H<-16||H>=16||xe<-19||xe>=13)continue;let ae=H*20+10,U=xe*20+10,ge=Math.hypot(ae-k.x,U-k.z);if(!(ge>q+16)){if(ge>115){_.push({x:ae,z:U,group:5,s:15});continue}if(ge>41){_.push({x:ae,z:U,group:ge<65?1:0,s:15});continue}for(let oe=xe*5;oe<xe*5+5;oe++)for(let de=H*5;de<H*5+5;de++){let ce=de*4+2,Me=oe*4+2,ue=Math.hypot(ce-k.x,Me-k.z),A=a.has(jr(de,oe))&&ue<30?ue<(J===2?13:8)&&J?4:3:2;_.push({x:ce,z:Me,group:A,s:3})}}}}function j(k,J,B){k.getWorldDirection($);let z=k.matrixWorld.elements[12],X=k.matrixWorld.elements[14],re=Math.cos(Math.min(2.62,Math.atan(Math.tan(Math.abs(k.fov)*Math.PI/360)*k.aspect)+Math.abs(Math.asin(Mt($.y,-1,1)))+.08));for(let xe of m)xe.count=0;for(let xe=0;xe<_.length;xe++){let H=_[xe],ae=H.x-z,U=H.z-X,ge=Math.sqrt(ae*ae+U*U);if(ge>H.s*1.9&&ae*$.x+U*$.z<ge*re-H.s*1.54||ge>(J?Math.min(138,q):q)+H.s)continue;let oe=m[H.group];oe.count<oe.instanceMatrix.count&&oe.setMatrixAt(oe.count++,y.makeTranslation(H.x,0,H.z))}for(let xe of m)xe.visible=xe.count>0,xe.visible&&(xe.instanceMatrix.clearUpdateRanges(),xe.instanceMatrix.addUpdateRange(0,16*xe.count),xe.instanceMatrix.needsUpdate=!0)}return{tick:ne,convoy:V,upload:C,terrain:W,gather:Q,draw:j,height:S,depth:D,readBank:L,fresh:N,shoulder:F,stats:()=>[a.size,M,m.map(k=>k.count)]}}function ld(i,e,t,n,r){let s=[],o=[],a=new mn({vertexColors:!0,side:Wt,color:4409942});function c(u,h,f,p){let g=new at(ti(u),a);return g.position.set(h,0,f),g.rotation.y=-p,g.userData.fixture=!0,i.add(g),o.push(g),g}function l(u,h,f,p,g){let v=$r(512,234),d=v.getContext("2d");d.fillStyle="#184387",d.fillRect(0,0,512,234),d.lineWidth=7,d.strokeStyle="#dfebed",d.strokeRect(8,8,496,218),d.fillStyle="#f6f4ea",d.textAlign="left",d.textBaseline="middle";for(let[M,x]of[p,g].entries())d.font="bold 68px Arial",d.fillText(x[0],35,56+M*110),d.font="bold 49px Arial",d.fillText(x.slice(1),118,64+M*108,358);d.lineWidth=3,d.beginPath(),d.moveTo(15,116),d.lineTo(496,116),d.stroke();let m=new cn(v);m.colorSpace=Zn,m.anisotropy=4;let _=new at(new ln(3.15,1.44),new mn({map:m}));_.rotation.y=-f,_.position.set(u-Math.sin(f)*.159,2.69,h+Math.cos(f)*.159),i.add(_),c("Wayfinding",u,h,f),t(u,h,.091,"pole"),s.push(_)}l(7.85,61,0,"\u2191\u041E\u0411\u042A\u0415\u0417\u0414\u041D\u0410\u042F","\u2192\u041F\u0410\u0420\u041A\u041E\u0412\u041A\u0410"),l(7.64,-33,0,"\u2191\u041B\u0415\u0421","\u2192\u0421\u0415\u0412\u0415\u0420\u041D\u042B\u0419"),l(16.7,56,Math.PI/2,"\u2191\u0421\u0415\u0412\u0415\u0420\u041D\u042B\u0419","\u2190\u041F\u0410\u0420\u041A\u041E\u0412\u041A\u0410"),l(-17,155,1.08,"\u2191\u0416\u0418\u041B\u041E\u0419 \u0420\u0410\u0419\u041E\u041D","\u2190\u0413\u0410\u0420\u0410\u0416\u0418");for(let u=229;u<1206;u+=21)for(let h of[-1,1]){let{x:f,z:p,yaw:g}=n.bypass.at(u,6.36*h);n.read(f,p)>78||c("Marker",f,p,g)}return(u,h)=>{for(let f of o)f.visible=(f.position.x-u.x)**2+(f.position.z-u.z)**2<(h.day?160:99)**2;a.color.setScalar((h.day?.873:h.light?.34:.15)*(h.brightness??1));for(let f of s){let p=f.position.x-u.x,g=f.position.z-u.z,v=Math.hypot(p,g);f.visible=v<(h.day?160:88);let d=(p*Math.sin(u.yaw)-g*Math.cos(u.yaw))/v;f.material.color.setScalar((h.day?.89:.211+.633*(h.light?1:0)*Un.smoothstep(d,.74,.98))*(h.brightness??1)),f.material.transparent=!0,f.material.opacity=1-Un.smoothstep(v,h.day?102:57,h.day?160:88)}}}var cd=globalThis.__data.town;var hd=globalThis.__data.images;var ud=globalThis.__data.labels,fd=globalThis.__data.plates;var dd=globalThis.__data.skins,pd=globalThis.__data.rooms;var md=globalThis.__data.reflections;var ar=[...hd,ud,pd,fd,md].map(i=>{let e=new Image,t=new Ht(e);return t.wrapS=t.wrapT=Kt,t.anisotropy=4,e.onload=()=>{t.needsUpdate=!0},e.src=i,t});async function wo(){await Promise.all(ar.map(i=>i.image.decode()))}var gd=()=>({townRock:{value:ar[0]},townBump:{value:ar[1]},townLabels:{value:ar[2]},roomsMap:{value:ar[3]},plateMap:{value:ar[4]},probeMap:{value:ar[5]},probeActive:{value:1}}),vd=`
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
`,xd=`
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
`;async function Qx(){let i=atob(cd),e=new Uint8Array(i.length);for(let o=0;o<e.length;o++)e[o]=i.charCodeAt(o);let t=Af(e).slice().buffer,n={},r=new TextDecoder,s=0;for(;s<t.byteLength;){let o=r.decode(new Uint8Array(t,s,16)).split("\0")[0],[a,c]=new Uint32Array(t,s+16,2);s+=24;let l=new Float32Array(t,s,a*9);s+=l.byteLength;let u=new(a<65536?Uint16Array:Uint32Array)(t,s,c);if(s+=u.byteLength,o.startsWith("Auto")){let g=16*(1+Number(o.slice(4,6)));for(let v=8;v<l.length;v+=9)l[v]+=g}let h=new Int8Array(t,s,a*3);s+=h.byteLength,s=s+3&-4;let f=new Tt,p=new Ga(l,9);for(let[g,v,d]of[["position",3,0],["tint",3,3],["uv",2,6],["mode",1,8]])f.setAttribute(g,new Wa(p,v,d));f.setAttribute("normal",new ct(h,3,!0)),f.setIndex(new ct(u,1)),f.computeBoundingSphere(),f.computeBoundingBox(),f.name=o,n[o]=f,o.endsWith("Far")&&(n[o.slice(0,-3)]??=f),o.startsWith("FlatFar")&&(n[o.replace("Far","")]??=f)}return n}async function yd(i,e,t,n){let[r]=await Promise.all([Qx(),wo()]),s=[],o=[];function a(){return new xt({uniforms:{...t.uniforms,lodCoverage:{value:1}},side:t.side,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})}function c(P,V,C,y){let{mesh:$,near:W,far:q,wheels:Q}=P;if(!q||q===W){if(Q)for(let k of Q)k.visible=!1;return}let j=1-Un.smoothstep(V,C,C+y);if(j<=0||j>=1){if(P.ghost&&(P.ghost.visible=!1),$.geometry=j===1?W:q,$.material=t,Q)for(let k of Q)k.visible=j===1,k.material=t;return}if(P.ghost||(P.ghost=new at(q,a()),P.ghost.name=$.name+" \xB7 distance",P.ghost.layers.mask=$.layers.mask,P.blendMat=a(),$.add(P.ghost)),$.geometry=W,$.material=P.blendMat,P.blendMat.uniforms.lodCoverage.value=j,P.ghost.visible=!0,P.ghost.material.uniforms.lodCoverage.value=-j,Q)for(let k of Q)k.visible=!0,k.material=P.blendMat}function l(P,V,C,y=0,$=1,W=null){let q=new at(r[P],t);q.scale.x=$,q.position.set(V,0,C),q.rotation.y=-y,q.updateMatrix(),q.matrixAutoUpdate=!1,q.name=P,i.add(q),s.push([P,V,C,y,$]);let Q=r[P].boundingSphere.radius;return o.push({mesh:q,radius:Q,near:r[P],far:W&&r[W],x:V,z:C,lod:P.startsWith("Flat")?48:39}),q}let u=new Map,h=[],f=[],p=[],g=(P,V,C=12)=>Math.floor(P/C)*1e4+Math.floor(V/C),v=(P,V)=>{let C=u.get(g(P,V))||[];for(let y of p)(y.x-P)**2+(y.z-V)**2<75&&(C=C.concat(y.parts));return C};function d(P,V,C,y="wall"){let $={x:P,z:V,r:C,kind:y};for(let W=-1;W<=1;W++)for(let q=-1;q<=1;q++){let Q=g(P+W*12,V+q*12);u.has(Q)||u.set(Q,[]),u.get(Q).push($)}return $}function m(P,V,C,y=1,$=1){h.push({x:P,y:V,z:C,k:y,d:0}),n(P,V,C,y,$)}let _=[],M=[];function x(P,V,C,y=0){let $=Math.cos(y),W=Math.sin(y),q=(B,z,X)=>[P+B*$-W*X,z,V+B*W+$*X],Q=C*.5,j=~~(lt()*4),k=Math.round(C/12),J=C/k;for(let B=0;B<k;B++){let z=j%2?k-B-1:B,[X,,re]=q(-Q+(B+.5)*J,0,0);l("Flat"+z,X,re,y,J/12,"FlatFar"+z)}_.push([P,V,$,W,Q+1,7]);for(let B of[-1,1]){let[z,,X]=q(Q*B,0,0);l("Gable",z,X,y);for(let re=0;re<k;re++){let xe=B===1||re<4&&lt()<.4,[H,ae,U]=q(-Q+(re+.5)*J,2.546,B*6.88);M.push({x:H,z:U,ax:-W*B,az:$*B}),e.clearWalk(H,U,-W*B,$*B,J*.5),xe?m(H,ae,U,.39,.23):h.push({x:H,y:ae,z:U,k:.22,d:0})}if(B<0)for(let re=k;re<4;re++)lt();for(let re=0;re<32;re++)lt();for(let re=-Q;re<Q;re+=1.6){let[xe,,H]=q(re,0,5.65*B);d(xe,H,.88)}for(let re=-6;re<=6;re+=1.6){let[xe,,H]=q((Q-.37)*B,0,re);d(xe,H,.79)}}e.ao(P,V,C*.655,8.85,.82,y)}function D(P,V,C){for(let y=0;y<C;y++){let $=P+y*3.45;l("Garage"+y,$,V,0,1,"GarageFar"+y);for(let W of[-1.7,0,1.7])d($,V+W,1.48);e.ao($,V,3.13,4.88,.69)}_.push([P+1.7*(C-1),V,1,0,C*1.72,3])}x(-17,91,57,Math.PI/2),x(24,92,54,Math.PI/2),x(-36,33,44),x(51,61.9,36),x(-51,93,48,Math.PI/2),x(-58,157,42),x(47,96,49,Math.PI/2),x(124,108,51),x(110,25,39),x(157,61,45,Math.PI/2),x(103,-34,51),x(145,-49,45,Math.PI/2),x(35,-22,42),x(32,-44,42),x(-35,-19,45,Math.PI/2),x(-93,-27,54,Math.PI/2),x(-92,25,39),x(-35,-65,36),x(74,-123,66),x(199,42,59,Math.PI/2),D(-54,63,8),D(97,63,13),D(-49,10,10),D(11,123,6);function S(P,V,C,y=!1){let $=Math.cos(C),W=Math.sin(C);l(y?"Mercury":"Sodium",P,V,C,1,y?"MercuryFar":"SodiumFar"),m(P+1.95*$,6.955,V+1.95*W,y?-.86:1),d(P,V,.145,"pole"),e.ao(P,V,1.55)}S(5.25,85,Math.PI),S(-5.37,65,0,!0),S(7.47,39,Math.PI),S(-7.68,15,0),S(7.7,-15,Math.PI,!0),S(-7.53,-45,0),S(-6.8,108.8,0);for(let[P,{at:V,len:C,w:y}]of e.paths.entries())for(let $=17;$<C-7;$+=P===0?41:P===1?30:35){let W=lt()>.68?-1:1,{x:q,z:Q,yaw:j}=V($,W*(y/2+.75));Math.abs(q)<10&&Q<126&&Q>-65||P===1&&q<8&&Q<132||e.read(q,Q)>77||S(q,Q,j+(W>0?Math.PI:0),lt()<.27)}for(let[P,V,C,y]of[[-6.8,108.8,-5.37,65],[5.25,85,7.47,39],[-5.37,65,-7.68,15]])l("Catenary",P,V,Math.atan2(y-V,C-P),Math.hypot(C-P,y-V)/20);l("Bridge",0,-5);for(let P of[-23,-9,9,23])for(let V of[-4,2.4])d(P,V-5,.94),e.ao(P,V-5,3),Math.abs(P)<10&&m(P*.72,5.4,V-5,.4,.42);function w(P,V,C,y=!0){for(let W of M){let q=P-W.x,Q=V-W.z,j=W.az,k=-W.ax;if(q*q+Q*Q>35)continue;let J=q*W.ax+Q*W.az,B=q*j+Q*k;if(J>-.31&&J<4.61&&Math.abs(B)<1.41){let z=(B<0?-1:1)*(1.94-Math.abs(B));P+=j*z,V+=k*z}}f.push({x:P,z:V,h:C,evergreen:y});let $=C*(y?.344:.473);lt(),lt(),d(P,V,C*.018,"tree"),e.ao(P,V,$*.89,$*.9,.73)}for(let P of[[8.7,79,11],[-7.5,69,10.5],[-10,59,13],[12.4,68,12],[10,100,14],[-8.23,94.19,12],[15,61,12],[-8,106,11]])w(...P,lt()<.55);for(let P=0;P<11030;P++){let V=lt()*630-315,C=lt()*606-360,y=V>-145&&V<206&&C>-118&&C<163;y&&lt()<.62||e.read(V,C)>5||V>-12&&V<17&&C>61&&C<116||_.some(([$,W,q,Q,j,k])=>Math.abs((V-$)*q+(C-W)*Q)<j+1&&Math.abs((C-W)*q-(V-$)*Q)<k+1)||v(V,C).some($=>(V-$.x)**2+(C-$.z)**2<6)||w(V,C,(y?5:7)+lt()*10,lt()>(y?.48:.07))}let R=51526,T=()=>(R=R*16807%2147483647)/2147483647;function E(P,V,C,y){e.read(P,V)>48||M.some($=>Math.abs((P-$.x)*$.az-(V-$.z)*$.ax)<1.44&&Math.hypot(P-$.x,V-$.z)<4.84)||_.some(([$,W,q,Q,j,k])=>Math.abs((P-$)*q+(V-W)*Q)<j&&Math.abs((V-W)*q-(P-$)*Q)<k-.38)||v(P,V).some($=>(P-$.x)**2+(V-$.z)**2<($.r+.51)**2)||(f.push({x:P,z:V,h:C,shrub:!0,variant:y}),e.ao(P,V,C*1.18,C,.37))}for(let{at:P,w:V,len:C}of e.paths)for(let y=2.2;y<C;y+=6.7+T()*21.3){let $=T()>.5?-1:1,W=1+Math.floor(T()*4.3);for(let q=0;q<W;q++){let Q=y+q*(1.14+.58*T()),j=P(Q,$*(V*.5+1.13+2.22*T()));E(j.x,j.z,.68+.61*T(),+(T()<.33))}}for(let[P,V,C,y]of[[-7.03,86,1,0],[-7.38,87.8,.96,1],[-8.35,104,.88,0],[7.41,82,1.13,1],[8.09,88.74,1.08,0],[8.41,90.19,1.2,1],[7.62,95.6,.89,0],[10.9,95.1,1.06,1],[-7.31,73.5,.84,1],[7.36,69.56,.91,0],[-7.32,98.82,.98,1]])E(P,V,C,y);function L(P,V,C,y,$=0,W=0){let q=!!y,Q="Auto"+String(p.length).padStart(2,"0"),j=new at(r[Q],t);j.name=Q;let k=[];for(let z of[-1,1])for(let X of[-1.317,1.343]){let re=new at(r["Wheel"+p.length%3],t);re.name=Q+" \u2022 "+(z<0?"L":"R")+(X<0?"F":"R"),re.position.set(z*.756,.311,X),re.scale.x=z,j.add(re),k.push(re)}lt(),q||e.ao(P,V,1.55,3.19,.67,C);let J={x:P,z:V,yaw:C,route:y,d:$,speed:W,mesh:j,wheels:k,near:r[Q],far:r[Q+"Far"],parts:[],vx:0,vz:0,damage:0,free:!1};i.add(j);function B(z,X,re,xe){let H=Math.cos(J.yaw),ae=Math.sin(J.yaw),U=Math.max(.001,Math.hypot(z,X)),ge=(z*H+X*ae)/U,oe=(-z*ae+X*H)/U;if(J.free=!0,J.vx+=z,J.vz+=X,J.spin=Mt((J.spin||0)+ge*U*xe*.28,-4,4),re<.018)return;let de=Math.min(.14*re+1.19*re*re,1-J.damage);if(J.damage+=de,de<=0)return;j.geometry=J.near;let{position:ce,tint:Me}=J.near.attributes;for(let ue=0;ue<ce.count;ue++){let I=ce.getX(ue),A=ce.getZ(ue),Y=ce.getY(ue),K=(I+.9*ge)**2+(A+xe+.9*oe)**2+1.4*(Y-.6)**2,fe=de*Math.exp(-K*1.2);fe<.001||(ce.setXYZ(ue,I+.55*ge*fe,Y+.075*fe*Math.sin(11*A+7*I),A+.55*oe*fe),Me.setXYZ(ue,Me.getX(ue)*(1-.45*fe),Me.getY(ue)*(1-.45*fe),Me.getZ(ue)*(1-.45*fe)))}ce.needsUpdate=!0}for(let z of[-1.27,0,1.27])J.parts.push({x:P,z:V,r:.9,kind:"car",offset:z,hit:(X,re,xe)=>B(X,re,xe,z)});if(p.push(J),q)for(let z of[-1,1])n(.6*z,.67,-2.38,1,.42,j);F(J,0),s.push([Q,J.x,J.z,J.yaw,1])}function F(P,V){P.free?(P.x+=P.vx*V,P.z+=P.vz*V,P.yaw+=P.spin*V,P.vx*=Math.exp(-1.43*V),P.vz*=Math.exp(-1.43*V),P.spin*=Math.exp(-1.8*V)):P.route&&(P.d+=V*P.speed,Object.assign(P,P.route.at(P.d,P.speed<0?-2.72:2.35)),P.speed<0&&(P.yaw+=Math.PI),P.vx=Math.abs(P.speed)*Math.sin(P.yaw),P.vz=-Math.abs(P.speed)*Math.cos(P.yaw));let C=P.vx*Math.sin(P.yaw)-P.vz*Math.cos(P.yaw);for(let y of P.wheels)y.rotation.x-=C*V/.323;P.mesh.position.set(P.x,0,P.z),P.mesh.rotation.y=-P.yaw;for(let y of P.parts)Object.assign(y,{x:P.x+Math.sin(P.yaw)*y.offset,z:P.z-Math.cos(P.yaw)*y.offset,vx:P.vx,vz:P.vz})}for(let[P,V,C]of[[-5.4,80,0],[5.58,72,3.19],[-5.2,97,3.09],[5.44,109,0],[-5.4,119,.18],[-28,43,1.57],[-35,43,1.6],[90,57,1.5],[139,53,-1.6],[68,-97,0],[-118,10,3.14],[68,134,-1.5],[98,82,0]])L(P,V,C);L(0,0,0,e.ring,143,-9.1),L(0,0,0,e.ring,280,7.4),L(0,0,0,e.bypass,470,10.7);let N=ld(i,null,d,e);function G(P){for(let V of p)(V.free||V.route)&&F(V,P)}function ne(P,V,C){N(P,V);for(let k of o){let J=(k.x-P.x)**2+(k.z-P.z)**2,B=k.mesh;B.visible=J<(C.drawRange.value+14+k.radius)**2,B.visible&&k.far&&c(k,Math.sqrt(J),k.lod*[.92,1.13,1.44][V.quality],V.day?24:16)}let y=1e8,$=null;for(let k of p){let J=(k.x-P.x)**2+(k.z-P.z)**2;k.mesh.visible=J<(C.drawRange.value+17)**2,k.mesh.visible&&c(k,k.damage>.001?0:Math.sqrt(J),[31,44,55][V.quality],18),k.route&&J<y&&(y=J,$=k)}let W=0;for(let k of M)if(!((k.x-P.x)**2+(k.z-P.z)**2>169)&&(C.approaches.value[W++].set(k.x,k.z,k.ax,k.az),W===4))break;for(;W<4;)C.approaches.value[W++].set(999,999,1,0);p.slice().sort((k,J)=>(k.x-P.x)**2+(k.z-P.z)**2-(J.x-P.x)**2-(J.z-P.z)**2).slice(0,6).forEach((k,J)=>C.contactCars.value[J].set(k.x,k.z,Math.cos(k.yaw),Math.sin(k.yaw))),$&&C.rush.value.set($.x,$.z,Math.sin($.yaw),-Math.cos($.yaw)),V.city=P.x>-145&&P.x<206&&P.z>-118&&P.z<163,V.traffic=Mt(1-Math.sqrt(y)/48),$&&V.traffic>.08?V.passSide=Mt((($.x-P.x)*Math.cos(P.yaw)+($.z-P.z)*Math.sin(P.yaw))/Math.max(3,Math.sqrt(y)),-.95,.95):V.passSide=void 0;for(let k of h)k.d=((k.x-P.x)**2+(k.z-P.z)**2)*(Math.abs(k.k)<.4?3.3:1);h.sort((k,J)=>k.d-J.d);let Q=Math.max(1,Math.min(7396,h[12].d)),j=0;for(let k=0;k<12;k++){let J=h[k],B=Mt((Q-J.d)/(.54*Q)),z=V.day?0:J.k*B*B*(3-2*B);if(C.lamps.value[k].set(J.x,J.y,J.z,z),k<8){let re=xe=>{let H=Mt((h[xe].d-J.d)/Math.max(5,.32*h[xe].d));return H*H*(3-2*H)};C.ranks.value[k].set(re(3),re(6),re(8))}let X=Mt(1-Math.sqrt(J.d)/14)**1.55*Math.abs(z);X>j&&(j=X,V.cold=J.k<0,V.lampX=(J.x-P.x)*Math.cos(P.yaw)+(J.z-P.z)*Math.sin(P.yaw),V.lampZ=(J.z-P.z)*Math.cos(P.yaw)-(J.x-P.x)*Math.sin(P.yaw))}V.lamp=j}return{nearby:v,tick:G,update:ne,lamps:h,traffic:p,allTrees:f,instances:s}}var _d=globalThis.__data.bark;var Md=globalThis.__data.branch;var bd=globalThis.__data.scan;function wd(){let i=$r(2048),e=i.getContext("2d");function t(s,o,a,c,l){e.fillStyle=l,e.fillRect(s,o,a,c)}function n(s,o,a,c,l,u){e.strokeStyle=u,e.lineWidth=l,e.beginPath(),e.moveTo(s,o),e.lineTo(a,c),e.stroke()}for(let s=0;s<4;s++){e.save(),e.translate(0,s*384),t(0,0,2048,384,["#706b60","#696762","#6d655d","#7a7771"][s]);for(let o=0;o<5;o++)for(let a=0;a<25;a++){let c=a*82,l=10+o*71;t(c,l,81,70,"rgba(20,20,24,"+lt()*.22+")"),t(c,l,81,1,"#948777"),t(c,l+1,1,69,"#3a3936");let u=a%6===3;u&&(t(c+20,l,41,71,"#484947"),l+=22);let h=u?29:lt()<.7?39:52,f=c+(82-h)*.5,p=l+12,g=lt()<(u?.69:.193),v=.55+lt()*.45;t(f-4,p-3,h+8,45,"#292823"),t(f,p,h,39,"#89857d");let d=g?u?"#ffb147":["#ffd18d","#ffe3ad","#ff9a47","#fcbe71","#cfdde4"][Math.floor(lt()*5)]:["#151923","#222733","#2c333c","#161824"][Math.floor(lt()*4)];if(t(f+2,p+2,h-4,35,d),g){let m=e.createRadialGradient(f+h/2,p+14,0,f+h/2,p+14,63);m.addColorStop(0,"#ffca723b"),m.addColorStop(.44,"#ffab412b"),m.addColorStop(1,"#ff8a2200"),t(f-36,p-36,h+72,104,m),t(f+2,p+2,h-4,35,"rgba(70,30,0,"+(1-v)+")")}for(let m=0;m<7;m++)t(f+2+lt()*(h-5),p+2,1+lt()*4,35,"rgba(25,23,21,"+lt()*.22+")");if(t(f+2,p+2,h-4,lt()*9,"#18171c60"),t(f+2,p+30+lt()*3,lt()*(h-4),5,"#1b161591"),t(f+h*.6,p,2,39,"#554f45"),t(f+2,p+9,h*.6,1.8,"#504b45"),t(f-5,p+40,h+10,4,"#b9b5ab"),a%6===1||a%6===5){t(c+4,l+3,76,65,"#141621b0"),t(c+4,l+41,76,23,["#675448","#51595b","#716f6a"][Math.floor(lt()*3)]);for(let m=0;m<6;m++)t(c+4+m*14.8,l+4,2,38,"#988e7d");t(c+3,l+2,78,4,"#b8b6b3"),t(c+4,l+40,76,2,"#cecec3")}}t(0,361,2048,23,"#454342");for(let o=0;o<2048;o+=9)t(o,0,2,384,"#100c0808");t(0,0,2048,8,"#bebdb6"),e.restore()}for(let s=0;s<6;s++){if(e.save(),e.translate(s*340+170,2045),e.lineCap="round",s<4){n(0,0,0,-490,7,"#372e2a");for(let o=0;o<62;o++){let a=o/62,c=-77-a*417,l=(1-a)**.77*150+2;for(let u of[-1,1]){let h=l*(.35+.65*lt()),f=.1+lt()*.55,p=v=>c+h*(v*f+.16*Math.sin(v*3));n(0,c,u*h,p(1),4,"#191e1e");let g=95+Math.floor(lt()*80);for(let v=0;v<45;v++){let d=lt(),m=u*d*h,_=p(d),M=(.3+lt())*(1-d*.6)*(l*.17+6);n(m,_,m+u*M*.66,_+M,M*.5+2,"#1b2423"),n(m,_+2,m+u*M*.54,_-M*.25,3+lt()*5,"#384040"),lt()>.23&&n(m,_-2,m+u*M*.42,_-4-lt()*4,1+lt()*4,"rgb("+g+","+(g+3)+","+(g+7)+")")}}}}else{let o=function(a,c,l,u,h,f){for(let p=0;p<4;p++){let g=a+Math.sin(u)*l*.24,v=c-Math.cos(u)*l*.24;n(a,c,g,v,h,"#443e3c"),h>1.3&&n(a-1,c-1,g-1,v-1,h*.35,"#a69e96"),a=g,c=v,u+=lt()*.39-.195,h*=.94,f>0&&p>0&&o(a,c,l*(.48+lt()*.24),u+(lt()>.5?1:-1)*(.2+lt()*.86),h*.5,f-1)}};n(0,0,0,-109,10,"#423535");for(let a=-2;a<=2;a++)o(0,-92,155+lt()*40,a*.26,6,5)}e.restore()}let r=Mo(i);return r.flipY=!1,r.anisotropy=4,r}function Sd(){let i=$r(512),e=i.getContext("2d"),t=e.createImageData(512,512);for(let r=0;r<t.data.length;r+=4)t.data[r]=lt()*255,t.data[r+1]=lt()*255,t.data[r+2]=lt()*255,t.data[r+3]=255;e.putImageData(t,0,0);let n=Mo(i);return n.anisotropy=4,n}async function Td(i){let e={};await Promise.all([wo(),...Object.entries({...bd,..._d,branch:Md}).map(async([u,h])=>{let f=new Image;f.src=h,await f.decode();let p=new Ht(f);p.wrapS=p.wrapT=Kt,p.anisotropy=6,p.needsUpdate=!0,e[u]={value:p}})]);let t={drawRange:{value:232},lodCoverage:{value:1},solar:{value:sr},dayMode:{value:0},sunMap:{value:0},sunProject:{value:new pt},brightness:{value:1},approaches:{value:Array.from({length:4},()=>new yt)},contactCars:{value:Array.from({length:6},()=>new yt)},ranks:{value:Array.from({length:8},()=>new Z)},...e,...gd(),wetImage:{value:null},wetProject:{value:new pt},wetActive:{value:0},shadowDepth:{value:null},shadowTransform:{value:new pt},shadowsOn:{value:0},road:{value:i.map},salt:{value:Sd()},book:{value:wd()},lamps:{value:Array.from({length:12},()=>new yt)},pose:{value:new yt},beam:{value:new yt},tail:{value:new De},rush:{value:new yt},sky:{value:new Z(.112,.137,.167)},time:{value:0}},n=yo+`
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
 `+rd+`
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
 `,o=new xt({uniforms:t,defines:{GROUND:1},vertexShader:n+s+`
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
 }`}),a=new xt({uniforms:t,side:Wt,vertexShader:`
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
 `+vd+`
 void main(){
  transitionMask(lodCoverage);
  vec3 base=col;vec3 emissive=vec3(0.);
  if(kind>.5&&kind<2.5){vec4 t=texture2D(book,tc);if(t.a<.39)discard;base*=t.rgb;if(kind<1.5)emissive=t.rgb*smoothstep(.58,.865,t.r+.11*(t.r-t.b));}
  if(kind>2.5&&kind<3.5)emissive=col;
  vec3 E=normalize(cameraPosition-p);
  vec3 N=normalize(worldNormal);
  if(dot(N,E)<0.)N=-N;
  `+xd+`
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
 }`}),c=new xt({uniforms:t,side:Wt,vertexShader:`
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
 }`}),l=new xt({uniforms:t,side:nn,depthWrite:!1,vertexShader:`varying vec3 d;
 void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:n+`
 varying vec3 d;void main(){
 vec3 ray=normalize(d);
 gl_FragColor=vec4(cameraGrade(night(ray)+mist(ray,176.)),1.);
 }`});return{u:t,ground:o,prop:a,trees:c,sky:l}}function ey(i,e){let t=new Tt,n=[];for(let c=0;c<9800;c++)n.push(lt(),lt(),lt());t.setAttribute("position",new St(n,3)),e.pixels={value:820},e.exposureHeight={value:820},e.velocity={value:new Z};let r=new xt({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:`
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
 `}),s=new Vr(t,r);s.frustumCulled=!1,s.renderOrder=5,i.add(s);let o=new De;s.onBeforeRender=c=>{let l=c.getRenderTarget();e.exposureHeight.value=l?l.height:c.getDrawingBufferSize(o).y};let a=nd(i,e);return(c,l,u)=>{s.geometry.setDrawRange(0,u.quality==0?3860:9800);let h=Math.cos(l.yaw),f=Math.sin(l.yaw);e.velocity.value.set(l.lateral*h+l.speed*f,0,l.lateral*f-l.speed*h),a(c,l,u)}}async function Ad(){let i=$f(),e=new An,t=Qf(),n=await Td(t),r=n.u;await i;let s=new at(new Qa(274,48,20),n.sky);s.renderOrder=100,e.add(s);let o=od(e,r,t);o.terrain(n.ground);let a=[],c=new ln(1,1),l={};function u(F,N,G,ne,P,V=e){let C=[ne,P].join(),y=l[C]??=new xt({uniforms:{k:{value:ne},rad:{value:P},dayMode:r.dayMode},transparent:!0,depthWrite:!1,blending:Pr,vertexShader:`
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
    }`}),$=new at(c,y);$.position.set(F,N,G),$.frustumCulled=!1,$.renderOrder=3,V.add($),V===e&&a.push($)}let h=await yd(e,t,n.prop,u),f=ey(e,r),p=Jf(e,h.allTrees||[],n.trees),g=new Ot(53,2,.38,62),v=new Jt(1024,512,{depthTexture:new jn(1024,512)}),d=new Cs({colorWrite:!1,side:Wt}),m=new xt({uniforms:{branch:r.branch},side:Wt,colorWrite:!1,vertexShader:`attribute float bark;varying vec3 cutout;
  void main(){
   cutout=vec3(uv,bark);
   vec4 localPosition=instanceMatrix*vec4(position,1.);
   gl_Position=projectionMatrix*modelViewMatrix*vec4(localPosition.xyz,1.);
  }`,fragmentShader:`varying vec3 cutout;uniform sampler2D branch;
  void main(){
   if(cutout.z>15.5&&texture2D(branch,cutout.xy).a<.39)discard;
   gl_FragColor=vec4(1.);
  }`});e.traverse(F=>{F.material===n.trees?F.layers.enable(3):(F.material===n.prop||F.userData.fixture)&&F.layers.enable(1)}),g.layers.set(1);let _=id(e,r,h,p,d,m),M=null;function x(F,N,G,ne){if(_(F,G,ne),r.shadowsOn.value=+(G.light>0&&G.quality>0),!r.shadowsOn.value){M=null;return}let P=M;P&&Math.hypot(P.x-N.x,P.z-N.z)<.008&&Math.abs(P.yaw-N.yaw)<36e-5&&Math.abs(P.pitch-N.pitch)<38e-5&&G.time-P.time<.36&&!h.traffic.some(C=>(C.route||C.free)&&Math.hypot(N.x-C.x,N.z-C.z)<64&&Math.hypot(C.vx,C.vz)>.018)||(M={x:N.x,z:N.z,yaw:N.yaw,pitch:N.pitch,time:G.time},g.position.set(N.x+Math.sin(N.yaw)*1.68,.662,N.z-Math.cos(N.yaw)*1.68),g.rotation.set(-.086+N.pitch,-N.yaw,0,"YXZ"),g.updateMatrixWorld(),p.draw(g,!0,0),e.overrideMaterial=d,r.shadowDepth.value=null,F.setRenderTarget(v),F.clear(),F.render(e,g),g.layers.set(3),e.overrideMaterial=m,F.render(e,g),F.setRenderTarget(null),g.layers.set(1),e.overrideMaterial=null,r.shadowDepth.value=v.depthTexture,r.shadowTransform.value.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse))}function D(F,N,G){r.dayMode.value=G.day?1:0,r.brightness.value=G.brightness??1;let ne=G.day?[176,206,232][G.quality]:118;r.drawRange.value=ne,h.update(N,G,r),p.gather(N,ne);for(let P of a)P.visible=!G.day&&(P.position.x-N.x)**2+(P.position.z-N.z)**2<11e3;o.gather(N,G.quality,ne),s.position.set(N.x,0,N.z),r.time.value=G.time,r.pixels.value=innerHeight,r.pose.value.set(N.x,N.z,Math.cos(N.yaw),Math.sin(N.yaw)),r.beam.value.set(G.light?N.leftLight:0,G.light?N.rightLight:0,G.light===2?1:0,N.pitch),r.tail.value.set(N.brake+(G.light?.14:0),N.gear<0?1:0),f(F,N,G)}let S=new Ot,w=new Jt(576,344);e.traverse(F=>{(F.material===n.prop||F.material===n.trees||F.userData.fixture||F.renderOrder===3||F===s)&&F.layers.enable(2)});let R=new Z,T=new Z;function E(F,N,G,ne,P){let V=G.z<-188||G.x>110&&G.z>0,C=Math.abs(G.x)<78&&G.z>-85&&G.z<88,y=G.x>37&&G.x<207&&G.z>-17&&G.z<105;if(ne.quality===0||!(V||C||y)){r.wetActive.value=0;return}S.copy(N,!1),S.layers.set(2),S.position.y=-N.position.y,N.getWorldDirection(R),R.y=-R.y,T.set(0,1,0).applyQuaternion(N.quaternion),T.y*=-1,S.up.copy(T),S.lookAt(R.add(S.position)),S.updateMatrixWorld(),r.wetProject.value.multiplyMatrices(S.projectionMatrix,S.matrixWorldInverse),p.draw(S,!0,0),F.setRenderTarget(w),F.clear(),r.wetActive.value=0,r.wetImage.value=null,F.render(e,S),F.setRenderTarget(null),r.wetImage.value=w.texture,r.wetActive.value=1}function L(F,N,G){p.draw(F,N,G),o.draw(F,N,G)}return{scene:e,road:t,town:h,update:D,shadows:x,reflect:E,draw:L,pack:o,u:r}}var Qr=globalThis.__data.cabin;var qs=globalThis.__data.hands;function Cd(i){let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return ei(t)}function oh(i,e){let t=new Hn(i,e,e,Sn);return t.wrapS=t.wrapT=Kt,t.anisotropy=3,t.generateMipmaps=!0,t.minFilter=Bn,t.magFilter=Yt,t.needsUpdate=!0,t}function Ed([i,e]){let t=Cd(e),n=new Uint8Array(t.length),r=new Uint8Array(t.length),s=new Uint8Array(t.length);for(let o=0;o<t.length;o+=4){n[o]=n[o+1]=n[o+2]=t[o],s[o]=s[o+1]=s[o+2]=t[o+1];let a=(r[o]=t[o+2])/127.5-1,c=(r[o+1]=t[o+3])/127.5-1;r[o+2]=Math.round(127.5*(1+Math.sqrt(Math.max(0,1-a*a-c*c)))),n[o+3]=r[o+3]=s[o+3]=255}return{map:oh(n,i),normalMap:oh(r,i),roughnessMap:oh(s,i)}}function ty({n:i,data:e,pose:t}){let n=Cd(e),r=new DataView(n.buffer,n.byteOffset,n.byteLength),s=0;function o(c,l,u=!1){let h=new Float32Array(i*c);for(let f=0;f<h.length;f++)l===127?h[f]=r.getInt8(s++)/127:(h[f]=(u?r.getUint16(s,!0):r.getInt16(s,!0))/l,s+=2);return new ct(h,c)}let a=new Tt;if(a.setAttribute("position",o(3,64e3)),a.setAttribute("normal",o(3,127)),t){a.morphAttributes.position=[],a.morphAttributes.normal=[];for(let c=0;c<t;c++)a.morphAttributes.position.push(o(3,64e3)),a.morphAttributes.normal.push(o(3,127))}return a.setAttribute("uv",o(2,4e3)),a.setAttribute("color",o(3,1023,!0)),a.setIndex(new ct(new Uint16Array(n.buffer.slice(n.byteOffset+s,n.byteOffset+n.length)),1)),a}async function Rd(i,e={value:new Z},t){let n=[new Gn({...Ed(qs.maps[0]),vertexColors:!0,roughness:.93,normalScale:new De(.74,.74)}),new Gn({...Ed(qs.maps[1]),vertexColors:!0,roughness:1,normalScale:new De(.57,.57)}),new Gn({vertexColors:!0,roughness:.71}),new Gn({vertexColors:!0,roughness:.37,metalness:.67})],r={value:0};n[0].userData.finish=r;for(let c of n){let l=c===n[0],u=c===n[1];c.customProgramCacheKey=()=>l?"leather-hand":u?"weave-sleeve":"glove-trim",c.onBeforeCompile=h=>{if(l||u){h.uniforms.fibre={value:l?t.pores:t.weave},h.uniforms.fabric={value:l?t.hide:t.weave};let f=l?"vec2 pore=texture2D(fibre, vNormalMapUv*.49).rg*2.-vec2(.948,.993);mapN.xy=mapN.xy*normalScale*.73+1.62*pore;":"vec2 pore=texture2D(fibre, vNormalMapUv*.69).rg*2.-1.;mapN.xy=mapN.xy*normalScale*.66+1.12*pore;",p=ut.normal_fragment_maps.replace("mapN.xy *= normalScale;",f);h.fragmentShader=`uniform sampler2D fibre,fabric;
`+h.fragmentShader.replace("#include <normal_fragment_maps>",p),l&&(h.uniforms.finish=r,h.fragmentShader=`uniform float finish;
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
        #include <opaque_fragment>`)}}let s=qs.meshes.map(ty),o=c=>c<=0?0:c>=1?1:c*c*(3-2*c),a=[];for(let c of[-1,1]){let l=new Vt,u=new Vt,h=[];l.scale.x=u.scale.x=c,i.add(l,u),qs.meshes.forEach(({name:p,mat:g,arm:v,pose:d},m)=>{let _=new at(s[m],n[g]);_.name=p,_.castShadow=_.receiveShadow=!0,(v?u:l).add(_),d&&h.push(_)});let f=(p,g,v,{release:d=0,shifting:m=0,radio:_=0})=>{let M=c===1?Math.max(m,_):0,x=c===1?o((_-.26)/.57):0,D=Math.max(o(d*1.72)*.812,o(M/.142)*(1-o((M-.55)/.4))*.93),S=Math.sin(Math.PI*Math.min(1,Math.pow(D/.634,.72)));for(let w of h)w.morphTargetInfluences[0]=D*(1-x),w.morphTargetInfluences[1]=x,w.morphTargetInfluences[2]=S*(1-x)};a.push({hand:l,sleeve:u,d:c,offset:0,grip:0,theta:0,update:f})}return a.materials=n,a}var{sin:ni,cos:So,PI:hh,abs:Bi,min:Zt,max:hn}=Math,lh=hh/180,To=(...i)=>new Z(...i);function es(i,e){let t=document.createElement("canvas");t.width=i,t.height=e;let n=new cn(t);return n.colorSpace=an,n.anisotropy=4,n}function In(i,e,t,n,r,s="#ff8236",o="500",a="Arial"){i.fillStyle=s,i.font=o+" "+r+"px "+a,i.textAlign="center",i.textBaseline="middle",i.fillText(e,t,n)}var uh=["BracketLeft","KeyK","BracketRight","KeyL","Minus","Equal"];function ny(i){let e=i.image.getContext("2d"),t="Menlo, Courier New, monospace",n=118,r=493,s="",o=0,a="",c=0,l=0;return(u,h)=>{let f=!!u.ym,p=!f&&u.playing,g=String(u.track||""),v=g.match(/^(\d+)\s+/),d=Number.isInteger(u.trackIndex)?u.trackIndex+1:Number(v?.[1]||1),m=f?"--":String(d).padStart(2,"0"),_=f?"\u042F\u041D\u0414\u0415\u041A\u0421 \u041C\u0423\u0417\u042B\u041A\u0410":String(u.trackTitle||g.slice(v?.[0].length||0)||"\u041D\u041E\u0427\u041D\u041E\u0419 \u042D\u0424\u0418\u0420").trim().toUpperCase(),M=f?"AUX":(u.radioFx??.67)>0?"FM":"\u0427\u0418\u0421\u0422\u041E",x=f?"\u042F\u041D\u0414\u0415\u041A\u0421":p?"PLAY":"\u041F\u0410\u0423\u0417\u0410",D=m+" "+_;if(s!==D||u.time<o){o=u.time,s=D,e.font="bold 59px "+t;let N=e.measureText(_).width;l=N<=r*1.17?Zt(59,Math.floor(59*r/hn(1,N))):57,e.font="bold "+l+"px "+t,c=e.measureText(_).width}let S=0,w=85;if(c>r){let N=c-r,G=3.35+(c+w)/94,ne=(u.time-o)%G;S=Math.floor(hn(0,Zt(N,(ne-2.05)*94))+hn(0,(ne-3.35)*94-N))}let R=Math.round(100*u.volume),T=p?Math.floor(u.time*9):0,E=!f&&u.trackDuration>0?Math.round(r*Zt(1,hn(0,u.trackTime/u.trackDuration||0))):0,L=[D,M,x,S,R,h,T,E].join("|");if(a===L)return;a=L,e.fillStyle="#0d0805",e.fillRect(0,0,744,146),e.shadowColor="#ff4c0e",e.shadowBlur=5,e.save(),e.transform(1,0,-.25,1,7,0),In(e,"Pioneer",94,28,34,"#f68b4b","900"),e.restore(),In(e,M,258,28,32,"#ffb461","bold",t),In(e,x,426,28,31,"#ff8640","bold",t),In(e,f?"MUSIC":"VOL "+String(R).padStart(2,"0"),632,28,30,h?"#ffd090":"#fb8a40","bold",t),e.shadowBlur=0,e.fillStyle="#693618",e.fillRect(20,49,704,2),e.fillRect(99,64,2,57),e.shadowBlur=6,In(e,m,54,93,Zt(58,126/m.length),"#ffa657","bold",t),e.save(),e.beginPath(),e.rect(n,53,r,77),e.clip();let F=c>r?n+c/2-S:n+r/2;In(e,_,F,93,l,"#ff9b48","bold",t),c>r&&S>c+w-r&&In(e,_,F+c+w,93,l,"#ff9b48","bold",t),e.restore(),e.shadowBlur=0,f||(e.fillStyle="#492510",e.fillRect(n,130,r,3),e.fillStyle="#ed7433",e.fillRect(n,130,E,3));for(let N=0;N<6;N++){let G=h?R*.42-N*7:p?2.5+1.6*ni(T*1.19+N)+2.4*Bi(ni(N*3.5-T*.79)):1;for(let ne=0;ne<7;ne++)e.fillStyle=ne<G?ne>4?"#ffb757":"#f58030":"#37200e",e.fillRect(634+15*N,124-10*ne,12,7)}i.needsUpdate=!0}}var ch;function Id(){return fh()}function fh(){if(!ch){let i=new Ns;ch=Promise.all(Object.entries(dd).map(async([e,t])=>{let n=await i.loadAsync(t);return n.wrapS=n.wrapT=Kt,n.anisotropy=6,n.repeat.setScalar(e==="wood"||e==="veins"?.29:e==="weave"?.69:.39),n.name="\u0421\u0430\u043B\u043E\u043D \xB7 "+e,[e,n]})).then(Object.fromEntries)}return ch}function iy(i,e){i.onBeforeCompile=t=>{t.uniforms.portal=e,t.vertexShader=`varying vec3 vInside;
`+t.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vInside=(modelMatrix*vec4(transformed,1.)).xyz;`),t.fragmentShader=`uniform vec3 portal;varying vec3 vInside;
`+t.fragmentShader.replace("#include <opaque_fragment>",`
    float distanceZ=vInside.z-(portal.y+1.8)*.12+vInside.x*portal.x*.071;
    float wash=exp(-distanceZ*distanceZ*39.)*smoothstep(-9.,-6.,portal.y);
    float shadow=1.-smoothstep(-.59,-.185,vInside.y-.15*abs(vInside.x-.31));
    float rim=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),4.);
    outgoingLight+=vec3(.0011,.0013,.0017)*rim;
    outgoingLight*=mix(1.,.861+wash*1.46,portal.z)*(1.-.59*shadow);
    #include <opaque_fragment>`)}}async function ry(i,e){let t=await fh(),n={},r=new Ns,s={mileage:es(456,120),trip:es(456,78),lcdMat:es(744,146),clockMat:es(420,184),readout:es(640,54)},o=async a=>{let c=await r.loadAsync("data:image/png;base64,"+a);return c.colorSpace=an,c.anisotropy=4,c};return await Promise.all(Object.entries(Qr.materials).map(async([a,c])=>{let l={color:c.color,opacity:c.alpha,transparent:c.alpha<1||a==="Frost"||a==="Sheen",side:c.side};if(l.transparent&&(l.depthWrite=!1),c.png&&(l.map=await o(c.png)),c.mask&&(l.alphaMap=await o(c.mask),l.alphaTest=.5),a.startsWith("reflection_")&&(l.map=i[a.slice(11)]),s[a]&&(l.map=s[a]),!c.lit){n[a]=new mn({...l,toneMapped:!1});return}l.roughness=c.rough??.5,l.metalness=c.metal??0,l.envMapIntensity=.32;let u={denim:1.55,matte:.62,plastic:.76,leather:1.25,card:.93,saddle:1.15,carpet:2.08,seat:1.62,pad:1.32,rim:1.16,dark:.54}[a],h=a==="denim"||a==="carpet";u&&(l.normalMap=h?t.weave:t.pores,l.normalScale=new De(u*1.15,u*1.15),h||(l.map=t.hide,l.roughnessMap=t.rough,l.color=new rt(c.color).multiply(new rt(1.61,1.63,1.81)),l.roughness*=a==="rim"?1.32:a==="leather"?1.34:1.57)),a==="wood"&&(l.map=t.wood,l.normalMap=t.veins,l.color=new rt(.108,.047,.022),l.normalScale=new De(.64,.64),l.roughness=.254,l.envMapIntensity=.58,l.roughnessMap=t.rough),(a==="green"||a==="firEdge"||a==="firInk")&&(l.normalMap=t.weave,l.normalScale=new De(1.79,1.79),l.emissive=a==="green"?1537:463883,l.envMapIntensity=.15),(a==="Enamel"||a==="ShiftPattern")&&(l.emissiveMap=l.map,l.emissive=2171169),(a==="rim"||a==="chrome"||a==="edge")&&(l.envMapIntensity=.46);let f=new Gn(l);if(l.transparent||iy(f,e),u&&!h){let p=f.onBeforeCompile;f.customProgramCacheKey=()=>"grain-pbr",f.onBeforeCompile=g=>{p(g);let v=ut.normal_fragment_maps.replace("mapN.xy *= normalScale;","mapN.xy=(mapN.xy+vec2(.052,.007))*normalScale;");g.fragmentShader=g.fragmentShader.replace("#include <normal_fragment_maps>",v).replace("#include <roughnessmap_fragment>",ut.roughnessmap_fragment.replace("roughnessFactor *= texelRoughness.g;","roughnessFactor *= clamp(.617+(texelRoughness.g-.617)*2.4,.39,.85);")).replace("#include <map_fragment>",ut.map_fragment.replace("diffuseColor *= sampledDiffuseColor;","diffuseColor.rgb *= max(vec3(.22),sampledDiffuseColor.rgb*1.61-vec3(.351,.344,.299));"))}}n[a]=f})),n}function sy(i,e){let t=atob(Qr.data),n=new Uint8Array(t.length);for(let d=0;d<t.length;d++)n[d]=t.charCodeAt(d);let r=ei(n),s=r.buffer,o=r.byteOffset;function a(d,m){o&1&&o++;let _=new d(s,o,m);return o+=_.byteLength,_}let c={},l=[];function u(d,m,_){new pt().fromArray(_).decompose(d.position,d.quaternion,d.scale),m.add(d)}for(let[d,m]of Object.entries(Qr.nodes)){let _=new Vt;_.name=d,c[d]=_,u(_,c[m.parent]||i,m.m)}for(let[d,m,_,M,x,D,S,w,R,T]of Qr.meshes){let E=new Tt,L=a(Uint16Array,_*3),F=new Float32Array(_*3);for(let P=0;P<L.length;P+=3)F[P]=L[P]/65535*w+x,F[P+1]=L[P+1]/65535*R+D,F[P+2]=L[P+2]/65535*T+S;E.setAttribute("position",new ct(F,3)),E.setAttribute("normal",new ct(a(Int8Array,_*3),3,!0));let N=a(Int16Array,_*2),G=new Float32Array(_*2);for(let P=0;P<G.length;P++)G[P]=N[P]/4096;E.setAttribute("uv",new ct(G,2)),E.setIndex(new ct(a(Uint16Array,M),1));let ne=new at(E,e[m]);ne.material.isMeshStandardMaterial&&!ne.material.transparent&&(ne.castShadow=!0,ne.receiveShadow=!0),ne.name=d+" \u2022 "+m,c[d].add(ne)}for(let d of Qr.targets){let m=d.node==="consoleFace"&&d.code==="KeyK"&&d.size[0]>.1,_=d.node==="consoleFace"&&uh.includes(d.code)&&d.size[0]<.03,M=m?[.143,.033,.001]:_?[.0233,.0175,.001]:d.size,x=new at(new zi(...M),e.black);x.visible=!1,x.userData.code=m?"KeyO":d.code,u(x,c[d.node],d.m),_&&(x.position.z=.021),l.push(x)}let h=new at(new zi(.074,.086,.024),e.black);h.userData.code="Digit5",h.position.y=-.102,h.visible=!1,c.branch.add(h),l.push(h);let f=[],p=[],g=c.stalks1.children.filter(d=>d.visible&&d.isMesh);function v(d){f.length=0,d.intersectObjects(l,!1,f);let m=f[0]?.object;if(m===h&&!c.branch.visible)return null;if(m?.parent===c.stalks1){let _=f.find(M=>M.object.parent===c.consoleFace&&(M.object.userData.code==="KeyO"||uh.includes(M.object.userData.code)));if(_&&(p.length=0,d.intersectObjects(g,!1,p),!p.length||p[0].distance>_.distance))return _.object.userData.code}return m?.userData.code??null}return{nodes:c,pick:v}}async function Pd(i,e){let t={value:new Z},n=await ry(e,t),{nodes:r,pick:s}=sy(i,n),{sideGlass:o,branch:a,spd:c,tach:l,temp:u,left:h,right:f,bright:p,controls:g,volume:v,fogKey:d,haz:m,shifter:_,ignition:M,rack:x,wheel:D}=r,{brakeStrip:S,dial:w,rimMat:R,needleMat:T,amber:E,defog:L,hazard:F}=n,N=n.readout.map,G=n.lcdMat.map,ne=n.clockMat.map,P=ny(G),V=(it,we)=>Array.from({length:we},(Ae,Ze)=>r[it+Ze]),C=V("warn",4),y=V("win",4),$=V("stalks",2),W=V("rockers",2),q=V("fans",3),Q=V("littleKeys",6),j=.172,k=es(256,256),J=new at(new $a(.0218,48),new mn({map:k}));J.position.set(0,-.005,.0355),D.add(J);let B=-1;function z(it){if(B===it)return;B=it,J.visible=!!it;let we=k.image.getContext("2d");if(we.fillStyle="#14171a",we.fillRect(0,0,256,256),we.strokeStyle="#cdd4db",we.lineWidth=8,it===2){we.beginPath(),we.arc(128,128,105,0,Math.PI*2),we.stroke();for(let Ae=0;Ae<3;Ae++){let Ze=2*Math.PI*Ae/3;we.beginPath(),we.moveTo(128,128),we.lineTo(128+104*Math.sin(Ze),128-104*Math.cos(Ze)),we.stroke()}}else it===1&&(we.fillStyle="#741709",we.fillRect(59,38,138,180),we.strokeRect(59,38,138,180),we.beginPath(),we.moveTo(164,69),we.lineTo(96,105),we.lineTo(164,158),we.lineTo(79,180),we.stroke());k.needsUpdate=!0}let X=await Rd(x,t,await fh()),re=Cf(n,X.materials,a),xe=new no(12375807,5782827,.5),H=new so(16764036,1),ae=new ro(16741428,.007,.57,1.45);H.position.set(-.38,.56,-.45),ae.position.set(.015,-.257,-.589),i.add(xe,H,ae),H.castShadow=!0,Object.assign(H.shadow.camera,{near:.075,far:28,left:-1.48,right:1.48,top:1.48,bottom:-1.48}),H.shadow.camera.updateProjectionMatrix(),H.shadow.mapSize.set(1024,1024),H.shadow.bias=-75e-6,H.shadow.normalBias=.00182,H.shadow.radius=2.1;let U=new rt(16759158),ge=new rt(12771071),oe=new rt(12897249),de=new rt(14992548);H.shadow.autoUpdate=!1;let ce,Me=-10,ue=-10,I=-10,A=0,Y=0,K=-1,fe=0,he=1,Re=1,Se=0,Ee=0,qe=0,Te=0,Ue=0,Be="",Xe="",Fe=null,et=0,Je=0,st=To(),ie=To(),Ie=To(),ye=To(0,0,1),_e=new Vn,ke=new Vn,ze=new Tn,nt=it=>it<=0?0:it>=1?1:it*it*(3-2*it);function dt(it,we,Ae,Ze){z([0,1,2,1,0,2,2,1][we.model]||0),re(Ae,Ze);let At=Ae.time,bt=!!(we.running||we.starting),Et=bt||Ae.light;it=Zt(.066,hn(0,it));let Nt=hn(0,Zt(1,Ae.lamp||0)),en=Ae.lampX??-2.7,Ut=Ae.lampZ??-4.9,un=Ae.day||Nt>.004,Mn=Bi(we.speed)<.12&&Bi(we.yawRate)<.012&&Bi(ue-we.steer)<.001&&Bi(Nt-I)<.02&&Se<=0&&Ae.radioTouch<=0;H.shadow.needsUpdate=un&&(!Mn||At-Me>.14||At<.15||ce!==Ae.day),ce=Ae.day,H.shadow.needsUpdate&&(Me=At,ue=we.steer,I=Nt),H.intensity=Nt*(2.482+.75*(1-nt((Ut+4.1)*.4))),H.color.lerp(Ae.cold?ge:U,Math.min(1,it*12)),H.position.lerp(st.set(en,5.2,Ut),Math.min(1,it*21.5)),t.value.set(en,Ut,Zt(1,Nt*2.18)),xe.color.lerpColors(oe,de,(Ae.light?.174:0)+.24*Nt*(Ae.cold?0:1)),S.color.setHex(we.brake>.07?11869198:1508356);let It=(Ae.brightness??1)**1.88;if(xe.intensity=(.778+Nt*.44+(Ae.light?.06:0))*It,xe.groundColor.setHex(8218718),H.intensity*=It,Ae.day){let{x:Pe,y:He,z:Qe}=sr,ot=ni(we.yaw),tt=So(we.yaw);H.position.set(tt*Pe+ot*Qe,He,tt*Qe-ot*Pe).multiplyScalar(5.2),H.color.setHex(16770758),H.intensity=2.28*It,xe.color.setHex(15003647),xe.groundColor.setHex(12044250),xe.intensity=2.85*It}ae.intensity=Et?.0098:96e-5,n.green.color.setHex(2446902).multiplyScalar(.47+.56*Nt),n.green.emissive.setHex(266758).multiplyScalar(.52+.65*Nt);let sn=Et?we.starting?.75:1.14:.46;w.color.setScalar(sn),R.color.setHex(16756325).multiplyScalar(sn),T.color.setHex(16731929).multiplyScalar(sn),T.color.multiplyScalar(1.03+Nt*.13),E.color.setHex(15362343).multiplyScalar(sn),c.rotation.z=-(134+Zt(1,Math.hypot(we.speed,we.lateral)*3.6/260)*272)*lh,l.rotation.z=-(169+Zt(1,we.rpm/7e3)*202)*lh;let gn=we.running?Zt(20,(.75+we.rpm*19e-5+(we.engineLoad||0)*we.rpm*.0059)*100/hn(5,Bi(we.speed)*3.6)):0;if(fe+=(gn-fe)*(1-Math.exp(-it*4.3)),r.economy.rotation.z=(-137+94*fe/20)*lh,A+=hn(0,(we.distance||0)-hn(0,Y)),Y=we.distance||0,n.mileage.color.setScalar(sn),n.trip.color.setScalar(sn),K!==Math.floor(A/100)){K=Math.floor(A/100);let Pe=(He,Qe,ot)=>{let tt=n[He].map,_t=tt.image.getContext("2d");_t.fillStyle="#050403",_t.fillRect(0,0,456,120),_t.shadowColor="#ff5604",_t.shadowBlur=6,In(_t,Qe,228,tt.image.height*.52,ot,"#ff883a","bold","Menlo, monospace"),tt.needsUpdate=!0};Pe("mileage",String(241586+Math.floor(A/1e3)),104),Pe("trip",((894+K)/10%1e3).toFixed(1).padStart(5,"0"),73)}u.rotation.z+=(bt?1.55-u.rotation.z:2.49-u.rotation.z)*it*.077,h.visible=!!((Ae.turn===-1||Ae.turn===2)&&Ae.blink||we.starting),f.visible=!!((Ae.turn===1||Ae.turn===2)&&Ae.blink||we.starting),p.visible=Ae.light===2||!!we.starting,C[0].visible=!!we.starting||we.damage>.53,C[1].visible=!!we.starting||we.hand>.1||we.damage>.28,C[2].visible=!!we.starting||!!we.disabled,C[3].visible=!!we.starting||we.damage>.73;let Gt=we.gear===-1?"R":we.gear===0?"N":String(we.gear),zt=we.disabled?"\u0420\u0415\u041C\u041E\u041D\u0422 \u2022 "+(Ae.repairKey||"M"):we.damage>.3?"CHECK CONTROL":we.starting?"CHECK":bt?"\u2212 12.5 \xB0C":"",ee=Gt+" "+zt+" "+Ae.clock;if(Be!==ee){let Pe=N.image.getContext("2d");Pe.fillStyle="#080608",Pe.fillRect(0,0,640,54),Pe.shadowColor="#ff3f18",Pe.shadowBlur=6,In(Pe,Gt,47,29,39,"#ff8c3a","bold","Menlo, Courier New, monospace"),In(Pe,zt,302,29,31,"#ff7334","bold","Menlo, Courier New, monospace"),In(Pe,Ae.clock,550,29,37,"#ff8030","bold","Menlo, Courier New, monospace"),N.needsUpdate=!0,Be=ee}if(Xe!==Ae.clock){let Pe=ne.image.getContext("2d");Pe.fillStyle="#0a0808",Pe.fillRect(0,0,420,184),Pe.shadowColor="#ff570e",Pe.shadowBlur=7,In(Pe,Ae.clock,210,78,99,"#ff762d","bold","Menlo, Courier New, monospace"),In(Pe,"H R   \u2022   M I N",210,149,20,"#e87332"),ne.needsUpdate=!0,Xe=Ae.clock}Fe!=null&&Fe!==Ae.volume&&(et=1.14),et=hn(0,et-it),P(Ae,et>0&&!Ae.ym),Fe=Ae.volume;let b=Ae.radioTouch||0,O=uh.indexOf(Ae.radioKey);b>0&&O>=0&&(he=O);let se=nt(Zt((.38-b)/.055,(b-.22)/.05));for(let Pe=0;Pe<Q.length;Pe++){let He=Pe===he?se:0;Q[Pe].position.z=.018-.0032*He,n["label_littleKeys"+Pe].color.setScalar(1+He*.86)}v.rotation.z=2.5-Ae.volume*5,q[1].rotation.z=2.14-Ae.heat*1.395,q[0].rotation.z=q[2].rotation.z=.87-Ae.heat*.69,L.color.setHex(Ae.defrost?16764007:9322002),d.position.z=Ae.defrost?.005:.008,F.color.setHex(Ae.turn===2&&Ae.blink?16730646:9970713),m.position.z=Ae.turn===2?.006:.009,W[0].rotation.x=Ae.light?-.24:.24,W[1].rotation.x=Ae.light===2?-.25:.25,M.rotation.z=we.starting?-1.05:we.running?-.58:0,$[0].rotation.z=Bi(Ae.turn)===1?-Ae.turn*.12:0,$[0].rotation.y=Ae.light===2?-.052:0,$[1].rotation.z=.035*Ae.wiper+(Ae.wipe||0)*.045,o.position.y=-.187-Ae.window*.446;for(let Pe=0;Pe<y.length;Pe++)y[Pe].rotation.x=(Pe%2?Ae.window:Ae.window-1)*.17;let le=hn(1,Math.ceil(120*it)),te=it/le;for(let Pe=0;Pe<le;Pe++)Te+=te*((-9.81*ni(Ee)-hn(-14,Zt(14,we.ax))*So(Ee))/.126-2.86*Te),Ue+=te*((-9.81*ni(qe)-hn(-14,Zt(14,we.az))*So(qe))/.126-3.33*Ue),Ee=Zt(.9,hn(-.9,Ee+te*Te)),qe=Zt(.79,hn(-.65,qe+te*Ue));a.rotation.set(Ae.studio?0:qe,Ae.studio?-.345:-.295+ni(At*1.43)*.052+Ee*.43,Ae.studio?0:Ee,"ZXY"),x.position.y=-.288+(we.starting?42e-5:we.running?8e-5:0)*ni(At*82.4);let Ce=we.handAngle||0;D.rotation.z=Ce,Je=Bi(we.handRate||0),we.gear!==Re&&(Se=.57,Re=we.gear),Se=hn(0,Se-it);let Le=nt(Zt(Se/.21,(.57-Se)/.18)),Oe=nt(Zt((Ae.radioTouch||0)/.22,(.6-(Ae.radioTouch||0))/.22)),Ve=we.gear<0?-.24:(Math.ceil(we.gear/2)-2)*.206,Ke=we.gear<0||we.gear%2?-.17:.17;_.rotation.z+=(-Ve-_.rotation.z)*Zt(1,it*13),_.rotation.x+=(Ke-_.rotation.x)*Zt(1,it*13),x.updateMatrix(),_e.copy(x.quaternion).invert();for(let Pe=0;Pe<2;Pe++){let He=X[Pe],{hand:Qe,sleeve:ot,d:tt}=He,_t=tt*(Pe?.438:.452),mt=tt*Ce,Ge=nt((mt-.23)/.69),Dt=Ce*(1-.36*Ge),ft=_t+Dt,pe=Ge*(.092+.125*Zt(1,Je*.18));if(Qe.position.set(tt*(j+.021*pe)*So(ft),tt*(j+.021*pe)*ni(ft),pe*.022),Qe.rotation.set(0,0,ft),Pe&&(Le||Oe)){let me=nt((hn(Le,Oe)-.13)/.87);if(Oe>=Le){ke.setFromEuler(ze.set(-.13,-.22,.13));let ve=Ie.set(.016,.033,-.079).applyQuaternion(ke).applyQuaternion(x.quaternion);st.copy(Q[he].position),st.z+=.0048,st.applyQuaternion(g.quaternion).add(g.position).sub(ve)}else st.set(0,.151,0).applyQuaternion(_.quaternion).add(_.position),ke.setFromEuler(ze.set(-.44,-.69,.44));st.sub(x.position).applyQuaternion(_e),Qe.position.lerp(st,me),Qe.position.x+=.067*ni(me*hh),Qe.position.z+=.089*ni(me*hh),Qe.quaternion.slerp(ke,me)}He.update?.(it,we,Ae,{release:pe,shifting:Le,radio:Oe,th:ft,steerV:Je}),Ie.set(tt*.001,-.075,.082).applyQuaternion(Qe.quaternion).add(Qe.position),ot.position.copy(Ie),ie.set(tt*.201,-.145,.592).sub(Ie),ot.scale.z=ie.length()/.42,ot.quaternion.setFromUnitVectors(ye,ie.normalize())}}return{update:dt,pick:s}}function Dd(i,e=()=>[],t=()=>{}){let n=(z,X,re)=>Math.max(X,Math.min(z,re)),r=z=>n(z,0,1),s=(z,X,re,xe)=>z+(X-z)*(1-Math.exp(-re*xe)),o={wet:[.96,.012,.0024,.085],packed:[.66,.019,.004,.111],loose:[.51,.044,.009,.147],ice:[.24,.009,.0017,.07],slush:[.435,.057,.012,.171]},a=120/3.6;function c(){let z=Math.hypot(y.speed,y.lateral);if(z>a){let X=a/z;y.speed*=X,y.lateral*=X}}let l=1510,u=2450,h=9.81,f=.317,p=3.23,g=[0,4.23,2.52,1.66,1.22,1],v=2.76,d=.54,m=[[-.745,1.346],[.745,1.346],[-.748,-1.414],[.748,-1.414]].map(([z,X])=>({side:z,fwd:X})),_=0,M=0,x=0,D=0,S,w,R,T,E,L,F,N,G,ne,P=0,V=0,C=0,y={wheels:m,reset:q,repair:Q,ignite:j,shift:k,step:B,tune:$,model:0};function $(z){y.model=z;let X=[[1510,2450,.317,3.23,.745,1.346,1.414],[970,1375,.302,3.91,.678,1.212,1.212],[2050,3670,.349,2.93,.8,1.52,1.52],[945,1320,.295,3.83,.699,1.23,1.23],[1920,2980,.344,3.15,.814,1.484,1.484],[1475,2590,.325,3.46,.72,1.4,1.4],[1310,2050,.343,3.42,.703,1.207,1.207],[1220,1695,.353,4.1,.738,1.1,1.1]][z];l=X[0],u=X[1],f=X[2],p=X[3],v=X[5]+X[6],m.forEach((re,xe)=>{re.side=(xe%2?1:-1)*(X[4]+(!z&&xe>=2?.003:0)),re.fwd=xe<2?X[5]:-X[6]}),q(y.x,y.z,y.yaw)}function W(){let z=Math.cos(y.yaw),X=Math.sin(y.yaw);for(let re of m)re.x=y.x+re.side*z+re.fwd*X,re.z=y.z+re.side*X-re.fwd*z,re.surface=i(re.x,re.z)||"packed"}function q(z=0,X=0,re=0){Object.assign(y,{x:z,z:X,yaw:re,gear:1,running:!1,rpm:0,starting:0,distance:0,throttle:0,brake:0,clutch:0,hand:0}),Q()}function Q(){Object.assign(y,{lateral:0,speed:0,steer:0,yawRate:0,ax:0,az:0,pitch:0,roll:0,heave:0,slip:0,drift:0,damage:0,dent:[0,0,0,0,0,0],leftLight:1,rightLight:1,pull:0,disabled:!1,shock:0,shiftTime:0,rumble:0,feedback:0,handAngle:0,handRate:0,bankDrag:0,bankLoad:0}),P=V=C=0,_=M=x=D=S=w=R=T=E=L=F=N=G=ne=0;for(let z of m)Object.assign(z,{load:l*h/4,travel:0,velocity:0,bed:0,rut:0,spray:0,spin:0,phase:0,bank:0,plume:0,shear:0,slip:0,skid:0,locked:!1,damage:0});W()}function j(){if(y.running||y.starting>0){y.running=!1,y.starting=0;return}y.disabled||(y.starting=.56)}function k(z){if(!z||T>.18)return;let X=n(y.gear+Math.sign(z),-1,5);X===y.gear||X*y.speed<-2||(y.gear=X,T=.246,D=.76)}function J(){let z=Math.cos(y.yaw),X=Math.sin(y.yaw);for(let re of e(y.x,y.z)){let xe=re.x-y.x,H=re.z-y.z,ae=re.r+.18;if(xe*xe+H*H>(ae+2.63)**2)continue;let U=z*xe+X*H,ge=X*xe-z*H,oe=[.7,.625,.765,.635,.752,.699,.687,.707][y.model],de=n(U,-oe,oe),ce=n(ge,-[2.24,2.1,2.51,1.87,2.49,2.39,2.31,1.84][y.model],[2.12,1.68,2.26,1.87,2.15,2.05,1.84,1.58][y.model]),Me=de-U,ue=ce-ge,I=Math.sqrt(Me*Me+ue*ue);if(I>=ae)continue;I>1e-6?(Me/=I,ue/=I):(Me=U>0?-1:1,ue=0);let A=ae-I+1e-4;y.x+=A*(Me*z+ue*X),y.z+=A*(Me*X-ue*z),de-=Me*.18,ce-=ue*.18;let Y=re.vx||0,K=re.vz||0,fe=re.kind==="car",he=y.lateral+y.yawRate*ce-(Y*z+K*X),Re=y.speed-y.yawRate*de-(Y*X-K*z),Se=-(Me*he+ue*Re);if(Se<=0)continue;let Ee=ce*Me-de*ue,qe=1/l+(fe?1/1450:0),Te=Se*1.13/(qe+Ee*Ee/u),Ue=n((ue*he-Me*Re)/(qe+(ce*ue+de*Me)**2/u),-Te*.43,Te*.43),Be=Me*Te-ue*Ue,Xe=ue*Te+Me*Ue;y.lateral+=Be/l,y.speed+=Xe/l,y.yawRate=n(y.yawRate+(ce*Be-de*Xe)/u,-4.7,4.7);let Fe=de<0?-1:1,et=n(ce/1.68,-1,1),Je=r(Se/(fe?20:17));if(fe&&re.hit&&re.hit(-(Be*z+Xe*X)/1450,-(Be*X-Xe*z)/1450,Je),Se<.62||L>0&&Je<y.shock*.8)continue;let st=(re.kind==="pole"?1.24:1)*Je,ie=(ce>1?0:ce<-.95?4:2)+(de>0?1:0),Ie=.12*st+1.15*st**1.8;y.dent[ie]=r(y.dent[ie]+Ie),Math.abs(de)<.44&&(y.dent[ie^1]=r(y.dent[ie^1]+Ie*(1-Math.abs(de)/.44))),y.damage=r(y.damage+Ie*(ce>1?.78:.49));let ye=m[(ce<0?2:0)+(de>0?1:0)];ye.damage=r(ye.damage+Ie*(Math.abs(de)>.48?1:.45)*(Math.abs(ce)>.6?1:.55)),ye.locked=ye.damage>.88,y.pull=n((m[1].damage-m[0].damage)*.087+(m[3].damage-m[2].damage)*.023,-.085,.085),y.leftLight=1-r((y.dent[0]-.1)*3.25),y.rightLight=1-r((y.dent[1]-.1)*3.25),(y.damage>=.94||y.dent[0]+y.dent[1]>1.5)&&(y.disabled=!0),(y.disabled||st>.79)&&(y.running=!1,y.starting=0),L=.17,y.shock=Je,G+=Je*.15,ne-=Je*et*.53,t(Je,Fe,et,re.kind)}}function B(z,X={}){D-=z,L-=z,T=Math.max(0,T-z),F-=z,y.shiftTime=T,y.shock*=Math.exp(-6.4*z);let re=Math.abs(y.speed),xe=Math.hypot(y.speed,y.lateral),H=r(X.gas||0),ae=r(X.brake||0),U=!!X.manual,ge=X.arcade===!0,oe=X.sport===!1?0:1,de=r(1-Math.abs(y.drift)*4.4-Math.abs(y.yawRate)*.38-y.hand*1.3);if(!U){if(y.gear===0&&T===0&&(y.gear=1),y.gear<0){let b=ae;ae=H,H=b}if(ae>.1&&H<.1&&re<.55&&T===0?(E+=z,E>(y.gear<0?.12:.36)&&(y.gear=y.gear<0?1:-1,E=0,T=.21,H=ae,ae=0)):E=0,y.gear>0&&T===0){let b=re*p*g[y.gear]*30/(Math.PI*f);(!(Math.abs(y.drift)>.124||R>.145||X.hand>.3)&&D<=0||b<1260||b>6390)&&(b>2920+2710*H+126*oe&&y.gear<5?k(1):b<1370+1100*H&&y.gear>1&&k(-1))}}S=s(S,H,H>S?7+oe*4.5:13,z),w=s(w,ae,14,z),R=s(R,r(X.hand||0),20,z),y.throttle=S,y.brake=w,y.hand=R;let ce=n(X.steer||0,-1,1),Me=ge&&!y.disabled?r((y.speed-2.8)/3.7)*(1-.67*y.damage)*(1-r(y.shock*3)):0;if(ge){P=s(P,ce,ce*P<0?10:ce?12:7,z);let b=y.running&&y.gear>0?S*(1-r(X.clutch||0)):0;C=Math.max(R,C*Math.exp(-z*(b>.3?.87:1.55)));let O=r((Math.abs(P)-.28)/.72)*b;V=s(V,O,O>V?4.7:5.7,z)}else P=V=C=0;let ue=ce*y.lateral>0&&y.speed>1,I=ue?Math.min(.39,Math.abs(y.drift)*.86):0,A=.081+.509/(1+(re/8.03)**2.13),Y=X.wheel?.59:Math.min(.59,A+I),K=ce*Y,fe=X.wheel?35:K*y.steer<0?15:ce===0?11:9;if(X.keys){let b=Math.sign(ce),O=ce*y.steer<-.005;b!==M&&(_=0),M=b,_+=z;let se=r(_/(ue?.28:.375)),le=se*se*(3-2*se),te=ge?.674+.326*le:.313+.687*le,Ce=ce*Math.min(.59,A*te+I*(.69+.31*le));if(ge&&b&&X.trail!==!1){let Ve=r((Math.abs(y.drift)-.135)/.34)*Me;Ce+=Ve*(n(y.drift+ce*.17,-.55,.55)-Ce)}if(!b&&X.trail!==!1&&y.speed>1){let Ve=Math.atan2(y.lateral+1.346*y.yawRate,Math.max(3,y.speed)),Ke=r((Math.abs(Ve)-.016)/.113);Ce=n((Ve-.115*Math.tanh(Ve/.117)-y.yawRate*.126)*Ke,-.56,.56)}let Le=ge?32:O?28:b===0?21:22,Oe=(Ce-y.steer)*Le*Le-x*2*Le;x=ge?n(x+z*n(Oe,-38,38),-3.23,3.23):n(x+z*n(Oe,-19,19),-1.97,1.97),y.steer=n(y.steer+z*x,-.59,.59),!b&&Math.abs(y.steer)<8e-5&&(y.steer=0,x=0)}else{x=_=M=0;let b=K;if(ge&&!X.wheel&&X.trail!==!1){let O=r((Math.abs(y.drift)-.135)/.34)*Me;b+=O*(n(y.drift+ce*.17,-.55,.55)-b)}y.steer+=n((b-y.steer)*(1-Math.exp(-fe*z)),-z*2.24,z*2.24)}let he=-.962*Math.tanh(y.steer*3.48),Re=16.8;y.handRate+=(Re*Re*(he-y.handAngle)-2*Re*y.handRate)*z,y.handAngle+=y.handRate*z;let Se=y.steer+y.pull;y.starting>0&&(y.starting=Math.max(0,y.starting-z),y.starting===0&&(y.running=!0,N=1)),N*=Math.exp(-3*z);let Ee=p*(y.gear===-1?-3.89:g[y.gear]),qe=y.model===7,Te=y.model===3?0:2,Ue=m[Te].spin+m[Te+1].spin,Be=Math.max(0,(qe?(Ue+m[0].spin+m[1].spin)*.5:Ue)*Ee*15/Math.PI),Xe=1-r(X.clutch||0),Fe=y.running&&Ee?Xe*r(1-T/.212)*(1-R)*r((Be-480)/560+S*1.38):0;y.clutch=1-Fe;let et=780+N*1220,Je=!U&&T>0&&Ee!==0,st=Je?Math.max(et,Math.abs(y.speed*Ee)*30/(Math.PI*f)):!U&&Ee&&R<.12&&Xe>.85?780+S*1570:et+S*5640,ie=y.starting>0?225:y.running?Math.max(et,Be*Fe+(1-Fe)*st,et+S*940*Fe):0;y.rpm=s(y.rpm,Math.min(6770,ie),y.running?13:6,z),y.rpm>6480&&(F=.087);let Ie=[1,.49,1.64,.52,2.08,.78,1.19,.61][y.model]*(245-6e-6*(y.rpm-4220)**2)*(1+oe*(.31+.074*r(1-re/20)));y.firing=y.running&&!y.disabled&&F<=0,y.engineLoad=y.firing?S*(Je?r(1-T/.184):1):0;let ye=.34+.66*r((a-xe)/1.44);y.engineLoad*=ye;let _e=y.engineLoad*Ie*(1-.44*y.damage),ke=(1-S)*Math.min(31,Be*.009),ze=1-r((y.rpm-5670)/860)*.45,nt=U?1:y.gear===1?.65+.14*oe:y.gear===-1?.52-.06*oe:y.gear===2?.92+.05*oe:1,dt=Fe*(_e*ze*nt-ke)*Ee*.91/f,it=n((m[Te+1].spin-m[Te].spin)*41,-220-Math.abs(dt)*.14,220+Math.abs(dt)*.14),we=l*h,Ae=0,Ze=0,At=0,bt=0,Et=0,Nt=0,en=0,Ut=0,un=0;for(let b=0;b<4;b++){let O=m[b],se=b>=2,le=b&1,[te,Ce,Le,Oe]=o[O.surface]||o.packed,Ve=O.bed+Le*(Math.sin(O.x*2.14-O.z*1.93)+.56*Math.sin(O.x*6.52+O.z*6.72)+.24*Math.sin(O.z*19.8-O.x*14.6)),Ke=l*d*((se?1:-1)*y.az/(v*2)+(le?-1:1)*y.ax/2.98),Pe=we*(se?.244:.256)+Ke,He=Ve+Ke/40500;O.velocity+=((He-O.travel)*830-O.velocity*35)*z,O.travel+=O.velocity*z,O.load=Math.max(220,Pe+n(Ve-O.travel+Ke/40500,-.026,.026)*23800),en+=O.travel*.25,Ut+=(le?-1:1)*O.travel*.33,un+=(se?1:-1)*O.travel*.181;let Qe=se?0:Se*(1+(le?1:-1)*Se*.24),ot=Math.cos(Qe),tt=Math.sin(Qe),_t=y.lateral+y.yawRate*O.fwd,mt=y.speed-y.yawRate*O.side,Ge=_t*ot-mt*tt,Dt=_t*tt+mt*ot,ft=te*O.load*(l*h/(4*O.load))**.14*(1-O.damage*.27),pe=n((se?w*.89+R*1.7:w*1.22)+(O.locked||y.disabled?1.6:0),0,1.7),me=qe||(b&2)===Te,ve=me?dt*.5+(b===Te?it:-it):0;if(qe){let Wi=n((m[b|1].spin-m[b&2].spin)*24,-125,125);ve=dt*.25+(le?-Wi:Wi)}let Ne=O.spin*f-Dt,be={packed:.355,wet:.12,slush:.365,loose:.31,ice:.11}[O.surface]||0,Ye=ft*(1+oe*be*(.32+.68*de));if(ge&&(Ae+=ft/we,me&&y.gear>0&&ve>0&&(Ye*=1+(.236+.157*oe)*de*r((21-re)/10))),me&&!U&&S>.14&&ve*Dt>=-.25){let Wi=Math.abs(Ne),Nn=de*r((Wi-.45-.062*re)/(.98+.04*re)),ri=Ye*(.98-.16*r(Wi/5));ve+=(n(ve,-ri,ri)-ve)*Nn}let je=pe*(4200+350*oe),$e=ve+Ne*25/z;$e-=n($e+Dt*l/(4*z),-je,je);let ht=r(Math.abs(Ne)/(3+Math.abs(Dt)*.55)),gt=Math.atan2(Ge,Math.max(3.6,Math.abs(Dt))),qt=se?.385:.224;O.shear=s(O.shear,gt,Math.max(6.7,Math.abs(Dt))/qt,z);let $t=O.shear/Oe*(se?1.135:.924),wt=Ye*(1-.16*ht)*(1-.24*r(Math.abs($t)/2)),Pn=n($e,-wt,wt),Xs=ve-Pn,ii=O.spin*f+Xs*z/25;O.spin=n(ii-n(ii,-je*z/25,je*z/25),-70,83)/f,(O.locked||y.disabled)&&(O.spin=0),O.phase=(O.phase+O.spin*z)%(Math.PI*2);let vn=Math.abs(Pn/Ye),ts=me?ht*S*(1-R):0,ns=Math.sqrt(Math.max(.064,1-(.323+.09*ts)*vn*vn))*(1-.047*ht)*(1-(se?R*.695:0)),is=r((Math.abs($t)-1.34)/3.48),Vi=1-(se?.07:.307)*is,Hi=-ft*ns*Math.tanh($t*1.54)*Vi;se||(Et-=Hi*.044/(1+.56*$t*$t));let Gi=(Ce*(1-.31*O.rut)*O.load+O.damage*140)*Math.tanh(Dt*1.7),bi=Hi*ot+(Pn-Gi)*tt,Ks=(Pn-Gi)*ot-Hi*tt;Ze+=bi,At+=Ks,bt+=O.fwd*bi-O.side*Ks,O.skid=ht,O.slip=Math.max(ht,r((Math.abs(gt)-Oe*.75)/.43)),se&&(Nt=Math.max(Nt,O.slip))}if(Ze-=y.lateral*xe*1.65,At-=y.speed*xe*.44,Me>0){let b=y.speed/xe,O=y.lateral/xe,se=Ze*O+At*b,le=Ze*b-At*O,te=r((xe-3.9)/4.5),Ce=r(Math.abs(y.drift)/.49),Le=P*Ae*we*(1.12+.18*te)*(1-.24*R);le+=(Le-le)*Me*(.39+.32*Ce);let Oe=y.running&&y.gear>0?S*Xe*(1-R)*(1-w)*r(1-T/.21):0,Ve=r((22-xe)/9),Ke=re*Ee*30/(Math.PI*f),Pe=r((6510-Ke)/530),He=Ie*nt*Ee*.91/f*Pe,Qe=l*Ae*Oe*(1-.65*y.damage)*(.17+Ve*2.36);se+=Me*Ce*n(Qe-se,0,Math.max(0,Math.min(He,we*Ae*.69)))*Oe,Ze=le*b+se*O,At=se*b-le*O;let ot=.53*V,tt=C*(.609-.456*V),_t=P*te*(.079+ot+tt)*n(1.165-.257*Ae,.894,1.061),mt=le/(xe*l),Ge=(_t+y.drift)*(ce===0?3.17:P*y.drift>0?3.25:3.85),Dt=mt+1.52*Math.tanh(Ge/1.52),ft=7.6+Ae*4.1,pe=u*ft*(Dt-y.yawRate);bt+=Me*.884*(pe-bt)}if(xe>.001&&y.bankDrag>0){let b=l*Math.min(xe/z,y.bankDrag*(.96+.38*xe)*Math.tanh(xe*1.6));Ze-=b*y.lateral/xe,At-=b*y.speed/xe;let O=m[1].bank+m[3].bank-m[0].bank-m[2].bank;bt+=n(O*b*.076,-960,960)*Math.tanh(y.speed)}let Mn=Ze/l,It=At/l;y.ax=s(y.ax,Mn,8,z),y.az=s(y.az,It,8,z),G+=((en-y.heave)*98-G*13)*z,y.heave+=G*z,ne+=((un-y.pitch)*122-ne*14)*z,y.pitch+=ne*z,y.roll=s(y.roll,Ut,9,z),y.feedback=s(y.feedback,n(Et/154,-1,1),29,z),y.rumble=s(y.rumble,Math.abs(en-y.heave)*75,8,z),y.slip=s(y.slip,Nt,9,z);let sn=y.lateral+z*Mn,gn=y.speed+z*It;y.yawRate+=z*bt/u;let Gt=z*y.yawRate,zt=Math.cos(Gt),ee=Math.sin(Gt);if(y.lateral=zt*sn-ee*gn,y.speed=zt*gn+ee*sn,xe<.024&&Math.abs(y.yawRate)<.06&&Math.abs(dt)<100){y.lateral=y.speed=y.yawRate=0;for(let b of m)b.spin=0}c(),y.yaw+=Gt,y.x+=z*(Math.cos(y.yaw)*y.lateral+Math.sin(y.yaw)*y.speed),y.z+=z*(Math.sin(y.yaw)*y.lateral-Math.cos(y.yaw)*y.speed),y.distance+=xe*z,J(),c(),W(),y.drift=Math.atan2(y.lateral,Math.max(1.5,Math.abs(y.speed)))}return q(),y}var Ld=globalThis.__data.samples;function Ud(i,e={}){let t=(pe,me=0,ve=1)=>Math.min(ve,Math.max(me,pe)),n=Math.sin,r=Math.random,s=[{title:"NEVA",bpm:86,root:38,swing:.055,chords:[[0,3,7,10,14],[-4,0,3,7,10],[-9,-2,2,5,9],[-2,2,5,9,14]],lead:[15,0,0,14,0,10,0,0,0,7,0,10,0,0,0,0,0,0,0,7,10,0,14,0,12,0,0,0,0,0,0,0]},{title:"VIADUCT",bpm:108,root:33,swing:0,chords:[[0,3,7,10,14],[3,7,10,14,17],[-2,2,5,9,14],[-4,0,3,7,14]],lead:[19,0,0,15,0,0,14,0,12,0,7,0,0,0,10,0,9,0,0,12,0,0,14,0,0,7,0,12,0,0,0,0]},{title:"BLUE HOUR",bpm:71,root:40,swing:.09,chords:[[-4,0,3,7,14],[-2,2,5,7,12],[0,3,7,14,19],[-5,2,5,7,10]],lead:[0,0,7,0,0,0,10,0,0,0,14,0,0,0,0,0,15,0,14,0,0,0,0,0,10,0,0,0,7,0,0,0]}],o,a,c,l,u,h,f,p,g,v,d,m,_,M,x,D,S,w,R,T,E,L,F,N,G,ne,P,V=[],C="",y=0,$=0,W=0,q,Q,j,k,J,B,z,X,re=!1,xe,H,ae,U,ge,oe,de,ce=!0,Me=-1,ue,I,A,Y,K,fe,he=!1,Re=!1,Se=0,Ee=!1,qe=0,Te=0,Ue=0,Be=!1,Xe=!1,Fe=-1,et=-1,Je=!1,st=!1,ie=0,Ie={},ye={},_e={},ke=(pe,me,ve)=>{let Ne=t((pe-me)/(ve-me));return Ne*Ne*(3-2*Ne)},ze={};for(let[pe,[me,ve,Ne]]of Object.entries(Ld)){let be=atob(Ne),Ye=new Float32Array(be.length/2);for(let je=0;je<Ye.length;je++)Ye[je]=(be.charCodeAt(je*2)|be.charCodeAt(je*2+1)<<24>>16)/32768;ze[pe]=[me,Ye],_e[pe]=ve*20}i.playing=!1,i.audioError="",i.radioFx=t(i.radioFx??.67);let nt=pe=>pe.name.replace(/\.[^.]+$/,"")||"AUX",dt=()=>[...s.map(pe=>pe.title),...V.map(nt)];function it(){let pe=s[y];i.trackIndex=y,i.trackTitle=pe?.title||nt(V[y-s.length]),i.track=String(y+1).padStart(2,"0")+"  "+i.trackTitle,i.trackTime=0,i.trackDuration=pe?7680/pe.bpm:0}it();let we=()=>o.currentTime;function Ae(pe,me,ve=.038){Number.isFinite(me)&&pe.goal!==me&&(pe.setTargetAtTime(me,we(),ve),pe.goal=me)}function Ze(pe,me=0){let ve=o.createGain();return ve.gain.value=me,pe&&ve.connect(pe),ve}function At(pe,me=0){let ve=o.createStereoPanner();return ve.pan.value=me,ve.connect(pe),ve}function bt(pe,me,ve,Ne=.75){let be=o.createBiquadFilter();return be.type=me,be.frequency.value=ve,be.Q.value=Ne,be.connect(pe),be}function Et(pe,me,ve,Ne){let be=o.createDelay(1),Ye=Ze(bt(pe,"lowpass",Ne),ve);return be.delayTime.value=me,be.connect(Ye),{d:be,mix:Ye}}function Nt(pe){return o.createPeriodicWave(new Float32Array(pe.length+1),new Float32Array([0,...pe]))}function en(pe,me){let ve=o.createOscillator();return typeof pe=="string"?ve.type=pe:ve.setPeriodicWave(pe),ve.frequency.value=me,ve}function Ut(pe){let me=o.createBuffer(1,Math.round(o.sampleRate*2.77),o.sampleRate),ve=me.getChannelData(0),Ne=0;for(let be=0;be<ve.length;be++)pe&&(Ne*=.991,r()<.0017&&(Ne+=r()*.84)),ve[be]=(r()*2-1)*(pe?Math.min(1,Ne+.024):1);return me}function un(pe,me=1){let ve=o.createBufferSource();return ve.buffer=pe,ve.loop=!0,ve.playbackRate.value=me,ve}function Mn(pe,me,ve,Ne,be,Ye){let je=Ze(pe),$e=Ne&&bt(je,Ne,be,Ye),ht=me===x,gt=ht?un(me,ve):en(me,ve);return gt.connect($e||je),ht?gt.start(0,r()*me.duration):gt.start(),{n:gt,g:je.gain,p:ht?gt.playbackRate:gt.frequency,b:$e?.frequency}}function It(pe,me,ve,Ne,be=.04){Ae(pe.g,me,be),Ae(pe.p,ve,be),pe.b&&Ae(pe.b,Ne,be)}function sn(pe,me,ve,Ne,be,Ye=.002,je=null,$e=null){let ht=Ze(me);pe.connect(ht);let gt=ht.gain;gt.setValueAtTime(1e-5,Ne),gt.linearRampToValueAtTime(Math.max(1e-4,ve),Ne+Ye),gt.exponentialRampToValueAtTime(1e-5,Ne+be),$e&&je&&(pe.frequency.setValueAtTime(je,Ne),pe.frequency.exponentialRampToValueAtTime($e,Ne+be*.52)),pe.buffer?pe.start(Ne,r()*pe.buffer.duration):pe.start(Ne),pe.stop(Ne+be+.012)}function gn(pe,me,ve,Ne,be,Ye="sine",je=l,$e=.002){sn(en(Ye,pe),je,ve,Ne,be,$e,pe,me)}function Gt(pe,me,ve,Ne,be,Ye=l,je=.0015,$e="bandpass"){let ht=un(x);sn(ht,bt(Ye,$e,pe,me),ve,Ne,be,je)}function zt(pe,me,ve=0,Ne=0,be=pe){let Ye=ye[pe],je=Ze(ve?At(me,ve):me),$e=o.createBufferSource();$e.buffer=Ye,$e.loop=!0,$e.connect(je),$e.playbackRate.value=_e[pe]?780/_e[pe]:1,$e.start(0,Ne),Ie[be]={n:$e,g:je.gain,p:$e.playbackRate}}function ee(pe,me,ve=l,Ne=1,be=0,Ye=0,je=0){let $e=o.createBufferSource(),ht=Ze(be?At(ve,be):ve,me);return $e.buffer=ye[pe],$e.playbackRate.value=Ne,$e.connect(ht),$e.start(we()+.002+Ye,je),ht.gain}function b(){xe=Ze(c),H=Ze(xe,1),ge=o.createDynamicsCompressor(),ge.threshold.value=-17,ge.ratio.value=1,ge.knee.value=9,ge.attack.value=.012,ge.release.value=.195,ge.connect(H),d=Ze(null,1),ae=Ze(ge,1),U=Ze(ge),d.connect(ae),ue=bt(U,"lowpass",6650,-1);let pe=(Ye,je,$e,ht)=>{let gt=bt(Ye,"peaking",je,$e);return gt.gain.value=ht,gt};K=pe(ue,1740,.91,2.7);let me=Y=pe(pe(K,550,.84,-1.8),154,.99,3.8),ve=o.createWaveShaper();ve.curve=Float32Array.from({length:4097},(Ye,je)=>{let $e=je/2048-1;return .51*Math.tanh($e*(2.64+.38*$e))}),A=bt(me,"highpass",73,-1),ve.connect(A),I=bt(ve,"lowpass",9100,-1);let Ne=Ze(I,.69);Ne.channelCount=1,Ne.channelCountMode="explicit",d.connect(Ne),d.connect(Ze(I,.31));for(let[Ye,je,$e]of[[-.66,.0042,.074],[.48,.0073,.057]]){let ht=Et(At(me,Ye),je,$e,3250);Ne.connect(ht.d)}oe=bt(U,"highpass",930,-2),fe=Ze(oe),de=Mn(bt(oe,"lowpass",7780,-2),x,1.1,"bandpass",4220,.93);let be=en("sine",.59);be.connect(Ze(de.b,575)),be.start(),O()}function O(){let pe=t(i.radioFx??.67);if(pe===Me)return;let me=pe*pe,ve=1+2.45*pe,Ne=.73*10**(-.37*(1-1/ve)),be=(Ye,je)=>{Me<0?Ye.value=je:Ae(Ye,je,.018)};be(ae.gain,1-pe),be(U.gain,pe),be(ge.ratio,ve),be(ue.frequency,8120-5140*me),be(I.frequency,10220-6610*me),be(A.frequency,52+116*me),be(Y.frequency,136+115*me),be(Y.gain,3.4+2.8*me),be(K.gain,1.9+3.1*me),be(H.gain,Ne),be(de.g,.004+.025*me),be(fe.gain,.36+.64*me),Me=pe}function se(){let pe=we()+.002,me=bt(fe,"bandpass",1560,1.35),ve=un(x),Ne=Ze(me);ve.connect(Ne),ve.start(pe,r()*x.duration),ve.stop(pe+.257);for(let[be,Ye,je]of[[0,1130,0],[16,2690,.24],[53,5810,.16],[78,3290,.07],[96,2030,.225],[165,3980,.025],[245,2540,0]])me.frequency.linearRampToValueAtTime(Ye,pe+be*.001),Ne.gain.linearRampToValueAtTime(je,pe+be*.001);Gt(3700,.72,.14,pe+.059,.24,fe,.017),gn(1860,910,.024,pe+.032,.21,"sine",fe,.018)}function le(){o=new(globalThis.AudioContext||globalThis.webkitAudioContext)({latencyHint:"interactive"});for(let[ve,[Ne,be]]of Object.entries(ze))(ye[ve]=o.createBuffer(1,be.length,Ne)).copyToChannel(be,0),delete ze[ve];x=Ut(!1),a=o.createDynamicsCompressor(),a.threshold.value=-10,a.ratio.value=5,a.knee.value=10,a.attack.value=.003,a.release.value=.18;let pe=o.createWaveShaper();pe.curve=Float32Array.from({length:4097},(ve,Ne)=>.963*Math.tanh((Ne/2048-1)*1.11)),a.connect(pe),pe.connect(o.destination),c=Ze(bt(a,"highpass",27,.57),i.paused?0:.94),m=Ze(c,e.motorLevel??1),_=Ze(c,e.roadLevel??.9),M=Ze(c,e.fxLevel??.8),l=Ze(M,1),h=bt(_,"lowpass",1400,.64),u=Ze(h,.46),f=bt(m,"lowpass",1720,.61),p=Ze(f,1),T=bt(m,"lowpass",490,.72),g=Ze(T,.57);for(let[ve,Ne,be,Ye]of[[-.67,.0036,.14,3600],[.72,.0087,.118,3020],[.23,.015,.089,1960]]){let je=Et(At(M,ve),Ne,be,Ye);l.connect(je.d)}w=Et(At(m,-.76),.061,.035,1650),R=Et(At(m,.75),.103,.028,1920),p.connect(w.d),g.connect(R.d),p.connect(R.d),g.connect(w.d);for(let ve of["idle","low","pull","cruise","manifold","head","intake"])zt(ve,p);for(let ve of["idleTail","exhaust","runoff","throat"])zt(ve,g);zt("wind",u,-.31),zt("wet",u,.15),zt("snow",u,-.23),zt("scrub",u,.14),zt("granules",u,-.095),zt("road",_);let me=bt(bt(_,"lowpass",4540,.57),"highpass",372,.59);zt("snow",me,-.69,1.47,"sprayL"),zt("snow",me,.63,.37,"sprayR"),zt("granules",me,-.47,.88,"crushL"),zt("granules",me,.54,2.39,"crushR"),zt("up",l,-.59),zt("down",l,-.61),F=At(u,0),v=Ze(F,1),D=Mn(At(l,.22),x,.88,"bandpass",460,.8),S=Mn(l,x,1,"lowpass",200,.58),L=Mn(At(u,-.68),x,1,"lowpass",236,.67),b(),Q=Nt([1,.36,.26,.11,.085,.054,.039,.025]),j=Nt([1,.26,.02,.18,.015,.11,.03,.02,.01]),k=Nt([1,.34,.13,.04]),J=Nt([1,.24,.14,.07,.034,.028,.016]),y>=s.length&&ot()}function te(){if(!o){if(!(globalThis.AudioContext||globalThis.webkitAudioContext))return;le()}(o.state==="suspended"||o.state==="interrupted")&&o.resume().catch(()=>{})}function Ce(pe,me=1){if(!o)return;let ve=we()+.002,Ne=.958+r()*.08;if(pe==="impact"){if(me=t(me,.04),ve-Fe<.118)return;Fe=ve,ee("impact",.26+1.38*me,l,.87+.16*r(),0,0,.032),me>.28&&ee("glass",Math.min(.96,1.25*(me-.27)),l,.84+r()*.22,0,.022),gn(101,33,.04+.38*me,ve,.24+.15*me),Gt(142,.83,.15+me*.76,ve,.16+.31*me)}else pe==="washer"?Gt(2950,.7,.25*me,ve+.082,.91,l,.094):pe==="horn"?ee("horn",.83*me,p,.955,.012):pe==="door"?ee("latch",.52*me,l,Ne,-.51):pe==="relay"?ee(Ee?"signalOn":"signalOff",.396*me,l,Ne,-.19):pe==="hand"?ee("leverB",.41*me,l,.78,.31):ee("switch",.31*me,l,Ne,.17)}function Le(){q&&Ae(q.gain,0,.009),q=Ze(d,1.57),z=Ze(q,.86);let pe=Et(At(q,.41),X*.75,.21,3600);z.connect(pe.d),B=Et(At(q,-.53),X,.13,2400),z.connect(B.d)}function Oe(pe,me,ve,Ne,be,Ye=z,je=.012,$e=0){let ht=440*2**((me-69)/12),gt=en(pe,ht);gt.detune.value=$e;let qt=Ze(Ye),$t=qt.gain;gt.connect(qt),$t.setValueAtTime(1e-5,ve),$t.linearRampToValueAtTime(be,ve+je),$t.exponentialRampToValueAtTime(be*.38,ve+Ne*.6+je),$t.exponentialRampToValueAtTime(1e-5,ve+Ne+je),gt.start(ve),gt.stop(ve+Ne+je+.01)}function Ve(pe,me){let ve=s[y],Ne=pe>>4,be=pe%16,Ye=ve.chords[Ne%4],je=ve.root,$e=y===1,ht=y===2,gt=Ne>>2,qt=gt!==4&&(!ht||gt>0);if(be%2&&(me+=X*ve.swing),!be)for(let wt=1;wt<5;wt++){let Pn=je+Ye[wt]+12;Oe(Q,Pn,me+wt*.01,X*5.15,.046,z,$e?.14:.31),Oe("sine",Pn,me+wt*.012,X*5.4,.018,z,.22,-7)}if(!be||$e&&be%4===2||!$e&&be===10||!ht&&be===14&&Ne%2){let wt=be===14,Pn=$e&&be%4===2;Oe(k,je+Ye[0]+(Pn?12:wt?7:0),me+.005,X*($e?.48:wt?.5:be?1.6:2.67),Pn?.079:.154,q,.016)}if($e&&be%2===0||!$e&&be%4===2&&(!ht||gt>1)){let wt=[2,4,3,1,2,4,3,2][be>>1];Oe($e?J:j,je+Ye[wt]+24,me,X*($e?.84:1.75),.048,z,.011)}let $t=ve.lead[pe%32];if($t&&gt!==3&&gt!==7){let wt=je+$t+24+(Ne%8===7?-5:0);Oe(j,wt,me,X*(ht?3:1.7),.084,z,.012),Oe("sine",wt+12,me,X*.59,.018,z,.007,3)}qt&&(($e&&be%4===0||!$e&&(be===0||be===10||Ne%2===1&&be===7))&&(gn(127,42,.28,me,.35,"sine",q,.004),Gt(1500,.85,.09,me,.033,q)),(be===4||be===12)&&(gn(205,112,.076,me,.13,"sine",q),Gt(2100,.79,ht?.095:.16,me+.01,.205,q),Gt(1260,1.5,.082,me+.021,.13,z)),be%2===0&&Gt(7400,.88,be%4?.059:.032,me,be%4?.13:.061,q,.002,"highpass"))}function Ke(pe,me){if(pe.goal===me)return;let ve=we();if(pe.cancelAndHoldAtTime)pe.cancelAndHoldAtTime(ve);else{let Ne=pe.value;pe.cancelScheduledValues(ve),pe.setValueAtTime(Ne,ve)}pe.linearRampToValueAtTime(me,ve+(me?.024:.012)),pe.goal=me}function Pe(){if(!G)return;let pe=G,me=ne,ve=P,Ne=C;pe.onerror=pe.onended=pe.onloadedmetadata=pe.onplaying=null,G=ne=P=null,C="",Ke(ve.gain,0),setTimeout(()=>{pe.pause(),me.disconnect(),ve.disconnect(),pe.removeAttribute("src"),pe.load(),URL.revokeObjectURL(Ne)},42)}function He(){i.audioError="\u0424\u0430\u0439\u043B \u043D\u0435 \u0432\u043E\u0441\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0438\u0442\u0441\u044F. \u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 MP3, AAC \u0438\u043B\u0438 WAV.",i.playing=!1,re=!1,Ke(xe.gain,0)}function Qe(){let pe=C;G.play().catch(me=>{pe===C&&me.name!=="AbortError"&&i.playing&&!i.paused&&!i.ym&&He()})}function ot(){G=new Audio,P=Ze(d),ne=o.createMediaElementSource(G),ne.connect(P),G.onended=()=>{i.playing&&!i.paused&&!i.ym&&_t(1)},G.onerror=He,G.onloadedmetadata=()=>{Number.isFinite(G.duration)&&(i.trackDuration=G.duration)},G.onplaying=()=>{G&&Dt()},C=URL.createObjectURL(V[y-s.length]),G.src=C}function tt(pe){!Number.isInteger(pe)||pe<0||pe>=s.length+V.length||(te(),Pe(),q&&Ke(q.gain,0),q=null,y=pe,$=0,re=!1,ce=!0,i.playing=!0,i.audioError="",it(),o&&(pe>=s.length&&ot(),Dt()))}function _t(pe=1){let me=s.length+V.length;tt(((y+pe)%me+me)%me)}function mt(){if(te(),i.playing=!i.playing,i.audioError="",!!o){if(G?.error&&i.playing){tt(y);return}Dt()}}function Ge(pe){pe?.length&&(V=Array.from(pe),tt(s.length))}function Dt(){O();let pe=!!i.playing&&!i.paused&&!i.ym,me=we(),ve=y>=s.length;if(re!==pe)if(re=pe,ve)pe?(Ke(P.gain,1),Qe()):G.pause();else if(pe){X=60/s[y].bpm;let je=ce&&i.volume!==0?.138*Me*Me:0;Le(),W=me+.012+je-i.trackTime,$=Math.ceil(i.trackTime*4/X)}else i.trackTime=t(me-W,0,i.trackDuration),q&&Ke(q.gain,0),q=null;let Ne=pe&&(!ve||!G.paused&&G.readyState>=3),be=Ne?t(i.volume??.52):0;if(Ke(xe.gain,be),Ne&&ce&&(ce=!1,be&&Me&&se()),ve){Number.isFinite(G.currentTime)&&(i.trackTime=G.currentTime);return}if(!pe)return;if(i.trackTime=t(me-W,0,i.trackDuration),i.trackTime>=i.trackDuration){_t(1);return}let Ye=X/4;for(W+$*Ye<me-.1&&($=Math.ceil((me-W)/Ye));$<512&&W+$*Ye<me+.13;)Ve($,Math.max(W+$*Ye,me+.002)),$++}function ft(pe,me){if(!o||(Ae(c.gain,i.paused?0:.94,.016),Dt(),Ae(m.gain,e.motorLevel??1),Ae(M.gain,e.fxLevel??.82),Ae(_.gain,e.roadLevel??.91),i.paused))return;let ve=we(),Ne=i.time??ve,be=Math.sqrt(t(i.window||0)),Ye=i.city===!1?0:1,je=!!me.running,$e=me.starting>0,ht=t(i.gas||0),gt=t(me.damage||0),qt=t(me.rpm||0,650,6900),$t=Math.hypot(me.speed||0,me.lateral||0),wt=t($t/31),Pn=t($t/4),Xs=Ye*ke(11-Math.abs(me.x||0),0,4)*ke(14-Math.abs((me.z||0)+5),0,8),ii=i.exterior?1:0;Ae(l.gain,ii?.45:1,.16),Ae(h.frequency,ii?9650:1470+be*10500,.12),Ae(u.gain,ii?.985:.492+.61*be,.12),Ae(f.frequency,ii?3550+ht*1500:1370+be*3500+ht*930,.08),Ae(T.frequency,ii?4320+ht*2260:682+be*4020+ht*1290,.09),Ae(g.gain,ii?1.27:.61+.49*be,.12),Ae(w.mix.gain,.008+Ye*(.042+.058*be)+Xs*.192,.15),Ae(R.mix.gain,.005+Ye*(.033+.018*be)+Xs*.136,.18),$e&&!Re&&(ee("key",.295,l,1.08,-.1,0,.16),N=ee("start",.635,p,1.07),ee("turnover",.465,g,1.22,0,0,.095)),!je&&he&&(ee("stop",.449,p,1.03),N&&Ae(N,0,.055)),Re&&!$e&&!je&&N&&Ae(N,0,.04),Re=$e,he=je;let vn=(me.engineLoad??ht)*(1-.59*t(me.clutch||0)),ts=ke(qt,1150,4950),Ys=je?(.82+.035*n(5.7*ve)+.011*n(71*ve))*(1-gt*.23):0,ns=1-ke(qt,816,1188),is=1-ke(qt,1170,1610),Vi=1-ke(qt,1500,2760),Hi=1-ke(qt,2720,4210),Gi=me.model===1||me.model===3||me.model===7,bi=me.model===2||me.model===4,Ks=Gi?2/3:bi?4/3:me.model===5?5/6:1,Wi=qt*Ks*(1+.0027*n(ve*7.2)+.0012*n(ve*28.7)+gt*.008*n(70*ve)),Nn=(fn,si,ea=1)=>{let ta=Ie[fn];Ae(ta.g,si*Ys,.039),Ae(ta.p,Wi*ea/_e[fn],.031)};Nn("idle",.48*ns),Nn("idleTail",(Gi?.37:bi?.69:.55)*ns,bi?1:2),Nn("low",(.51+.21*vn)*(1-ns)*is),Nn("pull",.69*vn*(1-is)*Vi),Nn("cruise",.47*(1-.89*vn)*(1-is)*Vi),Nn("manifold",(.158+.39*vn)*(1-Vi)*Hi),Nn("head",(.315+.22*vn)*(1-Hi),Gi?1:.5),Nn("exhaust",(.367+.73*vn)*(1-Vi)*(.66+.34*Hi)*(bi?1.26:Gi?.72:1),bi?.5:1),Nn("runoff",(.41+.16*ts)*(1-vn)*(1-Vi),.5),It(Ie.throat,Ys*(.032+.276*ts+.08*vn)*(.18+vn),.566+.0037*Math.sqrt(qt)+qt*1e-4,0,.062),It(Ie.intake,Ys*vn*(.13+.26*ts),.67+qt*131e-6,0,.052),ie>.54&&vn<.39&&qt>2600&&je&&me.shiftTime<.05&&Gt(400,.63,.138,ve,.27,p,.019),ie=vn,me.gear!==Se&&je&&$t>1.3&&ee(me.gear%2?"leverA":"leverB",.289,l,.94+.12*r(),.32),Se=me.gear,me.hand>.46&&!Xe&&Ce("hand"),Xe=me.hand>.46;let ri=0,Zs=0,$s=0,Ao=0,dh=0;for(let fn of me.wheels||[])switch(dh+=.25*(fn.rut||0),fn.surface){case"ice":Ao+=.25;break;case"wet":ri+=.25;break;case"loose":Zs+=.25;break;case"slush":$s+=.25;break}let wi=t(Math.max(me.slip||0,Math.abs(me.drift||0)*2.5)),ph=Math.max(0,1-ri-Ao),Js=t($t/7+.24*wi);for(let fn=0;fn<2;fn++){let si=me.wheels?.[2+fn],ea=fn?"R":"L",ta=si&&si.surface!=="wet"&&si.surface!=="ice"?1:0,Io=t((si?.slip??wi)*.77+Math.abs(me.drift||0)*1.47),gh=t((si?.plume||0)+(me.wheels?.[fn]?.plume||0)*.6),Hd=t((si?.spray??.65)+gh*.55),vh=t((si?.load??3720)/3750,.52,1.42),xh=Js*gh*.65+Js*ta*(.22+.78*Hd)*vh*(.22+.78*Io),yh=(fn?1.047:.957)+.082*vh,_h=fn?1:1+.37*be;It(Ie["spray"+ea],.37*xh*_h,(.77+.4*wt+.16*Io)*yh,0,.075),It(Ie["crush"+ea],.216*xh*_h*(1-.35*wt),(.8+.43*wt+.075*Io)*yh,0,.054)}let Eo=Js*ph*(1-.18*dh);It(Ie.road,Pn*(.056+.126*wt+.122*ri)*(1-.8*Ao),.73+.41*wt,0,.102),It(Ie.snow,Eo*(.196+.16*wt+.23*$s+.21*Zs+.29*wi),.56+.65*wt+.16*wi,0,.077),It(Ie.wet,Js*(.495*ri+.28*$s+.058*ph),.73+.51*wt,0,.068),It(Ie.scrub,Eo*(.048+.465*wi+.21*Zs+.13*$s),.82+.42*wi+.27*wt,0,.056),It(Ie.granules,Eo*(.24+.18*Zs+.13*wi)*(.96-.51*wt),.75+.46*wt+.19*wi,0,.05),ri>0&&!Be&&$t>4&&Gt(205,.79,.358,ve,.45,_,.034),Be=ri>0,It(Ie.wind,.084+be*.112+.139*wt*wt,.96+.21*wt,0,.22),It(L,(.07+.54*wt*wt)*(.12+be),1,128+143*wt+30*n(.77*Ne),.12);let Vd=t(i.traffic||0);Je||(Je=!0,Ye&&Ne<6&&ee("passing",.123,v,1.05,0,0,2.2)),Vd>.4&&ve-et>6&&(ee("passing",.39,v,1.24,0,0,2.96),et=ve),Ae(F.pan,t(i.passSide??.85*Math.tanh(Ne-2.9),-1,1),.12);let js=t(((i.heat||0)+(i.defrost?1.75:0))/4.3);It(D,.227*js,1,454+js*625,.22),It(S,js*.29,1,136+160*js,.23);let Co=i.window-qe,Ro=Math.abs(Co)>1e-6;Ro&&!st&&ee("latch",.2,l,1.15,-.62),!Ro&&st&&(i.window===0||i.window>=1)&&ee("latch",.31,l,.98,-.63),st=Ro,It(Ie.down,Co>1e-6?.258:0,1.07,0,.032),It(Ie.up,Co<-1e-6?.27:0,1.12,0,.032),qe=i.window;let Qs=Math.sign((i.wipe||0)-Te);if(Qs!==Ue){let fn=i.wiper===3?1.5:1;Qs>0?ee("sweepOut",.286,l,fn*1.066,-.13):Qs<0&&ee("sweepIn",.24,l,fn*.92,.17),Ue=Qs}Te=i.wipe||0;let mh=!!(i.turn&&i.blink);Ee!==mh&&(Ee=mh,Ce("relay"))}return{unlock:te,update:ft,fx:Ce,load:Ge,next:_t,toggle:mt,tracks:dt,select:tt}}function Nd(i,e){let n=Math.hypot(.37,.39),r=1104,s=Math.random,{sin:o,cos:a,PI:c}=Math,l=new Vt;l.position.set(-.4,-.16,-.89),l.rotation.x=Math.atan2(.39,.37),i.add(l);function u(H,ae){let U=document.createElement("canvas");return U.width=H,U.height=ae,U.getContext("2d")}let h=u(1.5*r,Math.round(n*r)),f=new cn(h.canvas);h.translate(0,h.canvas.height),h.scale(r,-r),f.generateMipmaps=!1,f.minFilter=Yt;let p=48,g=u(p*24,p*2);for(let H=0;H<24;H++){g.save(),g.translate(p*(H+.5),p*.5);let ae=3+Math.floor(s()*5);g.save(),g.rotate(s()*2*c);for(let ge=0;ge<ae;ge++){let oe=11+s()*11,de=(ce,Me,ue,I,A,Y)=>{g.lineCap="round",g.strokeStyle="rgba(255,66,5,"+Y+")",g.lineWidth=A,g.beginPath(),g.moveTo(ce,Me),g.lineTo(ue,I),g.stroke()};de(0,0,0,oe,.75+s()*1.93,.37+s()*.57);for(let ce=1;ce<7;ce++){let Me=oe*ce/7;for(let ue of[-1,1]){let I=(1-ce/8)*(.47+.48*s())*oe*.55;de(0,Me,ue*I,Me+I*.8,.54+s()*1.6,.31+s()*.59),ce<4&&de(ue*I*.61,Me+I*.48,ue*I*.65,Me+I*.91,.71,.51)}}g.rotate(2*c/ae)}g.restore();for(let ge=0;ge<39;ge++){let oe=s()*c*2,de=s()**1.65*18;g.fillStyle="rgba(255,"+Math.floor(s()*65)+",9,"+(.16+.53*s())+")",g.beginPath(),g.ellipse(de*a(oe),de*o(oe),.42+s()*2.84,.56+s()*3.21,oe,0,2*c),g.fill()}g.translate(0,p),g.rotate(s()*.93-.5),g.scale(.71+s()*.288,1);let U=g.createRadialGradient(0,1,0,0,0,p*.46);U.addColorStop(0,"#01ff03ff"),U.addColorStop(.35,"#02ec0dfd"),U.addColorStop(.65,"#009b28fb"),U.addColorStop(.78,"#00557aea"),U.addColorStop(.845,"#001adad0"),U.addColorStop(1,"#00003d00"),g.fillStyle=U,g.fillRect(-23,-23,46,46),g.restore()}function v(H,ae,U,ge,oe=!1){h.globalAlpha=ge,h.drawImage(g.canvas,p*Math.floor(s()*24),oe?p:0,p,p,H-U,ae-U,U*2,U*2)}function d(H,ae=0){for(let U=0;U<H;U++){let ge=s()*1.5,oe=s()*n,de=s(),ce=s()<.52+.41*ae;v(ge,oe,65e-5+de**3*(ce?.00319:.0046),.18+s()*.75,ce)}}function m(H){for(let ae=0;ae<H;ae++){let U=s(),ge=s(),oe=s()**2.21,de=89e-5+s()**1.81*.0079,ce=1.5*ge,Me=.023+.0075*o(11*ce+2)+.0115*o(16*ce-.2)+.0063*o(47*ce)+.005*o(91*ce)+.0065*s(),ue=n-(.014+Me+.108*Math.abs(ge-.5)**2.6)*oe;U<.44&&(ue=(.019+.667*Me)*oe),U>.78&&(ue=ge*n,ce=.042*ge+(.045+.017*o(18*ge))*oe,U>.89&&(ce=1.5-ce)),v(ce,ue,de,.23+s()*.734,s()<.267)}}function _(H){h.lineCap="round",h.strokeStyle="rgb(255,52,2)";for(let ae=0;ae<H;ae++){let U=s()*1.5,ge=s()<.55?0:n,oe=ge===0?1:-1,de=(s()-.5)*1.81,ce=.013+s()**2*(oe===1?.02:.041);h.save(),h.translate(U,ge),h.rotate(de);for(let Me=0;Me<21;Me++){let ue=Me/21;h.globalAlpha=(.075+.36*s())*(1.13-ue);let I=ce*(.026+s()*.32)*(1-ue);h.lineWidth=37e-5+s()*76e-5,h.beginPath(),h.moveTo(0,oe*ce*ue),h.lineTo((Me%2?1:-1)*I,oe*(ce*ue+I*.86)),h.stroke()}h.restore()}}let M={dayMode:{value:0},behind:e.plate,bloom:e.bloom,px:e.px,canBend:{value:1},lantern:{value:new De(.38,1.12)},glassPixel:{value:new De(1/h.canvas.width,1/h.canvas.height)},film:{value:f},smear:{value:0},lamp:{value:0},beam:{value:0},cold:{value:0},traffic:{value:0},mist:{value:0}},x=new xt({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:M,vertexShader:`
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
    `}),D=ti("Glass"),S=D.attributes.position,w=new Float32Array(S.count*2);for(let H=0;H<S.count;H++)w[2*H]=.5+S.getX(H)/1.5,w[2*H+1]=.5+S.getY(H)/n;D.setAttribute("uv",new ct(w,2));let R=new at(D,x);R.position.set(1.5/2,n/2,0),l.add(R);let T=new cn(g.canvas);T.minFilter=Yt,T.generateMipmaps=!1;let E=2180,L=new Wr,F=new Qn(new Float32Array(E*4),4).setUsage(En),N=new Qn(new Float32Array(E*4),4).setUsage(En);L.setAttribute("position",new St([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),L.setIndex([0,1,2,0,2,3]),L.instanceCount=0,L.setAttribute("water",F),L.setAttribute("freeze",N);let G=new at(L,new xt({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{...M,flakes:{value:T}},vertexShader:`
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
    `}));G.name="Snow \u2022 melting on windscreen",G.frustumCulled=!1,G.renderOrder=1,l.add(G);let ne=new mn({vertexColors:!0,toneMapped:!1});function P(H,ae,U,ge,oe){let Me=ti(H<.5?"Blade0":"Blade1"),ue=new at(Me,ne);ue.position.set(H,-.018,0),ue.rotation.z=ge,l.add(ue);let I=[];for(let A=0;A<15;A++){let Y=ae+s()*(U-ae);I.push([Y,88e-5+.0016*s(),.127+.18*s()]),I.push([Y+.0025+s()*.001,84e-5,.09+.107*s()]),A%3===0&&I.push([Y-.003,.004+s()*.006,.06])}return{x:H,y:-.018,lo:ae,hi:U,extra:.027,start:ge,end:oe,model:ue,marks:I}}let V=[P(.136,.061,.551,.054,1.644),P(.716,.072,.546,.051,1.967)];function C(H,ae,U){let ge=H.start+(H.end-H.start)*ae,oe=H.start+(H.end-H.start)*U,de=oe>ge?1:-1,{x:ce,y:Me,lo:ue,hi:I,extra:A}=H,Y=Math.atan2(A,ue),K=Math.atan2(A,I),fe=Math.hypot(I,A),he=Math.hypot(ue,A);h.save(),h.translate(ce,Me),h.globalCompositeOperation="destination-out",h.globalAlpha=.976,h.beginPath(),h.arc(0,0,fe,ge+K-.009*de,oe+K+.009*de,de<0),h.arc(0,0,he,oe+Y+.009*de,ge+Y-.009*de,de>0),h.closePath(),h.fill(),h.globalCompositeOperation="source-over",h.strokeStyle="#00b5ff";for(let[Re,Se,Ee]of H.marks){let qe=Math.atan2(A,Re);h.globalAlpha=Ee*(.68+.32*s()),h.lineWidth=Se,h.beginPath(),h.arc(0,0,Math.hypot(Re,A),ge+qe-.009*de,oe+qe+.009*de,de<0),h.stroke()}for(let Re=0;Re<Math.ceil(Math.abs(ge-oe)*121);Re++){let Se=ge+K+s()*(oe-ge),Ee=fe+s()*.007;v(Ee*a(Se),Ee*o(Se),.001+s()*.004,s()*.55)}if(U>.976&&de>0||U<.025&&de<0){h.rotate(oe);for(let Re=0;Re<92;Re++)v(ue+s()*(I-ue),A+de*s()*.009,.001+s()*.004,.1+s()*.46)}h.restore()}let y=0,$=0,W=0,q=0,Q=0,j=.085,k=0,J=-1,B=[],z=new Int16Array(8100);function X(H,ae,U,ge=!1,oe=!1){if(B.length>=E)return;let de=s(),ce=!oe&&s()<.415-.217*U,Me=oe?.0016+.007*s():.00181+.00593*de*de,ue=ce?.48+4.25*s():0,I=oe?.27+s()*1.7:2.22+s()*4.83,A=ge?s()*(ue+I):0,Y=oe||s()<(Me-.0015)*58;B.push({x:H,y:ae,ox:H,oy:ae,r:Me,snowLife:ue,life:ue+I,age:A,slip:Y,wash:oe,seed:s(),phase:s()*c*2,alpha:.64+.33*s(),drag:.19+s()*.84,dx:0,dy:0})}function re(H,ae,U){let ge=H.start+(H.end-H.start)*Math.min(ae,U),oe=H.start+(H.end-H.start)*Math.max(ae,U),de=a(ge),ce=o(ge),Me=a(oe),ue=o(oe);for(let I=0;I<B.length;I++){let A=B[I],Y=A.x-H.x,K=A.y-H.y,fe=Y*Y+K*K,he=A.r+.003;fe<(H.lo-he)**2||fe>(H.hi+he)**2||K*de-Y*ce>H.extra-he&&K*Me-Y*ue<H.extra+he&&(A.life=0)}}function xe(H,ae,U,ge,oe,de,ce,Me){let ue=ge/1.65;for(k+=H*(77+101*U)*(1+ae*.36)*ue;k>=1;k--)X(s()*1.5,s()*n,ae);if(de>1.08||de>q)for(let Y of[.32,.94])for(let K=0;K<Math.ceil(242*H);K++){let fe=Math.sqrt(s());X(Y+fe*(s()-.5)*.51,.06+fe*(.11+.244*s()),0,!1,!0)}if(W!==Me)for(let Y of V)re(Y,W,Me);let I=0,A=Math.min(1,Math.max(-1,-(oe.ax||0)*.05));z.fill(-1);for(let Y=0;Y<B.length;Y++){let K=B[Y];K.age+=H*(1+.31*U+ae*(K.age<K.snowLife?3.7:1.04));let fe=K.life-K.age;if(fe<=0||K.y<0||K.y>n||K.x<0||K.x>1.5)continue;let he=K.snowLife>0?Math.min(1,Math.max(0,1.31-1.31*K.age/K.snowLife)):0,Re=K.r*(1+he*.978)+he*.0019,Se=K.alpha*Math.min(1,fe*1.48)*Math.min(1,.53+K.age*8.5);if(he<.23&&K.slip){let Te=.53+.47*o(K.age*4.53+K.phase),Ue=((.017+6.84*K.r)*K.drag*(.1+Te*1.36)+ae*.016)*(K.wash?2.36:1);K.dy+=(-Ue+.024*U-K.dy)*Math.min(1,H*11);let Be=(.48*A+.26*o(K.phase+K.age*8.4))*Ue;K.dx+=(Be-K.dx)*Math.min(1,H*7),K.y+=K.dy*H,K.x+=K.dx*H,ce&&(h.strokeStyle="#00db8a",h.globalAlpha=.22,h.lineCap="round",h.lineWidth=K.r*.515,h.beginPath(),h.moveTo(K.ox,K.oy),h.lineTo(K.x,K.y),h.stroke(),s()<.24&&v(K.ox,K.oy,K.r*.455,.55,!0),K.ox=K.x,K.oy=K.y)}let Ee=Math.floor(K.y*100)*150+Math.floor(K.x*100);if(he<.25&&Ee>=0&&Ee<z.length){let Te=z[Ee],Ue=Te<0?null:B[Te];if(Ue&&(Ue.x-K.x)**2+(Ue.y-K.y)**2<.42*(Ue.r+K.r)**2){Ue.r=Math.min(.0084,Math.hypot(K.r,Ue.r)),Ue.slip=Ue.r>.0055;continue}z[Ee]=I}B[I]=K;let qe=Math.min(.61,Math.abs(K.dy)*7);F.setXYZW(I,K.x,K.y,Re,qe),N.setXYZW(I,he,K.seed,Se,-K.dx*5),I++}B.length=I,L.instanceCount=I,F.needsUpdate=N.needsUpdate=!0}return function(ae,U,ge,oe=1.65){let de=Number.isFinite(oe)?Math.max(0,Math.min(2.5,oe)):1.65,ce=de/1.65,Me=U.wipe||0,ue=U.light||0,I=U.lamp||0,A=U.wash||0,Y=U.defrost?1:(U.heat||0)*.066;if(M.dayMode.value=U.day?1:0,M.canBend.value=+(U.quality>0),M.lantern.value.set(.294+.063*(U.lampX||0),.924+.052*(U.lampZ||0)),M.lamp.value=I,M.cold.value=U.cold?1:0,M.traffic.value=U.traffic||0,M.beam.value=ue===2?1:ue*.66,ne.color.setScalar(.39+.91*I+.18*ue),j+=(.12-.108*Y-j)*(1-Math.exp(-ae*(.058+.63*Y))),M.mist.value=j*Math.min(1,ce),Me!==W)for(let Se of V)Se.model.rotation.z=Se.start+(Se.end-Se.start)*Me;if(Q=A>0?3.8:Math.max(0,Q-ae),!de&&!Q){R.visible&&(R.visible=G.visible=!1,B.length=L.instanceCount=0,h.clearRect(-.01,-.01,1.5+.02,n+.02),M.smear.value=k=$=y=0),J=0,W=Me,q=A;return}R.visible=G.visible=!0;let K=de!==J;if(K){let Se=(de-Math.max(0,J))/1.65;if(Se<0){h.globalCompositeOperation="destination-out",h.globalAlpha=Math.min(1,1-de/J),h.fillRect(0,0,1.5,n),h.globalCompositeOperation="source-over";for(let Ee of B)!Ee.wash&&s()*J>de&&(Ee.life=0)}else if(Se>0){d(1920*Se,Y),m(11440*Se),_(216*Se);for(let Ee=0;Ee<Math.ceil(482*Se);Ee++)X(s()*1.5,s()*n,Y,!0)}J=de}if(ae<=0&&!K)return;$+=ae,y+=ae;let fe=Me!==W,he=Math.min(1,Math.abs(ge.speed||0)/24);M.smear.value=fe?Math.min(1,ce+A):M.smear.value*Math.exp(-ae*(.87+.96*Y));let Re=$>=.097;if(Re&&(y>.8-.46*Y&&(h.globalCompositeOperation="destination-out",h.globalAlpha=1-Math.exp(-y*(.049+.081*he+Y*.24)),h.fillRect(0,0,1.5,n),h.globalCompositeOperation="source-over",y=0),d(Math.floor((82+193*he)*ce*$),Y),m(Math.floor((204+171*he)*ce*$)),s()<.49*ce&&!Y&&_(1),$=0),xe(ae,Y,he,de,ge,A,Re,Me),!K&&!Re&&!fe&&A===0){q=A;return}if(A>0&&(A>q||A>1.08))for(let Se of[.32,.94])for(let Ee=0;Ee<Math.ceil(720*ae);Ee++){let qe=Math.sqrt(s());v(Se+qe*(s()-.5)*.53,.033+qe*(.115+.24*s()),s()*.009+.001,.63,!0)}if(fe)for(let Se of V)C(Se,W,Me);W=Me,q=A,f.needsUpdate=!0}}function zd({s:i,opt:e,action:t,save:n,sound:r,ym:s,bind:o}){let a=B=>document.getElementById(B),c={back:"M6 4h2v16H6z M19 4v16L8 12z",next:"M16 4h2v16h-2z M5 4l11 8-11 8z",play:"M6 3.8v16.4l14-8.2z",pause:"M5 4h5v16H5z M14 4h5v16h-5z",list:"M3 5h14v2H3z M3 11h10v2H3z M3 17h8v2H3z M15 12l7 4.5-7 4.5z",close:"M5 6.4 6.4 5l5.6 5.6L17.6 5 19 6.4 13.4 12l5.6 5.6-1.4 1.4L12 13.4 6.4 19 5 17.6l5.6-5.6z",file:"M2 5h8l2 2h10v13H2z M11 9v3H8v2h3v3h2v-3h3v-2h-3V9z"},l=B=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="'+c[B]+'"/></svg>',u=(B,z,X)=>'<button type="button" id="'+B+'" data-action="'+z+'">'+l(X)+"</button>",h=a("deck");h.innerHTML=`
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
  </div>`;let f=a("dBar"),p=a("dList"),g=a("dTracks"),v=a("dNote"),d=a("dHint"),m=a("pause"),_={Digit5:"\u0421\u043C\u0435\u043D\u0438\u0442\u044C \u0430\u0440\u043E\u043C\u0430\u0442\u0438\u0437\u0430\u0442\u043E\u0440",KeyO:"\u041C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u0430",KeyY:"\u042F\u043D\u0434\u0435\u043A\u0441 \u041C\u0443\u0437\u044B\u043A\u0430 \u0438 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438",KeyK:"\u0418\u0433\u0440\u0430\u0442\u044C",KeyL:"\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0430\u0443\u0434\u0438\u043E\u0444\u0430\u0439\u043B\u044B",BracketLeft:"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0439 \u0442\u0440\u0435\u043A",BracketRight:"\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u0442\u0440\u0435\u043A",Minus:"\u0422\u0438\u0448\u0435",Equal:"\u0413\u0440\u043E\u043C\u0447\u0435",Digit2:"\u042D\u0444\u0444\u0435\u043A\u0442 \u0440\u0430\u0434\u0438\u043E"},M=i.radioFx||.67,x=i.volume||.48,D=r.tracks(),S="",w=-1,R=i.trackIndex,T,E=B=>String(B).padStart(2,"0"),L=B=>Math.floor(B/60)+":"+E(Math.floor(B%60)),F=B=>Math.round(B*100);function N(){for(let[B,z,X]of[["dRange","dFx",i.radioFx],["dLevel","dVol",i.volume]]){let re=F(X);a(B).value=re,a(B).style.setProperty("--pos",re+"%"),a(B).setAttribute("aria-valuetext",re+"%"),a(z).textContent=re+"%"}a("dFM").setAttribute("aria-pressed",!!i.radioFx),a("dMute").setAttribute("aria-pressed",!i.volume),a("dMute").setAttribute("aria-label",i.volume?"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A \u043C\u0443\u0437\u044B\u043A\u0438":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A \u043C\u0443\u0437\u044B\u043A\u0438")}function G(B,z){let X=Math.max(0,Math.min(1,F(z)/100));B==="volume"?(i.radioKey=X>i.volume?"Equal":"Minus",i.radioTouch=.6,X&&(x=X)):X&&(M=X),i[B]=e[B]=X,n(),N()}function ne(){G("radioFx",i.radioFx?0:M)}function P(){return p.hidden?!1:(p.hidden=!0,a("dDial").setAttribute("aria-expanded","false"),!0)}function V(B){if(p.hidden)return;g.querySelector("[aria-current]")?.removeAttribute("aria-current");let z=g.children[i.trackIndex];z?.setAttribute("aria-current","true"),B&&z?.scrollIntoView({block:"nearest"})}function C(){if(!P()){if(!g.childElementCount){let B=document.createDocumentFragment();D.forEach((z,X)=>{let re=document.createElement("button");re.dataset.track=X,re.innerHTML="<small>"+E(X+1)+"</small><span></span>"+l("play"),re.querySelector("span").textContent=z,re.title=z,B.append(re)}),g.append(B)}p.hidden=!1,a("dDial").setAttribute("aria-expanded","true"),V(!0)}}function y(){D=r.tracks(),P(),g.replaceChildren(),S=""}function $(B){if(R=i.trackIndex,i.paused||i.deck||i.ym)return;let z=B==="Digit2"?i.radioFx?"\u042D\u0444\u0444\u0435\u043A\u0442 FM   "+F(i.radioFx)+"%":"\u0427\u0438\u0441\u0442\u044B\u0439 \u0437\u0432\u0443\u043A":B==="Minus"||B==="Equal"?"\u0413\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u044C   "+F(i.volume)+"%":i.audioError||(i.playing?"\u25B6  ":"\u2161  ")+i.track;v.textContent=z,v.hidden=!1,clearTimeout(T),T=setTimeout(()=>v.hidden=!0,1950)}function W(){if(i.paused||i.ym||(i.trackIndex!==R&&($(),V(!0)),!i.deck))return;let B=i.trackTitle,z=[i.trackIndex,i.playing,i.radioFx,i.audioError].join("/");z!==S&&(S=z,a("dPlay").innerHTML=l(i.playing?"pause":"play"),a("dPlay").setAttribute("aria-label",i.playing?"\u041F\u0430\u0443\u0437\u0430":"\u0418\u0433\u0440\u0430\u0442\u044C"),a("dPlay").title=(i.playing?"\u041F\u0430\u0443\u0437\u0430":"\u0418\u0433\u0440\u0430\u0442\u044C")+" \xB7 "+o("KeyK"),a("dCount").textContent=E(i.trackIndex+1)+" / "+E(D.length),a("dSource").textContent=(i.radioFx?"FM":"HI-FI")+(i.playing?"":" \xB7 \u2161"),a("dSong").textContent=i.audioError||B,a("dDial").setAttribute("aria-label",B+" \xB7 \u0421\u043F\u0438\u0441\u043E\u043A \u0442\u0440\u0435\u043A\u043E\u0432"),a("dDial").title=B+" \xB7 \u0421\u043F\u0438\u0441\u043E\u043A \u0442\u0440\u0435\u043A\u043E\u0432",V(!0),w=-1);let X=i.trackTime||0;Math.floor(X*5)!==w&&(w=Math.floor(X*5),a("dTime").textContent=L(X)+(i.trackDuration?" / "+L(i.trackDuration):""),a("dProgress").style.transform="scaleX("+Math.min(1,X/(i.trackDuration||1))+")")}function q(){if(i.deck&&i.ym){let B=Math.min(.83,(innerWidth-38)/560,(innerHeight-96)/380);a("ySlot").style.setProperty("--scale",Math.max(.25,B))}}function Q(){j(),P(),v.hidden=!0,h.hidden=!i.deck||i.ym;let B=i.deck&&i.ym;if(m.setAttribute("aria-label",B?"\u041F\u043B\u0435\u0435\u0440 \u042F\u043D\u0434\u0435\u043A\u0441\u0430":"\u041F\u0430\u0443\u0437\u0430"),m.classList.toggle("quick",B),i.paused||(m.hidden=!B),!!i.deck)if(B)a("ym").hidden=!1,a("yReturn").textContent="\u041A \u0440\u0443\u043B\u044E  \xB7  "+o("KeyO"),a("scroller").scrollTop=0,q();else{for(let z of f.querySelectorAll("button[data-action]")){let X=z.dataset.action,re=X==="KeyO"?"\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u043C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u0443":_[X];z.title=re+" \xB7 "+o(X),z.setAttribute("aria-label",re)}S="",N(),W()}}function j(B,z){if(d.hidden=!B||!_[z]||i.paused,d.hidden)return;let X=i.ym&&z!=="KeyL"&&z!=="Digit5"?"\u041F\u043B\u0435\u0435\u0440 \u042F\u043D\u0434\u0435\u043A\u0441\u0430":z==="KeyK"&&i.playing?"\u041F\u0430\u0443\u0437\u0430":_[z];d.textContent=X+"  \xB7  "+o(z),d.style.left=Math.max(6,Math.min(innerWidth-d.offsetWidth-6,B.clientX+12))+"px",d.style.top=Math.max(4,B.clientY-39)+"px"}function k(B){if(B.ctrlKey||B.metaKey||!B.deltaY||i.ym||i.paused)return;B.preventDefault();let z=B.target===a("dRange")?"radioFx":"volume",X=Math.min(5,Math.max(1,Math.round(Math.abs(B.deltaY)/20)))/100;G(z,i[z]-Math.sign(B.deltaY)*X),$(z==="volume"?"Equal":"Digit2")}function J(){a("game").focus({preventScroll:!0})}return h.addEventListener("click",B=>{let z=B.target.closest("button");if(z){if(r.unlock(),z.dataset.action)t(z.dataset.action,!0);else if(z.hasAttribute("data-track")){let X=Number(z.dataset.track);i.radioKey=X<i.trackIndex?"BracketLeft":"BracketRight",i.radioTouch=.6,r.select(X),r.fx("click"),P()}else z.id==="dDial"?C():z.id==="dFold"?P():z.id==="dMute"&&G("volume",i.volume?0:x);W(),i.paused||J()}}),a("dRange").oninput=B=>G("radioFx",B.target.value/100),a("dLevel").oninput=B=>G("volume",B.target.value/100),f.addEventListener("wheel",k,{passive:!1}),a("yReturn").onclick=()=>{t("KeyO"),J()},a("yChange").onclick=()=>t("KeyY"),a("yRadio").onclick=()=>{s.disconnect(),Q(),J()},addEventListener("resize",q),{show:Q,update:W,flip:ne,adjust:G,fold:P,hint:j,notice:$,library:y,wheel:k}}function Fd(i){let e=String(i??"").trim();if(e.length>4096)return null;/^<iframe\s/i.test(e)&&(e=e.match(/\ssrc\s*=\s*["']([^"']+)["']/i)?.[1]||""),e.startsWith("//")&&(e="https:"+e),/^music\.yandex\./i.test(e)&&(e="https://"+e);let t;try{t=new URL(e)}catch{return null}if(!/^https?:$/.test(t.protocol)||t.username||t.password||t.port||!/^music\.yandex\.(ru|com|by|kz|uz|net|com\.tr)$/.test(t.hostname))return null;let n=t.pathname.replace(/^\/(iframe\/?)?/,"").replace(/\/+$/,"");!n&&t.hash&&(n=t.hash.replace(/^#\/?/,"").split("?")[0]);let r=n.match(/^track\/(\d{1,15})\/(\d{1,15})$/);r&&(n="album/"+r[2]+"/track/"+r[1]);let s=n.match(/^users\/([a-z0-9_@.-]{1,100})\/playlists\/(\d{1,15})$/i);s&&(n="playlist/"+s[1]+"/"+s[2]);let o=n.match(/^artist\/(\d{1,15})(?:\/(?:tracks|albums|info|similar|compilations))?$/);o&&(n="artist/"+o[1]);let a=/^(?:album\/\d{1,15}\/)?track\/\d{1,15}$/.test(n),c=/^album\/\d{1,15}$/.test(n),l=/^playlists\/(?:[a-z]{1,10}\.)?[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(n),u=n.match(/^playlist\/([a-z0-9_@.-]{1,100})\/(\d{1,15})$/i);if(!(o||a||c||l||u)||u&&/^\.+$/.test(u[1]))return null;let h="https://music.yandex.ru/";return{url:h+(u?"users/"+u[1]+"/playlists/"+u[2]:n),src:h+"iframe/"+n,track:a,artist:!!o}}function kd(i,e,t){let n=v=>document.getElementById(v),r=n("musicUrl"),s=n("yMessage"),o=n("ySlot"),a=n("yLink"),c=n("yVisit"),l="N5-Music-URL",u=null,h=v=>{s.textContent=v};function f(){i.ym=!1,u=null,o.replaceChildren(),o.hidden=!0,n("yStop").hidden=!0,n("yConnect").textContent="\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u044C",n("yStatus").textContent="\u041F\u043E \u0441\u0441\u044B\u043B\u043A\u0435",c.href="https://music.yandex.ru/",c.textContent="\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u042F\u043D\u0434\u0435\u043A\u0441 \u041C\u0443\u0437\u044B\u043A\u0443 \u2197",h("\u0412\u0441\u0442\u0430\u0432\u044C \u0441\u0441\u044B\u043B\u043A\u0443 \u0438\u0437 \u043C\u0435\u043D\u044E \xAB\u041F\u043E\u0434\u0435\u043B\u0438\u0442\u044C\u0441\u044F\xBB. \u0412\u0445\u043E\u0434 \u0432 \u0441\u0432\u043E\u0439 \u0430\u043A\u043A\u0430\u0443\u043D\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u0443 \u042F\u043D\u0434\u0435\u043A\u0441\u0430.")}function p(){f(),t()}function g(){let v=Fd(r.value);if(!v){r.setCustomValidity("\u041D\u0443\u0436\u043D\u0430 \u0441\u0441\u044B\u043B\u043A\u0430 music.yandex.ru \u043D\u0430 \u0438\u0441\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044F, \u0442\u0440\u0435\u043A, \u0430\u043B\u044C\u0431\u043E\u043C \u0438\u043B\u0438 \u043E\u0442\u043A\u0440\u044B\u0442\u044B\u0439 \u043F\u043B\u0435\u0439\u043B\u0438\u0441\u0442."),r.reportValidity();return}if(r.value=v.url,i.playing&&e.toggle(),!u||u.src!==v.src){let d=document.createElement("iframe");d.title="\u041F\u043B\u0435\u0435\u0440 \u042F\u043D\u0434\u0435\u043A\u0441 \u041C\u0443\u0437\u044B\u043A\u0438",d.allow="autoplay; encrypted-media; fullscreen",d.referrerPolicy="no-referrer",d.src=v.src,d.height="414",o.hidden=!1,o.replaceChildren(d),u=d}i.ym=!0,c.href=v.url,c.textContent="\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0432 \u042F\u043D\u0434\u0435\u043A\u0441 \u041C\u0443\u0437\u044B\u043A\u0435 \u2197",n("yStatus").textContent="\u041F\u043B\u0435\u0435\u0440 \u042F\u043D\u0434\u0435\u043A\u0441\u0430",n("yStop").hidden=!1,n("yConnect").textContent="\u0417\u0430\u043C\u0435\u043D\u0438\u0442\u044C",h(v.artist?"\u0412\u044B\u0431\u0435\u0440\u0438 \u043F\u0435\u0441\u043D\u044E \u0432 \u043F\u043B\u0435\u0435\u0440\u0435 \u0438 \u043D\u0430\u0436\u043C\u0438 \u25B6, \u0437\u0430\u0442\u0435\u043C \xAB\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C\xBB. \u0412 \u043F\u043E\u0435\u0437\u0434\u043A\u0435 \u043E\u0442\u043A\u0440\u043E\u0439 \u044D\u0442\u043E\u0442 \u0436\u0435 \u043F\u043B\u0435\u0435\u0440 \u0441 \u043C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u044B.":"\u041D\u0430\u0436\u043C\u0438 \u25B6 \u0432 \u043F\u043B\u0435\u0435\u0440\u0435, \u0437\u0430\u0442\u0435\u043C \xAB\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C\xBB. \u0415\u0441\u043B\u0438 \u043F\u043B\u0435\u0435\u0440 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D, \u043E\u0442\u043A\u0440\u043E\u0439 \u0441\u0441\u044B\u043B\u043A\u0443 \u0443 \u042F\u043D\u0434\u0435\u043A\u0441\u0430. \u0421\u0432\u043E\u0435\u0439 \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u043E\u0439 \u0443\u043F\u0440\u0430\u0432\u043B\u044F\u0439 \u043D\u0430 \u0441\u0430\u0439\u0442\u0435 \u0441\u0435\u0440\u0432\u0438\u0441\u0430.");try{localStorage.setItem(l,v.url)}catch{}t()}f();try{r.value=Fd(localStorage.getItem(l))?.url||""}catch{}return a.onsubmit=v=>{v.preventDefault(),g()},r.oninput=()=>r.setCustomValidity(""),n("yStop").onclick=()=>{r.value="",r.setCustomValidity("");try{localStorage.removeItem(l)}catch{}p()},{disconnect:p}}function Od({garageUI:i,opt:e,preset:t,s:n,car:r,maps:s,save:o,action:a,world:c,resize:l,pause:u,sound:h}){let f=q=>document.getElementById(q),p=f("pane"),g=document.querySelector("nav"),v={packed:"\u0423\u043A\u0430\u0442\u0430\u043D\u043D\u044B\u0439 \u0441\u043D\u0435\u0433",loose:"\u0420\u044B\u0445\u043B\u044B\u0439 \u0441\u043D\u0435\u0433",wet:"\u041C\u043E\u043A\u0440\u044B\u0439 \u0430\u0441\u0444\u0430\u043B\u044C\u0442",ice:"\u041B\u0451\u0434",slush:"\u0421\u043D\u0435\u0436\u043D\u0430\u044F \u043A\u0430\u0448\u0430"},d=f("scroller"),m=kd(n,h,C),_={Digit7:"\u041A\u0430\u0440\u0442\u0430 \u0440\u0430\u0439\u043E\u043D\u0430",Digit6:"\u0413\u0430\u0440\u0430\u0436 \u0438 \u043C\u0430\u0433\u0430\u0437\u0438\u043D",Digit5:"\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430 \u0441\u0430\u043B\u043E\u043D\u0430",Digit4:"\u0421\u043C\u0435\u043D\u0438\u0442\u044C \u0434\u0435\u043D\u044C \u0438 \u043D\u043E\u0447\u044C",Digit3:"\u0421\u043C\u0435\u043D\u0438\u0442\u044C \u0432\u0438\u0434 \u043A\u0430\u043C\u0435\u0440\u044B",Digit1:"\u0412\u0438\u0434 \u0438\u0437 \u0441\u0430\u043B\u043E\u043D\u0430",KeyY:"\u042F\u043D\u0434\u0435\u043A\u0441 \u041C\u0443\u0437\u044B\u043A\u0430",Enter:"\u0417\u0430\u0436\u0438\u0433\u0430\u043D\u0438\u0435",KeyW:"\u0413\u0430\u0437",KeyS:"\u0422\u043E\u0440\u043C\u043E\u0437 \u0438 \u0437\u0430\u0434\u043D\u0438\u0439 \u0445\u043E\u0434",KeyA:"\u041F\u043E\u0432\u043E\u0440\u043E\u0442 \u0432\u043B\u0435\u0432\u043E",KeyD:"\u041F\u043E\u0432\u043E\u0440\u043E\u0442 \u0432\u043F\u0440\u0430\u0432\u043E",Space:"\u0420\u0443\u0447\u043D\u0438\u043A",Period:"\u041F\u0435\u0440\u0435\u0434\u0430\u0447\u0430 \u0432\u044B\u0448\u0435",Comma:"\u041F\u0435\u0440\u0435\u0434\u0430\u0447\u0430 \u043D\u0438\u0436\u0435",ShiftLeft:"\u0421\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0435",KeyU:"\u041F\u043E\u043C\u043E\u0449\u044C \u0441 \u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0430\u043C\u0438",KeyF:"\u0411\u043B\u0438\u0436\u043D\u0438\u0439 \u0441\u0432\u0435\u0442",KeyG:"\u0414\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0432\u0435\u0442",KeyQ:"\u041B\u0435\u0432\u044B\u0439 \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u043D\u0438\u043A",KeyR:"\u041F\u0440\u0430\u0432\u044B\u0439 \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u043D\u0438\u043A",KeyV:"\u0410\u0432\u0430\u0440\u0438\u0439\u043A\u0430",KeyE:"\u041E\u0434\u0438\u043D \u0432\u0437\u043C\u0430\u0445",KeyC:"\u0420\u0435\u0436\u0438\u043C \u0449\u0451\u0442\u043E\u043A",KeyT:"\u041E\u043C\u044B\u0432\u0430\u0442\u0435\u043B\u044C",KeyB:"\u041F\u0435\u0447\u043A\u0430",KeyN:"\u041E\u0431\u0434\u0443\u0432 \u0441\u0442\u0435\u043A\u043B\u0430",KeyZ:"\u041E\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u0441\u0442\u0435\u043A\u043B\u043E",KeyX:"\u041F\u043E\u0434\u043D\u044F\u0442\u044C \u0441\u0442\u0435\u043A\u043B\u043E",KeyJ:"\u0421\u0438\u0433\u043D\u0430\u043B",KeyI:"\u0412\u0437\u0433\u043B\u044F\u0434 \u043D\u0430 \u0434\u043E\u0440\u043E\u0433\u0443",Tab:"\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0432 \u0437\u0435\u0440\u043A\u0430\u043B\u043E, \u043F\u043E\u043A\u0430 \u043D\u0430\u0436\u0430\u0442\u0430",KeyO:"\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u0443",Digit2:"\u042D\u0444\u0444\u0435\u043A\u0442 \u0440\u0430\u0434\u0438\u043E",KeyK:"\u041F\u0443\u0441\u043A \u0438 \u043F\u0430\u0443\u0437\u0430",BracketLeft:"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0439 \u0442\u0440\u0435\u043A",BracketRight:"\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u0442\u0440\u0435\u043A",Minus:"\u0422\u0438\u0448\u0435",Equal:"\u0413\u0440\u043E\u043C\u0447\u0435",KeyL:"\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0430\u0443\u0434\u0438\u043E\u0444\u0430\u0439\u043B\u044B",KeyM:"\u0420\u0435\u043C\u043E\u043D\u0442 \u043D\u0430 \u0434\u043E\u0440\u043E\u0433\u0435",KeyP:"\u0412\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u0434\u043E\u043C\u043E\u0439",Digit0:"\u0412\u044B\u0435\u0445\u0430\u0442\u044C \u043D\u0430 \u043F\u0430\u0440\u043A\u043E\u0432\u043A\u0443",KeyH:"\u041F\u043E\u0434\u0441\u043A\u0430\u0437\u043A\u0438"},M=["\u041F\u043E\u0435\u0437\u0434\u043A\u0430","\u041A\u0430\u043C\u0435\u0440\u0430","\u041A\u043B\u0430\u0432\u0438\u0448\u0438","\u0420\u0443\u043B\u044C","\u041C\u0443\u0437\u044B\u043A\u0430","\u0421\u0430\u043B\u043E\u043D","\u0413\u0430\u0440\u0430\u0436"],x=0,D=null,S=q=>({Period:">",Comma:"<",ArrowLeft:"\u2190",ArrowRight:"\u2192",ArrowUp:"\u2191",ArrowDown:"\u2193",BracketLeft:"[",BracketRight:"]",Minus:"\u2212",Equal:"+",Space:"\u041F\u0440\u043E\u0431\u0435\u043B",ShiftLeft:"Shift",ShiftRight:"Shift R"})[q]||q.replace(/^Key|^Digit/,""),w=q=>S(s[q]||q),R=zd({s:n,opt:e,action:a,save:o,sound:h,ym:m,bind:w}),T=(q,Q)=>'<div class="line"><span>'+q+"</span>"+Q+"</div>",E=(q,Q)=>'<button id="'+q+'">'+Q+"</button>",L=(q,Q)=>'<label class="line">'+Q+'<input type=checkbox data-k="'+q+'" '+(e[q]?"checked":"")+"></label>";function F(q,Q,j,k,J=1,B=""){return'<label class="slider"><div class="title">'+Q+"<output>"+e[q]+B+'</output></div><input data-k="'+q+'" type="range" min="'+j+'" max="'+k+'" step="'+J+'" value="'+e[q]+'" data-unit="'+B+'"></label>'}function N(q,Q,j,k=0){return T(Q,'<select data-k="'+q+'">'+j.map((J,B)=>"<option "+(B+k===e[q]?"selected":"")+' value="'+(B+k)+'">'+J+"</option>").join("")+"</select>")}function G(q,Q){return'<label class="slider"><div class="title">'+Q+"<output>"+Math.round(e[q]*100)+'%</output></div><input type="range" min="0" max="1" step="0.01" value="'+e[q]+'" data-k="'+q+'"></label>'}function ne(){let q=f("map"),Q=q.getContext("2d");Q.scale(1.14,1.14),Q.translate(344,340),Q.strokeStyle="#1c252b",Q.lineWidth=1;for(let j=-350;j<450;j+=50)Q.beginPath(),Q.moveTo(-400,j),Q.lineTo(400,j),Q.moveTo(j,-400),Q.lineTo(j,250),Q.stroke();Q.lineCap=Q.lineJoin="round",Q.fillStyle="#525f62",Q.fillRect(22,12,45,43);for(let j of c.road.paths.slice().reverse()){Q.beginPath();for(let{x:k,z:J}of j.a)Q.lineTo(k,J);j.loop&&Q.closePath(),Q.strokeStyle=j.kind==="forest"?"#94bcb4":"#566368",Q.lineWidth=j.w*.75,Q.stroke()}Q.strokeStyle="#c2c3b8",Q.lineWidth=3,Q.strokeRect(-21,-11,42,12),Q.font="bold 19px Arial",Q.fillStyle="#c5dcd5",Q.fillText("\u041E\u0431\u044A\u0435\u0437\u0434\u043D\u0430\u044F",-144,-175),Q.fillStyle="#dde2dd",Q.fillText("\u041F\u0430\u0440\u043A\u043E\u0432\u043A\u0430",79,35),Q.fillText("\u0414\u0432\u043E\u0440",20,111),Q.fillStyle="#ff994e",Q.translate(r.x,r.z),Q.rotate(r.yaw),Q.beginPath(),Q.moveTo(0,-18),Q.lineTo(12,11),Q.lineTo(0,7),Q.lineTo(-12,11),Q.closePath(),Q.strokeStyle="#121415",Q.lineWidth=5,Q.stroke(),Q.fill()}let P={cabin:"\u041E\u0431\u0449\u0438\u0439 \u0432\u0438\u0434",wheel:"\u0420\u0443\u043B\u044C",wood:"\u0412\u0441\u0442\u0430\u0432\u043A\u0438",scent:"\u041F\u043E\u0434\u0432\u0435\u0441\u043A\u0430"};function V(){let q=n.studio,Q=Object.entries(P).map(([k,J])=>'<button data-inspect="'+k+'" class="'+(k===q?"active":"")+'">'+J+"</button>").join(""),j="";for(let[k,[J,...B]]of Object.entries(rr)){let z=e[k],X=k==="fresh"||k==="texture",re=B.map(([xe,H],ae)=>{let U=X?H:'<i style="--dye:'+H+'"></i>';return'<button type="button" aria-pressed="'+(z===ae)+'" aria-label="'+J+" \xB7 "+xe+'" title="'+xe+'" data-part="'+k+'" data-number="'+ae+'">'+U+"</button>"}).join("");j+='<section class="choice"><div class="title"><strong>'+J+"</strong><span>"+B[z][0]+'</span></div><div class="'+(X?"scents":"tones")+'">'+re+"</div></section>"}p.innerHTML='<div class="inspect">'+Q+"</div>"+j+'<button id="stockInterior">\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u0437\u0430\u0432\u043E\u0434\u0441\u043A\u043E\u0439 \u0441\u0430\u043B\u043E\u043D</button>'}n.refreshGarage=()=>{x===6&&n.garage&&C()};function C(){let q=n.studio;n.studio=x===5?q||"cabin":null,f("pause").classList.toggle("studio",x===5||x===6),i.enter(x===6),f("pause").classList.toggle("garage",x===6),(n.preview||q||n.studio)&&(n.preview=null,l());let Q=d.scrollTop;g.innerHTML=M.map((J,B)=>'<button data-tab="'+B+'" class="'+(B===x?"active":"")+'">'+J+"</button>").join(""),document.querySelector("time").textContent=n.clock,f("ym").hidden=x!==4,f("pause").classList.toggle("withMusic",x===4);let j='<div class="pair viewmode daylight" role="group" aria-label="\u0412\u0440\u0435\u043C\u044F \u0441\u0443\u0442\u043E\u043A"><button data-sun="day" aria-pressed="'+n.day+'" class="'+(n.day?"active":"")+'">\u0414\u0435\u043D\u044C</button><button data-sun="night" aria-pressed="'+!n.day+'" class="'+(n.day?"":"active")+'">\u041D\u043E\u0447\u044C</button></div>',k=()=>'<div class="pair viewmode"><button data-view="in" class="'+(n.exterior?"":"active")+'">\u0421\u0430\u043B\u043E\u043D\u3000'+w("Digit1")+'</button><button data-view="out" class="'+(n.exterior?"active":"")+'">\u041E\u0442 \u0442\u0440\u0435\u0442\u044C\u0435\u0433\u043E \u043B\u0438\u0446\u0430\u3000'+w("Digit3")+"</button></div>";if(x===0){let J=r.disabled?"\u041D\u0435\u0442 \u0445\u043E\u0434\u0430":r.damage>.02?"\u041F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u044F "+Math.round(r.damage*100)+"%":r.running?"\u041C\u043E\u0442\u043E\u0440 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442":"\u041C\u043E\u0442\u043E\u0440 \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D";if(p.innerHTML=k()+j+'<div class="title"><strong>'+i.name()+"</strong><span>"+J+'</span></div><canvas id="map" width=680 height=640></canvas><div class="pair">'+E("repair","\u0420\u0435\u043C\u043E\u043D\u0442")+E("park","\u041D\u0430 \u043F\u0430\u0440\u043A\u043E\u0432\u043A\u0443")+E("home","\u0414\u043E\u043C\u043E\u0439")+"</div><p>"+w("Enter")+" \u0437\u0430\u0436\u0438\u0433\u0430\u043D\u0438\u0435\u3000 "+w("KeyF")+" \u0444\u0430\u0440\u044B\u3000 "+w("KeyE")+" \u0434\u0432\u043E\u0440\u043D\u0438\u043A\u0438<br>"+["KeyW","KeyA","KeyS","KeyD"].map(w).join(" ")+" \u0438\u043B\u0438 \u0441\u0442\u0440\u0435\u043B\u043A\u0438\u3000 "+w("Space")+" \u0440\u0443\u0447\u043D\u0438\u043A\u3000 "+w("KeyH")+" \u043F\u043E\u0434\u0441\u043A\u0430\u0437\u043A\u0438<br>"+w("Digit0")+" \u043F\u0430\u0440\u043A\u043E\u0432\u043A\u0430\u3000 "+w("KeyP")+" \u0434\u0432\u043E\u0440\u3000 "+w("KeyM")+" \u0440\u0435\u043C\u043E\u043D\u0442</p>"+N("quality","\u0413\u0440\u0430\u0444\u0438\u043A\u0430",["\u042D\u043A\u043E\u043D\u043E\u043C\u043D\u0430\u044F","\u041E\u0431\u044B\u0447\u043D\u0430\u044F","\u0412\u044B\u0441\u043E\u043A\u0430\u044F"])+L("adaptive","\u041F\u043E\u0434\u0441\u0442\u0440\u0430\u0438\u0432\u0430\u0442\u044C \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u0435 \u043F\u043E\u0434 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0443")+L("arcade","\u0410\u0440\u043A\u0430\u0434\u043D\u044B\u0439 \u0434\u0440\u0438\u0444\u0442")+L("sport","\u0423\u0441\u043A\u043E\u0440\u0435\u043D\u043D\u044B\u0439 \u0440\u0430\u0437\u0433\u043E\u043D")+L("manual","\u041F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0442\u044C \u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0438 \u0432\u0440\u0443\u0447\u043D\u0443\u044E")+"<p>\u041C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u0430 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043A\u043B\u0430\u0432\u0438\u0448\u0435\u0439 "+w("KeyO")+", \u042F\u043D\u0434\u0435\u043A\u0441 \u041C\u0443\u0437\u044B\u043A\u0430 \u2014 "+w("KeyY")+". \u0423\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0439 "+w("Tab")+", \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043D\u0430\u0437\u0430\u0434. \u0412\u0440\u0430\u0449\u0430\u0439 \u043A\u0430\u043C\u0435\u0440\u0443 \u043C\u044B\u0448\u044C\u044E. \u041F\u0440\u0430\u0432\u044B\u0439 \u043A\u043B\u0438\u043A \u0438\u043B\u0438 "+w("KeyI")+" \u0432\u0435\u0440\u043D\u0451\u0442 \u0432\u0437\u0433\u043B\u044F\u0434 \u043D\u0430 \u0434\u043E\u0440\u043E\u0433\u0443. \u041D\u0430 \u043F\u0440\u0438\u0431\u043E\u0440\u043D\u043E\u0439 \u043F\u0430\u043D\u0435\u043B\u0438 \u043C\u043E\u0436\u043D\u043E \u043D\u0430\u0436\u0438\u043C\u0430\u0442\u044C \u043A\u043D\u043E\u043F\u043A\u0438.</p>",p.insertAdjacentHTML("beforeend",'<p class="credits">\u041C\u043E\u0434\u0435\u043B\u044C <a target="_blank" rel="noopener noreferrer" href="https://sketchfab.com/3d-models/bmw-e34-stance-style-ffe1a3a1bcb34e0bb80f1aa41c9edb46">BMW E34 [stance style]</a> \xB7 Myedsu<br>\u0414\u0438\u0441\u043A\u0438 <a target="_blank" rel="noopener noreferrer" href="https://sketchfab.com/3d-models/bbs-lm-93fbcf56ebab4be99f00b8b1246b6010">BBS LM</a> \xB7 Lexyc16\u3000<a target="_blank" rel="noopener noreferrer" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a><br>\u0414\u043B\u044F \u0438\u0433\u0440\u044B \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u044B \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B, \u0441\u0432\u0435\u0442, \u043F\u043E\u0434\u0432\u0435\u0441\u043A\u0430, \u043D\u043E\u043C\u0435\u0440\u043D\u044B\u0435 \u0437\u043D\u0430\u043A\u0438 \u0438 \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u044F.</p><p class="credits">\u0412\u0410\u0417-2101 \xB7 <a target="_blank" rel="noopener noreferrer" href="https://sketchfab.com/3d-models/1971-lada-vaz-2101-f0c95779843542f59744f6f83ebd1c74">Andrasfi Games</a> \xB7 <a target="_blank" rel="noopener noreferrer" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a><br>Mercedes-Benz W140 \xB7 <a target="_blank" rel="noopener noreferrer" href="https://github.com/drivesim-org/driving-simulator.blend/tree/312e79f9c1c70b78193965b8e69934f9a77caf85/models/mb_w140">drivesim-org</a> \xB7 <a target="_blank" rel="noopener noreferrer" href="https://github.com/mark222222220/night-five/blob/main/W140-LICENSE.txt">AGPL-3.0-only</a><br>\u0414\u043B\u044F \u043E\u0431\u0435\u0438\u0445 \u043C\u0430\u0448\u0438\u043D \u0430\u0434\u0430\u043F\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u044B \u0441\u0435\u0442\u043A\u0438, \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B, \u043E\u043F\u0442\u0438\u043A\u0430 \u0438 \u043A\u043E\u043B\u0451\u0441\u0430.</p><p class="credits">\u0412\u0410\u0417-2109 \xB7 <a target="_blank" rel="noopener noreferrer" href="https://sketchfab.com/3d-models/ancient-lada-2109-raw-f79bcdfc65804d2ab525bf893ba1e420">Nik</a><br>BMW M5 F10 \xB7 <a target="_blank" rel="noopener noreferrer" href="https://sketchfab.com/3d-models/bmw-m5-2012-b767bf3e6faf46d6b4919254996cb163">Blueky</a><br>Mercedes-Benz 300 D W123 \xB7 <a target="_blank" rel="noopener noreferrer" href="https://sketchfab.com/3d-models/mercedes-benz-300d-w123-8ba814a14e2e41dab69f127bdbf222d8">lazercar</a><br>Mercedes-Benz 300 SL \xB7 <a target="_blank" rel="noopener noreferrer" href="https://sketchfab.com/3d-models/mercedes-benz-300-sl-gullwing-505241c829c540a4921533000736904e">Lexyc16</a><br>\u0412\u0410\u0417-2121 \xB7 <a target="_blank" rel="noopener noreferrer" href="https://sketchfab.com/3d-models/lada-niva-1600-2121-f6f344ba44464afcaecd6e73ac59f50b">marcteuber</a><br>\u0414\u0438\u0441\u043A\u0438 AMG \xB7 <a target="_blank" rel="noopener noreferrer" href="https://sketchfab.com/3d-models/amg-wheel-512e16add0604358bc222fa3624b0444">Essaie</a><br><a target="_blank" rel="noopener noreferrer" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> \xB7 \u0413\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u044F, \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B, \u043A\u043E\u043B\u0451\u0441\u0430 \u0438 \u0441\u0432\u0435\u0442\u043E\u0442\u0435\u0445\u043D\u0438\u043A\u0430 \u0430\u0434\u0430\u043F\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u044B \u0434\u043B\u044F \u0438\u0433\u0440\u044B. <a target="_blank" rel="noopener noreferrer" href="https://github.com/mark222222220/night-five/blob/main/VEHICLES.md">\u0418\u0441\u0445\u043E\u0434\u043D\u0438\u043A\u0438 \u0438 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F</a></p>'),ne(),f("map").title="\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043A\u0430\u0440\u0442\u0443 \xB7 "+w("Digit7"),f("map").onclick=()=>u(!0,7),r.damage>0){let B=[r.leftLight<.7&&"\u041B\u0435\u0432\u0430\u044F \u0444\u0430\u0440\u0430 \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0430",r.rightLight<.7&&"\u041F\u0440\u0430\u0432\u0430\u044F \u0444\u0430\u0440\u0430 \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0430",r.wheels.some(z=>z.locked)&&"\u0417\u0430\u043A\u043B\u0438\u043D\u0438\u043B\u043E \u043A\u043E\u043B\u0435\u0441\u043E",Math.abs(r.pull)>.014&&"\u041D\u0430\u0440\u0443\u0448\u0435\u043D\u043E \u0440\u0443\u043B\u0435\u0432\u043E\u0435 \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435",!r.running&&"\u0414\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u044C \u0437\u0430\u0433\u043B\u043E\u0445"].filter(Boolean);B.length&&f("map").insertAdjacentHTML("afterend","<p>"+B.join(" \xB7 ")+"</p>")}f("repair").onclick=()=>{a("KeyM",!0),u(!1)},f("home").onclick=()=>{a("KeyP",!0),u(!1)},f("park").onclick=()=>{a("Digit0",!0),u(!1)},f("map").insertAdjacentHTML("afterend",e.arcade?"<p>\u0414\u043B\u044F \u0434\u0440\u0438\u0444\u0442\u0430 \u0440\u0430\u0437\u0433\u043E\u043D\u0438\u0441\u044C \u043D\u0430 \u043F\u0430\u0440\u043A\u043E\u0432\u043A\u0435, \u0434\u0435\u0440\u0436\u0438 \u0433\u0430\u0437 \u0438 \u043F\u043E\u0432\u0435\u0440\u043D\u0438. \u041A\u043E\u0440\u043E\u0442\u043A\u043E \u043D\u0430\u0436\u043C\u0438 "+w("Space")+", \u0447\u0442\u043E\u0431\u044B \u0443\u0432\u0435\u043B\u0438\u0447\u0438\u0442\u044C \u0443\u0433\u043E\u043B \u0437\u0430\u043D\u043E\u0441\u0430. \u041E\u0442\u043F\u0443\u0441\u0442\u0438 \u0440\u0443\u043B\u044C \u0434\u043B\u044F \u0432\u044B\u0445\u043E\u0434\u0430.</p>":"<p>\u0414\u043B\u044F \u0437\u0430\u043D\u043E\u0441\u0430 \u043D\u0430 \u043F\u0430\u0440\u043A\u043E\u0432\u043A\u0435 \u043D\u0430\u0431\u0435\u0440\u0438 45\u201350 \u043A\u043C/\u0447. \u0423\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u044F \u0433\u0430\u0437, \u043D\u0430\u0436\u043C\u0438 "+w("KeyA")+" \u0438 \u043D\u0430 \u043F\u043E\u043B\u0441\u0435\u043A\u0443\u043D\u0434\u044B \u0437\u0430\u0436\u043C\u0438 "+w("Space")+". \u041E\u0442\u043F\u0443\u0441\u0442\u0438 \u0440\u0443\u0447\u043D\u0438\u043A, \u0447\u0435\u0440\u0435\u0437 \u0441\u0435\u043A\u0443\u043D\u0434\u0443 \u043E\u0442\u043F\u0443\u0441\u0442\u0438 "+w("KeyA")+" \u0438 \u0441\u0431\u0440\u043E\u0441\u044C \u0433\u0430\u0437.</p>")}if(x===1&&(p.innerHTML=k()+j+F("brightness","\u042F\u0440\u043A\u043E\u0441\u0442\u044C \u043A\u0430\u043C\u0435\u0440\u044B",65,155,5,"%")+F("cabMotion","\u0414\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \u043A\u0430\u043C\u0435\u0440\u044B \u0432 \u0441\u0430\u043B\u043E\u043D\u0435",0,100,1,"%")+L("instruments","\u0421\u043F\u0438\u0434\u043E\u043C\u0435\u0442\u0440 \u0438 \u043E\u0447\u043A\u0438 \u0434\u0440\u0438\u0444\u0442\u0430")+L("mapVisible","\u041C\u0438\u043D\u0438-\u043A\u0430\u0440\u0442\u0430")+(n.exterior?"<h2>\u041A\u0430\u043C\u0435\u0440\u0430 \u0437\u0430 \u043C\u0430\u0448\u0438\u043D\u043E\u0439</h2>"+F("chaseDist","\u0420\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0435",4.7,9.5,.1," \u043C")+F("chaseLift","\u0412\u044B\u0441\u043E\u0442\u0430",1.45,3.8,.05," \u043C")+"<p>\u041F\u043E\u0442\u044F\u043D\u0438 \u043C\u044B\u0448\u044C\u044E, \u0447\u0442\u043E\u0431\u044B \u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043C\u0430\u0448\u0438\u043D\u0443. \u041A\u043E\u043B\u0435\u0441\u043E \u043C\u0435\u043D\u044F\u0435\u0442 \u0440\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0435. \u0423\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0439 "+w("Tab")+", \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043D\u0430\u0437\u0430\u0434.</p>":"")+"<h2>\u042D\u0444\u0444\u0435\u043A\u0442\u044B</h2>"+F("grain","\u0417\u0435\u0440\u043D\u043E \u043F\u043B\u0451\u043D\u043A\u0438",0,2.8,.05)+F("precip","\u041A\u0430\u043F\u043B\u0438 \u0438 \u0441\u043D\u0435\u0433 \u043D\u0430 \u0441\u0442\u0435\u043A\u043B\u0435",0,2.5,.05)+F("blur","\u0421\u043C\u0430\u0437 \u0432 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0438",0,1.5,.05)+"<h2>\u041F\u043E\u0441\u0430\u0434\u043A\u0430</h2>"+F("height","\u0412\u044B\u0441\u043E\u0442\u0430",-6,7,.5," \u0441\u043C")+F("seat","\u0412\u043F\u0435\u0440\u0451\u0434 / \u043D\u0430\u0437\u0430\u0434",-5,10,.5," \u0441\u043C")+F("back","\u0421\u043F\u0438\u043D\u043A\u0430",-6,12,.5,"\xB0")+"<h2>\u041E\u0431\u044A\u0435\u043A\u0442\u0438\u0432 \u0438 \u0432\u0437\u0433\u043B\u044F\u0434</h2>"+F("fov","\u041F\u043E\u043B\u0435 \u0437\u0440\u0435\u043D\u0438\u044F",50,88,1,"\xB0")+F("pitch","\u041D\u0430\u043A\u043B\u043E\u043D \u0433\u043E\u043B\u043E\u0432\u044B",-3,25,.5,"\xB0")+F("sens","\u0427\u0443\u0432\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C \u043C\u044B\u0448\u0438",.25,2.7,.05)+F("motion","\u041F\u043E\u043A\u0430\u0447\u0438\u0432\u0430\u043D\u0438\u0435",0,1.5,.05)+F("shake","\u0422\u0440\u044F\u0441\u043A\u0430 \u043F\u0440\u0438 \u0443\u0434\u0430\u0440\u0435",0,1.5,.05)+F("bank","\u041D\u0430\u043A\u043B\u043E\u043D \u0432 \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u0430\u0445",0,10,.5,"\xB0")+L("lead","\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u0443 \u0432\u044B\u0445\u043E\u0434\u0430 \u0438\u0437 \u0437\u0430\u043D\u043E\u0441\u0430")+"<h2>\u0417\u0435\u0440\u043A\u0430\u043B\u0430</h2>"+[["rear","\u0421\u0430\u043B\u043E\u043D\u043D\u043E\u0435"],["left","\u041B\u0435\u0432\u043E\u0435"],["right","\u041F\u0440\u0430\u0432\u043E\u0435"]].map(([J,B])=>F(J,B+" \u043F\u043E \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u0438",-25,25,1,"\xB0")+F(J+"Y",B+" \u043F\u043E \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u0438",-13,13,1,"\xB0")).join("")+E("defaultCam","\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u0438\u0441\u0445\u043E\u0434\u043D\u0443\u044E \u043F\u043E\u0441\u0430\u0434\u043A\u0443"),f("defaultCam").onclick=()=>{for(let J of p.querySelectorAll("[data-k]"))e[J.dataset.k]=t[J.dataset.k];o(),l(),C()}),x===2&&(p.innerHTML="<h2>\u041A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u0430</h2><p>\u041D\u0430\u0436\u043C\u0438 \u043D\u0430 \u043A\u043B\u0430\u0432\u0438\u0448\u0443 \u0432 \u0441\u043F\u0438\u0441\u043A\u0435 \u0438 \u0437\u0430\u0434\u0430\u0439 \u043D\u043E\u0432\u0443\u044E. Esc \u043E\u0442\u043C\u0435\u043D\u0438\u0442 \u0432\u044B\u0431\u043E\u0440. \u041F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u043A\u043B\u0430\u0432\u0438\u0448 \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u0435\u0442\u0441\u044F \u043F\u0440\u0438 \u0441\u043C\u0435\u043D\u0435 \u044F\u0437\u044B\u043A\u0430.</p>"+Object.entries(_).map(([J,B])=>T(B,'<button data-key="'+J+'">'+(D===J?"\u041D\u0430\u0436\u043C\u0438\u2026":w(J))+"</button>")).join("")+"<p>\u0412 \u0440\u0443\u0447\u043D\u043E\u043C \u0440\u0435\u0436\u0438\u043C\u0435 \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0439 \u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0438 \u043A\u043B\u0430\u0432\u0438\u0448\u0430\u043C\u0438 &lt; \u0438 &gt;. \u041C\u0435\u0436\u0434\u0443 \u043F\u0435\u0440\u0432\u043E\u0439 \u0438 \u0437\u0430\u0434\u043D\u0435\u0439 \u0435\u0441\u0442\u044C \u043D\u0435\u0439\u0442\u0440\u0430\u043B\u044C. \u0423\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0439 \u0441\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0435, \u0447\u0442\u043E\u0431\u044B \u0440\u0430\u0437\u044A\u0435\u0434\u0438\u043D\u0438\u0442\u044C \u0434\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u044C \u0438 \u043A\u043E\u0440\u043E\u0431\u043A\u0443.</p>"+E("resetKey","\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u043A\u043B\u0430\u0432\u0438\u0448\u0438"),f("resetKey").onclick=()=>{for(let J in s)delete s[J];D=null,o(),C()}),x===3){let J=["\u041E\u0441\u044C 1","\u041E\u0441\u044C 2","\u041E\u0441\u044C 3","\u041E\u0441\u044C 4","\u041E\u0441\u044C 5","\u041E\u0441\u044C 6","\u041E\u0441\u044C 7","\u041E\u0441\u044C 8"];p.innerHTML='<h2>\u041A\u043E\u043D\u0442\u0440\u043E\u043B\u043B\u0435\u0440</h2><p id="padinfo"></p>'+F("curve","\u0427\u0443\u0432\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C \u0440\u0443\u043B\u044F",.35,1.65,.05)+F("dead","\u041C\u0451\u0440\u0442\u0432\u0430\u044F \u0437\u043E\u043D\u0430",0,.4,.01)+F("haptic","\u0421\u0438\u043B\u0430 \u0432\u0438\u0431\u0440\u0430\u0446\u0438\u0438",0,1,.05)+L("trail","\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u0445\u043E\u0434 \u0440\u0443\u043B\u044F \u043F\u0440\u0438 \u043E\u0442\u043F\u0443\u0441\u043A\u0430\u043D\u0438\u0438 \u043A\u043B\u0430\u0432\u0438\u0448")+L("wheel","\u0418\u0433\u0440\u043E\u0432\u043E\u0439 \u0440\u0443\u043B\u044C \u0441 \u043F\u0435\u0434\u0430\u043B\u044F\u043C\u0438")+N("steerAxis","\u0420\u0443\u043B\u044C",J)+N("gasAxis","\u0413\u0430\u0437",J)+N("brakeAxis","\u0422\u043E\u0440\u043C\u043E\u0437",J)+N("clutchAxis","\u0421\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0435",["\u041D\u0435\u0442",...J],-1)+L("invert","\u0418\u043D\u0432\u0435\u0440\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0445\u043E\u0434 \u043F\u0435\u0434\u0430\u043B\u0435\u0439")+"<p>\u041D\u0430 \u0433\u0435\u0439\u043C\u043F\u0430\u0434\u0435 \u043B\u0435\u0432\u044B\u0439 \u0441\u0442\u0438\u043A \u0443\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u0442 \u0440\u0443\u043B\u0451\u043C, \u043F\u0440\u0430\u0432\u044B\u0439 \u2014 \u0432\u0437\u0433\u043B\u044F\u0434\u043E\u043C. \u041A\u0440\u0435\u0441\u0442\u043E\u0432\u0438\u043D\u0430 \u0432\u043D\u0438\u0437 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u043C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u0443. \u041F\u043E\u043A\u0430 \u043E\u043D\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u0430, LB \u0438 RB \u043C\u0435\u043D\u044F\u044E\u0442 \u043F\u0435\u0441\u043D\u0438, Y \u0443\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u0442 \u043F\u0430\u0443\u0437\u043E\u0439. RT \u0438 LT \u043E\u0442\u0432\u0435\u0447\u0430\u044E\u0442 \u0437\u0430 \u0433\u0430\u0437 \u0438 \u0442\u043E\u0440\u043C\u043E\u0437. A \u0437\u0430\u043F\u0443\u0441\u043A\u0430\u0435\u0442 \u0434\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u044C, X \u0432\u043A\u043B\u044E\u0447\u0430\u0435\u0442 \u0444\u0430\u0440\u044B, B \u2014 \u0449\u0451\u0442\u043A\u0438, \u043D\u0430\u0436\u0430\u0442\u0438\u0435 \u043F\u0440\u0430\u0432\u043E\u0433\u043E \u0441\u0442\u0438\u043A\u0430 \u2014 \u0440\u0443\u0447\u043D\u0438\u043A. \u0414\u043B\u044F \u0432\u0438\u0431\u0440\u0430\u0446\u0438\u0438 \u043D\u0443\u0436\u043D\u0430 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0430 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430 \u0438 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430. \u0421\u0438\u043B\u043E\u0432\u043E\u0435 \u0441\u043E\u043F\u0440\u043E\u0442\u0438\u0432\u043B\u0435\u043D\u0438\u0435 \u0440\u0443\u043B\u044F \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E.</p>",y()}if(x===4){p.innerHTML='<div class="title" style="margin-bottom:12px"><strong style="font-size:18px">\u041C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u0430</strong>'+E("toDeck","\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0432 \u0438\u0433\u0440\u0435 \xB7 "+w("KeyO"))+'</div><div class="title"><span id="song"></span><b>'+(n.playing?"\u0418\u0433\u0440\u0430\u0435\u0442":"\u041F\u0430\u0443\u0437\u0430")+"</b></div><p>\u041D\u0430\u0436\u043C\u0438 "+w("KeyO")+", \u0447\u0442\u043E\u0431\u044B \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u043C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u0443. \u041D\u0430\u0436\u043C\u0438 \u043D\u0430 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043F\u0435\u0441\u043D\u0438 \u0434\u043B\u044F \u0432\u044B\u0431\u043E\u0440\u0430 \u0438\u0437 \u0441\u043F\u0438\u0441\u043A\u0430. \u041A\u043B\u0430\u0432\u0438\u0448\u0438 "+w("BracketLeft")+" \u0438 "+w("BracketRight")+" \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u044E\u0442 \u0442\u0440\u0435\u043A\u0438, "+w("KeyK")+' \u0432\u043A\u043B\u044E\u0447\u0430\u0435\u0442 \u043F\u0430\u0443\u0437\u0443.</p><div class="pair">'+E("prev","\u041D\u0430\u0437\u0430\u0434")+E("pp",n.playing?"\u041F\u0430\u0443\u0437\u0430":"\u0418\u0433\u0440\u0430\u0442\u044C")+E("next","\u0414\u0430\u043B\u044C\u0448\u0435")+"</div><br>"+G("volume","\u0413\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u044C")+G("radioFx","\u042D\u0444\u0444\u0435\u043A\u0442 \u0440\u0430\u0434\u0438\u043E \xB7 FM")+'<p id="radioHelp">\u041F\u0440\u0438 0% \u0437\u0432\u0443\u043A \u0447\u0438\u0441\u0442\u044B\u0439. \u0427\u0435\u043C \u0432\u044B\u0448\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435, \u0442\u0435\u043C \u0441\u0438\u043B\u044C\u043D\u0435\u0435 \u0438\u0441\u043A\u0430\u0436\u0435\u043D\u0438\u044F \u0438 \u0448\u0443\u043C \u044D\u0444\u0438\u0440\u0430. \u041A\u043B\u0430\u0432\u0438\u0448\u0430 '+w("Digit2")+" \u0432\u043A\u043B\u044E\u0447\u0430\u0435\u0442 \u0438 \u043E\u0442\u043A\u043B\u044E\u0447\u0430\u0435\u0442 \u044D\u0444\u0444\u0435\u043A\u0442.</p>"+E("local","\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0430\u0443\u0434\u0438\u043E\u0444\u0430\u0439\u043B\u044B")+"<h2>\u0417\u0432\u0443\u043A \u0432 \u0441\u0430\u043B\u043E\u043D\u0435</h2>"+F("motorLevel","\u0414\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u044C",0,1.35,.05)+F("roadLevel","\u0414\u043E\u0440\u043E\u0433\u0430 \u0438 \u0432\u0435\u0442\u0435\u0440",0,1.35,.05)+F("fxLevel","\u041C\u0435\u0445\u0430\u043D\u0438\u0437\u043C\u044B \u0438 \u0443\u0434\u0430\u0440\u044B",0,1.35,.05)+"<p>\u041C\u0443\u0437\u044B\u043A\u0430 \u0441 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u0434\u043E \u0437\u0430\u043A\u0440\u044B\u0442\u0438\u044F \u0438\u0433\u0440\u044B. \u0417\u0432\u0443\u043A \u0432\u043E\u0437\u043E\u0431\u043D\u043E\u0432\u0438\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u0432\u044B\u0445\u043E\u0434\u0430 \u0438\u0437 \u043C\u0435\u043D\u044E.</p><p>"+n.audioError+"</p>",f("toDeck").onclick=()=>{u(!1),a("KeyO")},n.ym?(f("song").textContent="\u0412\u0445\u043E\u0434 AUX",f("song").nextElementSibling.textContent="\u042F\u043D\u0434\u0435\u043A\u0441",f("pp").parentElement.hidden=!0,f("pane").querySelector("[data-k=volume]").closest("label").hidden=!0,f("pane").querySelector("[data-k=radioFx]").closest("label").hidden=!0,f("radioHelp").hidden=!0,f("song").parentElement.nextElementSibling.textContent="\u0412 \u0434\u043E\u0440\u043E\u0433\u0435 \u043D\u0430\u0436\u043C\u0438 "+w("KeyO")+", \u0447\u0442\u043E\u0431\u044B \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u043F\u043B\u0435\u0435\u0440 \u042F\u043D\u0434\u0435\u043A\u0441\u0430. \u041E\u043D \u0432\u043E\u0441\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0438\u0442 \u043C\u0443\u0437\u044B\u043A\u0443 \u043D\u0430\u043F\u0440\u044F\u043C\u0443\u044E, \u0431\u0435\u0437 \u044D\u0444\u0444\u0435\u043A\u0442\u0430 FM.",f("local").insertAdjacentHTML("beforebegin",E("radioBack","\u0412\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043A \u043C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u0435")),f("radioBack").onclick=()=>m.disconnect()):f("song").textContent=n.track;for(let[J,B]of[["prev","BracketLeft"],["next","BracketRight"],["pp","KeyK"],["local","KeyL"]])f(J).onclick=()=>{a(B,!0),C()}}x===5&&V(),x===6&&(p.innerHTML=i.html(F)),d.scrollTop=Q}function y(q){f("padinfo")&&(f("padinfo").textContent=q?q.id+" \xB7 "+q.axes.map((Q,j)=>j+1+" = "+Q.toFixed(2)).join("\u3000"):"\u041D\u0430\u0436\u043C\u0438 \u043B\u044E\u0431\u0443\u044E \u043A\u043D\u043E\u043F\u043A\u0443 \u043D\u0430 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0451\u043D\u043D\u043E\u043C \u0433\u0435\u0439\u043C\u043F\u0430\u0434\u0435 \u0438\u043B\u0438 \u0440\u0443\u043B\u0435.")}g.onclick=q=>{q.target.dataset.tab&&(x=Number(q.target.dataset.tab),D=null,d.scrollTop=0,C())},p.onclick=q=>{let Q=q.target.closest("button");if(x===6&&Q&&i.click(Q)){C();return}if(Q?.dataset.part){let j=Q.dataset.part;e[j]=Number(Q.dataset.number),n.studio={fresh:"scent",texture:"wheel",gloves:"wheel",wrap:"wheel",seam:"wheel",inserts:"wood"}[j]||"cabin",o(),C();return}if(Q?.dataset.inspect){n.studio=Q.dataset.inspect,C();return}if(Q?.id==="stockInterior"){Object.assign(e,vo),n.studio="cabin",o(),C();return}if(q.target.dataset.sun){q.target.dataset.sun==="day"!==n.day&&a("Digit4",!0);return}if(q.target.dataset.view){q.target.dataset.view==="out"!==n.exterior&&(a("Digit3",!0),C());return}q.target.dataset.key&&(D=q.target.dataset.key,C())},p.oninput=q=>{let Q=q.target,j=Q.dataset.k;if(Q.id==="customPaint"){i.paint(Q.value),f("paintName").textContent=n.enamel.toUpperCase(),p.querySelectorAll("[data-color]").forEach(k=>k.setAttribute("aria-pressed",String(k.dataset.color===n.enamel)));return}if(j==="coating"&&i.cover(+Q.value),!!j){if(j==="radioFx"||j==="volume"){R.adjust(j,Number(Q.value)),Q.parentNode.querySelector("output").textContent=Math.round(100*e[j])+"%";return}if(e[j]=Q.type==="checkbox"?Q.checked:Number(Q.value),j==="arcade"){o(),C();return}Q.type==="range"&&(Q.parentNode.querySelector("output").textContent=Q.value+Q.dataset.unit),n.preview=j.match(/^(left|rear|right)/)?.[1],n.volume=e.volume,o(),l()}};function $(q){if(!D)return!1;if(q!=="Escape"){let Q=Object.keys(_).find(j=>(s[j]||j)===q);Q&&(s[Q]=s[D]||D),s[D]=q}return D=null,o(),C(),!0}f("play").onclick=()=>u(!1),f("settings").onclick=()=>u(!0),f("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{f("full").textContent="\u041D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E"}},document.onfullscreenchange=()=>f("full").textContent=document.fullscreenElement?"\u0412 \u043E\u043A\u043D\u043E":"\u0412\u043E \u0432\u0435\u0441\u044C \u044D\u043A\u0440\u0430\u043D";function W(){let q=Math.hypot(r.speed,r.lateral)*3.6,Q=q>8&&r.speed>1?Math.round(Math.abs(r.drift)*180/Math.PI):0,j=Q>=4?"\u3000<strong>\u0417\u0430\u043D\u043E\u0441 "+Q+"\xB0</strong>":"";f("read").innerHTML="<strong>"+Math.round(q)+" \u043A\u043C/\u0447</strong>\u3000"+(r.gear===0?"N":r.gear<0?"R":r.gear)+"\u3000"+(e.manual?"\u041C\u041A\u041F\u041F":"\u0410\u0432\u0442\u043E")+"\u3000"+v[r.wheels[0].surface]+j,f("tip").textContent=r.disabled?w("KeyM")+"  \u0440\u0435\u043C\u043E\u043D\u0442":(r.running?"":w("Enter")+"  \u0437\u0430\u0436\u0438\u0433\u0430\u043D\u0438\u0435\u3000"+w("KeyW")+"  \u043F\u043E\u0435\u0445\u0430\u0442\u044C\u3000")+w("KeyF")+"  \u0444\u0430\u0440\u044B\u3000"+w("KeyE")+"  \u0449\u0451\u0442\u043A\u0438\u3000"+w("Digit3")+"  \u043A\u0430\u043C\u0435\u0440\u0430\u3000"+w("Digit4")+(n.day?"  \u043D\u043E\u0447\u044C\u3000":"  \u0434\u0435\u043D\u044C\u3000")+w("Digit5")+"  \u0441\u0430\u043B\u043E\u043D\u3000"+w("KeyO")+"  \u043C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u0430\u3000"+w("Tab")+(n.exterior?"  \u043D\u0430\u0437\u0430\u0434\u3000":"  \u0437\u0435\u0440\u043A\u0430\u043B\u043E\u3000")+w("Digit0")+"  \u043F\u0430\u0440\u043A\u043E\u0432\u043A\u0430\u3000"+w("KeyH")+"  \u0441\u043A\u0440\u044B\u0442\u044C"}return{pad:y,capture:$,refresh:C,status:W,ym:m,deck:R,open(q=0){x=q,D=null,f("pause").hidden=!1,C(),d.scrollTop=n.studio==="scent"?d.scrollHeight:0},close(){i.enter(!1),f("pause").hidden=!0,f("pause").classList.remove("studio"),D=null},hud(q){f("hud").hidden=!q}}}async function ay(){let i=ee=>document.getElementById(ee),e=Math.PI/180,t=(ee,b,O)=>ee+(b-ee)*O,n=globalThis.__compact??matchMedia("(pointer:coarse)").matches,r={...vo,cabMotion:8,instruments:!0,mapVisible:!0,day:!0,brightness:100,seat:1.5,height:0,back:0,fov:66,pitch:9.5,sens:1,motion:.88,bank:5,grain:1.55,precip:1.65,chaseDist:6.1,chaseLift:2.15,exterior:n,blur:n?.1:.55,trail:!0,shake:.84,lead:!0,dead:.09,curve:1,quality:n?0:2,adaptive:!0,manual:!1,rear:0,rearY:0,left:0,leftY:0,right:0,rightY:0,motorLevel:1,fxLevel:.85,roadLevel:.92,volume:.48,radioFx:.67,wheel:!1,steerAxis:0,gasAxis:2,brakeAxis:3,clutchAxis:-1,invert:!0,haptic:.54,arcade:!0,sport:!0},s={};try{s=JSON.parse(localStorage.getItem("N5-03")||"{}")}catch{}let o=s.keys||{},a={...r,...s.opt};Ef(a),!s.v32&&a.grain===.6&&(a.grain=r.grain),!s.v33&&a.chaseDist===6.7&&a.chaseLift===2.55&&(a.chaseDist=r.chaseDist,a.chaseLift=r.chaseLift);function c(){try{localStorage.setItem("N5-03",JSON.stringify({opt:a,keys:o,v32:!0,v33:!0}))}catch{}}let l={day:a.day,brightness:a.brightness/100,exterior:a.exterior,time:0,clock:a.day?"12:17":"02:17",light:0,window:0,heat:0,defrost:!1,turn:0,blink:!1,wiper:0,wipe:0,wash:0,sweep:0,lamp:0,cold:!1,traffic:0,paused:!1,playing:!1,volume:a.volume,radioFx:a.radioFx,deck:!1,track:"",radioTouch:0,gas:0,hand:0,quality:a.quality};document.querySelector("#boot b").textContent=globalThis.__compact!=null?"\u041F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u043A\u0430 \u0433\u043E\u0440\u043E\u0434\u0430\u2026":l.clock;function u(){let ee=(l.day?737:137)+Math.floor(l.time/60);l.clock=String(Math.floor(ee/60)%24).padStart(2,"0")+":"+String(ee%60).padStart(2,"0")}let h=i("game").getContext("webgl2",{antialias:!n,powerPreference:"high-performance",alpha:!1});if(!h)throw i("fail").hidden=!1,Error("WebGL 2");let f=new Ha({canvas:i("game"),context:h,antialias:!0});f.autoClear=!1,f.shadowMap.enabled=!0,f.shadowMap.type=Dc;let p=Xf(f),g=Wf(f),v=Gf(),d=Ud(l,a),m=new Set,_=!1,M=!1,x=!1,D=null,S=null;function w(ee){if(ee.metaKey||ee.ctrlKey||ee.altKey)return;let b=bt(ee);["KeyO","KeyY","KeyK","Digit5","Digit6"].includes(R(b))&&!ee.repeat&&(S=R(b)),R(b)==="Digit4"&&!ee.repeat&&(_=!_),R(b)==="Enter"&&!ee.repeat&&(M=!0),R(b)==="Digit0"&&!ee.repeat&&(x=!0),["Digit3","Digit1"].includes(R(b))&&!ee.repeat&&(D=R(b)),m.add(b);try{d.unlock()}catch{}}function R(ee){return Object.keys(o).find(b=>o[b]===ee)||ee}function T(ee){m.delete(bt(ee))}function E(){m.clear(),_=M=x=!1,D=S=null}addEventListener("keydown",w,!0),addEventListener("keyup",T,!0),addEventListener("blur",E);let L=Id();L.catch(()=>{});let F=await Ad(),N=Dd(F.road.surface,F.town.nearby,(ee,b,O,se)=>{d.fx("impact",ee),qe=Math.max(qe,ee),Te=b,Ue=se});N.reset(0,105,0);let G=Pf(F.town.nearby),ne=Hf(F.scene,F.u),P=Rf(F,ne);ne.root.visible=!1;let V=new An,C=new Ot(64,1,.015,7),y=new Ot(64,1,.045,315),$={},W=[],q={};for(let[ee,b,O,se]of[["rear",640,180,20],["left",384,220,36],["right",384,220,36]]){let le=$[ee]=new Jt(b,O);q[ee]=le.texture,W.push({id:ee,cam:new Ot(se,b/O,.12,298),tex:le})}let Q=ed(V),j=await Pd(V,q),k=Nd(V,p),J=Yf(f,V);p.cover(V,C);let B,z,X=0,re=!0;await L,await ne.ready;let xe=qf(ee=>{let b=ee/Math.max(B,z);f.setDrawingBufferSize(B,z,b),l.renderWidth=f.domElement.width});function H(){B=innerWidth,z=innerHeight,l.quality=a.quality,l.brightness=a.brightness/100,xe.configure(Math.min(n?a.quality===0?896:1350:1/0,Math.max(B,z)*(devicePixelRatio||1)),a),C.aspect=y.aspect=B/z,re=!0}addEventListener("resize",H),H();let ae=!1,U=!1,ge=new Set,oe=!1,de=-1,ce=0,Me=0,ue=0,I=0,A=0,Y=0,K=!1,fe=0,he=null,Re=[],Se=!1,Ee=0,qe=0,Te=1,Ue="",Be=0,Xe=0,Fe=0,et=0,Je=Eh(l,N,a,c,H,()=>{st.reset(),G.reset(),v.reset(),qe=0,we(!0)},ne.prepare);await ne.prepare(Je.state.chosen);let st=bh(Je.reward),ie=Ch(l,N,F,a,Ae),Ie=vf(l,N,a,st,ne.wheels,f),ye=Mh(l,Ze,()=>d.unlock()),_e=Od({garageUI:Je,opt:a,preset:r,s:l,car:N,maps:o,save:c,action:Ze,world:F,resize:H,pause:Ae,sound:d}),ke={KeyW:"ArrowUp",KeyS:"ArrowDown",KeyA:"ArrowLeft",KeyD:"ArrowRight"},ze=ee=>ye.down(ee)||ge.has(o[ee]||ee)||!!ke[ee]&&ge.has(ke[ee])&&!Object.values(o).includes(ke[ee]);function nt(){N.disabled||!N.running&&!N.starting&&(a.manual||(N.gear=1),N.ignite(),l.light||(l.light=1))}function dt(ee){l.deck=ee,K=ee&&!l.exterior&&!l.ym&&Math.abs(N.speed)<1,K&&(Me=ue=fe=0),_e.deck.show()}function it(){dt(!1),Me=ue=fe=0,ge.delete(o.Tab||"Tab")}function we(ee){l.exterior=a.exterior=!!ee,it(),A=Y=I=0,G.reset(),re=!0,c()}function Ae(ee=!l.paused,b=0,O=null){l.paused=ee,ye.release(),U=!1,ge.clear(),Xe=0,fe=0,re=!0,l.preview=null,l.studio=O,l.atlas=!!ee&&b===7,ie.open(l.atlas),l.atlas?(dt(!1),_e.close()):l.paused?(dt(!1),_e.open(b)):(_e.close(),Ut.focus({preventScroll:!0})),d.update(0,N)}function Ze(ee,b=!1){if(b&&(ee==="ArrowUp"||ee==="ArrowDown")&&(ee=ee==="ArrowUp"?"Period":"Comma"),ee==="Escape"){l.deck?_e.deck.fold()||dt(!1):Ae();return}if(ee==="Digit7"){Ae(!l.atlas,7);return}if(l.paused&&!b)return;if(ee==="KeyY"){Ae(!0,4);return}if(ee==="Digit6"){Ae(!0,6);return}if(ee==="Digit5"){Ae(!0,5,b?"scent":"cabin");return}let O=["KeyK","BracketLeft","BracketRight","Minus","Equal","Digit2"];if(l.ym&&O.includes(ee)){dt(!0);return}switch(O.includes(ee)&&(l.radioKey=ee),ee){case"KeyW":case"KeyS":case"ArrowUp":case"ArrowDown":nt();return;case"KeyA":case"KeyD":case"Space":case"ShiftLeft":case"Tab":return;case"Enter":N.ignite();break;case"KeyF":l.light=l.light?0:1;break;case"KeyG":l.light=l.light===2?1:2;break;case"KeyQ":case"KeyR":case"KeyV":{let se=ee==="KeyQ"?-1:ee==="KeyR"?1:2;l.turn=se===l.turn?0:se,Se=!1,Ee=l.time;break}case"KeyE":de<0&&(de=0);break;case"KeyT":l.wash=1.5,de=Math.max(de,0),d.fx("washer");break;case"KeyC":l.wiper=(l.wiper+1)%4,l.wiper&&de<0&&(de=0);break;case"KeyB":l.heat=(l.heat+1)%4;break;case"KeyN":l.defrost=!l.defrost;break;case"KeyZ":case"KeyX":Be=ee==="KeyZ"?1:0,Xe=b?0:l.time+.001;break;case"KeyH":oe=!oe,_e.hud(oe);return;case"Digit4":l.day=a.day=!l.day,u(),re=!0,c(),l.paused&&_e.refresh();return;case"Digit3":we(!l.exterior);return;case"Digit1":we(!1);return;case"KeyO":dt(!l.deck);break;case"Digit2":_e.deck.flip();break;case"KeyI":it();return;case"KeyK":d.toggle(),l.radioTouch=.6;break;case"BracketLeft":case"BracketRight":d.next(ee==="BracketLeft"?-1:1),l.radioTouch=.6;break;case"Minus":case"Equal":_e.deck.adjust("volume",a.volume+(ee==="Minus"?-.05:.05));break;case"KeyL":i("songs").click();return;case"Period":case"Comma":a.manual=!0,N.shift(ee==="Period"?1:-1),c();break;case"KeyU":a.manual=!a.manual,c();break;case"KeyJ":d.fx("horn");return;case"KeyM":At(!1);break;case"KeyP":At(!0);break;case"Digit0":At("parking");break;default:return}O.includes(ee)&&_e.deck.notice(ee),d.fx("click")}function At(ee){if(st.reset(),ee==="parking")N.reset(8,50,Math.PI/2),l.light=1,l.turn=0,N.ignite();else if(ee)N.reset(0,105,0),l.light=0,l.turn=0;else{let b=null,O=1/0;for(let se of F.road.paths)for(let le of se.a){let te=(le.x-N.x)**2+(le.z-N.z)**2;te<O&&!F.town.nearby(le.x,le.z).some(Ce=>(le.x-Ce.x)**2+(le.z-Ce.z)**2<(Ce.r+2.45)**2)&&(b=le,O=te)}if(b){let se=b.yaw;Math.cos(se-N.yaw)<0&&(se+=Math.PI),N.reset(b.x,b.z,se)}else N.reset(0,105,0);N.ignite()}qe=I=A=Y=0,v.reset(),G.reset(),it(),re=!0}function bt(ee){if(/^Numpad[01234567]$/.test(ee.code))return"Digit"+ee.code.at(-1);if(ee.code&&ee.code!=="Unidentified")return ee.code==="NumpadEnter"?"Enter":ee.code;let b=(ee.key||"").toLowerCase(),O="\u0439\u0446\u0443\u043A\u0435\u043D\u0433\u0448\u0449\u0437\u0444\u044B\u0432\u0430\u043F\u0440\u043E\u043B\u0434\u044F\u0447\u0441\u043C\u0438\u0442\u044C".indexOf(b);return O>=0&&b?"Key"+"QWERTYUIOPASDFGHJKLZXCVBNM"[O]:/^[a-z]$/.test(b)?"Key"+b.toUpperCase():["\u0445","\u044A","[","]","-","=","+"].includes(b)?{\u0445:"BracketLeft",\u044A:"BracketRight","[":"BracketLeft","]":"BracketRight","-":"Minus","=":"Equal","+":"Equal"}[b]:/^[01234567]$/.test(b)?"Digit"+b:b===" "?"Space":ee.key||""}addEventListener("keydown",ee=>{if(ee.metaKey||ee.altKey||ee.ctrlKey)return;let b=bt(ee);if(_e.capture(b)){ee.preventDefault();return}if(U&&["KeyW","KeyS","ArrowUp","ArrowDown","Enter","Digit0","KeyP","KeyM"].includes(R(b))&&Ae(!1),l.paused&&b!=="Escape"){!ee.repeat&&ee.target.id!=="musicUrl"&&(R(b)==="Digit7"?(ee.preventDefault(),Ae(!l.atlas,7)):R(b)==="Digit4"&&!l.atlas?(ee.preventDefault(),Ze("Digit4",!0)):R(b)==="Digit6"?(ee.preventDefault(),l.garage?Ae(!1):Ae(!0,6)):R(b)==="Digit5"?(ee.preventDefault(),l.studio?Ae(!1):Ae(!0,5)):R(b)==="KeyY"?(ee.preventDefault(),Ae(!1)):R(b)==="KeyO"&&i("toDeck")&&(ee.preventDefault(),Ae(!1),Ze("KeyO")));return}ee.preventDefault();let O=ge.has(b);ge.add(b),(!O||["Minus","Equal"].includes(R(b)))&&Ze(R(b));try{d.unlock()}catch{}},!0),addEventListener("keyup",ee=>{let b=bt(ee);ge.delete(b),["KeyX","KeyZ"].includes(R(b))&&Xe&&(l.time-Xe>.25&&(Be=l.window),Xe=0)},!0),i("songs").onchange=ee=>{ee.target.files.length&&(l.ym&&_e.ym.disconnect(),d.load(ee.target.files),l.radioKey="KeyL",l.radioTouch=.6,_e.deck.library(),l.paused?_e.refresh():_e.deck.show()),ee.target.value=""};let Et=null,Nt=new ao;function en(ee){return l.exterior?null:(Nt.setFromCamera(new De(ee.clientX/B*2-1,1-ee.clientY/z*2),C),j.pick(Nt))}let Ut=i("game");if(Ut.tabIndex=0,Ut.focus({preventScroll:!0}),removeEventListener("keydown",w,!0),removeEventListener("keyup",T,!0),removeEventListener("blur",E),!document.hidden){_&&Ze("Digit4"),D&&Ze(D),x?Ze("Digit0"):M&&Ze("Enter");for(let ee of m)["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowLeft","ArrowDown","ArrowRight","Space","ShiftLeft"].includes(R(ee))&&(ge.add(ee),Ze(R(ee)));S&&Ze(S)}m.clear(),Ut.oncontextmenu=ee=>ee.preventDefault();let un;Ut.addEventListener("wheel",ee=>{if(l.paused||ee.ctrlKey||ee.metaKey)return;if(!l.exterior){!l.ym&&["Equal","Minus","BracketLeft","BracketRight","KeyK","KeyO","KeyL"].includes(en(ee))&&_e.deck.wheel(ee);return}ee.preventDefault();let b=ee.deltaY*(ee.deltaMode===1?12:1);a.chaseDist=Math.round(100*Mt(a.chaseDist+b*.007,4.7,9.5))/100,clearTimeout(un),un=setTimeout(c,330)},{passive:!1}),Ut.onpointerleave=()=>_e.deck.hint(),Ut.onpointerdown=ee=>{if(_e.deck.hint(),!l.paused){if(Ut.focus({preventScroll:!0}),d.unlock(),ee.button===2){it();return}Et={x:ee.clientX,y:ee.clientY,dist:0},Ut.setPointerCapture(ee.pointerId)}},Ut.onpointermove=ee=>{if(l.paused)return;if(!Et){let se=en(ee);Ut.style.cursor=se?"pointer":"grab",_e.deck.hint(ee,se);return}let b=ee.clientX-Et.x,O=ee.clientY-Et.y;Et.x=ee.clientX,Et.y=ee.clientY,Et.dist+=Math.abs(b)+Math.abs(O),!(Et.dist<3)&&(Ut.style.cursor="grabbing",K&&(Me=.14*I,ue=.35*I,K=!1),Me+=b*.0041*a.sens,ue=Mt(ue+O*.0035*a.sens,-1.48,1.24),fe=ee.clientX<5?-1:ee.clientX>B-5?1:0)},Ut.onpointerup=ee=>{if(!l.paused&&Et?.dist<4){let b=en(ee);b&&Ze(b,!0)}Et=null,fe=0,Ut.style.cursor="grab"},Ut.onpointercancel=()=>{Et=null,fe=0},addEventListener("blur",()=>{ge.clear(),Et=null,fe=0;function ee(){(N.running||N.starting)&&!l.paused&&(Ae(!0),U=!0)}l.ym&&l.deck?setTimeout(()=>{document.hasFocus()||ee()},0):ee()}),addEventListener("visibilitychange",()=>{document.hidden&&!l.paused&&(Ae(!0),U=!0),Fe=0});function Mn(){try{he=Array.from(navigator.getGamepads?.()||[]).find(Boolean)}catch{return}if(!he)return;let ee=he.buttons,b={0:"Enter",1:"KeyE",2:"KeyF",3:"KeyK",4:"Comma",5:"Period",8:"KeyM",9:"Escape",10:"KeyI",12:"KeyG",13:"KeyO",14:"KeyQ",15:"KeyR"};l.deck&&!l.ym&&(b[4]="BracketLeft",b[5]="BracketRight");for(let O in b){let se=ee[O]?.pressed;se&&!Re[O]&&(d.unlock(),Ze(b[O])),Re[O]=se}if(X%5===0&&a.haptic&&!l.paused){let O=he.vibrationActuator,se=Mt(.4*N.rumble+qe+Math.abs(N.feedback||0)*.6),le=Mt(.55*N.slip+.08*N.rumble);if(O?.playEffect&&se+le>.04)try{O.playEffect("dual-rumble",{duration:95,strongMagnitude:se*a.haptic,weakMagnitude:le*a.haptic}).catch(()=>{})}catch{}}}function It(){let ee=he?.buttons,b=he?.axes,O=!!he&&a.wheel,se=Ke=>Math.sign(Ke)*Mt((Math.abs(Ke)-a.dead)/(1-a.dead)),le=Ke=>Ke<0||b?.[Ke]===void 0?0:Mt((1+(a.invert?-1:1)*b[Ke])*.5),te=se(b?.[O?a.steerAxis:0]||0),Ce=Number(ze("KeyD"))-Number(ze("KeyA")),Le=ze("KeyD")||ze("KeyA"),Oe=Mt((Le?Ce:te)*a.curve,-1,1),Ve=ee?.[7]?.value>.05||ee?.[6]?.value>.05||O&&le(a.gasAxis)>.55;return Ve&&!ae&&nt(),ae=Ve,{steer:Oe,keys:!O&&(Le||Math.abs(te)<.001),gas:ze("KeyW")?1:O?le(a.gasAxis):ee?.[7]?.value||0,brake:ze("KeyS")?1:O?le(a.brakeAxis):ee?.[6]?.value||0,hand:ze("Space")?1:ee?.[11]?.value||0,clutch:ze("ShiftLeft")?1:O?le(a.clutchAxis):0,manual:a.manual,wheel:O,arcade:a.arcade,sport:a.sport,trail:a.trail}}function sn(ee,b){F.town.tick(ee),N.step(ee,b),F.pack.tick(N,ee),st.tick(N,ee),Sh(N,l,a,ee),F.pack.convoy(N,F.town.traffic,F.road.surface),(Math.abs(N.x)>306||Math.abs(N.z+60)>306)&&At(!1),l.gas=N.throttle,l.hand=N.hand,l.repairKey=(o.KeyM||"KeyM").replace(/^Key|^Digit/,""),l.time+=ee,qe*=Math.exp(-ee*5);let O=Ce=>1-Math.exp(-ee*Ce);l.turn&&l.turn!==2&&(l.turn*N.steer>.035&&(Se=!0),Se&&N.steer*l.turn<.012&&(l.turn=0)),l.blink=!!l.turn&&(l.time-Ee)%.84<.42,l.window+=Mt(Be-l.window,-ee*.54,ee*.54),l.wash=Math.max(0,l.wash-ee),de<0?(ce-=ee,(l.wash>0||l.wiper&&ce<=0)&&(de=0)):(de+=ee*(l.wiper===3?1.52:1.01),de>=1&&(de=-1,ce=l.wiper===1?3.3:.076)),l.wipe=l.sweep=de<0?0:Math.sin(Math.PI*de)**2,l.radioTouch=Math.max(0,l.radioTouch-ee),K&&(Math.abs(N.speed)>1.4||b.gas>.1)&&(K=!1),I+=((K?1:0)-I)*O(8);let se=ze("Tab")?1:0;Y+=((se-A)*21*21-42*Y)*ee,A+=Y*ee,Math.abs(se-A)<1e-4&&(A=se,Y=0),v.tick(ee,N,l),l.exterior&&G.tick(ee,N);let le=he&&!a.wheel&&he.axes[2]||0,te=he&&!a.wheel&&he.axes[3]||0;Me+=ee*a.sens*(fe*2.25+(Math.abs(le)>.18?le*2.74:0)),Math.abs(te)>.18&&(ue=Mt(ue+ee*te*2.2,-1.48,1.24)),u()}function gn(ee){let b=a.cabMotion*.01,O=Math.sin(N.yaw),se=Math.cos(N.yaw),le=qe*a.shake*b,te=a.motion*b,Ce=l.time,Le=v.pose,Oe=1-I,Ve=a.lead?Le.look*b:0,Ke=Le.bank*e*a.bank*b*Oe*(1-.91*A),Pe=Me+Ve,He=a.pitch*e+ue+te*Le.nod+Ke*Math.sin(Pe)*.66+le*.047*Math.sin(Ce*77),Qe=Le.side*te+Te*le*.036*Math.sin(Ce*53),ot=a.height*.01+te*(Le.lift+Le.breath)+le*.039*Math.sin(Ce*78),tt=(a.seat+a.back*.49)*.01+Le.surge*te;Qe+=.295*Un.smoothstep(-Math.cos(Pe),.15,.98),Qe=t(Qe,.255,I),ot=t(ot,0,I),tt=t(tt,0,I);let _t=t(He,.49,I);Pe=t(Pe,.14,I);let mt=Le.focus*Math.min(1,te*1.15);if(C.fov=y.fov=t(Math.max(a.fov+mt,2*Math.atan(.79/C.aspect)/e),Math.max(30,2*Math.atan(.28/C.aspect)/e),I),A>0){let ve=Math.atan2(.248192-Qe,.48384+tt),Ne=Math.atan2(ot-.12096,Math.hypot(.248192-Qe,.48384+tt)),be=ve-Pe;Pe+=Math.atan2(Math.sin(be),Math.cos(be))*A,_t=t(_t,Ne+.056,A),C.fov=y.fov=t(C.fov,Math.max(24,2*Math.atan(.264/C.aspect)/e),A)}if(C.fov=y.fov=Math.min(114,C.fov),l.paused&&l.preview){let ve={left:[-.52,.16],right:[1.24,.11],rear:[.69,-.214]}[l.preview];ve&&([Pe,_t]=ve,C.fov=y.fov=43,Qe=ot=tt=0)}if(l.studio&&l.paused){let ve=i("pause").getBoundingClientRect(),Ne=ve.width>B*.92,be=Ne?0:ve.width,Ye=Ne?ve.height:0,je={cabin:[.01,.021,.081,.254,.39,61,.724],wheel:[0,-.076,.046,0,.399,48,.522],scent:[.059,.022,.005,.381,.066,16,.146],wood:[.242,-.024,.016,.208,.47,41,.397]}[l.studio],$e,ht;[Qe,ot,tt,Pe,_t,$e,ht]=je,C.fov=y.fov=Math.min(125,2*Math.atan(Math.max(Math.tan(.5*$e*e)*z/(z-Ye),ht*z/(B-be)))/e);for(let gt of[C,y])gt.setViewOffset(B,z,be*.5,Ye*.5,B,z)}else(C.view?.enabled||y.view?.enabled)&&(C.clearViewOffset(),y.clearViewOffset());C.updateProjectionMatrix(),y.updateProjectionMatrix(),C.position.set(Qe,ot,tt),C.rotation.set(-_t,-Pe,l.studio?0:(l.preview?0:Ke*Math.cos(Pe))+le*.035*Math.sin(Ce*67),"YXZ");let Ge=l.garage||l.exterior&&!(l.paused&&(l.preview||l.studio));l.garage&&Th(y,N,l.angle,i("pause").getBoundingClientRect(),B,z,l.carView);let Dt=l.garage||Ge&&G.update(y,N,a,Le,ee,Me,ue,ze("Tab"),qe*a.shake,Ce),ft=(ve,Ne,be,Ye)=>ve.position.set(N.x+se*Ne-O*Ye,be,N.z+O*Ne+se*Ye);Ge||(ft(y,Qe-.335,1.254+ot+N.heave*b,tt+.1),y.rotation.set(-_t,-Pe-N.yaw,C.rotation.z+Math.max(-.012,Math.min(.012,N.roll*.21))*te*Math.cos(Pe),"YXZ")),F.update(ee,N,l),F.pack.upload(f,N),F.shadows(f,N,l,X),ne.update(ee,N,l,Ge,a),P(f,N,l,Ge),k(ee,l,N,a.precip),J(l),Q(N,l),j.update(ee,N,l,a),d.update(ee,N);let pe=a.quality===0?6:3;if(!Ge)for(let ve=0;ve<3;ve++){let{id:Ne,tex:be,cam:Ye}=W[ve];!re&&X%pe!==ve&&!(ve===0&&A>.24)||(ft(Ye,[0,-.88,.88][ve],ve?1.13:1.35,ve?-.5:1.97),Ye.rotation.set(-.114+a[Ne+"Y"]*e,-N.yaw+Math.PI+[0,-.255,.255][ve]-a[Ne]*e,0,"YXZ"),F.draw(Ye,!0,l.quality),f.setRenderTarget(be),f.clear(),f.render(F.scene,Ye))}let me=re||Dt;re=!1,F.reflect(f,y,N,l,X),F.draw(y,!1,l.quality),p(F.scene,y,l,ee,me?0:a.blur*(Ge?1:.36),Ge),Ge||(f.clearDepth(),f.render(V,C)),g(l,a.grain),ie.update(Ge,A>.1),Ie(y,Ge,A>.1||l.paused,Je.state.coins),ye.update(),_e.deck.update(),oe&&_e.status(),i("boot").hidden||(i("boot").hidden=!0)}function Gt(ee){let b=requestAnimationFrame(Gt);try{zt(ee)}catch(O){cancelAnimationFrame(b),Bd(O)}}function zt(ee){let b=Fe?Mt((ee-Fe)/1e3,0,.22):.016;if(Fe=ee,X++,Mn(),l.paused){re&&gn(0),X%18===0&&_e.pad(he);return}X>=10&&xe.count(b),et+=b;let O=It();for(;et+1e-11>=1/120;)sn(1/120,O),et-=1/120;gn(b)}requestAnimationFrame(Gt)}function Bd(i){let e=document.getElementById("boot"),t=document.getElementById("fail");e.hidden=!0,t.hidden=!1,t.textContent="\u041D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u0438\u0433\u0440\u0443. "+i.message+" ";let n=document.createElement("button");n.textContent="\u0417\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u0437\u0430\u043D\u043E\u0432\u043E",n.onclick=()=>location.reload(),t.appendChild(n),console.error(i)}ay().catch(Bd);

/*
Copyright @ 2004 by MAGENTA Ltd. All Rights Reserved.

Permission is hereby granted, free of charge, to any person obtaining a copy of the fonts accompanying this license ("Fonts") and associated documentation files (the "Font Software"), to reproduce and distribute the Font Software, including without limitation the rights to use, copy, merge, publish, distribute, and/or sell copies of the Font Software, and to permit persons to whom the Font Software is furnished to do so, subject to the following conditions:

The above copyright and this permission notice shall be included in all copies of one or more of the Font Software typefaces.

The Font Software may be modified, altered, or added to, and in particular the designs of glyphs or characters in the Fonts may be modified and additional glyphs or characters may be added to the Fonts, only if the fonts are renamed to names not containing the word "MgOpen", or if the modifications are accepted for inclusion in the Font Software itself by the each appointed Administrator.

This License becomes null and void to the extent applicable to Fonts or Font Software that has been modified and is distributed under the "MgOpen" name.

The Font Software may be sold as part of a larger software package but no copy of one or more of the Font Software typefaces may be sold by itself.

THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL MAGENTA OR PERSONS OR BODIES IN CHARGE OF ADMINISTRATION AND MAINTENANCE OF THE FONT SOFTWARE BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM OTHER DEALINGS IN THE FONT SOFTWARE.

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
