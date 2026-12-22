/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var tf=0,Tc=1,nf=2;var Uh=1,Vl=2,ii=3,Ti=0,sn=1,Wt=2,wi=0,fr=1,gr=2,Ac=3,Ec=4,Hl=5,si=100,rf=101,sf=102,af=103,of=104,Gl=200,ba=201,lf=202,cf=203,Co=204,Jr=205,hf=206,uf=207,ff=208,df=209,pf=210,mf=211,gf=212,vf=213,xf=214,Ro=0,Io=1,Po=2,vr=3,Do=4,Lo=5,Uo=6,No=7,Wl=0,yf=1,_f=2,Si=0,Mf=1,bf=2,wf=3,Sf=4,Tf=5,Af=6,Ef=7;var Nh=300,xr=301,yr=302,jr=303,zo=304,wa=306,$t=1e3,Vi=1001,Fo=1002,xn=1003,Cf=1004;var As=1005;var Kt=1006,Ka=1007;var Ln=1008;var ci=1009,zh=1010,Fh=1011,Qr=1012,ql=1013,hi=1014,qn=1015,hs=1016,Xl=1017,Yl=1018,_r=1020,Oh=35902,kh=1021,Bh=1022,Mn=1023,Vh=1024,Hh=1025,dr=1026,Mr=1027,Kl=1028,Zl=1029,Sa=1030,$l=1031;var Jl=1033,js=33776,Qs=33777,ea=33778,ta=33779,Oo=35840,ko=35841,Bo=35842,Vo=35843,Ho=36196,Go=37492,Wo=37496,qo=37808,Xo=37809,Yo=37810,Ko=37811,Zo=37812,$o=37813,Jo=37814,jo=37815,Qo=37816,el=37817,tl=37818,nl=37819,il=37820,rl=37821,na=36492,sl=36494,al=36495,Gh=36283,ol=36284,ll=36285,cl=36286;var ia=2300,hl=2301,Za=2302,Cc=2400,Rc=2401,Ic=2402;var Rf=3200,If=3201;var jl=0,Pf=1,Wn="",on="srgb",Rr="srgb-linear",Ta="linear",zt="srgb";var $i=7680;var Pc=519,Df=512,Lf=513,Uf=514,Aa=515,Nf=516,zf=517,Ff=518,Of=519,ul=35044,Sn=35048;var Dc="300 es",ai=2e3,ra=2001,Ai=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Lc=1234567,Kr=Math.PI/180,es=180/Math.PI;function oi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[t&63|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function ln(i,e,t){return Math.max(e,Math.min(t,i))}function Ql(i,e){return(i%e+e)%e}function kf(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Bf(i,e,t){return i!==e?(t-i)/(e-i):0}function Zr(i,e,t){return(1-t)*i+t*e}function Vf(i,e,t,n){return Zr(i,e,1-Math.exp(-t*n))}function Hf(i,e=1){return e-Math.abs(Ql(i,e*2)-e)}function Gf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Wf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function qf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Xf(i,e){return i+Math.random()*(e-i)}function Yf(i){return i*(.5-Math.random())}function Kf(i){i!==void 0&&(Lc=i);let e=Lc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Zf(i){return i*Kr}function $f(i){return i*es}function Jf(i){return(i&i-1)===0&&i!==0}function jf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Qf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ed(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),h=s((e+n)/2),u=a((e+n)/2),c=s((e-n)/2),f=a((e-n)/2),m=s((n-e)/2),g=a((n-e)/2);switch(r){case"XYX":i.set(o*u,l*c,l*f,o*h);break;case"YZY":i.set(l*f,o*u,l*c,o*h);break;case"ZXZ":i.set(l*c,l*f,o*u,o*h);break;case"XZX":i.set(o*u,l*g,l*m,o*h);break;case"YXY":i.set(l*m,o*u,l*g,o*h);break;case"ZYZ":i.set(l*g,l*m,o*u,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Dn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ut(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var us={DEG2RAD:Kr,RAD2DEG:es,generateUUID:oi,clamp:ln,euclideanModulo:Ql,mapLinear:kf,inverseLerp:Bf,lerp:Zr,damp:Vf,pingpong:Hf,smoothstep:Gf,smootherstep:Wf,randInt:qf,randFloat:Xf,randFloatSpread:Yf,seededRandom:Kf,degToRad:Zf,radToDeg:$f,isPowerOfTwo:Jf,ceilPowerOfTwo:jf,floorPowerOfTwo:Qf,setQuaternionFromProperEuler:ed,normalize:Ut,denormalize:Dn},et=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ln(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vt=class i{constructor(e,t,n,r,s,a,o,l,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,h)}set(e,t,n,r,s,a,o,l,h){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],u=n[4],c=n[7],f=n[2],m=n[5],g=n[8],v=r[0],p=r[3],d=r[6],y=r[1],M=r[4],_=r[7],O=r[2],S=r[5],E=r[8];return s[0]=a*v+o*y+l*O,s[3]=a*p+o*M+l*S,s[6]=a*d+o*_+l*E,s[1]=h*v+u*y+c*O,s[4]=h*p+u*M+c*S,s[7]=h*d+u*_+c*E,s[2]=f*v+m*y+g*O,s[5]=f*p+m*M+g*S,s[8]=f*d+m*_+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],u=e[8];return t*a*u-t*o*h-n*s*u+n*o*l+r*s*h-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],u=e[8],c=u*a-o*h,f=o*l-u*s,m=h*s-a*l,g=t*c+n*f+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=c*v,e[1]=(r*h-u*n)*v,e[2]=(o*n-r*a)*v,e[3]=f*v,e[4]=(u*t-r*l)*v,e[5]=(r*s-o*t)*v,e[6]=m*v,e[7]=(n*l-h*t)*v,e[8]=(a*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),h=Math.sin(s);return this.set(n*l,n*h,-n*(l*a+h*o)+a+e,-r*h,r*l,-r*(-h*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply($a.makeScale(e,t)),this}rotate(e){return this.premultiply($a.makeRotation(-e)),this}translate(e,t){return this.premultiply($a.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},$a=new vt;function Wh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ts(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function td(){let i=ts("canvas");return i.style.display="block",i}var Uc={};function Xr(i){i in Uc||(Uc[i]=!0,console.warn(i))}function nd(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function id(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function rd(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Pt={enabled:!0,workingColorSpace:Rr,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===zt&&(i.r=li(i.r),i.g=li(i.g),i.b=li(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===zt&&(i.r=pr(i.r),i.g=pr(i.g),i.b=pr(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Wn?Ta:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function pr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Nc=[.64,.33,.3,.6,.15,.06],zc=[.2126,.7152,.0722],Fc=[.3127,.329],Oc=new vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kc=new vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Pt.define({[Rr]:{primaries:Nc,whitePoint:Fc,transfer:Ta,toXYZ:Oc,fromXYZ:kc,luminanceCoefficients:zc,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:Nc,whitePoint:Fc,transfer:zt,toXYZ:Oc,fromXYZ:kc,luminanceCoefficients:zc,outputColorSpaceConfig:{drawingBufferColorSpace:on}}});var Ji,fl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ji===void 0&&(Ji=ts("canvas")),Ji.width=e.width,Ji.height=e.height;let n=Ji.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ji}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ts("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=li(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(li(t[n]/255)*255):t[n]=li(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},sd=0,sa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=oi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Ja(r[a].image)):s.push(Ja(r[a]))}else s=Ja(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Ja(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ad=0,Jt=class i extends Ai{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Vi,r=Vi,s=Kt,a=Ln,o=Mn,l=ci,h=i.DEFAULT_ANISOTROPY,u=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=oi(),this.name="",this.source=new sa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Nh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $t:e.x=e.x-Math.floor(e.x);break;case Vi:e.x=e.x<0?0:1;break;case Fo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $t:e.y=e.y-Math.floor(e.y);break;case Vi:e.y=e.y<0?0:1;break;case Fo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jt.DEFAULT_IMAGE=null;Jt.DEFAULT_MAPPING=Nh;Jt.DEFAULT_ANISOTROPY=1;var yt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,h=l[0],u=l[4],c=l[8],f=l[1],m=l[5],g=l[9],v=l[2],p=l[6],d=l[10];if(Math.abs(u-f)<.01&&Math.abs(c-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(c+v)<.1&&Math.abs(g+p)<.1&&Math.abs(h+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(h+1)/2,_=(m+1)/2,O=(d+1)/2,S=(u+f)/4,E=(c+v)/4,k=(g+p)/4;return M>_&&M>O?M<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(M),r=S/n,s=E/n):_>O?_<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),n=S/r,s=k/r):O<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(O),n=E/s,r=k/s),this.set(n,r,s,t),this}let y=Math.sqrt((p-g)*(p-g)+(c-v)*(c-v)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(c-v)/y,this.z=(f-u)/y,this.w=Math.acos((h+m+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dl=class extends Ai{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Jt(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new sa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},jt=class extends dl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},aa=class extends Jt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=xn,this.minFilter=xn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var pl=class extends Jt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=xn,this.minFilter=xn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Un=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],h=n[r+1],u=n[r+2],c=n[r+3],f=s[a+0],m=s[a+1],g=s[a+2],v=s[a+3];if(o===0){e[t+0]=l,e[t+1]=h,e[t+2]=u,e[t+3]=c;return}if(o===1){e[t+0]=f,e[t+1]=m,e[t+2]=g,e[t+3]=v;return}if(c!==v||l!==f||h!==m||u!==g){let p=1-o,d=l*f+h*m+u*g+c*v,y=d>=0?1:-1,M=1-d*d;if(M>Number.EPSILON){let O=Math.sqrt(M),S=Math.atan2(O,d*y);p=Math.sin(p*S)/O,o=Math.sin(o*S)/O}let _=o*y;if(l=l*p+f*_,h=h*p+m*_,u=u*p+g*_,c=c*p+v*_,p===1-o){let O=1/Math.sqrt(l*l+h*h+u*u+c*c);l*=O,h*=O,u*=O,c*=O}}e[t]=l,e[t+1]=h,e[t+2]=u,e[t+3]=c}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],h=n[r+2],u=n[r+3],c=s[a],f=s[a+1],m=s[a+2],g=s[a+3];return e[t]=o*g+u*c+l*m-h*f,e[t+1]=l*g+u*f+h*c-o*m,e[t+2]=h*g+u*m+o*f-l*c,e[t+3]=u*g-o*c-l*f-h*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,h=o(n/2),u=o(r/2),c=o(s/2),f=l(n/2),m=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=f*u*c+h*m*g,this._y=h*m*c-f*u*g,this._z=h*u*g+f*m*c,this._w=h*u*c-f*m*g;break;case"YXZ":this._x=f*u*c+h*m*g,this._y=h*m*c-f*u*g,this._z=h*u*g-f*m*c,this._w=h*u*c+f*m*g;break;case"ZXY":this._x=f*u*c-h*m*g,this._y=h*m*c+f*u*g,this._z=h*u*g+f*m*c,this._w=h*u*c-f*m*g;break;case"ZYX":this._x=f*u*c-h*m*g,this._y=h*m*c+f*u*g,this._z=h*u*g-f*m*c,this._w=h*u*c+f*m*g;break;case"YZX":this._x=f*u*c+h*m*g,this._y=h*m*c+f*u*g,this._z=h*u*g-f*m*c,this._w=h*u*c-f*m*g;break;case"XZY":this._x=f*u*c-h*m*g,this._y=h*m*c-f*u*g,this._z=h*u*g+f*m*c,this._w=h*u*c+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],h=t[2],u=t[6],c=t[10],f=n+o+c;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-l)*m,this._y=(s-h)*m,this._z=(a-r)*m}else if(n>o&&n>c){let m=2*Math.sqrt(1+n-o-c);this._w=(u-l)/m,this._x=.25*m,this._y=(r+a)/m,this._z=(s+h)/m}else if(o>c){let m=2*Math.sqrt(1+o-n-c);this._w=(s-h)/m,this._x=(r+a)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+c-n-o);this._w=(a-r)/m,this._x=(s+h)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ln(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,h=t._z,u=t._w;return this._x=n*u+a*o+r*h-s*l,this._y=r*u+a*l+s*o-n*h,this._z=s*u+a*h+n*l-r*o,this._w=a*u-n*o-r*l-s*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let m=1-t;return this._w=m*a+t*this._w,this._x=m*n+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}let h=Math.sqrt(l),u=Math.atan2(h,o),c=Math.sin((1-t)*u)/h,f=Math.sin(t*u)/h;return this._w=a*c+this._w*f,this._x=n*c+this._x*f,this._y=r*c+this._y*f,this._z=s*c+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,h=2*(a*r-o*n),u=2*(o*t-s*r),c=2*(s*n-a*t);return this.x=t+l*h+a*c-o*u,this.y=n+l*u+o*h-s*c,this.z=r+l*c+s*u-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ja.copy(this).projectOnVector(e),this.sub(ja)}reflect(e){return this.sub(ja.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ln(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ja=new K,Bc=new Un,ui=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Rn):Rn.fromBufferAttribute(s,a),Rn.applyMatrix4(e.matrixWorld),this.expandByPoint(Rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Es.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Es.copy(n.boundingBox)),Es.applyMatrix4(e.matrixWorld),this.union(Es)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Rn),Rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(kr),Cs.subVectors(this.max,kr),ji.subVectors(e.a,kr),Qi.subVectors(e.b,kr),er.subVectors(e.c,kr),vi.subVectors(Qi,ji),xi.subVectors(er,Qi),Di.subVectors(ji,er);let t=[0,-vi.z,vi.y,0,-xi.z,xi.y,0,-Di.z,Di.y,vi.z,0,-vi.x,xi.z,0,-xi.x,Di.z,0,-Di.x,-vi.y,vi.x,0,-xi.y,xi.x,0,-Di.y,Di.x,0];return!Qa(t,ji,Qi,er,Cs)||(t=[1,0,0,0,1,0,0,0,1],!Qa(t,ji,Qi,er,Cs))?!1:(Rs.crossVectors(vi,xi),t=[Rs.x,Rs.y,Rs.z],Qa(t,ji,Qi,er,Cs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(jn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},jn=[new K,new K,new K,new K,new K,new K,new K,new K],Rn=new K,Es=new ui,ji=new K,Qi=new K,er=new K,vi=new K,xi=new K,Di=new K,kr=new K,Cs=new K,Rs=new K,Li=new K;function Qa(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Li.fromArray(i,s);let o=r.x*Math.abs(Li.x)+r.y*Math.abs(Li.y)+r.z*Math.abs(Li.z),l=e.dot(Li),h=t.dot(Li),u=n.dot(Li);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>o)return!1}return!0}var od=new ui,Br=new K,eo=new K,Ei=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):od.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Br.subVectors(e,this.center);let t=Br.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Br,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(eo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Br.copy(e.center).add(eo)),this.expandByPoint(Br.copy(e.center).sub(eo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Qn=new K,to=new K,Is=new K,yi=new K,no=new K,Ps=new K,io=new K,ns=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qn.copy(this.origin).addScaledVector(this.direction,t),Qn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){to.copy(e).add(t).multiplyScalar(.5),Is.copy(t).sub(e).normalize(),yi.copy(this.origin).sub(to);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Is),o=yi.dot(this.direction),l=-yi.dot(Is),h=yi.lengthSq(),u=Math.abs(1-a*a),c,f,m,g;if(u>0)if(c=a*l-o,f=a*o-l,g=s*u,c>=0)if(f>=-g)if(f<=g){let v=1/u;c*=v,f*=v,m=c*(c+a*f+2*o)+f*(a*c+f+2*l)+h}else f=s,c=Math.max(0,-(a*f+o)),m=-c*c+f*(f+2*l)+h;else f=-s,c=Math.max(0,-(a*f+o)),m=-c*c+f*(f+2*l)+h;else f<=-g?(c=Math.max(0,-(-a*s+o)),f=c>0?-s:Math.min(Math.max(-s,-l),s),m=-c*c+f*(f+2*l)+h):f<=g?(c=0,f=Math.min(Math.max(-s,-l),s),m=f*(f+2*l)+h):(c=Math.max(0,-(a*s+o)),f=c>0?s:Math.min(Math.max(-s,-l),s),m=-c*c+f*(f+2*l)+h);else f=a>0?-s:s,c=Math.max(0,-(a*f+o)),m=-c*c+f*(f+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy(to).addScaledVector(Is,f),m}intersectSphere(e,t){Qn.subVectors(e.center,this.origin);let n=Qn.dot(this.direction),r=Qn.dot(Qn)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,h=1/this.direction.x,u=1/this.direction.y,c=1/this.direction.z,f=this.origin;return h>=0?(n=(e.min.x-f.x)*h,r=(e.max.x-f.x)*h):(n=(e.max.x-f.x)*h,r=(e.min.x-f.x)*h),u>=0?(s=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),c>=0?(o=(e.min.z-f.z)*c,l=(e.max.z-f.z)*c):(o=(e.max.z-f.z)*c,l=(e.min.z-f.z)*c),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Qn)!==null}intersectTriangle(e,t,n,r,s){no.subVectors(t,e),Ps.subVectors(n,e),io.crossVectors(no,Ps);let a=this.direction.dot(io),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;yi.subVectors(this.origin,e);let l=o*this.direction.dot(Ps.crossVectors(yi,Ps));if(l<0)return null;let h=o*this.direction.dot(no.cross(yi));if(h<0||l+h>a)return null;let u=-o*yi.dot(io);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_t=class i{constructor(e,t,n,r,s,a,o,l,h,u,c,f,m,g,v,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,h,u,c,f,m,g,v,p)}set(e,t,n,r,s,a,o,l,h,u,c,f,m,g,v,p){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=r,d[1]=s,d[5]=a,d[9]=o,d[13]=l,d[2]=h,d[6]=u,d[10]=c,d[14]=f,d[3]=m,d[7]=g,d[11]=v,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/tr.setFromMatrixColumn(e,0).length(),s=1/tr.setFromMatrixColumn(e,1).length(),a=1/tr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),h=Math.sin(r),u=Math.cos(s),c=Math.sin(s);if(e.order==="XYZ"){let f=a*u,m=a*c,g=o*u,v=o*c;t[0]=l*u,t[4]=-l*c,t[8]=h,t[1]=m+g*h,t[5]=f-v*h,t[9]=-o*l,t[2]=v-f*h,t[6]=g+m*h,t[10]=a*l}else if(e.order==="YXZ"){let f=l*u,m=l*c,g=h*u,v=h*c;t[0]=f+v*o,t[4]=g*o-m,t[8]=a*h,t[1]=a*c,t[5]=a*u,t[9]=-o,t[2]=m*o-g,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*u,m=l*c,g=h*u,v=h*c;t[0]=f-v*o,t[4]=-a*c,t[8]=g+m*o,t[1]=m+g*o,t[5]=a*u,t[9]=v-f*o,t[2]=-a*h,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*u,m=a*c,g=o*u,v=o*c;t[0]=l*u,t[4]=g*h-m,t[8]=f*h+v,t[1]=l*c,t[5]=v*h+f,t[9]=m*h-g,t[2]=-h,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,m=a*h,g=o*l,v=o*h;t[0]=l*u,t[4]=v-f*c,t[8]=g*c+m,t[1]=c,t[5]=a*u,t[9]=-o*u,t[2]=-h*u,t[6]=m*c+g,t[10]=f-v*c}else if(e.order==="XZY"){let f=a*l,m=a*h,g=o*l,v=o*h;t[0]=l*u,t[4]=-c,t[8]=h*u,t[1]=f*c+v,t[5]=a*u,t[9]=m*c-g,t[2]=g*c-m,t[6]=o*u,t[10]=v*c+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ld,e,cd)}lookAt(e,t,n){let r=this.elements;return yn.subVectors(e,t),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),_i.crossVectors(n,yn),_i.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),_i.crossVectors(n,yn)),_i.normalize(),Ds.crossVectors(yn,_i),r[0]=_i.x,r[4]=Ds.x,r[8]=yn.x,r[1]=_i.y,r[5]=Ds.y,r[9]=yn.y,r[2]=_i.z,r[6]=Ds.z,r[10]=yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],u=n[1],c=n[5],f=n[9],m=n[13],g=n[2],v=n[6],p=n[10],d=n[14],y=n[3],M=n[7],_=n[11],O=n[15],S=r[0],E=r[4],k=r[8],A=r[12],T=r[1],D=r[5],C=r[9],F=r[13],b=r[2],R=r[6],L=r[10],x=r[14],U=r[3],J=r[7],ee=r[11],H=r[15];return s[0]=a*S+o*T+l*b+h*U,s[4]=a*E+o*D+l*R+h*J,s[8]=a*k+o*C+l*L+h*ee,s[12]=a*A+o*F+l*x+h*H,s[1]=u*S+c*T+f*b+m*U,s[5]=u*E+c*D+f*R+m*J,s[9]=u*k+c*C+f*L+m*ee,s[13]=u*A+c*F+f*x+m*H,s[2]=g*S+v*T+p*b+d*U,s[6]=g*E+v*D+p*R+d*J,s[10]=g*k+v*C+p*L+d*ee,s[14]=g*A+v*F+p*x+d*H,s[3]=y*S+M*T+_*b+O*U,s[7]=y*E+M*D+_*R+O*J,s[11]=y*k+M*C+_*L+O*ee,s[15]=y*A+M*F+_*x+O*H,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],h=e[13],u=e[2],c=e[6],f=e[10],m=e[14],g=e[3],v=e[7],p=e[11],d=e[15];return g*(+s*l*c-r*h*c-s*o*f+n*h*f+r*o*m-n*l*m)+v*(+t*l*m-t*h*f+s*a*f-r*a*m+r*h*u-s*l*u)+p*(+t*h*c-t*o*m-s*a*c+n*a*m+s*o*u-n*h*u)+d*(-r*o*u-t*l*c+t*o*f+r*a*c-n*a*f+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],u=e[8],c=e[9],f=e[10],m=e[11],g=e[12],v=e[13],p=e[14],d=e[15],y=c*p*h-v*f*h+v*l*m-o*p*m-c*l*d+o*f*d,M=g*f*h-u*p*h-g*l*m+a*p*m+u*l*d-a*f*d,_=u*v*h-g*c*h+g*o*m-a*v*m-u*o*d+a*c*d,O=g*c*l-u*v*l-g*o*f+a*v*f+u*o*p-a*c*p,S=t*y+n*M+r*_+s*O;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/S;return e[0]=y*E,e[1]=(v*f*s-c*p*s-v*r*m+n*p*m+c*r*d-n*f*d)*E,e[2]=(o*p*s-v*l*s+v*r*h-n*p*h-o*r*d+n*l*d)*E,e[3]=(c*l*s-o*f*s-c*r*h+n*f*h+o*r*m-n*l*m)*E,e[4]=M*E,e[5]=(u*p*s-g*f*s+g*r*m-t*p*m-u*r*d+t*f*d)*E,e[6]=(g*l*s-a*p*s-g*r*h+t*p*h+a*r*d-t*l*d)*E,e[7]=(a*f*s-u*l*s+u*r*h-t*f*h-a*r*m+t*l*m)*E,e[8]=_*E,e[9]=(g*c*s-u*v*s-g*n*m+t*v*m+u*n*d-t*c*d)*E,e[10]=(a*v*s-g*o*s+g*n*h-t*v*h-a*n*d+t*o*d)*E,e[11]=(u*o*s-a*c*s-u*n*h+t*c*h+a*n*m-t*o*m)*E,e[12]=O*E,e[13]=(u*v*r-g*c*r+g*n*f-t*v*f-u*n*p+t*c*p)*E,e[14]=(g*o*r-a*v*r-g*n*l+t*v*l+a*n*p-t*o*p)*E,e[15]=(a*c*r-u*o*r+u*n*l-t*c*l-a*n*f+t*o*f)*E,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,h=s*a,u=s*o;return this.set(h*a+n,h*o-r*l,h*l+r*o,0,h*o+r*l,u*o+n,u*l-r*a,0,h*l-r*o,u*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,h=s+s,u=a+a,c=o+o,f=s*h,m=s*u,g=s*c,v=a*u,p=a*c,d=o*c,y=l*h,M=l*u,_=l*c,O=n.x,S=n.y,E=n.z;return r[0]=(1-(v+d))*O,r[1]=(m+_)*O,r[2]=(g-M)*O,r[3]=0,r[4]=(m-_)*S,r[5]=(1-(f+d))*S,r[6]=(p+y)*S,r[7]=0,r[8]=(g+M)*E,r[9]=(p-y)*E,r[10]=(1-(f+v))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=tr.set(r[0],r[1],r[2]).length(),a=tr.set(r[4],r[5],r[6]).length(),o=tr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],In.copy(this);let h=1/s,u=1/a,c=1/o;return In.elements[0]*=h,In.elements[1]*=h,In.elements[2]*=h,In.elements[4]*=u,In.elements[5]*=u,In.elements[6]*=u,In.elements[8]*=c,In.elements[9]*=c,In.elements[10]*=c,t.setFromRotationMatrix(In),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=ai){let l=this.elements,h=2*s/(t-e),u=2*s/(n-r),c=(t+e)/(t-e),f=(n+r)/(n-r),m,g;if(o===ai)m=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===ra)m=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=c,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=ai){let l=this.elements,h=1/(t-e),u=1/(n-r),c=1/(a-s),f=(t+e)*h,m=(n+r)*u,g,v;if(o===ai)g=(a+s)*c,v=-2*c;else if(o===ra)g=s*c,v=-1*c;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},tr=new K,In=new _t,ld=new K(0,0,0),cd=new K(1,1,1),_i=new K,Ds=new K,yn=new K,Vc=new _t,Hc=new Un,bn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],h=r[5],u=r[9],c=r[2],f=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(ln(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ln(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-c,s),this._z=0);break;case"ZXY":this._x=Math.asin(ln(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-c,m),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ln(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(ln(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-c,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ln(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Vc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hc.setFromEuler(this),this.setFromQuaternion(Hc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bn.DEFAULT_ORDER="XYZ";var is=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},hd=0,Gc=new K,nr=new Un,ei=new _t,Ls=new K,Vr=new K,ud=new K,fd=new Un,Wc=new K(1,0,0),qc=new K(0,1,0),Xc=new K(0,0,1),Yc={type:"added"},dd={type:"removed"},ir={type:"childadded",child:null},ro={type:"childremoved",child:null},an=class i extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new K,t=new bn,n=new Un,r=new K(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new _t},normalMatrix:{value:new vt}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new is,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return nr.setFromAxisAngle(e,t),this.quaternion.multiply(nr),this}rotateOnWorldAxis(e,t){return nr.setFromAxisAngle(e,t),this.quaternion.premultiply(nr),this}rotateX(e){return this.rotateOnAxis(Wc,e)}rotateY(e){return this.rotateOnAxis(qc,e)}rotateZ(e){return this.rotateOnAxis(Xc,e)}translateOnAxis(e,t){return Gc.copy(e).applyQuaternion(this.quaternion),this.position.add(Gc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wc,e)}translateY(e){return this.translateOnAxis(qc,e)}translateZ(e){return this.translateOnAxis(Xc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ls.copy(e):Ls.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(Vr,Ls,this.up):ei.lookAt(Ls,Vr,this.up),this.quaternion.setFromRotationMatrix(ei),r&&(ei.extractRotation(r.matrixWorld),nr.setFromRotationMatrix(ei),this.quaternion.premultiply(nr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yc),ir.child=e,this.dispatchEvent(ir),ir.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(dd),ro.child=e,this.dispatchEvent(ro),ro.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yc),ir.child=e,this.dispatchEvent(ir),ir.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,e,ud),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,fd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){let c=l[h];s(e.shapes,c)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),h=a(e.textures),u=a(e.images),c=a(e.shapes),f=a(e.skeletons),m=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),u.length>0&&(n.images=u),c.length>0&&(n.shapes=c),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){let l=[];for(let h in o){let u=o[h];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};an.DEFAULT_UP=new K(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pn=new K,ti=new K,so=new K,ni=new K,rr=new K,sr=new K,Kc=new K,ao=new K,oo=new K,lo=new K,co=new yt,ho=new yt,uo=new yt,ki=class i{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Pn.subVectors(e,t),r.cross(Pn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Pn.subVectors(r,t),ti.subVectors(n,t),so.subVectors(e,t);let a=Pn.dot(Pn),o=Pn.dot(ti),l=Pn.dot(so),h=ti.dot(ti),u=ti.dot(so),c=a*h-o*o;if(c===0)return s.set(0,0,0),null;let f=1/c,m=(h*l-o*u)*f,g=(a*u-o*l)*f;return s.set(1-m-g,g,m)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ni.x),l.addScaledVector(a,ni.y),l.addScaledVector(o,ni.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return co.setScalar(0),ho.setScalar(0),uo.setScalar(0),co.fromBufferAttribute(e,t),ho.fromBufferAttribute(e,n),uo.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(co,s.x),a.addScaledVector(ho,s.y),a.addScaledVector(uo,s.z),a}static isFrontFacing(e,t,n,r){return Pn.subVectors(n,t),ti.subVectors(e,t),Pn.cross(ti).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pn.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),Pn.cross(ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;rr.subVectors(r,n),sr.subVectors(s,n),ao.subVectors(e,n);let l=rr.dot(ao),h=sr.dot(ao);if(l<=0&&h<=0)return t.copy(n);oo.subVectors(e,r);let u=rr.dot(oo),c=sr.dot(oo);if(u>=0&&c<=u)return t.copy(r);let f=l*c-u*h;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(rr,a);lo.subVectors(e,s);let m=rr.dot(lo),g=sr.dot(lo);if(g>=0&&m<=g)return t.copy(s);let v=m*h-l*g;if(v<=0&&h>=0&&g<=0)return o=h/(h-g),t.copy(n).addScaledVector(sr,o);let p=u*g-m*c;if(p<=0&&c-u>=0&&m-g>=0)return Kc.subVectors(s,r),o=(c-u)/(c-u+(m-g)),t.copy(r).addScaledVector(Kc,o);let d=1/(p+v+f);return a=v*d,o=f*d,t.copy(n).addScaledVector(rr,a).addScaledVector(sr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},Us={h:0,s:0,l:0};function fo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var st=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=on){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=Pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Pt.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=Pt.workingColorSpace){if(e=Ql(e,1),t=ln(t,0,1),n=ln(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=fo(a,s,e+1/3),this.g=fo(a,s,e),this.b=fo(a,s,e-1/3)}return Pt.toWorkingColorSpace(this,r),this}setStyle(e,t=on){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=on){let n=qh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=li(e.r),this.g=li(e.g),this.b=li(e.b),this}copyLinearToSRGB(e){return this.r=pr(e.r),this.g=pr(e.g),this.b=pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=on){return Pt.fromWorkingColorSpace(un.copy(this),e),Math.round(ln(un.r*255,0,255))*65536+Math.round(ln(un.g*255,0,255))*256+Math.round(ln(un.b*255,0,255))}getHexString(e=on){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Pt.workingColorSpace){Pt.fromWorkingColorSpace(un.copy(this),t);let n=un.r,r=un.g,s=un.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,h,u=(o+a)/2;if(o===a)l=0,h=0;else{let c=a-o;switch(h=u<=.5?c/(a+o):c/(2-a-o),a){case n:l=(r-s)/c+(r<s?6:0);break;case r:l=(s-n)/c+2;break;case s:l=(n-r)/c+4;break}l/=6}return e.h=l,e.s=h,e.l=u,e}getRGB(e,t=Pt.workingColorSpace){return Pt.fromWorkingColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=on){Pt.fromWorkingColorSpace(un.copy(this),e);let t=un.r,n=un.g,r=un.b;return e!==on?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Mi),this.setHSL(Mi.h+e,Mi.s+t,Mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Mi),e.getHSL(Us);let n=Zr(Mi.h,Us.h,t),r=Zr(Mi.s,Us.s,t),s=Zr(Mi.l,Us.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new st;st.NAMES=qh;var pd=0,fi=class extends Ai{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=oi(),this.name="",this.blending=fr,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Co,this.blendDst=Jr,this.blendEquation=si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$i,this.stencilZFail=$i,this.stencilZPass=$i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==fr&&(n.blending=this.blending),this.side!==Ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Co&&(n.blendSrc=this.blendSrc),this.blendDst!==Jr&&(n.blendDst=this.blendDst),this.blendEquation!==si&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==vr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$i&&(n.stencilFail=this.stencilFail),this.stencilZFail!==$i&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==$i&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},wn=class extends fi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Wl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Yt=new K,Ns=new et,ct=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ul,this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ns.fromBufferAttribute(this,t),Ns.applyMatrix3(e),this.setXY(t,Ns.x,Ns.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ut(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Dn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Dn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Dn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Dn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),n=Ut(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),n=Ut(n,this.array),r=Ut(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),n=Ut(n,this.array),r=Ut(r,this.array),s=Ut(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ul&&(e.usage=this.usage),e}};var oa=class extends ct{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var la=class extends ct{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ot=class extends ct{constructor(e,t,n){super(new Float32Array(e),t,n)}},md=0,An=new _t,po=new an,ar=new K,_n=new ui,Hr=new ui,rn=new K,Dt=class i extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wh(e)?la:oa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new vt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return An.makeRotationFromQuaternion(e),this.applyMatrix4(An),this}rotateX(e){return An.makeRotationX(e),this.applyMatrix4(An),this}rotateY(e){return An.makeRotationY(e),this.applyMatrix4(An),this}rotateZ(e){return An.makeRotationZ(e),this.applyMatrix4(An),this}translate(e,t,n){return An.makeTranslation(e,t,n),this.applyMatrix4(An),this}scale(e,t,n){return An.makeScale(e,t,n),this.applyMatrix4(An),this}lookAt(e){return po.lookAt(e),po.updateMatrix(),this.applyMatrix4(po.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ar).negate(),this.translate(ar.x,ar.y,ar.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ot(n,3))}else{for(let n=0,r=t.count;n<r;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];_n.setFromBufferAttribute(s),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(e){let n=this.boundingSphere.center;if(_n.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Hr.setFromBufferAttribute(o),this.morphTargetsRelative?(rn.addVectors(_n.min,Hr.min),_n.expandByPoint(rn),rn.addVectors(_n.max,Hr.max),_n.expandByPoint(rn)):(_n.expandByPoint(Hr.min),_n.expandByPoint(Hr.max))}_n.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)rn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(rn));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)rn.fromBufferAttribute(o,h),l&&(ar.fromBufferAttribute(e,h),rn.add(ar)),r=Math.max(r,n.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ct(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let k=0;k<n.count;k++)o[k]=new K,l[k]=new K;let h=new K,u=new K,c=new K,f=new et,m=new et,g=new et,v=new K,p=new K;function d(k,A,T){h.fromBufferAttribute(n,k),u.fromBufferAttribute(n,A),c.fromBufferAttribute(n,T),f.fromBufferAttribute(s,k),m.fromBufferAttribute(s,A),g.fromBufferAttribute(s,T),u.sub(h),c.sub(h),m.sub(f),g.sub(f);let D=1/(m.x*g.y-g.x*m.y);isFinite(D)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(c,-m.y).multiplyScalar(D),p.copy(c).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(D),o[k].add(v),o[A].add(v),o[T].add(v),l[k].add(p),l[A].add(p),l[T].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let k=0,A=y.length;k<A;++k){let T=y[k],D=T.start,C=T.count;for(let F=D,b=D+C;F<b;F+=3)d(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let M=new K,_=new K,O=new K,S=new K;function E(k){O.fromBufferAttribute(r,k),S.copy(O);let A=o[k];M.copy(A),M.sub(O.multiplyScalar(O.dot(A))).normalize(),_.crossVectors(S,A);let D=_.dot(l[k])<0?-1:1;a.setXYZW(k,M.x,M.y,M.z,D)}for(let k=0,A=y.length;k<A;++k){let T=y[k],D=T.start,C=T.count;for(let F=D,b=D+C;F<b;F+=3)E(e.getX(F+0)),E(e.getX(F+1)),E(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ct(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let r=new K,s=new K,a=new K,o=new K,l=new K,h=new K,u=new K,c=new K;if(e)for(let f=0,m=e.count;f<m;f+=3){let g=e.getX(f+0),v=e.getX(f+1),p=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),u.subVectors(a,s),c.subVectors(r,s),u.cross(c),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),h.fromBufferAttribute(n,p),o.add(u),l.add(u),h.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,h.x,h.y,h.z)}else for(let f=0,m=t.count;f<m;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,s),c.subVectors(r,s),u.cross(c),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)rn.fromBufferAttribute(e,t),rn.normalize(),e.setXYZ(t,rn.x,rn.y,rn.z)}toNonIndexed(){function e(o,l){let h=o.array,u=o.itemSize,c=o.normalized,f=new h.constructor(l.length*u),m=0,g=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?m=l[v]*o.data.stride+o.offset:m=l[v]*u;for(let d=0;d<u;d++)f[g++]=h[m++]}return new ct(f,u,c)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],h=e(l,n);t.setAttribute(o,h)}let s=this.morphAttributes;for(let o in s){let l=[],h=s[o];for(let u=0,c=h.length;u<c;u++){let f=h[u],m=e(f,n);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let h=n[l];e.data.attributes[l]=h.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],u=[];for(let c=0,f=h.length;c<f;c++){let m=h[c];u.push(m.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let h in r){let u=r[h];this.setAttribute(h,u.clone(t))}let s=e.morphAttributes;for(let h in s){let u=[],c=s[h];for(let f=0,m=c.length;f<m;f++)u.push(c[f].clone(t));this.morphAttributes[h]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,u=a.length;h<u;h++){let c=a[h];this.addGroup(c.start,c.count,c.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zc=new _t,Ui=new ns,zs=new Ei,$c=new K,Fs=new K,Os=new K,ks=new K,mo=new K,Bs=new K,Jc=new K,Vs=new K,ht=class extends an{constructor(e=new Dt,t=new wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Bs.set(0,0,0);for(let l=0,h=s.length;l<h;l++){let u=o[l],c=s[l];u!==0&&(mo.fromBufferAttribute(c,e),a?Bs.addScaledVector(mo,u):Bs.addScaledVector(mo.sub(t),u))}t.add(Bs)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zs.copy(n.boundingSphere),zs.applyMatrix4(s),Ui.copy(e.ray).recast(e.near),!(zs.containsPoint(Ui.origin)===!1&&(Ui.intersectSphere(zs,$c)===null||Ui.origin.distanceToSquared($c)>(e.far-e.near)**2))&&(Zc.copy(s).invert(),Ui.copy(e.ray).applyMatrix4(Zc),!(n.boundingBox!==null&&Ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ui)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,h=s.attributes.uv,u=s.attributes.uv1,c=s.attributes.normal,f=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let p=f[g],d=a[p.materialIndex],y=Math.max(p.start,m.start),M=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let _=y,O=M;_<O;_+=3){let S=o.getX(_),E=o.getX(_+1),k=o.getX(_+2);r=Hs(this,d,e,n,h,u,c,S,E,k),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let p=g,d=v;p<d;p+=3){let y=o.getX(p),M=o.getX(p+1),_=o.getX(p+2);r=Hs(this,a,e,n,h,u,c,y,M,_),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let p=f[g],d=a[p.materialIndex],y=Math.max(p.start,m.start),M=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let _=y,O=M;_<O;_+=3){let S=_,E=_+1,k=_+2;r=Hs(this,d,e,n,h,u,c,S,E,k),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let p=g,d=v;p<d;p+=3){let y=p,M=p+1,_=p+2;r=Hs(this,a,e,n,h,u,c,y,M,_),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function gd(i,e,t,n,r,s,a,o){let l;if(e.side===sn?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===Ti,o),l===null)return null;Vs.copy(o),Vs.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(Vs);return h<t.near||h>t.far?null:{distance:h,point:Vs.clone(),object:i}}function Hs(i,e,t,n,r,s,a,o,l,h){i.getVertexPosition(o,Fs),i.getVertexPosition(l,Os),i.getVertexPosition(h,ks);let u=gd(i,e,t,n,Fs,Os,ks,Jc);if(u){let c=new K;ki.getBarycoord(Jc,Fs,Os,ks,c),r&&(u.uv=ki.getInterpolatedAttribute(r,o,l,h,c,new et)),s&&(u.uv1=ki.getInterpolatedAttribute(s,o,l,h,c,new et)),a&&(u.normal=ki.getInterpolatedAttribute(a,o,l,h,c,new K),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c:h,normal:new K,materialIndex:0};ki.getNormal(Fs,Os,ks,f.normal),u.face=f,u.barycoord=c}return u}var Ci=class i extends Dt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],h=[],u=[],c=[],f=0,m=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Ot(h,3)),this.setAttribute("normal",new Ot(u,3)),this.setAttribute("uv",new Ot(c,2));function g(v,p,d,y,M,_,O,S,E,k,A){let T=_/E,D=O/k,C=_/2,F=O/2,b=S/2,R=E+1,L=k+1,x=0,U=0,J=new K;for(let ee=0;ee<L;ee++){let H=ee*D-F;for(let q=0;q<R;q++){let te=q*T-C;J[v]=te*y,J[p]=H*M,J[d]=b,h.push(J.x,J.y,J.z),J[v]=0,J[p]=0,J[d]=S>0?1:-1,u.push(J.x,J.y,J.z),c.push(q/E),c.push(1-ee/k),x+=1}}for(let ee=0;ee<k;ee++)for(let H=0;H<E;H++){let q=f+H+R*ee,te=f+H+R*(ee+1),G=f+(H+1)+R*(ee+1),z=f+(H+1)+R*ee;l.push(q,te,z),l.push(te,G,z),U+=6}o.addGroup(m,U,A),m+=U,f+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function br(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function vn(i){let e={};for(let t=0;t<i.length;t++){let n=br(i[t]);for(let r in n)e[r]=n[r]}return e}function vd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Xh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Pt.workingColorSpace}var xd={clone:br,merge:vn},yd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_d=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rt=class extends fi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yd,this.fragmentShader=_d,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=br(e.uniforms),this.uniformsGroups=vd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},wr=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=ai}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},bi=new K,jc=new et,Qc=new et,Vt=class extends wr{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=es*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Kr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return es*2*Math.atan(Math.tan(Kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bi.x,bi.y).multiplyScalar(-e/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-e/bi.z)}getViewSize(e,t){return this.getViewBounds(e,jc,Qc),t.subVectors(Qc,jc)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Kr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/h,r*=a.width/l,n*=a.height/h}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},or=-90,lr=1,rs=class extends an{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Vt(or,lr,e,t);r.layers=this.layers,this.add(r);let s=new Vt(or,lr,e,t);s.layers=this.layers,this.add(s);let a=new Vt(or,lr,e,t);a.layers=this.layers,this.add(a);let o=new Vt(or,lr,e,t);o.layers=this.layers,this.add(o);let l=new Vt(or,lr,e,t);l.layers=this.layers,this.add(l);let h=new Vt(or,lr,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let h of t)this.remove(h);if(e===ai)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ra)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,h,u]=this.children,c=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,h),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(c,f,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ca=class extends Jt{constructor(e,t,n,r,s,a,o,l,h,u){e=e!==void 0?e:[],t=t!==void 0?t:xr,super(e,t,n,r,s,a,o,l,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ss=class extends jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ca(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Kt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ci(5,5,5),s=new Rt({name:"CubemapFromEquirect",uniforms:br(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:wi});s.uniforms.tEquirect.value=t;let a=new ht(r,s),o=t.minFilter;return t.minFilter===Ln&&(t.minFilter=Kt),new rs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},go=new K,Md=new K,bd=new vt,ri=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=go.subVectors(n,t).cross(Md.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(go),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||bd.getNormalMatrix(e),r=this.coplanarPoint(go).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ni=new Ei,Gs=new K,as=class{constructor(e=new ri,t=new ri,n=new ri,r=new ri,s=new ri,a=new ri){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ai){let n=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],h=r[4],u=r[5],c=r[6],f=r[7],m=r[8],g=r[9],v=r[10],p=r[11],d=r[12],y=r[13],M=r[14],_=r[15];if(n[0].setComponents(l-s,f-h,p-m,_-d).normalize(),n[1].setComponents(l+s,f+h,p+m,_+d).normalize(),n[2].setComponents(l+a,f+u,p+g,_+y).normalize(),n[3].setComponents(l-a,f-u,p-g,_-y).normalize(),n[4].setComponents(l-o,f-c,p-v,_-M).normalize(),t===ai)n[5].setComponents(l+o,f+c,p+v,_+M).normalize();else if(t===ra)n[5].setComponents(o,c,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ni.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ni.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ni)}intersectsSprite(e){return Ni.center.set(0,0,0),Ni.radius=.7071067811865476,Ni.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ni)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Gs.x=r.normal.x>0?e.max.x:e.min.x,Gs.y=r.normal.y>0?e.max.y:e.min.y,Gs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Gs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Yh(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function wd(i){let e=new WeakMap;function t(o,l){let h=o.array,u=o.usage,c=h.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,h,u),o.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:c}}function n(o,l,h){let u=l.array,c=l.updateRanges;if(i.bindBuffer(h,o),c.length===0)i.bufferSubData(h,0,u);else{c.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<c.length;m++){let g=c[f],v=c[m];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,c[f]=v)}c.length=f+1;for(let m=0,g=c.length;m<g;m++){let v=c[m];i.bufferSubData(h,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=e.get(o);if(h===void 0)e.set(o,t(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,l),h.version=o.version}}return{get:r,remove:s,update:a}}var En=class i extends Dt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),h=o+1,u=l+1,c=e/o,f=t/l,m=[],g=[],v=[],p=[];for(let d=0;d<u;d++){let y=d*f-a;for(let M=0;M<h;M++){let _=M*c-s;g.push(_,-y,0),v.push(0,0,1),p.push(M/o),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let y=0;y<o;y++){let M=y+h*d,_=y+h*(d+1),O=y+1+h*(d+1),S=y+1+h*d;m.push(M,_,S),m.push(_,O,S)}this.setIndex(m),this.setAttribute("position",new Ot(g,3)),this.setAttribute("normal",new Ot(v,3)),this.setAttribute("uv",new Ot(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Sd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Td=`#ifdef USE_ALPHAHASH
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
#endif`,Ad=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ed=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Id=`#ifdef USE_AOMAP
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
#endif`,Pd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dd=`#ifdef USE_BATCHING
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
#endif`,Ld=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ud=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fd=`#ifdef USE_IRIDESCENCE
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
#endif`,Od=`#ifdef USE_BUMPMAP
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
#endif`,kd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Xd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Yd=`#define PI 3.141592653589793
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
} // validated`,Kd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zd=`vec3 transformedNormal = objectNormal;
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
#endif`,$d=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ep="gl_FragColor = linearToOutputTexel( gl_FragColor );",tp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,np=`#ifdef USE_ENVMAP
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
#endif`,ip=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,rp=`#ifdef USE_ENVMAP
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
#endif`,sp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ap=`#ifdef USE_ENVMAP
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
#endif`,op=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,up=`#ifdef USE_GRADIENTMAP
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
}`,fp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mp=`uniform bool receiveShadow;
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
#endif`,gp=`#ifdef USE_ENVMAP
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
#endif`,vp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mp=`PhysicalMaterial material;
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
#endif`,bp=`struct PhysicalMaterial {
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
}`,wp=`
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
#endif`,Sp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ap=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ep=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ip=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lp=`#if defined( USE_POINTS_UV )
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
#endif`,Up=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Np=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Op=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kp=`#ifdef USE_MORPHTARGETS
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
#endif`,Bp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xp=`#ifdef USE_NORMALMAP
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
#endif`,Yp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$p=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,em=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,im=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,am=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,om=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lm=`float getShadowMask() {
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
}`,cm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hm=`#ifdef USE_SKINNING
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
#endif`,um=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fm=`#ifdef USE_SKINNING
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
#endif`,dm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vm=`#ifdef USE_TRANSMISSION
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
#endif`,xm=`#ifdef USE_TRANSMISSION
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
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sm=`uniform sampler2D t2D;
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
}`,Tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Am=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rm=`#include <common>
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
}`,Im=`#if DEPTH_PACKING == 3200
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
}`,Pm=`#define DISTANCE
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
}`,Dm=`#define DISTANCE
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
}`,Lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Um=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nm=`uniform float scale;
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
}`,zm=`uniform vec3 diffuse;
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
}`,Fm=`#include <common>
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
}`,Om=`uniform vec3 diffuse;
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
}`,km=`#define LAMBERT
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
}`,Bm=`#define LAMBERT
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
}`,Vm=`#define MATCAP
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
}`,Hm=`#define MATCAP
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
}`,Gm=`#define NORMAL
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
}`,Wm=`#define NORMAL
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
}`,qm=`#define PHONG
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
}`,Xm=`#define PHONG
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
}`,Ym=`#define STANDARD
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
}`,Km=`#define STANDARD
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
}`,Zm=`#define TOON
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
}`,$m=`#define TOON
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
}`,Jm=`uniform float size;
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
}`,jm=`uniform vec3 diffuse;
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
}`,Qm=`#include <common>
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
}`,e0=`uniform vec3 color;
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
}`,t0=`uniform float rotation;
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
}`,n0=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:Sd,alphahash_pars_fragment:Td,alphamap_fragment:Ad,alphamap_pars_fragment:Ed,alphatest_fragment:Cd,alphatest_pars_fragment:Rd,aomap_fragment:Id,aomap_pars_fragment:Pd,batching_pars_vertex:Dd,batching_vertex:Ld,begin_vertex:Ud,beginnormal_vertex:Nd,bsdfs:zd,iridescence_fragment:Fd,bumpmap_pars_fragment:Od,clipping_planes_fragment:kd,clipping_planes_pars_fragment:Bd,clipping_planes_pars_vertex:Vd,clipping_planes_vertex:Hd,color_fragment:Gd,color_pars_fragment:Wd,color_pars_vertex:qd,color_vertex:Xd,common:Yd,cube_uv_reflection_fragment:Kd,defaultnormal_vertex:Zd,displacementmap_pars_vertex:$d,displacementmap_vertex:Jd,emissivemap_fragment:jd,emissivemap_pars_fragment:Qd,colorspace_fragment:ep,colorspace_pars_fragment:tp,envmap_fragment:np,envmap_common_pars_fragment:ip,envmap_pars_fragment:rp,envmap_pars_vertex:sp,envmap_physical_pars_fragment:gp,envmap_vertex:ap,fog_vertex:op,fog_pars_vertex:lp,fog_fragment:cp,fog_pars_fragment:hp,gradientmap_pars_fragment:up,lightmap_pars_fragment:fp,lights_lambert_fragment:dp,lights_lambert_pars_fragment:pp,lights_pars_begin:mp,lights_toon_fragment:vp,lights_toon_pars_fragment:xp,lights_phong_fragment:yp,lights_phong_pars_fragment:_p,lights_physical_fragment:Mp,lights_physical_pars_fragment:bp,lights_fragment_begin:wp,lights_fragment_maps:Sp,lights_fragment_end:Tp,logdepthbuf_fragment:Ap,logdepthbuf_pars_fragment:Ep,logdepthbuf_pars_vertex:Cp,logdepthbuf_vertex:Rp,map_fragment:Ip,map_pars_fragment:Pp,map_particle_fragment:Dp,map_particle_pars_fragment:Lp,metalnessmap_fragment:Up,metalnessmap_pars_fragment:Np,morphinstance_vertex:zp,morphcolor_vertex:Fp,morphnormal_vertex:Op,morphtarget_pars_vertex:kp,morphtarget_vertex:Bp,normal_fragment_begin:Vp,normal_fragment_maps:Hp,normal_pars_fragment:Gp,normal_pars_vertex:Wp,normal_vertex:qp,normalmap_pars_fragment:Xp,clearcoat_normal_fragment_begin:Yp,clearcoat_normal_fragment_maps:Kp,clearcoat_pars_fragment:Zp,iridescence_pars_fragment:$p,opaque_fragment:Jp,packing:jp,premultiplied_alpha_fragment:Qp,project_vertex:em,dithering_fragment:tm,dithering_pars_fragment:nm,roughnessmap_fragment:im,roughnessmap_pars_fragment:rm,shadowmap_pars_fragment:sm,shadowmap_pars_vertex:am,shadowmap_vertex:om,shadowmask_pars_fragment:lm,skinbase_vertex:cm,skinning_pars_vertex:hm,skinning_vertex:um,skinnormal_vertex:fm,specularmap_fragment:dm,specularmap_pars_fragment:pm,tonemapping_fragment:mm,tonemapping_pars_fragment:gm,transmission_fragment:vm,transmission_pars_fragment:xm,uv_pars_fragment:ym,uv_pars_vertex:_m,uv_vertex:Mm,worldpos_vertex:bm,background_vert:wm,background_frag:Sm,backgroundCube_vert:Tm,backgroundCube_frag:Am,cube_vert:Em,cube_frag:Cm,depth_vert:Rm,depth_frag:Im,distanceRGBA_vert:Pm,distanceRGBA_frag:Dm,equirect_vert:Lm,equirect_frag:Um,linedashed_vert:Nm,linedashed_frag:zm,meshbasic_vert:Fm,meshbasic_frag:Om,meshlambert_vert:km,meshlambert_frag:Bm,meshmatcap_vert:Vm,meshmatcap_frag:Hm,meshnormal_vert:Gm,meshnormal_frag:Wm,meshphong_vert:qm,meshphong_frag:Xm,meshphysical_vert:Ym,meshphysical_frag:Km,meshtoon_vert:Zm,meshtoon_frag:$m,points_vert:Jm,points_frag:jm,shadow_vert:Qm,shadow_frag:e0,sprite_vert:t0,sprite_frag:n0},We={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},Gn={basic:{uniforms:vn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:vn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new st(0)}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:vn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:vn([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:vn([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new st(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:vn([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:vn([We.points,We.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:vn([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:vn([We.common,We.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:vn([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:vn([We.sprite,We.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distanceRGBA:{uniforms:vn([We.common,We.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distanceRGBA_vert,fragmentShader:dt.distanceRGBA_frag},shadow:{uniforms:vn([We.lights,We.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};Gn.physical={uniforms:vn([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var Ws={r:0,b:0,g:0},zi=new bn,i0=new _t;function r0(i,e,t,n,r,s,a){let o=new st(0),l=s===!0?0:1,h,u,c=null,f=0,m=null;function g(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?t:e).get(M)),M}function v(y){let M=!1,_=g(y);_===null?d(o,l):_&&_.isColor&&(d(_,1),M=!0);let O=i.xr.getEnvironmentBlendMode();O==="additive"?n.buffers.color.setClear(0,0,0,1,a):O==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(y,M){let _=g(M);_&&(_.isCubeTexture||_.mapping===wa)?(u===void 0&&(u=new ht(new Ci(1,1,1),new Rt({name:"BackgroundCubeMaterial",uniforms:br(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(O,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),zi.copy(M.backgroundRotation),zi.x*=-1,zi.y*=-1,zi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(zi.y*=-1,zi.z*=-1),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(i0.makeRotationFromEuler(zi)),u.material.toneMapped=Pt.getTransfer(_.colorSpace)!==zt,(c!==_||f!==_.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,c=_,f=_.version,m=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(h===void 0&&(h=new ht(new En(2,2),new Rt({name:"BackgroundMaterial",uniforms:br(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(h)),h.material.uniforms.t2D.value=_,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.toneMapped=Pt.getTransfer(_.colorSpace)!==zt,_.matrixAutoUpdate===!0&&_.updateMatrix(),h.material.uniforms.uvTransform.value.copy(_.matrix),(c!==_||f!==_.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,c=_,f=_.version,m=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null))}function d(y,M){y.getRGB(Ws,Xh(i)),n.buffers.color.setClear(Ws.r,Ws.g,Ws.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),l=M,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,d(o,l)},render:v,addToRenderList:p}}function s0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,a=!1;function o(T,D,C,F,b){let R=!1,L=c(F,C,D);s!==L&&(s=L,h(s.object)),R=m(T,F,C,b),R&&g(T,F,C,b),b!==null&&e.update(b,i.ELEMENT_ARRAY_BUFFER),(R||a)&&(a=!1,_(T,D,C,F),b!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(b).buffer))}function l(){return i.createVertexArray()}function h(T){return i.bindVertexArray(T)}function u(T){return i.deleteVertexArray(T)}function c(T,D,C){let F=C.wireframe===!0,b=n[T.id];b===void 0&&(b={},n[T.id]=b);let R=b[D.id];R===void 0&&(R={},b[D.id]=R);let L=R[F];return L===void 0&&(L=f(l()),R[F]=L),L}function f(T){let D=[],C=[],F=[];for(let b=0;b<t;b++)D[b]=0,C[b]=0,F[b]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:C,attributeDivisors:F,object:T,attributes:{},index:null}}function m(T,D,C,F){let b=s.attributes,R=D.attributes,L=0,x=C.getAttributes();for(let U in x)if(x[U].location>=0){let ee=b[U],H=R[U];if(H===void 0&&(U==="instanceMatrix"&&T.instanceMatrix&&(H=T.instanceMatrix),U==="instanceColor"&&T.instanceColor&&(H=T.instanceColor)),ee===void 0||ee.attribute!==H||H&&ee.data!==H.data)return!0;L++}return s.attributesNum!==L||s.index!==F}function g(T,D,C,F){let b={},R=D.attributes,L=0,x=C.getAttributes();for(let U in x)if(x[U].location>=0){let ee=R[U];ee===void 0&&(U==="instanceMatrix"&&T.instanceMatrix&&(ee=T.instanceMatrix),U==="instanceColor"&&T.instanceColor&&(ee=T.instanceColor));let H={};H.attribute=ee,ee&&ee.data&&(H.data=ee.data),b[U]=H,L++}s.attributes=b,s.attributesNum=L,s.index=F}function v(){let T=s.newAttributes;for(let D=0,C=T.length;D<C;D++)T[D]=0}function p(T){d(T,0)}function d(T,D){let C=s.newAttributes,F=s.enabledAttributes,b=s.attributeDivisors;C[T]=1,F[T]===0&&(i.enableVertexAttribArray(T),F[T]=1),b[T]!==D&&(i.vertexAttribDivisor(T,D),b[T]=D)}function y(){let T=s.newAttributes,D=s.enabledAttributes;for(let C=0,F=D.length;C<F;C++)D[C]!==T[C]&&(i.disableVertexAttribArray(C),D[C]=0)}function M(T,D,C,F,b,R,L){L===!0?i.vertexAttribIPointer(T,D,C,b,R):i.vertexAttribPointer(T,D,C,F,b,R)}function _(T,D,C,F){v();let b=F.attributes,R=C.getAttributes(),L=D.defaultAttributeValues;for(let x in R){let U=R[x];if(U.location>=0){let J=b[x];if(J===void 0&&(x==="instanceMatrix"&&T.instanceMatrix&&(J=T.instanceMatrix),x==="instanceColor"&&T.instanceColor&&(J=T.instanceColor)),J!==void 0){let ee=J.normalized,H=J.itemSize,q=e.get(J);if(q===void 0)continue;let te=q.buffer,G=q.type,z=q.bytesPerElement,$=G===i.INT||G===i.UNSIGNED_INT||J.gpuType===ql;if(J.isInterleavedBufferAttribute){let B=J.data,Y=B.stride,he=J.offset;if(B.isInstancedInterleavedBuffer){for(let Se=0;Se<U.locationSize;Se++)d(U.location+Se,B.meshPerAttribute);T.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let Se=0;Se<U.locationSize;Se++)p(U.location+Se);i.bindBuffer(i.ARRAY_BUFFER,te);for(let Se=0;Se<U.locationSize;Se++)M(U.location+Se,H/U.locationSize,G,ee,Y*z,(he+H/U.locationSize*Se)*z,$)}else{if(J.isInstancedBufferAttribute){for(let B=0;B<U.locationSize;B++)d(U.location+B,J.meshPerAttribute);T.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let B=0;B<U.locationSize;B++)p(U.location+B);i.bindBuffer(i.ARRAY_BUFFER,te);for(let B=0;B<U.locationSize;B++)M(U.location+B,H/U.locationSize,G,ee,H*z,H/U.locationSize*B*z,$)}}else if(L!==void 0){let ee=L[x];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(U.location,ee);break;case 3:i.vertexAttrib3fv(U.location,ee);break;case 4:i.vertexAttrib4fv(U.location,ee);break;default:i.vertexAttrib1fv(U.location,ee)}}}}y()}function O(){k();for(let T in n){let D=n[T];for(let C in D){let F=D[C];for(let b in F)u(F[b].object),delete F[b];delete D[C]}delete n[T]}}function S(T){if(n[T.id]===void 0)return;let D=n[T.id];for(let C in D){let F=D[C];for(let b in F)u(F[b].object),delete F[b];delete D[C]}delete n[T.id]}function E(T){for(let D in n){let C=n[D];if(C[T.id]===void 0)continue;let F=C[T.id];for(let b in F)u(F[b].object),delete F[b];delete C[T.id]}}function k(){A(),a=!0,s!==r&&(s=r,h(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:k,resetDefaultState:A,dispose:O,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:p,disableUnusedAttributes:y}}function a0(i,e,t){let n;function r(h){n=h}function s(h,u){i.drawArrays(n,h,u),t.update(u,n,1)}function a(h,u,c){c!==0&&(i.drawArraysInstanced(n,h,u,c),t.update(u,n,c))}function o(h,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,u,0,c);let m=0;for(let g=0;g<c;g++)m+=u[g];t.update(m,n,1)}function l(h,u,c,f){if(c===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<h.length;g++)a(h[g],u[g],f[g]);else{m.multiDrawArraysInstancedWEBGL(n,h,0,u,0,f,0,c);let g=0;for(let v=0;v<c;v++)g+=u[v]*f[v];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function o0(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(E){return!(E!==Mn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let k=E===hs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==ci&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==qn&&!k)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",u=l(h);u!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let c=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),O=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:c,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:O,maxSamples:S}}function l0(i){let e=this,t=null,n=0,r=!1,s=!1,a=new ri,o=new vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(c,f){let m=c.length!==0||f||n!==0||r;return r=f,n=c.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(c,f){t=u(c,f,0)},this.setState=function(c,f,m){let g=c.clippingPlanes,v=c.clipIntersection,p=c.clipShadows,d=i.get(c);if(!r||g===null||g.length===0||s&&!p)s?u(null):h();else{let y=s?0:n,M=y*4,_=d.clippingState||null;l.value=_,_=u(g,f,M,m);for(let O=0;O!==M;++O)_[O]=t[O];d.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(c,f,m,g){let v=c!==null?c.length:0,p=null;if(v!==0){if(p=l.value,g!==!0||p===null){let d=m+v*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<d)&&(p=new Float32Array(d));for(let M=0,_=m;M!==v;++M,_+=4)a.copy(c[M]).applyMatrix4(y,o),a.normal.toArray(p,_),p[_+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function c0(i){let e=new WeakMap;function t(a,o){return o===jr?a.mapping=xr:o===zo&&(a.mapping=yr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===jr||o===zo)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let h=new ss(l.height);return h.fromEquirectangularTexture(i,a),e.set(a,h),a.addEventListener("dispose",r),t(h.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Ri=class extends wr{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,a=s+h*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ur=4,eh=[.125,.215,.35,.446,.526,.582],Bi=20,vo=new Ri,th=new st,xo=null,yo=0,_o=0,Mo=!1,Oi=(1+Math.sqrt(5))/2,cr=1/Oi,nh=[new K(-Oi,cr,0),new K(Oi,cr,0),new K(-cr,0,Oi),new K(cr,0,Oi),new K(0,Oi,-cr),new K(0,Oi,cr),new K(-1,1,-1),new K(1,1,-1),new K(-1,1,1),new K(1,1,1)],Sr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){xo=this._renderer.getRenderTarget(),yo=this._renderer.getActiveCubeFace(),_o=this._renderer.getActiveMipmapLevel(),Mo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(xo,yo,_o),this._renderer.xr.enabled=Mo,e.scissorTest=!1,qs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===xr||e.mapping===yr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),xo=this._renderer.getRenderTarget(),yo=this._renderer.getActiveCubeFace(),_o=this._renderer.getActiveMipmapLevel(),Mo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Kt,minFilter:Kt,generateMipmaps:!1,type:hs,format:Mn,colorSpace:Rr,depthBuffer:!1},r=ih(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ih(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=h0(s)),this._blurMaterial=u0(s,e,t)}return r}_compileMaterial(e){let t=new ht(this._lodPlanes[0],e);this._renderer.compile(t,vo)}_sceneToCubeUV(e,t,n,r){let o=new Vt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,c=u.autoClear,f=u.toneMapping;u.getClearColor(th),u.toneMapping=Si,u.autoClear=!1;let m=new wn({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),g=new ht(new Ci,m),v=!1,p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,v=!0):(m.color.copy(th),v=!0);for(let d=0;d<6;d++){let y=d%3;y===0?(o.up.set(0,l[d],0),o.lookAt(h[d],0,0)):y===1?(o.up.set(0,0,l[d]),o.lookAt(0,h[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,h[d]));let M=this._cubeSize;qs(r,y*M,d>2?M:0,M,M),u.setRenderTarget(r),v&&u.render(g,o),u.render(e,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=c,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===xr||e.mapping===yr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=sh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=rh());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new ht(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;qs(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,vo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=nh[(r-s-1)%nh.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,c=new ht(this._lodPlanes[r],h),f=h.uniforms,m=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*Bi-1),v=s/g,p=isFinite(s)?1+Math.floor(u*v):Bi;p>Bi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Bi}`);let d=[],y=0;for(let E=0;E<Bi;++E){let k=E/v,A=Math.exp(-k*k/2);d.push(A),E===0?y+=A:E<p&&(y+=2*A)}for(let E=0;E<d.length;E++)d[E]=d[E]/y;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;let _=this._sizeLods[r],O=3*_*(r>M-ur?r-M+ur:0),S=4*(this._cubeSize-_);qs(t,O,S,3*_,2*_),l.setRenderTarget(t),l.render(c,vo)}};function h0(i){let e=[],t=[],n=[],r=i,s=i-ur+1+eh.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let l=1/o;a>i-ur?l=eh[a-i+ur-1]:a===0&&(l=0),n.push(l);let h=1/(o-2),u=-h,c=1+h,f=[u,u,c,u,c,c,u,u,c,c,u,c],m=6,g=6,v=3,p=2,d=1,y=new Float32Array(v*g*m),M=new Float32Array(p*g*m),_=new Float32Array(d*g*m);for(let S=0;S<m;S++){let E=S%3*2/3-1,k=S>2?0:-1,A=[E,k,0,E+2/3,k,0,E+2/3,k+1,0,E,k,0,E+2/3,k+1,0,E,k+1,0];y.set(A,v*g*S),M.set(f,p*g*S);let T=[S,S,S,S,S,S];_.set(T,d*g*S)}let O=new Dt;O.setAttribute("position",new ct(y,v)),O.setAttribute("uv",new ct(M,p)),O.setAttribute("faceIndex",new ct(_,d)),e.push(O),r>ur&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ih(i,e,t){let n=new jt(i,e,t);return n.texture.mapping=wa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qs(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function u0(i,e,t){let n=new Float32Array(Bi),r=new K(0,1,0);return new Rt({name:"SphericalGaussianBlur",defines:{n:Bi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:ec(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function rh(){return new Rt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ec(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function sh(){return new Rt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ec(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wi,depthTest:!1,depthWrite:!1})}function ec(){return`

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
	`}function f0(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,h=l===jr||l===zo,u=l===xr||l===yr;if(h||u){let c=e.get(o),f=c!==void 0?c.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Sr(i)),c=h?t.fromEquirectangular(o,c):t.fromCubemap(o,c),c.texture.pmremVersion=o.pmremVersion,e.set(o,c),c.texture;if(c!==void 0)return c.texture;{let m=o.image;return h&&m&&m.height>0||u&&m&&r(m)?(t===null&&(t=new Sr(i)),c=h?t.fromEquirectangular(o):t.fromCubemap(o),c.texture.pmremVersion=o.pmremVersion,e.set(o,c),o.addEventListener("dispose",s),c.texture):null}}}return o}function r(o){let l=0,h=6;for(let u=0;u<h;u++)o[u]!==void 0&&l++;return l===h}function s(o){let l=o.target;l.removeEventListener("dispose",s);let h=e.get(l);h!==void 0&&(e.delete(l),h.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function d0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Xr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function p0(i,e,t,n){let r={},s=new WeakMap;function a(c){let f=c.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let v=f.morphAttributes[g];for(let p=0,d=v.length;p<d;p++)e.remove(v[p])}f.removeEventListener("dispose",a),delete r[f.id];let m=s.get(f);m&&(e.remove(m),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(c,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,t.memory.geometries++),f}function l(c){let f=c.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let m=c.morphAttributes;for(let g in m){let v=m[g];for(let p=0,d=v.length;p<d;p++)e.update(v[p],i.ARRAY_BUFFER)}}function h(c){let f=[],m=c.index,g=c.attributes.position,v=0;if(m!==null){let y=m.array;v=m.version;for(let M=0,_=y.length;M<_;M+=3){let O=y[M+0],S=y[M+1],E=y[M+2];f.push(O,S,S,E,E,O)}}else if(g!==void 0){let y=g.array;v=g.version;for(let M=0,_=y.length/3-1;M<_;M+=3){let O=M+0,S=M+1,E=M+2;f.push(O,S,S,E,E,O)}}else return;let p=new(Wh(f)?la:oa)(f,1);p.version=v;let d=s.get(c);d&&e.remove(d),s.set(c,p)}function u(c){let f=s.get(c);if(f){let m=c.index;m!==null&&f.version<m.version&&h(c)}else h(c);return s.get(c)}return{get:o,update:l,getWireframeAttribute:u}}function m0(i,e,t){let n;function r(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,m){i.drawElements(n,m,s,f*a),t.update(m,n,1)}function h(f,m,g){g!==0&&(i.drawElementsInstanced(n,m,s,f*a,g),t.update(m,n,g))}function u(f,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,s,f,0,g);let p=0;for(let d=0;d<g;d++)p+=m[d];t.update(p,n,1)}function c(f,m,g,v){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<f.length;d++)h(f[d]/a,m[d],v[d]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,s,f,0,v,0,g);let d=0;for(let y=0;y<g;y++)d+=m[y]*v[y];t.update(d,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=u,this.renderMultiDrawInstances=c}function g0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function v0(i,e,t){let n=new WeakMap,r=new yt;function s(a,o,l){let h=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,c=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==c){let A=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],M=0;m===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let _=o.attributes.position.count*M,O=1;_>e.maxTextureSize&&(O=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let S=new Float32Array(_*O*4*c),E=new aa(S,_,O,c);E.type=qn,E.needsUpdate=!0;let k=M*4;for(let T=0;T<c;T++){let D=p[T],C=d[T],F=y[T],b=_*O*4*T;for(let R=0;R<D.count;R++){let L=R*k;m===!0&&(r.fromBufferAttribute(D,R),S[b+L+0]=r.x,S[b+L+1]=r.y,S[b+L+2]=r.z,S[b+L+3]=0),g===!0&&(r.fromBufferAttribute(C,R),S[b+L+4]=r.x,S[b+L+5]=r.y,S[b+L+6]=r.z,S[b+L+7]=0),v===!0&&(r.fromBufferAttribute(F,R),S[b+L+8]=r.x,S[b+L+9]=r.y,S[b+L+10]=r.z,S[b+L+11]=F.itemSize===4?r.w:1)}}f={count:c,texture:E,size:new et(_,O)},n.set(o,f),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let v=0;v<h.length;v++)m+=h[v];let g=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function x0(i,e,t,n){let r=new WeakMap;function s(l){let h=n.render.frame,u=l.geometry,c=e.get(l,u);if(r.get(c)!==h&&(e.update(c),r.set(c,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return c}function a(){r=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:s,dispose:a}}var Xn=class extends Jt{constructor(e,t,n,r,s,a,o,l,h,u=dr){if(u!==dr&&u!==Mr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===dr&&(n=hi),n===void 0&&u===Mr&&(n=_r),super(null,r,s,a,o,l,u,n,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:xn,this.minFilter=l!==void 0?l:xn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Kh=new Jt,ah=new Xn(1,1),Zh=new aa,$h=new pl,Jh=new ca,oh=[],lh=[],ch=new Float32Array(16),hh=new Float32Array(9),uh=new Float32Array(4);function Ir(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=oh[r];if(s===void 0&&(s=new Float32Array(r),oh[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function en(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ea(i,e){let t=lh[e];t===void 0&&(t=new Int32Array(e),lh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function y0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function _0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2fv(this.addr,e),en(t,e)}}function M0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;i.uniform3fv(this.addr,e),en(t,e)}}function b0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4fv(this.addr,e),en(t,e)}}function w0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;uh.set(n),i.uniformMatrix2fv(this.addr,!1,uh),en(t,n)}}function S0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;hh.set(n),i.uniformMatrix3fv(this.addr,!1,hh),en(t,n)}}function T0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;ch.set(n),i.uniformMatrix4fv(this.addr,!1,ch),en(t,n)}}function A0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function E0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2iv(this.addr,e),en(t,e)}}function C0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3iv(this.addr,e),en(t,e)}}function R0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4iv(this.addr,e),en(t,e)}}function I0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function P0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2uiv(this.addr,e),en(t,e)}}function D0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3uiv(this.addr,e),en(t,e)}}function L0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4uiv(this.addr,e),en(t,e)}}function U0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(ah.compareFunction=Aa,s=ah):s=Kh,t.setTexture2D(e||s,r)}function N0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||$h,r)}function z0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Jh,r)}function F0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Zh,r)}function O0(i){switch(i){case 5126:return y0;case 35664:return _0;case 35665:return M0;case 35666:return b0;case 35674:return w0;case 35675:return S0;case 35676:return T0;case 5124:case 35670:return A0;case 35667:case 35671:return E0;case 35668:case 35672:return C0;case 35669:case 35673:return R0;case 5125:return I0;case 36294:return P0;case 36295:return D0;case 36296:return L0;case 35678:case 36198:case 36298:case 36306:case 35682:return U0;case 35679:case 36299:case 36307:return N0;case 35680:case 36300:case 36308:case 36293:return z0;case 36289:case 36303:case 36311:case 36292:return F0}}function k0(i,e){i.uniform1fv(this.addr,e)}function B0(i,e){let t=Ir(e,this.size,2);i.uniform2fv(this.addr,t)}function V0(i,e){let t=Ir(e,this.size,3);i.uniform3fv(this.addr,t)}function H0(i,e){let t=Ir(e,this.size,4);i.uniform4fv(this.addr,t)}function G0(i,e){let t=Ir(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function W0(i,e){let t=Ir(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function q0(i,e){let t=Ir(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function X0(i,e){i.uniform1iv(this.addr,e)}function Y0(i,e){i.uniform2iv(this.addr,e)}function K0(i,e){i.uniform3iv(this.addr,e)}function Z0(i,e){i.uniform4iv(this.addr,e)}function $0(i,e){i.uniform1uiv(this.addr,e)}function J0(i,e){i.uniform2uiv(this.addr,e)}function j0(i,e){i.uniform3uiv(this.addr,e)}function Q0(i,e){i.uniform4uiv(this.addr,e)}function eg(i,e,t){let n=this.cache,r=e.length,s=Ea(t,r);Qt(n,s)||(i.uniform1iv(this.addr,s),en(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Kh,s[a])}function tg(i,e,t){let n=this.cache,r=e.length,s=Ea(t,r);Qt(n,s)||(i.uniform1iv(this.addr,s),en(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||$h,s[a])}function ng(i,e,t){let n=this.cache,r=e.length,s=Ea(t,r);Qt(n,s)||(i.uniform1iv(this.addr,s),en(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Jh,s[a])}function ig(i,e,t){let n=this.cache,r=e.length,s=Ea(t,r);Qt(n,s)||(i.uniform1iv(this.addr,s),en(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Zh,s[a])}function rg(i){switch(i){case 5126:return k0;case 35664:return B0;case 35665:return V0;case 35666:return H0;case 35674:return G0;case 35675:return W0;case 35676:return q0;case 5124:case 35670:return X0;case 35667:case 35671:return Y0;case 35668:case 35672:return K0;case 35669:case 35673:return Z0;case 5125:return $0;case 36294:return J0;case 36295:return j0;case 36296:return Q0;case 35678:case 36198:case 36298:case 36306:case 35682:return eg;case 35679:case 36299:case 36307:return tg;case 35680:case 36300:case 36308:case 36293:return ng;case 36289:case 36303:case 36311:case 36292:return ig}}var ml=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=O0(t.type)}},gl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=rg(t.type)}},vl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},bo=/(\w+)(\])?(\[|\.)?/g;function fh(i,e){i.seq.push(e),i.map[e.id]=e}function sg(i,e,t){let n=i.name,r=n.length;for(bo.lastIndex=0;;){let s=bo.exec(n),a=bo.lastIndex,o=s[1],l=s[2]==="]",h=s[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===r){fh(t,h===void 0?new ml(o,i,e):new gl(o,i,e));break}else{let c=t.map[o];c===void 0&&(c=new vl(o),fh(t,c)),t=c}}}var mr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);sg(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function dh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ag=37297,og=0;function lg(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var ph=new vt;function cg(i){Pt._getMatrix(ph,Pt.workingColorSpace,i);let e=`mat3( ${ph.elements.map(t=>t.toFixed(4))} )`;switch(Pt.getTransfer(i)){case Ta:return[e,"LinearTransferOETF"];case zt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function mh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+lg(i.getShaderSource(e),a)}else return r}function hg(i,e){let t=cg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ug(i,e){let t;switch(e){case Mf:t="Linear";break;case bf:t="Reinhard";break;case wf:t="Cineon";break;case Sf:t="ACESFilmic";break;case Af:t="AgX";break;case Ef:t="Neutral";break;case Tf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Xs=new K;function fg(){Pt.getLuminanceCoefficients(Xs);let i=Xs.x.toFixed(4),e=Xs.y.toFixed(4),t=Xs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yr).join(`
`)}function pg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function mg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Yr(i){return i!==""}function gh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function vh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var gg=/^[ \t]*#include +<([\w\d./]+)>/gm;function xl(i){return i.replace(gg,xg)}var vg=new Map;function xg(i,e){let t=dt[e];if(t===void 0){let n=vg.get(e);if(n!==void 0)t=dt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return xl(t)}var yg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xh(i){return i.replace(yg,_g)}function _g(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function yh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Mg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Uh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Vl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ii&&(e="SHADOWMAP_TYPE_VSM"),e}function bg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case xr:case yr:e="ENVMAP_TYPE_CUBE";break;case wa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function wg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case yr:e="ENVMAP_MODE_REFRACTION";break}return e}function Sg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Wl:e="ENVMAP_BLENDING_MULTIPLY";break;case yf:e="ENVMAP_BLENDING_MIX";break;case _f:e="ENVMAP_BLENDING_ADD";break}return e}function Tg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Ag(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Mg(t),h=bg(t),u=wg(t),c=Sg(t),f=Tg(t),m=dg(t),g=pg(s),v=r.createProgram(),p,d,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Yr).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Yr).join(`
`),d.length>0&&(d+=`
`)):(p=[yh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yr).join(`
`),d=[yh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Si?"#define TONE_MAPPING":"",t.toneMapping!==Si?dt.tonemapping_pars_fragment:"",t.toneMapping!==Si?ug("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,hg("linearToOutputTexel",t.outputColorSpace),fg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Yr).join(`
`)),a=xl(a),a=gh(a,t),a=vh(a,t),o=xl(o),o=gh(o,t),o=vh(o,t),a=xh(a),o=xh(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",t.glslVersion===Dc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Dc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let M=y+p+a,_=y+d+o,O=dh(r,r.VERTEX_SHADER,M),S=dh(r,r.FRAGMENT_SHADER,_);r.attachShader(v,O),r.attachShader(v,S),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function E(D){if(i.debug.checkShaderErrors){let C=r.getProgramInfoLog(v).trim(),F=r.getShaderInfoLog(O).trim(),b=r.getShaderInfoLog(S).trim(),R=!0,L=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(R=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,O,S);else{let x=mh(r,O,"vertex"),U=mh(r,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+C+`
`+x+`
`+U)}else C!==""?console.warn("THREE.WebGLProgram: Program Info Log:",C):(F===""||b==="")&&(L=!1);L&&(D.diagnostics={runnable:R,programLog:C,vertexShader:{log:F,prefix:p},fragmentShader:{log:b,prefix:d}})}r.deleteShader(O),r.deleteShader(S),k=new mr(r,v),A=mg(r,v)}let k;this.getUniforms=function(){return k===void 0&&E(this),k};let A;this.getAttributes=function(){return A===void 0&&E(this),A};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=r.getProgramParameter(v,ag)),T},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=og++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=O,this.fragmentShader=S,this}var Eg=0,yl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new _l(e),t.set(e,n)),n}},_l=class{constructor(e){this.id=Eg++,this.code=e,this.usedTimes=0}};function Cg(i,e,t,n,r,s,a){let o=new is,l=new yl,h=new Set,u=[],c=r.logarithmicDepthBuffer,f=r.vertexTextures,m=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(A){return h.add(A),A===0?"uv":`uv${A}`}function p(A,T,D,C,F){let b=C.fog,R=F.geometry,L=A.isMeshStandardMaterial?C.environment:null,x=(A.isMeshStandardMaterial?t:e).get(A.envMap||L),U=x&&x.mapping===wa?x.image.height:null,J=g[A.type];A.precision!==null&&(m=r.getMaxPrecision(A.precision),m!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",m,"instead."));let ee=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,H=ee!==void 0?ee.length:0,q=0;R.morphAttributes.position!==void 0&&(q=1),R.morphAttributes.normal!==void 0&&(q=2),R.morphAttributes.color!==void 0&&(q=3);let te,G,z,$;if(J){let ft=Gn[J];te=ft.vertexShader,G=ft.fragmentShader}else te=A.vertexShader,G=A.fragmentShader,l.update(A),z=l.getVertexShaderID(A),$=l.getFragmentShaderID(A);let B=i.getRenderTarget(),Y=i.state.buffers.depth.getReversed(),he=F.isInstancedMesh===!0,Se=F.isBatchedMesh===!0,Ge=!!A.map,ce=!!A.matcap,ye=!!x,N=!!A.aoMap,Re=!!A.lightMap,fe=!!A.bumpMap,Ee=!!A.normalMap,de=!!A.displacementMap,Le=!!A.emissiveMap,me=!!A.metalnessMap,P=!!A.roughnessMap,w=A.anisotropy>0,W=A.clearcoat>0,X=A.dispersion>0,oe=A.iridescence>0,re=A.sheen>0,Pe=A.transmission>0,be=w&&!!A.anisotropyMap,Te=W&&!!A.clearcoatMap,$e=W&&!!A.clearcoatNormalMap,Ae=W&&!!A.clearcoatRoughnessMap,De=oe&&!!A.iridescenceMap,He=oe&&!!A.iridescenceThicknessMap,Xe=re&&!!A.sheenColorMap,Fe=re&&!!A.sheenRoughnessMap,qe=!!A.specularMap,Qe=!!A.specularColorMap,ut=!!A.specularIntensityMap,j=Pe&&!!A.transmissionMap,Ie=Pe&&!!A.thicknessMap,le=!!A.gradientMap,xe=!!A.alphaMap,_e=A.alphaTest>0,ue=!!A.alphaHash,we=!!A.extensions,At=Si;A.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(At=i.toneMapping);let gt={shaderID:J,shaderType:A.type,shaderName:A.name,vertexShader:te,fragmentShader:G,defines:A.defines,customVertexShaderID:z,customFragmentShaderID:$,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:m,batching:Se,batchingColor:Se&&F._colorsTexture!==null,instancing:he,instancingColor:he&&F.instanceColor!==null,instancingMorph:he&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:B===null?i.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Rr,alphaToCoverage:!!A.alphaToCoverage,map:Ge,matcap:ce,envMap:ye,envMapMode:ye&&x.mapping,envMapCubeUVHeight:U,aoMap:N,lightMap:Re,bumpMap:fe,normalMap:Ee,displacementMap:f&&de,emissiveMap:Le,normalMapObjectSpace:Ee&&A.normalMapType===Pf,normalMapTangentSpace:Ee&&A.normalMapType===jl,metalnessMap:me,roughnessMap:P,anisotropy:w,anisotropyMap:be,clearcoat:W,clearcoatMap:Te,clearcoatNormalMap:$e,clearcoatRoughnessMap:Ae,dispersion:X,iridescence:oe,iridescenceMap:De,iridescenceThicknessMap:He,sheen:re,sheenColorMap:Xe,sheenRoughnessMap:Fe,specularMap:qe,specularColorMap:Qe,specularIntensityMap:ut,transmission:Pe,transmissionMap:j,thicknessMap:Ie,gradientMap:le,opaque:A.transparent===!1&&A.blending===fr&&A.alphaToCoverage===!1,alphaMap:xe,alphaTest:_e,alphaHash:ue,combine:A.combine,mapUv:Ge&&v(A.map.channel),aoMapUv:N&&v(A.aoMap.channel),lightMapUv:Re&&v(A.lightMap.channel),bumpMapUv:fe&&v(A.bumpMap.channel),normalMapUv:Ee&&v(A.normalMap.channel),displacementMapUv:de&&v(A.displacementMap.channel),emissiveMapUv:Le&&v(A.emissiveMap.channel),metalnessMapUv:me&&v(A.metalnessMap.channel),roughnessMapUv:P&&v(A.roughnessMap.channel),anisotropyMapUv:be&&v(A.anisotropyMap.channel),clearcoatMapUv:Te&&v(A.clearcoatMap.channel),clearcoatNormalMapUv:$e&&v(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&v(A.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&v(A.iridescenceMap.channel),iridescenceThicknessMapUv:He&&v(A.iridescenceThicknessMap.channel),sheenColorMapUv:Xe&&v(A.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&v(A.sheenRoughnessMap.channel),specularMapUv:qe&&v(A.specularMap.channel),specularColorMapUv:Qe&&v(A.specularColorMap.channel),specularIntensityMapUv:ut&&v(A.specularIntensityMap.channel),transmissionMapUv:j&&v(A.transmissionMap.channel),thicknessMapUv:Ie&&v(A.thicknessMap.channel),alphaMapUv:xe&&v(A.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(Ee||w),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!R.attributes.uv&&(Ge||xe),fog:!!b,useFog:A.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:c,reverseDepthBuffer:Y,skinning:F.isSkinnedMesh===!0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:q,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:At,decodeVideoTexture:Ge&&A.map.isVideoTexture===!0&&Pt.getTransfer(A.map.colorSpace)===zt,decodeVideoTextureEmissive:Le&&A.emissiveMap.isVideoTexture===!0&&Pt.getTransfer(A.emissiveMap.colorSpace)===zt,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Wt,flipSided:A.side===sn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:we&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&A.extensions.multiDraw===!0||Se)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return gt.vertexUv1s=h.has(1),gt.vertexUv2s=h.has(2),gt.vertexUv3s=h.has(3),h.clear(),gt}function d(A){let T=[];if(A.shaderID?T.push(A.shaderID):(T.push(A.customVertexShaderID),T.push(A.customFragmentShaderID)),A.defines!==void 0)for(let D in A.defines)T.push(D),T.push(A.defines[D]);return A.isRawShaderMaterial===!1&&(y(T,A),M(T,A),T.push(i.outputColorSpace)),T.push(A.customProgramCacheKey),T.join()}function y(A,T){A.push(T.precision),A.push(T.outputColorSpace),A.push(T.envMapMode),A.push(T.envMapCubeUVHeight),A.push(T.mapUv),A.push(T.alphaMapUv),A.push(T.lightMapUv),A.push(T.aoMapUv),A.push(T.bumpMapUv),A.push(T.normalMapUv),A.push(T.displacementMapUv),A.push(T.emissiveMapUv),A.push(T.metalnessMapUv),A.push(T.roughnessMapUv),A.push(T.anisotropyMapUv),A.push(T.clearcoatMapUv),A.push(T.clearcoatNormalMapUv),A.push(T.clearcoatRoughnessMapUv),A.push(T.iridescenceMapUv),A.push(T.iridescenceThicknessMapUv),A.push(T.sheenColorMapUv),A.push(T.sheenRoughnessMapUv),A.push(T.specularMapUv),A.push(T.specularColorMapUv),A.push(T.specularIntensityMapUv),A.push(T.transmissionMapUv),A.push(T.thicknessMapUv),A.push(T.combine),A.push(T.fogExp2),A.push(T.sizeAttenuation),A.push(T.morphTargetsCount),A.push(T.morphAttributeCount),A.push(T.numDirLights),A.push(T.numPointLights),A.push(T.numSpotLights),A.push(T.numSpotLightMaps),A.push(T.numHemiLights),A.push(T.numRectAreaLights),A.push(T.numDirLightShadows),A.push(T.numPointLightShadows),A.push(T.numSpotLightShadows),A.push(T.numSpotLightShadowsWithMaps),A.push(T.numLightProbes),A.push(T.shadowMapType),A.push(T.toneMapping),A.push(T.numClippingPlanes),A.push(T.numClipIntersection),A.push(T.depthPacking)}function M(A,T){o.disableAll(),T.supportsVertexTextures&&o.enable(0),T.instancing&&o.enable(1),T.instancingColor&&o.enable(2),T.instancingMorph&&o.enable(3),T.matcap&&o.enable(4),T.envMap&&o.enable(5),T.normalMapObjectSpace&&o.enable(6),T.normalMapTangentSpace&&o.enable(7),T.clearcoat&&o.enable(8),T.iridescence&&o.enable(9),T.alphaTest&&o.enable(10),T.vertexColors&&o.enable(11),T.vertexAlphas&&o.enable(12),T.vertexUv1s&&o.enable(13),T.vertexUv2s&&o.enable(14),T.vertexUv3s&&o.enable(15),T.vertexTangents&&o.enable(16),T.anisotropy&&o.enable(17),T.alphaHash&&o.enable(18),T.batching&&o.enable(19),T.dispersion&&o.enable(20),T.batchingColor&&o.enable(21),A.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reverseDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),A.push(o.mask)}function _(A){let T=g[A.type],D;if(T){let C=Gn[T];D=xd.clone(C.uniforms)}else D=A.uniforms;return D}function O(A,T){let D;for(let C=0,F=u.length;C<F;C++){let b=u[C];if(b.cacheKey===T){D=b,++D.usedTimes;break}}return D===void 0&&(D=new Ag(i,T,A,s),u.push(D)),D}function S(A){if(--A.usedTimes===0){let T=u.indexOf(A);u[T]=u[u.length-1],u.pop(),A.destroy()}}function E(A){l.remove(A)}function k(){l.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:_,acquireProgram:O,releaseProgram:S,releaseShaderCache:E,programs:u,dispose:k}}function Rg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Ig(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function _h(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Mh(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(c,f,m,g,v,p){let d=i[e];return d===void 0?(d={id:c.id,object:c,geometry:f,material:m,groupOrder:g,renderOrder:c.renderOrder,z:v,group:p},i[e]=d):(d.id=c.id,d.object=c,d.geometry=f,d.material=m,d.groupOrder=g,d.renderOrder=c.renderOrder,d.z=v,d.group=p),e++,d}function o(c,f,m,g,v,p){let d=a(c,f,m,g,v,p);m.transmission>0?n.push(d):m.transparent===!0?r.push(d):t.push(d)}function l(c,f,m,g,v,p){let d=a(c,f,m,g,v,p);m.transmission>0?n.unshift(d):m.transparent===!0?r.unshift(d):t.unshift(d)}function h(c,f){t.length>1&&t.sort(c||Ig),n.length>1&&n.sort(f||_h),r.length>1&&r.sort(f||_h)}function u(){for(let c=e,f=i.length;c<f;c++){let m=i[c];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:u,sort:h}}function Pg(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new Mh,i.set(n,[a])):r>=s.length?(a=new Mh,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Dg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new K,color:new st};break;case"SpotLight":t={position:new K,direction:new K,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new K,color:new st,distance:0,decay:0};break;case"HemisphereLight":t={direction:new K,skyColor:new st,groundColor:new st};break;case"RectAreaLight":t={color:new st,position:new K,halfWidth:new K,halfHeight:new K};break}return i[e.id]=t,t}}}function Lg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Ug=0;function Ng(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function zg(i){let e=new Dg,t=Lg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new K);let r=new K,s=new _t,a=new _t;function o(h){let u=0,c=0,f=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let m=0,g=0,v=0,p=0,d=0,y=0,M=0,_=0,O=0,S=0,E=0;h.sort(Ng);for(let A=0,T=h.length;A<T;A++){let D=h[A],C=D.color,F=D.intensity,b=D.distance,R=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=C.r*F,c+=C.g*F,f+=C.b*F;else if(D.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(D.sh.coefficients[L],F);E++}else if(D.isDirectionalLight){let L=e.get(D);if(L.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let x=D.shadow,U=t.get(D);U.shadowIntensity=x.intensity,U.shadowBias=x.bias,U.shadowNormalBias=x.normalBias,U.shadowRadius=x.radius,U.shadowMapSize=x.mapSize,n.directionalShadow[m]=U,n.directionalShadowMap[m]=R,n.directionalShadowMatrix[m]=D.shadow.matrix,y++}n.directional[m]=L,m++}else if(D.isSpotLight){let L=e.get(D);L.position.setFromMatrixPosition(D.matrixWorld),L.color.copy(C).multiplyScalar(F),L.distance=b,L.coneCos=Math.cos(D.angle),L.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),L.decay=D.decay,n.spot[v]=L;let x=D.shadow;if(D.map&&(n.spotLightMap[O]=D.map,O++,x.updateMatrices(D),D.castShadow&&S++),n.spotLightMatrix[v]=x.matrix,D.castShadow){let U=t.get(D);U.shadowIntensity=x.intensity,U.shadowBias=x.bias,U.shadowNormalBias=x.normalBias,U.shadowRadius=x.radius,U.shadowMapSize=x.mapSize,n.spotShadow[v]=U,n.spotShadowMap[v]=R,_++}v++}else if(D.isRectAreaLight){let L=e.get(D);L.color.copy(C).multiplyScalar(F),L.halfWidth.set(D.width*.5,0,0),L.halfHeight.set(0,D.height*.5,0),n.rectArea[p]=L,p++}else if(D.isPointLight){let L=e.get(D);if(L.color.copy(D.color).multiplyScalar(D.intensity),L.distance=D.distance,L.decay=D.decay,D.castShadow){let x=D.shadow,U=t.get(D);U.shadowIntensity=x.intensity,U.shadowBias=x.bias,U.shadowNormalBias=x.normalBias,U.shadowRadius=x.radius,U.shadowMapSize=x.mapSize,U.shadowCameraNear=x.camera.near,U.shadowCameraFar=x.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=R,n.pointShadowMatrix[g]=D.shadow.matrix,M++}n.point[g]=L,g++}else if(D.isHemisphereLight){let L=e.get(D);L.skyColor.copy(D.color).multiplyScalar(F),L.groundColor.copy(D.groundColor).multiplyScalar(F),n.hemi[d]=L,d++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=We.LTC_FLOAT_1,n.rectAreaLTC2=We.LTC_FLOAT_2):(n.rectAreaLTC1=We.LTC_HALF_1,n.rectAreaLTC2=We.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=c,n.ambient[2]=f;let k=n.hash;(k.directionalLength!==m||k.pointLength!==g||k.spotLength!==v||k.rectAreaLength!==p||k.hemiLength!==d||k.numDirectionalShadows!==y||k.numPointShadows!==M||k.numSpotShadows!==_||k.numSpotMaps!==O||k.numLightProbes!==E)&&(n.directional.length=m,n.spot.length=v,n.rectArea.length=p,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+O-S,n.spotLightMap.length=O,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=E,k.directionalLength=m,k.pointLength=g,k.spotLength=v,k.rectAreaLength=p,k.hemiLength=d,k.numDirectionalShadows=y,k.numPointShadows=M,k.numSpotShadows=_,k.numSpotMaps=O,k.numLightProbes=E,n.version=Ug++)}function l(h,u){let c=0,f=0,m=0,g=0,v=0,p=u.matrixWorldInverse;for(let d=0,y=h.length;d<y;d++){let M=h[d];if(M.isDirectionalLight){let _=n.directional[c];_.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(p),c++}else if(M.isSpotLight){let _=n.spot[m];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(p),m++}else if(M.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),a.identity(),s.copy(M.matrixWorld),s.premultiply(p),a.extractRotation(s),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){let _=n.hemi[v];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(p),v++}}}return{setup:o,setupView:l,state:n}}function bh(i){let e=new zg(i),t=[],n=[];function r(u){h.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:h,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Fg(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new bh(i),e.set(r,[o])):s>=a.length?(o=new bh(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var os=class extends fi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Rf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ml=class extends fi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Og=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kg=`uniform sampler2D shadow_pass;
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
}`;function Bg(i,e,t){let n=new as,r=new et,s=new et,a=new yt,o=new os({depthPacking:If}),l=new Ml,h={},u=t.maxTextureSize,c={[Ti]:sn,[sn]:Ti,[Wt]:Wt},f=new Rt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:Og,fragmentShader:kg}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let g=new Dt;g.setAttribute("position",new ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ht(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uh;let d=this.type;this.render=function(S,E,k){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;let A=i.getRenderTarget(),T=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),C=i.state;C.setBlending(wi),C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let F=d!==ii&&this.type===ii,b=d===ii&&this.type!==ii;for(let R=0,L=S.length;R<L;R++){let x=S[R],U=x.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",x,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);let J=U.getFrameExtents();if(r.multiply(J),s.copy(U.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/J.x),r.x=s.x*J.x,U.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/J.y),r.y=s.y*J.y,U.mapSize.y=s.y)),U.map===null||F===!0||b===!0){let H=this.type!==ii?{minFilter:xn,magFilter:xn}:{};U.map!==null&&U.map.dispose(),U.map=new jt(r.x,r.y,H),U.map.texture.name=x.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();let ee=U.getViewportCount();for(let H=0;H<ee;H++){let q=U.getViewport(H);a.set(s.x*q.x,s.y*q.y,s.x*q.z,s.y*q.w),C.viewport(a),U.updateMatrices(x,H),n=U.getFrustum(),_(E,k,U.camera,x,this.type)}U.isPointLightShadow!==!0&&this.type===ii&&y(U,k),U.needsUpdate=!1}d=this.type,p.needsUpdate=!1,i.setRenderTarget(A,T,D)};function y(S,E){let k=e.update(v);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new jt(r.x,r.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(E,null,k,f,v,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value=S.mapSize,m.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(E,null,k,m,v,null)}function M(S,E,k,A){let T=null,D=k.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)T=D;else if(T=k.isPointLight===!0?l:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let C=T.uuid,F=E.uuid,b=h[C];b===void 0&&(b={},h[C]=b);let R=b[F];R===void 0&&(R=T.clone(),b[F]=R,E.addEventListener("dispose",O)),T=R}if(T.visible=E.visible,T.wireframe=E.wireframe,A===ii?T.side=E.shadowSide!==null?E.shadowSide:E.side:T.side=E.shadowSide!==null?E.shadowSide:c[E.side],T.alphaMap=E.alphaMap,T.alphaTest=E.alphaTest,T.map=E.map,T.clipShadows=E.clipShadows,T.clippingPlanes=E.clippingPlanes,T.clipIntersection=E.clipIntersection,T.displacementMap=E.displacementMap,T.displacementScale=E.displacementScale,T.displacementBias=E.displacementBias,T.wireframeLinewidth=E.wireframeLinewidth,T.linewidth=E.linewidth,k.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let C=i.properties.get(T);C.light=k}return T}function _(S,E,k,A,T){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&T===ii)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,S.matrixWorld);let F=e.update(S),b=S.material;if(Array.isArray(b)){let R=F.groups;for(let L=0,x=R.length;L<x;L++){let U=R[L],J=b[U.materialIndex];if(J&&J.visible){let ee=M(S,J,A,T);S.onBeforeShadow(i,S,E,k,F,ee,U),i.renderBufferDirect(k,null,F,ee,S,U),S.onAfterShadow(i,S,E,k,F,ee,U)}}}else if(b.visible){let R=M(S,b,A,T);S.onBeforeShadow(i,S,E,k,F,R,null),i.renderBufferDirect(k,null,F,R,S,null),S.onAfterShadow(i,S,E,k,F,R,null)}}let C=S.children;for(let F=0,b=C.length;F<b;F++)_(C[F],E,k,A,T)}function O(S){S.target.removeEventListener("dispose",O);for(let k in h){let A=h[k],T=S.target.uuid;T in A&&(A[T].dispose(),delete A[T])}}}var Vg={[Ro]:Io,[Po]:Uo,[Do]:No,[vr]:Lo,[Io]:Ro,[Uo]:Po,[No]:Do,[Lo]:vr};function Hg(i,e){function t(){let j=!1,Ie=new yt,le=null,xe=new yt(0,0,0,0);return{setMask:function(_e){le!==_e&&!j&&(i.colorMask(_e,_e,_e,_e),le=_e)},setLocked:function(_e){j=_e},setClear:function(_e,ue,we,At,gt){gt===!0&&(_e*=At,ue*=At,we*=At),Ie.set(_e,ue,we,At),xe.equals(Ie)===!1&&(i.clearColor(_e,ue,we,At),xe.copy(Ie))},reset:function(){j=!1,le=null,xe.set(-1,0,0,0)}}}function n(){let j=!1,Ie=!1,le=null,xe=null,_e=null;return{setReversed:function(ue){if(Ie!==ue){let we=e.get("EXT_clip_control");Ie?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT);let At=_e;_e=null,this.setClear(At)}Ie=ue},getReversed:function(){return Ie},setTest:function(ue){ue?B(i.DEPTH_TEST):Y(i.DEPTH_TEST)},setMask:function(ue){le!==ue&&!j&&(i.depthMask(ue),le=ue)},setFunc:function(ue){if(Ie&&(ue=Vg[ue]),xe!==ue){switch(ue){case Ro:i.depthFunc(i.NEVER);break;case Io:i.depthFunc(i.ALWAYS);break;case Po:i.depthFunc(i.LESS);break;case vr:i.depthFunc(i.LEQUAL);break;case Do:i.depthFunc(i.EQUAL);break;case Lo:i.depthFunc(i.GEQUAL);break;case Uo:i.depthFunc(i.GREATER);break;case No:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xe=ue}},setLocked:function(ue){j=ue},setClear:function(ue){_e!==ue&&(Ie&&(ue=1-ue),i.clearDepth(ue),_e=ue)},reset:function(){j=!1,le=null,xe=null,_e=null,Ie=!1}}}function r(){let j=!1,Ie=null,le=null,xe=null,_e=null,ue=null,we=null,At=null,gt=null;return{setTest:function(ft){j||(ft?B(i.STENCIL_TEST):Y(i.STENCIL_TEST))},setMask:function(ft){Ie!==ft&&!j&&(i.stencilMask(ft),Ie=ft)},setFunc:function(ft,mt,Ye){(le!==ft||xe!==mt||_e!==Ye)&&(i.stencilFunc(ft,mt,Ye),le=ft,xe=mt,_e=Ye)},setOp:function(ft,mt,Ye){(ue!==ft||we!==mt||At!==Ye)&&(i.stencilOp(ft,mt,Ye),ue=ft,we=mt,At=Ye)},setLocked:function(ft){j=ft},setClear:function(ft){gt!==ft&&(i.clearStencil(ft),gt=ft)},reset:function(){j=!1,Ie=null,le=null,xe=null,_e=null,ue=null,we=null,At=null,gt=null}}}let s=new t,a=new n,o=new r,l=new WeakMap,h=new WeakMap,u={},c={},f=new WeakMap,m=[],g=null,v=!1,p=null,d=null,y=null,M=null,_=null,O=null,S=null,E=new st(0,0,0),k=0,A=!1,T=null,D=null,C=null,F=null,b=null,R=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,x=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(x=parseFloat(/^WebGL (\d)/.exec(U)[1]),L=x>=1):U.indexOf("OpenGL ES")!==-1&&(x=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),L=x>=2);let J=null,ee={},H=i.getParameter(i.SCISSOR_BOX),q=i.getParameter(i.VIEWPORT),te=new yt().fromArray(H),G=new yt().fromArray(q);function z(j,Ie,le,xe){let _e=new Uint8Array(4),ue=i.createTexture();i.bindTexture(j,ue),i.texParameteri(j,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(j,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let we=0;we<le;we++)j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?i.texImage3D(Ie,0,i.RGBA,1,1,xe,0,i.RGBA,i.UNSIGNED_BYTE,_e):i.texImage2D(Ie+we,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_e);return ue}let $={};$[i.TEXTURE_2D]=z(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),B(i.DEPTH_TEST),a.setFunc(vr),fe(!1),Ee(Tc),B(i.CULL_FACE),N(wi);function B(j){u[j]!==!0&&(i.enable(j),u[j]=!0)}function Y(j){u[j]!==!1&&(i.disable(j),u[j]=!1)}function he(j,Ie){return c[j]!==Ie?(i.bindFramebuffer(j,Ie),c[j]=Ie,j===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=Ie),j===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=Ie),!0):!1}function Se(j,Ie){let le=m,xe=!1;if(j){le=f.get(Ie),le===void 0&&(le=[],f.set(Ie,le));let _e=j.textures;if(le.length!==_e.length||le[0]!==i.COLOR_ATTACHMENT0){for(let ue=0,we=_e.length;ue<we;ue++)le[ue]=i.COLOR_ATTACHMENT0+ue;le.length=_e.length,xe=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,xe=!0);xe&&i.drawBuffers(le)}function Ge(j){return g!==j?(i.useProgram(j),g=j,!0):!1}let ce={[si]:i.FUNC_ADD,[rf]:i.FUNC_SUBTRACT,[sf]:i.FUNC_REVERSE_SUBTRACT};ce[af]=i.MIN,ce[of]=i.MAX;let ye={[Gl]:i.ZERO,[ba]:i.ONE,[lf]:i.SRC_COLOR,[Co]:i.SRC_ALPHA,[pf]:i.SRC_ALPHA_SATURATE,[ff]:i.DST_COLOR,[hf]:i.DST_ALPHA,[cf]:i.ONE_MINUS_SRC_COLOR,[Jr]:i.ONE_MINUS_SRC_ALPHA,[df]:i.ONE_MINUS_DST_COLOR,[uf]:i.ONE_MINUS_DST_ALPHA,[mf]:i.CONSTANT_COLOR,[gf]:i.ONE_MINUS_CONSTANT_COLOR,[vf]:i.CONSTANT_ALPHA,[xf]:i.ONE_MINUS_CONSTANT_ALPHA};function N(j,Ie,le,xe,_e,ue,we,At,gt,ft){if(j===wi){v===!0&&(Y(i.BLEND),v=!1);return}if(v===!1&&(B(i.BLEND),v=!0),j!==Hl){if(j!==p||ft!==A){if((d!==si||_!==si)&&(i.blendEquation(i.FUNC_ADD),d=si,_=si),ft)switch(j){case fr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gr:i.blendFunc(i.ONE,i.ONE);break;case Ac:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ec:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case fr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ac:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ec:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}y=null,M=null,O=null,S=null,E.set(0,0,0),k=0,p=j,A=ft}return}_e=_e||Ie,ue=ue||le,we=we||xe,(Ie!==d||_e!==_)&&(i.blendEquationSeparate(ce[Ie],ce[_e]),d=Ie,_=_e),(le!==y||xe!==M||ue!==O||we!==S)&&(i.blendFuncSeparate(ye[le],ye[xe],ye[ue],ye[we]),y=le,M=xe,O=ue,S=we),(At.equals(E)===!1||gt!==k)&&(i.blendColor(At.r,At.g,At.b,gt),E.copy(At),k=gt),p=j,A=!1}function Re(j,Ie){j.side===Wt?Y(i.CULL_FACE):B(i.CULL_FACE);let le=j.side===sn;Ie&&(le=!le),fe(le),j.blending===fr&&j.transparent===!1?N(wi):N(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),a.setFunc(j.depthFunc),a.setTest(j.depthTest),a.setMask(j.depthWrite),s.setMask(j.colorWrite);let xe=j.stencilWrite;o.setTest(xe),xe&&(o.setMask(j.stencilWriteMask),o.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),o.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),Le(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?B(i.SAMPLE_ALPHA_TO_COVERAGE):Y(i.SAMPLE_ALPHA_TO_COVERAGE)}function fe(j){T!==j&&(j?i.frontFace(i.CW):i.frontFace(i.CCW),T=j)}function Ee(j){j!==tf?(B(i.CULL_FACE),j!==D&&(j===Tc?i.cullFace(i.BACK):j===nf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Y(i.CULL_FACE),D=j}function de(j){j!==C&&(L&&i.lineWidth(j),C=j)}function Le(j,Ie,le){j?(B(i.POLYGON_OFFSET_FILL),(F!==Ie||b!==le)&&(i.polygonOffset(Ie,le),F=Ie,b=le)):Y(i.POLYGON_OFFSET_FILL)}function me(j){j?B(i.SCISSOR_TEST):Y(i.SCISSOR_TEST)}function P(j){j===void 0&&(j=i.TEXTURE0+R-1),J!==j&&(i.activeTexture(j),J=j)}function w(j,Ie,le){le===void 0&&(J===null?le=i.TEXTURE0+R-1:le=J);let xe=ee[le];xe===void 0&&(xe={type:void 0,texture:void 0},ee[le]=xe),(xe.type!==j||xe.texture!==Ie)&&(J!==le&&(i.activeTexture(le),J=le),i.bindTexture(j,Ie||$[j]),xe.type=j,xe.texture=Ie)}function W(){let j=ee[J];j!==void 0&&j.type!==void 0&&(i.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function X(){try{i.compressedTexImage2D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function oe(){try{i.compressedTexImage3D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function re(){try{i.texSubImage2D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Pe(){try{i.texSubImage3D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function be(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Te(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function $e(){try{i.texStorage2D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ae(){try{i.texStorage3D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function De(){try{i.texImage2D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function He(){try{i.texImage3D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Xe(j){te.equals(j)===!1&&(i.scissor(j.x,j.y,j.z,j.w),te.copy(j))}function Fe(j){G.equals(j)===!1&&(i.viewport(j.x,j.y,j.z,j.w),G.copy(j))}function qe(j,Ie){let le=h.get(Ie);le===void 0&&(le=new WeakMap,h.set(Ie,le));let xe=le.get(j);xe===void 0&&(xe=i.getUniformBlockIndex(Ie,j.name),le.set(j,xe))}function Qe(j,Ie){let xe=h.get(Ie).get(j);l.get(Ie)!==xe&&(i.uniformBlockBinding(Ie,xe,j.__bindingPointIndex),l.set(Ie,xe))}function ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},J=null,ee={},c={},f=new WeakMap,m=[],g=null,v=!1,p=null,d=null,y=null,M=null,_=null,O=null,S=null,E=new st(0,0,0),k=0,A=!1,T=null,D=null,C=null,F=null,b=null,te.set(0,0,i.canvas.width,i.canvas.height),G.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:B,disable:Y,bindFramebuffer:he,drawBuffers:Se,useProgram:Ge,setBlending:N,setMaterial:Re,setFlipSided:fe,setCullFace:Ee,setLineWidth:de,setPolygonOffset:Le,setScissorTest:me,activeTexture:P,bindTexture:w,unbindTexture:W,compressedTexImage2D:X,compressedTexImage3D:oe,texImage2D:De,texImage3D:He,updateUBOMapping:qe,uniformBlockBinding:Qe,texStorage2D:$e,texStorage3D:Ae,texSubImage2D:re,texSubImage3D:Pe,compressedTexSubImage2D:be,compressedTexSubImage3D:Te,scissor:Xe,viewport:Fe,reset:ut}}function wh(i,e,t,n){let r=Gg(n);switch(t){case kh:return i*e;case Vh:return i*e;case Hh:return i*e*2;case Kl:return i*e/r.components*r.byteLength;case Zl:return i*e/r.components*r.byteLength;case Sa:return i*e*2/r.components*r.byteLength;case $l:return i*e*2/r.components*r.byteLength;case Bh:return i*e*3/r.components*r.byteLength;case Mn:return i*e*4/r.components*r.byteLength;case Jl:return i*e*4/r.components*r.byteLength;case js:case Qs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ea:case ta:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ko:case Vo:return Math.max(i,16)*Math.max(e,8)/4;case Oo:case Bo:return Math.max(i,8)*Math.max(e,8)/2;case Ho:case Go:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Yo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ko:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Zo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case $o:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Jo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case jo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Qo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case el:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case tl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case nl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case il:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case rl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case na:case sl:case al:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Gh:case ol:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ll:case cl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Gg(i){switch(i){case ci:case zh:return{byteLength:1,components:1};case Qr:case Fh:case hs:return{byteLength:2,components:1};case Xl:case Yl:return{byteLength:2,components:4};case hi:case ql:case qn:return{byteLength:4,components:1};case Oh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Wg(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new et,u=new WeakMap,c,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,w){return m?new OffscreenCanvas(P,w):ts("canvas")}function v(P,w,W){let X=1,oe=me(P);if((oe.width>W||oe.height>W)&&(X=W/Math.max(oe.width,oe.height)),X<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let re=Math.floor(X*oe.width),Pe=Math.floor(X*oe.height);c===void 0&&(c=g(re,Pe));let be=w?g(re,Pe):c;return be.width=re,be.height=Pe,be.getContext("2d").drawImage(P,0,0,re,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+re+"x"+Pe+")."),be}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),P;return P}function p(P){return P.generateMipmaps}function d(P){i.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(P,w,W,X,oe=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let re=w;if(w===i.RED&&(W===i.FLOAT&&(re=i.R32F),W===i.HALF_FLOAT&&(re=i.R16F),W===i.UNSIGNED_BYTE&&(re=i.R8)),w===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(re=i.R8UI),W===i.UNSIGNED_SHORT&&(re=i.R16UI),W===i.UNSIGNED_INT&&(re=i.R32UI),W===i.BYTE&&(re=i.R8I),W===i.SHORT&&(re=i.R16I),W===i.INT&&(re=i.R32I)),w===i.RG&&(W===i.FLOAT&&(re=i.RG32F),W===i.HALF_FLOAT&&(re=i.RG16F),W===i.UNSIGNED_BYTE&&(re=i.RG8)),w===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(re=i.RG8UI),W===i.UNSIGNED_SHORT&&(re=i.RG16UI),W===i.UNSIGNED_INT&&(re=i.RG32UI),W===i.BYTE&&(re=i.RG8I),W===i.SHORT&&(re=i.RG16I),W===i.INT&&(re=i.RG32I)),w===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(re=i.RGB8UI),W===i.UNSIGNED_SHORT&&(re=i.RGB16UI),W===i.UNSIGNED_INT&&(re=i.RGB32UI),W===i.BYTE&&(re=i.RGB8I),W===i.SHORT&&(re=i.RGB16I),W===i.INT&&(re=i.RGB32I)),w===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(re=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(re=i.RGBA16UI),W===i.UNSIGNED_INT&&(re=i.RGBA32UI),W===i.BYTE&&(re=i.RGBA8I),W===i.SHORT&&(re=i.RGBA16I),W===i.INT&&(re=i.RGBA32I)),w===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(re=i.RGB9_E5),w===i.RGBA){let Pe=oe?Ta:Pt.getTransfer(X);W===i.FLOAT&&(re=i.RGBA32F),W===i.HALF_FLOAT&&(re=i.RGBA16F),W===i.UNSIGNED_BYTE&&(re=Pe===zt?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(re=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(re=i.RGB5_A1)}return(re===i.R16F||re===i.R32F||re===i.RG16F||re===i.RG32F||re===i.RGBA16F||re===i.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function _(P,w){let W;return P?w===null||w===hi||w===_r?W=i.DEPTH24_STENCIL8:w===qn?W=i.DEPTH32F_STENCIL8:w===Qr&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===hi||w===_r?W=i.DEPTH_COMPONENT24:w===qn?W=i.DEPTH_COMPONENT32F:w===Qr&&(W=i.DEPTH_COMPONENT16),W}function O(P,w){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==xn&&P.minFilter!==Kt?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function S(P){let w=P.target;w.removeEventListener("dispose",S),k(w),w.isVideoTexture&&u.delete(w)}function E(P){let w=P.target;w.removeEventListener("dispose",E),T(w)}function k(P){let w=n.get(P);if(w.__webglInit===void 0)return;let W=P.source,X=f.get(W);if(X){let oe=X[w.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&A(P),Object.keys(X).length===0&&f.delete(W)}n.remove(P)}function A(P){let w=n.get(P);i.deleteTexture(w.__webglTexture);let W=P.source,X=f.get(W);delete X[w.__cacheKey],a.memory.textures--}function T(P){let w=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(w.__webglFramebuffer[X]))for(let oe=0;oe<w.__webglFramebuffer[X].length;oe++)i.deleteFramebuffer(w.__webglFramebuffer[X][oe]);else i.deleteFramebuffer(w.__webglFramebuffer[X]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[X])}else{if(Array.isArray(w.__webglFramebuffer))for(let X=0;X<w.__webglFramebuffer.length;X++)i.deleteFramebuffer(w.__webglFramebuffer[X]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let X=0;X<w.__webglColorRenderbuffer.length;X++)w.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[X]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let W=P.textures;for(let X=0,oe=W.length;X<oe;X++){let re=n.get(W[X]);re.__webglTexture&&(i.deleteTexture(re.__webglTexture),a.memory.textures--),n.remove(W[X])}n.remove(P)}let D=0;function C(){D=0}function F(){let P=D;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),D+=1,P}function b(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function R(P,w){let W=n.get(P);if(P.isVideoTexture&&de(P),P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){let X=P.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(W,P,w);return}}t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+w)}function L(P,w){let W=n.get(P);if(P.version>0&&W.__version!==P.version){G(W,P,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+w)}function x(P,w){let W=n.get(P);if(P.version>0&&W.__version!==P.version){G(W,P,w);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+w)}function U(P,w){let W=n.get(P);if(P.version>0&&W.__version!==P.version){z(W,P,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+w)}let J={[$t]:i.REPEAT,[Vi]:i.CLAMP_TO_EDGE,[Fo]:i.MIRRORED_REPEAT},ee={[xn]:i.NEAREST,[Cf]:i.NEAREST_MIPMAP_NEAREST,[As]:i.NEAREST_MIPMAP_LINEAR,[Kt]:i.LINEAR,[Ka]:i.LINEAR_MIPMAP_NEAREST,[Ln]:i.LINEAR_MIPMAP_LINEAR},H={[Df]:i.NEVER,[Of]:i.ALWAYS,[Lf]:i.LESS,[Aa]:i.LEQUAL,[Uf]:i.EQUAL,[Ff]:i.GEQUAL,[Nf]:i.GREATER,[zf]:i.NOTEQUAL};function q(P,w){if(w.type===qn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Kt||w.magFilter===Ka||w.magFilter===As||w.magFilter===Ln||w.minFilter===Kt||w.minFilter===Ka||w.minFilter===As||w.minFilter===Ln)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,J[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,J[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,J[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,ee[w.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,ee[w.minFilter]),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,H[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===xn||w.minFilter!==As&&w.minFilter!==Ln||w.type===qn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function te(P,w){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",S));let X=w.source,oe=f.get(X);oe===void 0&&(oe={},f.set(X,oe));let re=b(w);if(re!==P.__cacheKey){oe[re]===void 0&&(oe[re]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),oe[re].usedTimes++;let Pe=oe[P.__cacheKey];Pe!==void 0&&(oe[P.__cacheKey].usedTimes--,Pe.usedTimes===0&&A(w)),P.__cacheKey=re,P.__webglTexture=oe[re].texture}return W}function G(P,w,W){let X=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(X=i.TEXTURE_3D);let oe=te(P,w),re=w.source;t.bindTexture(X,P.__webglTexture,i.TEXTURE0+W);let Pe=n.get(re);if(re.version!==Pe.__version||oe===!0){t.activeTexture(i.TEXTURE0+W);let be=Pt.getPrimaries(Pt.workingColorSpace),Te=w.colorSpace===Wn?null:Pt.getPrimaries(w.colorSpace),$e=w.colorSpace===Wn||be===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e);let Ae=v(w.image,!1,r.maxTextureSize);Ae=Le(w,Ae);let De=s.convert(w.format,w.colorSpace),He=s.convert(w.type),Xe=M(w.internalFormat,De,He,w.colorSpace,w.isVideoTexture);q(X,w);let Fe,qe=w.mipmaps,Qe=w.isVideoTexture!==!0,ut=Pe.__version===void 0||oe===!0,j=re.dataReady,Ie=O(w,Ae);if(w.isDepthTexture)Xe=_(w.format===Mr,w.type),ut&&(Qe?t.texStorage2D(i.TEXTURE_2D,1,Xe,Ae.width,Ae.height):t.texImage2D(i.TEXTURE_2D,0,Xe,Ae.width,Ae.height,0,De,He,null));else if(w.isDataTexture)if(qe.length>0){Qe&&ut&&t.texStorage2D(i.TEXTURE_2D,Ie,Xe,qe[0].width,qe[0].height);for(let le=0,xe=qe.length;le<xe;le++)Fe=qe[le],Qe?j&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Fe.width,Fe.height,De,He,Fe.data):t.texImage2D(i.TEXTURE_2D,le,Xe,Fe.width,Fe.height,0,De,He,Fe.data);w.generateMipmaps=!1}else Qe?(ut&&t.texStorage2D(i.TEXTURE_2D,Ie,Xe,Ae.width,Ae.height),j&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae.width,Ae.height,De,He,Ae.data)):t.texImage2D(i.TEXTURE_2D,0,Xe,Ae.width,Ae.height,0,De,He,Ae.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Qe&&ut&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,Xe,qe[0].width,qe[0].height,Ae.depth);for(let le=0,xe=qe.length;le<xe;le++)if(Fe=qe[le],w.format!==Mn)if(De!==null)if(Qe){if(j)if(w.layerUpdates.size>0){let _e=wh(Fe.width,Fe.height,w.format,w.type);for(let ue of w.layerUpdates){let we=Fe.data.subarray(ue*_e/Fe.data.BYTES_PER_ELEMENT,(ue+1)*_e/Fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,ue,Fe.width,Fe.height,1,De,we)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Fe.width,Fe.height,Ae.depth,De,Fe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,Xe,Fe.width,Fe.height,Ae.depth,0,Fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qe?j&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Fe.width,Fe.height,Ae.depth,De,He,Fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,Xe,Fe.width,Fe.height,Ae.depth,0,De,He,Fe.data)}else{Qe&&ut&&t.texStorage2D(i.TEXTURE_2D,Ie,Xe,qe[0].width,qe[0].height);for(let le=0,xe=qe.length;le<xe;le++)Fe=qe[le],w.format!==Mn?De!==null?Qe?j&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,Fe.width,Fe.height,De,Fe.data):t.compressedTexImage2D(i.TEXTURE_2D,le,Xe,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qe?j&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Fe.width,Fe.height,De,He,Fe.data):t.texImage2D(i.TEXTURE_2D,le,Xe,Fe.width,Fe.height,0,De,He,Fe.data)}else if(w.isDataArrayTexture)if(Qe){if(ut&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,Xe,Ae.width,Ae.height,Ae.depth),j)if(w.layerUpdates.size>0){let le=wh(Ae.width,Ae.height,w.format,w.type);for(let xe of w.layerUpdates){let _e=Ae.data.subarray(xe*le/Ae.data.BYTES_PER_ELEMENT,(xe+1)*le/Ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xe,Ae.width,Ae.height,1,De,He,_e)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ae.width,Ae.height,Ae.depth,De,He,Ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Xe,Ae.width,Ae.height,Ae.depth,0,De,He,Ae.data);else if(w.isData3DTexture)Qe?(ut&&t.texStorage3D(i.TEXTURE_3D,Ie,Xe,Ae.width,Ae.height,Ae.depth),j&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ae.width,Ae.height,Ae.depth,De,He,Ae.data)):t.texImage3D(i.TEXTURE_3D,0,Xe,Ae.width,Ae.height,Ae.depth,0,De,He,Ae.data);else if(w.isFramebufferTexture){if(ut)if(Qe)t.texStorage2D(i.TEXTURE_2D,Ie,Xe,Ae.width,Ae.height);else{let le=Ae.width,xe=Ae.height;for(let _e=0;_e<Ie;_e++)t.texImage2D(i.TEXTURE_2D,_e,Xe,le,xe,0,De,He,null),le>>=1,xe>>=1}}else if(qe.length>0){if(Qe&&ut){let le=me(qe[0]);t.texStorage2D(i.TEXTURE_2D,Ie,Xe,le.width,le.height)}for(let le=0,xe=qe.length;le<xe;le++)Fe=qe[le],Qe?j&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,De,He,Fe):t.texImage2D(i.TEXTURE_2D,le,Xe,De,He,Fe);w.generateMipmaps=!1}else if(Qe){if(ut){let le=me(Ae);t.texStorage2D(i.TEXTURE_2D,Ie,Xe,le.width,le.height)}j&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,De,He,Ae)}else t.texImage2D(i.TEXTURE_2D,0,Xe,De,He,Ae);p(w)&&d(X),Pe.__version=re.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function z(P,w,W){if(w.image.length!==6)return;let X=te(P,w),oe=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+W);let re=n.get(oe);if(oe.version!==re.__version||X===!0){t.activeTexture(i.TEXTURE0+W);let Pe=Pt.getPrimaries(Pt.workingColorSpace),be=w.colorSpace===Wn?null:Pt.getPrimaries(w.colorSpace),Te=w.colorSpace===Wn||Pe===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let $e=w.isCompressedTexture||w.image[0].isCompressedTexture,Ae=w.image[0]&&w.image[0].isDataTexture,De=[];for(let xe=0;xe<6;xe++)!$e&&!Ae?De[xe]=v(w.image[xe],!0,r.maxCubemapSize):De[xe]=Ae?w.image[xe].image:w.image[xe],De[xe]=Le(w,De[xe]);let He=De[0],Xe=s.convert(w.format,w.colorSpace),Fe=s.convert(w.type),qe=M(w.internalFormat,Xe,Fe,w.colorSpace),Qe=w.isVideoTexture!==!0,ut=re.__version===void 0||X===!0,j=oe.dataReady,Ie=O(w,He);q(i.TEXTURE_CUBE_MAP,w);let le;if($e){Qe&&ut&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,qe,He.width,He.height);for(let xe=0;xe<6;xe++){le=De[xe].mipmaps;for(let _e=0;_e<le.length;_e++){let ue=le[_e];w.format!==Mn?Xe!==null?Qe?j&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,_e,0,0,ue.width,ue.height,Xe,ue.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,_e,qe,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qe?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,_e,0,0,ue.width,ue.height,Xe,Fe,ue.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,_e,qe,ue.width,ue.height,0,Xe,Fe,ue.data)}}}else{if(le=w.mipmaps,Qe&&ut){le.length>0&&Ie++;let xe=me(De[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,qe,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(Ae){Qe?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,De[xe].width,De[xe].height,Xe,Fe,De[xe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,qe,De[xe].width,De[xe].height,0,Xe,Fe,De[xe].data);for(let _e=0;_e<le.length;_e++){let we=le[_e].image[xe].image;Qe?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,_e+1,0,0,we.width,we.height,Xe,Fe,we.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,_e+1,qe,we.width,we.height,0,Xe,Fe,we.data)}}else{Qe?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Xe,Fe,De[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,qe,Xe,Fe,De[xe]);for(let _e=0;_e<le.length;_e++){let ue=le[_e];Qe?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,_e+1,0,0,Xe,Fe,ue.image[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,_e+1,qe,Xe,Fe,ue.image[xe])}}}p(w)&&d(i.TEXTURE_CUBE_MAP),re.__version=oe.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function $(P,w,W,X,oe,re){let Pe=s.convert(W.format,W.colorSpace),be=s.convert(W.type),Te=M(W.internalFormat,Pe,be,W.colorSpace),$e=n.get(w),Ae=n.get(W);if(Ae.__renderTarget=w,!$e.__hasExternalTextures){let De=Math.max(1,w.width>>re),He=Math.max(1,w.height>>re);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,re,Te,De,He,w.depth,0,Pe,be,null):t.texImage2D(oe,re,Te,De,He,0,Pe,be,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),Ee(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,oe,Ae.__webglTexture,0,fe(w)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,oe,Ae.__webglTexture,re),t.bindFramebuffer(i.FRAMEBUFFER,null)}function B(P,w,W){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer){let X=w.depthTexture,oe=X&&X.isDepthTexture?X.type:null,re=_(w.stencilBuffer,oe),Pe=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=fe(w);Ee(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be,re,w.width,w.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,be,re,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,re,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pe,i.RENDERBUFFER,P)}else{let X=w.textures;for(let oe=0;oe<X.length;oe++){let re=X[oe],Pe=s.convert(re.format,re.colorSpace),be=s.convert(re.type),Te=M(re.internalFormat,Pe,be,re.colorSpace),$e=fe(w);W&&Ee(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,$e,Te,w.width,w.height):Ee(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$e,Te,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Te,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Y(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=n.get(w.depthTexture);X.__renderTarget=w,(!X.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),R(w.depthTexture,0);let oe=X.__webglTexture,re=fe(w);if(w.depthTexture.format===dr)Ee(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0);else if(w.depthTexture.format===Mr)Ee(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function he(P){let w=n.get(P),W=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let X=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),X){let oe=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,X.removeEventListener("dispose",oe)};X.addEventListener("dispose",oe),w.__depthDisposeCallback=oe}w.__boundDepthTexture=X}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");Y(w.__webglFramebuffer,P)}else if(W){w.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[X]),w.__webglDepthbuffer[X]===void 0)w.__webglDepthbuffer[X]=i.createRenderbuffer(),B(w.__webglDepthbuffer[X],P,!1);else{let oe=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=w.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,re)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),B(w.__webglDepthbuffer,P,!1);else{let X=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,oe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Se(P,w,W){let X=n.get(P);w!==void 0&&$(X.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&he(P)}function Ge(P){let w=P.texture,W=n.get(P),X=n.get(w);P.addEventListener("dispose",E);let oe=P.textures,re=P.isWebGLCubeRenderTarget===!0,Pe=oe.length>1;if(Pe||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=w.version,a.memory.textures++),re){W.__webglFramebuffer=[];for(let be=0;be<6;be++)if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer[be]=[];for(let Te=0;Te<w.mipmaps.length;Te++)W.__webglFramebuffer[be][Te]=i.createFramebuffer()}else W.__webglFramebuffer[be]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer=[];for(let be=0;be<w.mipmaps.length;be++)W.__webglFramebuffer[be]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Pe)for(let be=0,Te=oe.length;be<Te;be++){let $e=n.get(oe[be]);$e.__webglTexture===void 0&&($e.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&Ee(P)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let be=0;be<oe.length;be++){let Te=oe[be];W.__webglColorRenderbuffer[be]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[be]);let $e=s.convert(Te.format,Te.colorSpace),Ae=s.convert(Te.type),De=M(Te.internalFormat,$e,Ae,Te.colorSpace,P.isXRRenderTarget===!0),He=fe(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,He,De,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,W.__webglColorRenderbuffer[be])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),B(W.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(re){t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),q(i.TEXTURE_CUBE_MAP,w);for(let be=0;be<6;be++)if(w.mipmaps&&w.mipmaps.length>0)for(let Te=0;Te<w.mipmaps.length;Te++)$(W.__webglFramebuffer[be][Te],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Te);else $(W.__webglFramebuffer[be],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);p(w)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let be=0,Te=oe.length;be<Te;be++){let $e=oe[be],Ae=n.get($e);t.bindTexture(i.TEXTURE_2D,Ae.__webglTexture),q(i.TEXTURE_2D,$e),$(W.__webglFramebuffer,P,$e,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,0),p($e)&&d(i.TEXTURE_2D)}t.unbindTexture()}else{let be=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(be=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(be,X.__webglTexture),q(be,w),w.mipmaps&&w.mipmaps.length>0)for(let Te=0;Te<w.mipmaps.length;Te++)$(W.__webglFramebuffer[Te],P,w,i.COLOR_ATTACHMENT0,be,Te);else $(W.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,be,0);p(w)&&d(be),t.unbindTexture()}P.depthBuffer&&he(P)}function ce(P){let w=P.textures;for(let W=0,X=w.length;W<X;W++){let oe=w[W];if(p(oe)){let re=y(P),Pe=n.get(oe).__webglTexture;t.bindTexture(re,Pe),d(re),t.unbindTexture()}}}let ye=[],N=[];function Re(P){if(P.samples>0){if(Ee(P)===!1){let w=P.textures,W=P.width,X=P.height,oe=i.COLOR_BUFFER_BIT,re=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=n.get(P),be=w.length>1;if(be)for(let Te=0;Te<w.length;Te++)t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Te=0;Te<w.length;Te++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),be){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Te]);let $e=n.get(w[Te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$e,0)}i.blitFramebuffer(0,0,W,X,0,0,W,X,oe,i.NEAREST),l===!0&&(ye.length=0,N.length=0,ye.push(i.COLOR_ATTACHMENT0+Te),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ye.push(re),N.push(re),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ye))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),be)for(let Te=0;Te<w.length;Te++){t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Te]);let $e=n.get(w[Te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,$e,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let w=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function fe(P){return Math.min(r.maxSamples,P.samples)}function Ee(P){let w=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function de(P){let w=a.render.frame;u.get(P)!==w&&(u.set(P,w),P.update())}function Le(P,w){let W=P.colorSpace,X=P.format,oe=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==Rr&&W!==Wn&&(Pt.getTransfer(W)===zt?(X!==Mn||oe!==ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),w}function me(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(h.width=P.naturalWidth||P.width,h.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(h.width=P.displayWidth,h.height=P.displayHeight):(h.width=P.width,h.height=P.height),h}this.allocateTextureUnit=F,this.resetTextureUnits=C,this.setTexture2D=R,this.setTexture2DArray=L,this.setTexture3D=x,this.setTextureCube=U,this.rebindTextures=Se,this.setupRenderTarget=Ge,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=$,this.useMultisampledRTT=Ee}function qg(i,e){function t(n,r=Wn){let s,a=Pt.getTransfer(r);if(n===ci)return i.UNSIGNED_BYTE;if(n===Xl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Yl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Oh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zh)return i.BYTE;if(n===Fh)return i.SHORT;if(n===Qr)return i.UNSIGNED_SHORT;if(n===ql)return i.INT;if(n===hi)return i.UNSIGNED_INT;if(n===qn)return i.FLOAT;if(n===hs)return i.HALF_FLOAT;if(n===kh)return i.ALPHA;if(n===Bh)return i.RGB;if(n===Mn)return i.RGBA;if(n===Vh)return i.LUMINANCE;if(n===Hh)return i.LUMINANCE_ALPHA;if(n===dr)return i.DEPTH_COMPONENT;if(n===Mr)return i.DEPTH_STENCIL;if(n===Kl)return i.RED;if(n===Zl)return i.RED_INTEGER;if(n===Sa)return i.RG;if(n===$l)return i.RG_INTEGER;if(n===Jl)return i.RGBA_INTEGER;if(n===js||n===Qs||n===ea||n===ta)if(a===zt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===js)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ea)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ta)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===js)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ea)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ta)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Oo||n===ko||n===Bo||n===Vo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Oo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ko)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Vo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ho||n===Go||n===Wo)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ho||n===Go)return a===zt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Wo)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===qo||n===Xo||n===Yo||n===Ko||n===Zo||n===$o||n===Jo||n===jo||n===Qo||n===el||n===tl||n===nl||n===il||n===rl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===qo)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xo)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Yo)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ko)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zo)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$o)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Jo)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jo)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qo)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===el)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===tl)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nl)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===il)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rl)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===na||n===sl||n===al)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===na)return a===zt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===sl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===al)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Gh||n===ol||n===ll||n===cl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===na)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ol)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ll)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===cl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_r?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var bl=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Zt=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xg={type:"move"},$r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,n),d=this._getHandJoint(h,v);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let u=h.joints["index-finger-tip"],c=h.joints["thumb-tip"],f=u.position.distanceTo(c.position),m=.02,g=.005;h.inputState.pinching&&f>m+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&f<=m-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xg)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Zt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Yg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kg=`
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

}`,wl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new Jt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Rt({vertexShader:Yg,fragmentShader:Kg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new En(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sl=class extends Ai{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,h=null,u=null,c=null,f=null,m=null,g=null,v=new wl,p=t.getContextAttributes(),d=null,y=null,M=[],_=[],O=new et,S=null,E=new Vt;E.viewport=new yt;let k=new Vt;k.viewport=new yt;let A=[E,k],T=new bl,D=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let z=M[G];return z===void 0&&(z=new $r,M[G]=z),z.getTargetRaySpace()},this.getControllerGrip=function(G){let z=M[G];return z===void 0&&(z=new $r,M[G]=z),z.getGripSpace()},this.getHand=function(G){let z=M[G];return z===void 0&&(z=new $r,M[G]=z),z.getHandSpace()};function F(G){let z=_.indexOf(G.inputSource);if(z===-1)return;let $=M[z];$!==void 0&&($.update(G.inputSource,G.frame,h||a),$.dispatchEvent({type:G.type,data:G.inputSource}))}function b(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",b),r.removeEventListener("inputsourceschange",R);for(let G=0;G<M.length;G++){let z=_[G];z!==null&&(_[G]=null,M[G].disconnect(z))}D=null,C=null,v.reset(),e.setRenderTarget(d),m=null,f=null,c=null,r=null,y=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(O.width,O.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){s=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(G){h=G},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return c},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(G){if(r=G,r!==null){if(d=e.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",b),r.addEventListener("inputsourceschange",R),p.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(O),r.renderState.layers===void 0){let z={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,z),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new jt(m.framebufferWidth,m.framebufferHeight,{format:Mn,type:ci,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let z=null,$=null,B=null;p.depth&&(B=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,z=p.stencil?Mr:dr,$=p.stencil?_r:hi);let Y={colorFormat:t.RGBA8,depthFormat:B,scaleFactor:s};c=new XRWebGLBinding(r,t),f=c.createProjectionLayer(Y),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new jt(f.textureWidth,f.textureHeight,{format:Mn,type:ci,depthTexture:new Xn(f.textureWidth,f.textureHeight,$,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await r.requestReferenceSpace(o),te.setContext(r),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function R(G){for(let z=0;z<G.removed.length;z++){let $=G.removed[z],B=_.indexOf($);B>=0&&(_[B]=null,M[B].disconnect($))}for(let z=0;z<G.added.length;z++){let $=G.added[z],B=_.indexOf($);if(B===-1){for(let he=0;he<M.length;he++)if(he>=_.length){_.push($),B=he;break}else if(_[he]===null){_[he]=$,B=he;break}if(B===-1)break}let Y=M[B];Y&&Y.connect($)}}let L=new K,x=new K;function U(G,z,$){L.setFromMatrixPosition(z.matrixWorld),x.setFromMatrixPosition($.matrixWorld);let B=L.distanceTo(x),Y=z.projectionMatrix.elements,he=$.projectionMatrix.elements,Se=Y[14]/(Y[10]-1),Ge=Y[14]/(Y[10]+1),ce=(Y[9]+1)/Y[5],ye=(Y[9]-1)/Y[5],N=(Y[8]-1)/Y[0],Re=(he[8]+1)/he[0],fe=Se*N,Ee=Se*Re,de=B/(-N+Re),Le=de*-N;if(z.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Le),G.translateZ(de),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),Y[10]===-1)G.projectionMatrix.copy(z.projectionMatrix),G.projectionMatrixInverse.copy(z.projectionMatrixInverse);else{let me=Se+de,P=Ge+de,w=fe-Le,W=Ee+(B-Le),X=ce*Ge/P*me,oe=ye*Ge/P*me;G.projectionMatrix.makePerspective(w,W,X,oe,me,P),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function J(G,z){z===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(z.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(r===null)return;let z=G.near,$=G.far;v.texture!==null&&(v.depthNear>0&&(z=v.depthNear),v.depthFar>0&&($=v.depthFar)),T.near=k.near=E.near=z,T.far=k.far=E.far=$,(D!==T.near||C!==T.far)&&(r.updateRenderState({depthNear:T.near,depthFar:T.far}),D=T.near,C=T.far),E.layers.mask=G.layers.mask|2,k.layers.mask=G.layers.mask|4,T.layers.mask=E.layers.mask|k.layers.mask;let B=G.parent,Y=T.cameras;J(T,B);for(let he=0;he<Y.length;he++)J(Y[he],B);Y.length===2?U(T,E,k):T.projectionMatrix.copy(E.projectionMatrix),ee(G,T,B)};function ee(G,z,$){$===null?G.matrix.copy(z.matrixWorld):(G.matrix.copy($.matrixWorld),G.matrix.invert(),G.matrix.multiply(z.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(z.projectionMatrix),G.projectionMatrixInverse.copy(z.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=es*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(G){l=G,f!==null&&(f.fixedFoveation=G),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=G)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(T)};let H=null;function q(G,z){if(u=z.getViewerPose(h||a),g=z,u!==null){let $=u.views;m!==null&&(e.setRenderTargetFramebuffer(y,m.framebuffer),e.setRenderTarget(y));let B=!1;$.length!==T.cameras.length&&(T.cameras.length=0,B=!0);for(let he=0;he<$.length;he++){let Se=$[he],Ge=null;if(m!==null)Ge=m.getViewport(Se);else{let ye=c.getViewSubImage(f,Se);Ge=ye.viewport,he===0&&(e.setRenderTargetTextures(y,ye.colorTexture,f.ignoreDepthValues?void 0:ye.depthStencilTexture),e.setRenderTarget(y))}let ce=A[he];ce===void 0&&(ce=new Vt,ce.layers.enable(he),ce.viewport=new yt,A[he]=ce),ce.matrix.fromArray(Se.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(Se.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),he===0&&(T.matrix.copy(ce.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),B===!0&&T.cameras.push(ce)}let Y=r.enabledFeatures;if(Y&&Y.includes("depth-sensing")){let he=c.getDepthInformation($[0]);he&&he.isValid&&he.texture&&v.init(e,he,r.renderState)}}for(let $=0;$<M.length;$++){let B=_[$],Y=M[$];B!==null&&Y!==void 0&&Y.update(B,z,h||a)}H&&H(G,z),z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:z}),g=null}let te=new Yh;te.setAnimationLoop(q),this.setAnimationLoop=function(G){H=G},this.dispose=function(){}}},Fi=new bn,Zg=new _t;function $g(i,e){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,Xh(i)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function r(p,d,y,M,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(p,d):d.isMeshToonMaterial?(s(p,d),c(p,d)):d.isMeshPhongMaterial?(s(p,d),u(p,d)):d.isMeshStandardMaterial?(s(p,d),f(p,d),d.isMeshPhysicalMaterial&&m(p,d,_)):d.isMeshMatcapMaterial?(s(p,d),g(p,d)):d.isMeshDepthMaterial?s(p,d):d.isMeshDistanceMaterial?(s(p,d),v(p,d)):d.isMeshNormalMaterial?s(p,d):d.isLineBasicMaterial?(a(p,d),d.isLineDashedMaterial&&o(p,d)):d.isPointsMaterial?l(p,d,y,M):d.isSpriteMaterial?h(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===sn&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===sn&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let y=e.get(d),M=y.envMap,_=y.envMapRotation;M&&(p.envMap.value=M,Fi.copy(_),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),p.envMapRotation.value.setFromMatrix4(Zg.makeRotationFromEuler(Fi)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function a(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function o(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,y,M){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*y,p.scale.value=M*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function u(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function c(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function f(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,y){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===sn&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function v(p,d){let y=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Jg(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,M){let _=M.program;n.uniformBlockBinding(y,_)}function h(y,M){let _=r[y.id];_===void 0&&(g(y),_=u(y),r[y.id]=_,y.addEventListener("dispose",p));let O=M.program;n.updateUBOMapping(y,O);let S=e.render.frame;s[y.id]!==S&&(f(y),s[y.id]=S)}function u(y){let M=c();y.__bindingPointIndex=M;let _=i.createBuffer(),O=y.__size,S=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,O,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,_),_}function c(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let M=r[y.id],_=y.uniforms,O=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,E=_.length;S<E;S++){let k=Array.isArray(_[S])?_[S]:[_[S]];for(let A=0,T=k.length;A<T;A++){let D=k[A];if(m(D,S,A,O)===!0){let C=D.__offset,F=Array.isArray(D.value)?D.value:[D.value],b=0;for(let R=0;R<F.length;R++){let L=F[R],x=v(L);typeof L=="number"||typeof L=="boolean"?(D.__data[0]=L,i.bufferSubData(i.UNIFORM_BUFFER,C+b,D.__data)):L.isMatrix3?(D.__data[0]=L.elements[0],D.__data[1]=L.elements[1],D.__data[2]=L.elements[2],D.__data[3]=0,D.__data[4]=L.elements[3],D.__data[5]=L.elements[4],D.__data[6]=L.elements[5],D.__data[7]=0,D.__data[8]=L.elements[6],D.__data[9]=L.elements[7],D.__data[10]=L.elements[8],D.__data[11]=0):(L.toArray(D.__data,b),b+=x.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,C,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(y,M,_,O){let S=y.value,E=M+"_"+_;if(O[E]===void 0)return typeof S=="number"||typeof S=="boolean"?O[E]=S:O[E]=S.clone(),!0;{let k=O[E];if(typeof S=="number"||typeof S=="boolean"){if(k!==S)return O[E]=S,!0}else if(k.equals(S)===!1)return k.copy(S),!0}return!1}function g(y){let M=y.uniforms,_=0,O=16;for(let E=0,k=M.length;E<k;E++){let A=Array.isArray(M[E])?M[E]:[M[E]];for(let T=0,D=A.length;T<D;T++){let C=A[T],F=Array.isArray(C.value)?C.value:[C.value];for(let b=0,R=F.length;b<R;b++){let L=F[b],x=v(L),U=_%O,J=U%x.boundary,ee=U+J;_+=J,ee!==0&&O-ee<x.storage&&(_+=O-ee),C.__data=new Float32Array(x.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=_,_+=x.storage}}}let S=_%O;return S>0&&(_+=O-S),y.__size=_,y.__cache={},this}function v(y){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function p(y){let M=y.target;M.removeEventListener("dispose",p);let _=a.indexOf(M.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function d(){for(let y in r)i.deleteBuffer(r[y]);a=[],r={},s={}}return{bind:l,update:h,dispose:d}}var ha=class{constructor(e={}){let{canvas:t=td(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:c=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let g=new Uint32Array(4),v=new Int32Array(4),p=null,d=null,y=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=on,this.toneMapping=Si,this.toneMappingExposure=1;let _=this,O=!1,S=0,E=0,k=null,A=-1,T=null,D=new yt,C=new yt,F=null,b=new st(0),R=0,L=t.width,x=t.height,U=1,J=null,ee=null,H=new yt(0,0,L,x),q=new yt(0,0,L,x),te=!1,G=new as,z=!1,$=!1,B=new _t,Y=new _t,he=new K,Se=new yt,Ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ce=!1;function ye(){return k===null?U:1}let N=n;function Re(I,Q){return t.getContext(I,Q)}try{let I={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",ue,!1),N===null){let Q="webgl2";if(N=Re(Q,I),N===null)throw Re(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let fe,Ee,de,Le,me,P,w,W,X,oe,re,Pe,be,Te,$e,Ae,De,He,Xe,Fe,qe,Qe,ut,j;function Ie(){fe=new d0(N),fe.init(),Qe=new qg(N,fe),Ee=new o0(N,fe,e,Qe),de=new Hg(N,fe),Ee.reverseDepthBuffer&&f&&de.buffers.depth.setReversed(!0),Le=new g0(N),me=new Rg,P=new Wg(N,fe,de,me,Ee,Qe,Le),w=new c0(_),W=new f0(_),X=new wd(N),ut=new s0(N,X),oe=new p0(N,X,Le,ut),re=new x0(N,oe,X,Le),Xe=new v0(N,Ee,P),Ae=new l0(me),Pe=new Cg(_,w,W,fe,Ee,ut,Ae),be=new $g(_,me),Te=new Pg,$e=new Fg(fe),He=new r0(_,w,W,de,re,m,l),De=new Bg(_,re,Ee),j=new Jg(N,Le,Ee,de),Fe=new a0(N,fe,Le),qe=new m0(N,fe,Le),Le.programs=Pe.programs,_.capabilities=Ee,_.extensions=fe,_.properties=me,_.renderLists=Te,_.shadowMap=De,_.state=de,_.info=Le}Ie();let le=new Sl(_,N);this.xr=le,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let I=fe.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=fe.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(I){I!==void 0&&(U=I,this.setSize(L,x,!1))},this.getSize=function(I){return I.set(L,x)},this.setSize=function(I,Q,ne=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=I,x=Q,t.width=Math.floor(I*U),t.height=Math.floor(Q*U),ne===!0&&(t.style.width=I+"px",t.style.height=Q+"px"),this.setViewport(0,0,I,Q)},this.getDrawingBufferSize=function(I){return I.set(L*U,x*U).floor()},this.setDrawingBufferSize=function(I,Q,ne){L=I,x=Q,U=ne,t.width=Math.floor(I*ne),t.height=Math.floor(Q*ne),this.setViewport(0,0,I,Q)},this.getCurrentViewport=function(I){return I.copy(D)},this.getViewport=function(I){return I.copy(H)},this.setViewport=function(I,Q,ne,se){I.isVector4?H.set(I.x,I.y,I.z,I.w):H.set(I,Q,ne,se),de.viewport(D.copy(H).multiplyScalar(U).round())},this.getScissor=function(I){return I.copy(q)},this.setScissor=function(I,Q,ne,se){I.isVector4?q.set(I.x,I.y,I.z,I.w):q.set(I,Q,ne,se),de.scissor(C.copy(q).multiplyScalar(U).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(I){de.setScissorTest(te=I)},this.setOpaqueSort=function(I){J=I},this.setTransparentSort=function(I){ee=I},this.getClearColor=function(I){return I.copy(He.getClearColor())},this.setClearColor=function(){He.setClearColor.apply(He,arguments)},this.getClearAlpha=function(){return He.getClearAlpha()},this.setClearAlpha=function(){He.setClearAlpha.apply(He,arguments)},this.clear=function(I=!0,Q=!0,ne=!0){let se=0;if(I){let Z=!1;if(k!==null){let Ce=k.texture.format;Z=Ce===Jl||Ce===$l||Ce===Zl}if(Z){let Ce=k.texture.type,Ne=Ce===ci||Ce===hi||Ce===Qr||Ce===_r||Ce===Xl||Ce===Yl,Me=He.getClearColor(),Ue=He.getClearAlpha(),ke=Me.r,je=Me.g,Be=Me.b;Ne?(g[0]=ke,g[1]=je,g[2]=Be,g[3]=Ue,N.clearBufferuiv(N.COLOR,0,g)):(v[0]=ke,v[1]=je,v[2]=Be,v[3]=Ue,N.clearBufferiv(N.COLOR,0,v))}else se|=N.COLOR_BUFFER_BIT}Q&&(se|=N.DEPTH_BUFFER_BIT),ne&&(se|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),Te.dispose(),$e.dispose(),me.dispose(),w.dispose(),W.dispose(),re.dispose(),ut.dispose(),j.dispose(),Pe.dispose(),le.dispose(),le.removeEventListener("sessionstart",Bt),le.removeEventListener("sessionend",Nt),Gt.stop()};function xe(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;let I=Le.autoReset,Q=De.enabled,ne=De.autoUpdate,se=De.needsUpdate,Z=De.type;Ie(),Le.autoReset=I,De.enabled=Q,De.autoUpdate=ne,De.needsUpdate=se,De.type=Z}function ue(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function we(I){let Q=I.target;Q.removeEventListener("dispose",we),At(Q)}function At(I){gt(I),me.remove(I)}function gt(I){let Q=me.get(I).programs;Q!==void 0&&(Q.forEach(function(ne){Pe.releaseProgram(ne)}),I.isShaderMaterial&&Pe.releaseShaderCache(I))}this.renderBufferDirect=function(I,Q,ne,se,Z,Ce){Q===null&&(Q=Ge);let Ne=Z.isMesh&&Z.matrixWorld.determinant()<0,Me=Et(I,Q,ne,se,Z);de.setMaterial(se,Ne);let Ue=ne.index,ke=1;if(se.wireframe===!0){if(Ue=oe.getWireframeAttribute(ne),Ue===void 0)return;ke=2}let je=ne.drawRange,Be=ne.attributes.position,nt=je.start*ke,bt=(je.start+je.count)*ke;Ce!==null&&(nt=Math.max(nt,Ce.start*ke),bt=Math.min(bt,(Ce.start+Ce.count)*ke)),Ue!==null?(nt=Math.max(nt,0),bt=Math.min(bt,Ue.count)):Be!=null&&(nt=Math.max(nt,0),bt=Math.min(bt,Be.count));let tt=bt-nt;if(tt<0||tt===1/0)return;ut.setup(Z,se,Me,ne,Ue);let Ct,it=Fe;if(Ue!==null&&(Ct=X.get(Ue),it=qe,it.setIndex(Ct)),Z.isMesh)se.wireframe===!0?(de.setLineWidth(se.wireframeLinewidth*ye()),it.setMode(N.LINES)):it.setMode(N.TRIANGLES);else if(Z.isLine){let Ve=se.linewidth;Ve===void 0&&(Ve=1),de.setLineWidth(Ve*ye()),Z.isLineSegments?it.setMode(N.LINES):Z.isLineLoop?it.setMode(N.LINE_LOOP):it.setMode(N.LINE_STRIP)}else Z.isPoints?it.setMode(N.POINTS):Z.isSprite&&it.setMode(N.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)it.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(fe.get("WEBGL_multi_draw"))it.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Ve=Z._multiDrawStarts,Ft=Z._multiDrawCounts,xt=Z._multiDrawCount,ie=Ue?X.get(Ue).bytesPerElement:1,ae=me.get(se).currentProgram.getUniforms();for(let pe=0;pe<xt;pe++)ae.setValue(N,"_gl_DrawID",pe),it.render(Ve[pe]/ie,Ft[pe])}else if(Z.isInstancedMesh)it.renderInstances(nt,tt,Z.count);else if(ne.isInstancedBufferGeometry){let Ve=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Ft=Math.min(ne.instanceCount,Ve);it.renderInstances(nt,tt,Ft)}else it.render(nt,tt)};function ft(I,Q,ne){I.transparent===!0&&I.side===Wt&&I.forceSinglePass===!1?(I.side=sn,I.needsUpdate=!0,Oe(I,Q,ne),I.side=Ti,I.needsUpdate=!0,Oe(I,Q,ne),I.side=Wt):Oe(I,Q,ne)}this.compile=function(I,Q,ne=null){ne===null&&(ne=I),d=$e.get(ne),d.init(Q),M.push(d),ne.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Q.layers)&&(d.pushLight(Z),Z.castShadow&&d.pushShadow(Z))}),I!==ne&&I.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Q.layers)&&(d.pushLight(Z),Z.castShadow&&d.pushShadow(Z))}),d.setupLights();let se=new Set;return I.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Ce=Z.material;if(Ce)if(Array.isArray(Ce))for(let Ne=0;Ne<Ce.length;Ne++){let Me=Ce[Ne];ft(Me,ne,Z),se.add(Me)}else ft(Ce,ne,Z),se.add(Ce)}),M.pop(),d=null,se},this.compileAsync=function(I,Q,ne=null){let se=this.compile(I,Q,ne);return new Promise(Z=>{function Ce(){if(se.forEach(function(Ne){me.get(Ne).currentProgram.isReady()&&se.delete(Ne)}),se.size===0){Z(I);return}setTimeout(Ce,10)}fe.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let mt=null;function Ye(I){mt&&mt(I)}function Bt(){Gt.stop()}function Nt(){Gt.start()}let Gt=new Yh;Gt.setAnimationLoop(Ye),typeof self<"u"&&Gt.setContext(self),this.setAnimationLoop=function(I){mt=I,le.setAnimationLoop(I),I===null?Gt.stop():Gt.start()},le.addEventListener("sessionstart",Bt),le.addEventListener("sessionend",Nt),this.render=function(I,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(Q),Q=le.getCamera()),I.isScene===!0&&I.onBeforeRender(_,I,Q,k),d=$e.get(I,M.length),d.init(Q),M.push(d),Y.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),G.setFromProjectionMatrix(Y),$=this.localClippingEnabled,z=Ae.init(this.clippingPlanes,$),p=Te.get(I,y.length),p.init(),y.push(p),le.enabled===!0&&le.isPresenting===!0){let Ce=_.xr.getDepthSensingMesh();Ce!==null&&fn(Ce,Q,-1/0,_.sortObjects)}fn(I,Q,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(J,ee),ce=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,ce&&He.addToRenderList(p,I),this.info.render.frame++,z===!0&&Ae.beginShadows();let ne=d.state.shadowsArray;De.render(ne,I,Q),z===!0&&Ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let se=p.opaque,Z=p.transmissive;if(d.setupLights(),Q.isArrayCamera){let Ce=Q.cameras;if(Z.length>0)for(let Ne=0,Me=Ce.length;Ne<Me;Ne++){let Ue=Ce[Ne];at(se,Z,I,Ue)}ce&&He.render(I);for(let Ne=0,Me=Ce.length;Ne<Me;Ne++){let Ue=Ce[Ne];nn(p,I,Ue,Ue.viewport)}}else Z.length>0&&at(se,Z,I,Q),ce&&He.render(I),nn(p,I,Q);k!==null&&(P.updateMultisampleRenderTarget(k),P.updateRenderTargetMipmap(k)),I.isScene===!0&&I.onAfterRender(_,I,Q),ut.resetDefaultState(),A=-1,T=null,M.pop(),M.length>0?(d=M[M.length-1],z===!0&&Ae.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function fn(I,Q,ne,se){if(I.visible===!1)return;if(I.layers.test(Q.layers)){if(I.isGroup)ne=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Q);else if(I.isLight)d.pushLight(I),I.castShadow&&d.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||G.intersectsSprite(I)){se&&Se.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Y);let Ne=re.update(I),Me=I.material;Me.visible&&p.push(I,Ne,Me,ne,Se.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||G.intersectsObject(I))){let Ne=re.update(I),Me=I.material;if(se&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Se.copy(I.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),Se.copy(Ne.boundingSphere.center)),Se.applyMatrix4(I.matrixWorld).applyMatrix4(Y)),Array.isArray(Me)){let Ue=Ne.groups;for(let ke=0,je=Ue.length;ke<je;ke++){let Be=Ue[ke],nt=Me[Be.materialIndex];nt&&nt.visible&&p.push(I,Ne,nt,ne,Se.z,Be)}}else Me.visible&&p.push(I,Ne,Me,ne,Se.z,null)}}let Ce=I.children;for(let Ne=0,Me=Ce.length;Ne<Me;Ne++)fn(Ce[Ne],Q,ne,se)}function nn(I,Q,ne,se){let Z=I.opaque,Ce=I.transmissive,Ne=I.transparent;d.setupLightsView(ne),z===!0&&Ae.setGlobalState(_.clippingPlanes,ne),se&&de.viewport(D.copy(se)),Z.length>0&&V(Z,Q,ne),Ce.length>0&&V(Ce,Q,ne),Ne.length>0&&V(Ne,Q,ne),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function at(I,Q,ne,se){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[se.id]===void 0&&(d.state.transmissionRenderTarget[se.id]=new jt(1,1,{generateMipmaps:!0,type:fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float")?hs:ci,minFilter:Ln,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Pt.workingColorSpace}));let Ce=d.state.transmissionRenderTarget[se.id],Ne=se.viewport||D;Ce.setSize(Ne.z,Ne.w);let Me=_.getRenderTarget();_.setRenderTarget(Ce),_.getClearColor(b),R=_.getClearAlpha(),R<1&&_.setClearColor(16777215,.5),_.clear(),ce&&He.render(ne);let Ue=_.toneMapping;_.toneMapping=Si;let ke=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),d.setupLightsView(se),z===!0&&Ae.setGlobalState(_.clippingPlanes,se),V(I,ne,se),P.updateMultisampleRenderTarget(Ce),P.updateRenderTargetMipmap(Ce),fe.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let Be=0,nt=Q.length;Be<nt;Be++){let bt=Q[Be],tt=bt.object,Ct=bt.geometry,it=bt.material,Ve=bt.group;if(it.side===Wt&&tt.layers.test(se.layers)){let Ft=it.side;it.side=sn,it.needsUpdate=!0,ve(tt,ne,se,Ct,it,Ve),it.side=Ft,it.needsUpdate=!0,je=!0}}je===!0&&(P.updateMultisampleRenderTarget(Ce),P.updateRenderTargetMipmap(Ce))}_.setRenderTarget(Me),_.setClearColor(b,R),ke!==void 0&&(se.viewport=ke),_.toneMapping=Ue}function V(I,Q,ne){let se=Q.isScene===!0?Q.overrideMaterial:null;for(let Z=0,Ce=I.length;Z<Ce;Z++){let Ne=I[Z],Me=Ne.object,Ue=Ne.geometry,ke=se===null?Ne.material:se,je=Ne.group;Me.layers.test(ne.layers)&&ve(Me,Q,ne,Ue,ke,je)}}function ve(I,Q,ne,se,Z,Ce){I.onBeforeRender(_,Q,ne,se,Z,Ce),I.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),Z.onBeforeRender(_,Q,ne,se,I,Ce),Z.transparent===!0&&Z.side===Wt&&Z.forceSinglePass===!1?(Z.side=sn,Z.needsUpdate=!0,_.renderBufferDirect(ne,Q,se,Z,I,Ce),Z.side=Ti,Z.needsUpdate=!0,_.renderBufferDirect(ne,Q,se,Z,I,Ce),Z.side=Wt):_.renderBufferDirect(ne,Q,se,Z,I,Ce),I.onAfterRender(_,Q,ne,se,Z,Ce)}function Oe(I,Q,ne){Q.isScene!==!0&&(Q=Ge);let se=me.get(I),Z=d.state.lights,Ce=d.state.shadowsArray,Ne=Z.state.version,Me=Pe.getParameters(I,Z.state,Ce,Q,ne),Ue=Pe.getProgramCacheKey(Me),ke=se.programs;se.environment=I.isMeshStandardMaterial?Q.environment:null,se.fog=Q.fog,se.envMap=(I.isMeshStandardMaterial?W:w).get(I.envMap||se.environment),se.envMapRotation=se.environment!==null&&I.envMap===null?Q.environmentRotation:I.envMapRotation,ke===void 0&&(I.addEventListener("dispose",we),ke=new Map,se.programs=ke);let je=ke.get(Ue);if(je!==void 0){if(se.currentProgram===je&&se.lightsStateVersion===Ne)return lt(I,Me),je}else Me.uniforms=Pe.getUniforms(I),I.onBeforeCompile(Me,_),je=Pe.acquireProgram(Me,Ue),ke.set(Ue,je),se.uniforms=Me.uniforms;let Be=se.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Be.clippingPlanes=Ae.uniform),lt(I,Me),se.needsLights=Mt(I),se.lightsStateVersion=Ne,se.needsLights&&(Be.ambientLightColor.value=Z.state.ambient,Be.lightProbe.value=Z.state.probe,Be.directionalLights.value=Z.state.directional,Be.directionalLightShadows.value=Z.state.directionalShadow,Be.spotLights.value=Z.state.spot,Be.spotLightShadows.value=Z.state.spotShadow,Be.rectAreaLights.value=Z.state.rectArea,Be.ltc_1.value=Z.state.rectAreaLTC1,Be.ltc_2.value=Z.state.rectAreaLTC2,Be.pointLights.value=Z.state.point,Be.pointLightShadows.value=Z.state.pointShadow,Be.hemisphereLights.value=Z.state.hemi,Be.directionalShadowMap.value=Z.state.directionalShadowMap,Be.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Be.spotShadowMap.value=Z.state.spotShadowMap,Be.spotLightMatrix.value=Z.state.spotLightMatrix,Be.spotLightMap.value=Z.state.spotLightMap,Be.pointShadowMap.value=Z.state.pointShadowMap,Be.pointShadowMatrix.value=Z.state.pointShadowMatrix),se.currentProgram=je,se.uniformsList=null,je}function ot(I){if(I.uniformsList===null){let Q=I.currentProgram.getUniforms();I.uniformsList=mr.seqWithValue(Q.seq,I.uniforms)}return I.uniformsList}function lt(I,Q){let ne=me.get(I);ne.outputColorSpace=Q.outputColorSpace,ne.batching=Q.batching,ne.batchingColor=Q.batchingColor,ne.instancing=Q.instancing,ne.instancingColor=Q.instancingColor,ne.instancingMorph=Q.instancingMorph,ne.skinning=Q.skinning,ne.morphTargets=Q.morphTargets,ne.morphNormals=Q.morphNormals,ne.morphColors=Q.morphColors,ne.morphTargetsCount=Q.morphTargetsCount,ne.numClippingPlanes=Q.numClippingPlanes,ne.numIntersection=Q.numClipIntersection,ne.vertexAlphas=Q.vertexAlphas,ne.vertexTangents=Q.vertexTangents,ne.toneMapping=Q.toneMapping}function Et(I,Q,ne,se,Z){Q.isScene!==!0&&(Q=Ge),P.resetTextureUnits();let Ce=Q.fog,Ne=se.isMeshStandardMaterial?Q.environment:null,Me=k===null?_.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Rr,Ue=(se.isMeshStandardMaterial?W:w).get(se.envMap||Ne),ke=se.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,je=!!ne.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),Be=!!ne.morphAttributes.position,nt=!!ne.morphAttributes.normal,bt=!!ne.morphAttributes.color,tt=Si;se.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(tt=_.toneMapping);let Ct=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,it=Ct!==void 0?Ct.length:0,Ve=me.get(se),Ft=d.state.lights;if(z===!0&&($===!0||I!==T)){let Ze=I===T&&se.id===A;Ae.setState(se,I,Ze)}let xt=!1;se.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==Ft.state.version||Ve.outputColorSpace!==Me||Z.isBatchedMesh&&Ve.batching===!1||!Z.isBatchedMesh&&Ve.batching===!0||Z.isBatchedMesh&&Ve.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Ve.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Ve.instancing===!1||!Z.isInstancedMesh&&Ve.instancing===!0||Z.isSkinnedMesh&&Ve.skinning===!1||!Z.isSkinnedMesh&&Ve.skinning===!0||Z.isInstancedMesh&&Ve.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ve.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ve.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ve.instancingMorph===!1&&Z.morphTexture!==null||Ve.envMap!==Ue||se.fog===!0&&Ve.fog!==Ce||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==Ae.numPlanes||Ve.numIntersection!==Ae.numIntersection)||Ve.vertexAlphas!==ke||Ve.vertexTangents!==je||Ve.morphTargets!==Be||Ve.morphNormals!==nt||Ve.morphColors!==bt||Ve.toneMapping!==tt||Ve.morphTargetsCount!==it)&&(xt=!0):(xt=!0,Ve.__version=se.version);let ie=Ve.currentProgram;xt===!0&&(ie=Oe(se,Q,Z));let ae=!1,pe=!1,ze=!1,ge=ie.getUniforms(),Je=Ve.uniforms;if(de.useProgram(ie.program)&&(ae=!0,pe=!0,ze=!0),se.id!==A&&(A=se.id,pe=!0),ae||T!==I){de.buffers.depth.getReversed()?(B.copy(I.projectionMatrix),id(B),rd(B),ge.setValue(N,"projectionMatrix",B)):ge.setValue(N,"projectionMatrix",I.projectionMatrix),ge.setValue(N,"viewMatrix",I.matrixWorldInverse);let wt=ge.map.cameraPosition;wt!==void 0&&wt.setValue(N,he.setFromMatrixPosition(I.matrixWorld)),Ee.logarithmicDepthBuffer&&ge.setValue(N,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&ge.setValue(N,"isOrthographic",I.isOrthographicCamera===!0),T!==I&&(T=I,pe=!0,ze=!0)}if(Z.isSkinnedMesh){ge.setOptional(N,Z,"bindMatrix"),ge.setOptional(N,Z,"bindMatrixInverse");let Ze=Z.skeleton;Ze&&(Ze.boneTexture===null&&Ze.computeBoneTexture(),ge.setValue(N,"boneTexture",Ze.boneTexture,P))}Z.isBatchedMesh&&(ge.setOptional(N,Z,"batchingTexture"),ge.setValue(N,"batchingTexture",Z._matricesTexture,P),ge.setOptional(N,Z,"batchingIdTexture"),ge.setValue(N,"batchingIdTexture",Z._indirectTexture,P),ge.setOptional(N,Z,"batchingColorTexture"),Z._colorsTexture!==null&&ge.setValue(N,"batchingColorTexture",Z._colorsTexture,P));let Ke=ne.morphAttributes;if((Ke.position!==void 0||Ke.normal!==void 0||Ke.color!==void 0)&&Xe.update(Z,ne,ie),(pe||Ve.receiveShadow!==Z.receiveShadow)&&(Ve.receiveShadow=Z.receiveShadow,ge.setValue(N,"receiveShadow",Z.receiveShadow)),se.isMeshGouraudMaterial&&se.envMap!==null&&(Je.envMap.value=Ue,Je.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),se.isMeshStandardMaterial&&se.envMap===null&&Q.environment!==null&&(Je.envMapIntensity.value=Q.environmentIntensity),pe&&(ge.setValue(N,"toneMappingExposure",_.toneMappingExposure),Ve.needsLights&&pt(Je,ze),Ce&&se.fog===!0&&be.refreshFogUniforms(Je,Ce),be.refreshMaterialUniforms(Je,se,U,x,d.state.transmissionRenderTarget[I.id]),mr.upload(N,ot(Ve),Je,P)),se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(mr.upload(N,ot(Ve),Je,P),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&ge.setValue(N,"center",Z.center),ge.setValue(N,"modelViewMatrix",Z.modelViewMatrix),ge.setValue(N,"normalMatrix",Z.normalMatrix),ge.setValue(N,"modelMatrix",Z.matrixWorld),se.isShaderMaterial||se.isRawShaderMaterial){let Ze=se.uniformsGroups;for(let wt=0,St=Ze.length;wt<St;wt++){let Xt=Ze[wt];j.update(Xt,ie),j.bind(Xt,ie)}}return ie}function pt(I,Q){I.ambientLightColor.needsUpdate=Q,I.lightProbe.needsUpdate=Q,I.directionalLights.needsUpdate=Q,I.directionalLightShadows.needsUpdate=Q,I.pointLights.needsUpdate=Q,I.pointLightShadows.needsUpdate=Q,I.spotLights.needsUpdate=Q,I.spotLightShadows.needsUpdate=Q,I.rectAreaLights.needsUpdate=Q,I.hemisphereLights.needsUpdate=Q}function Mt(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(I,Q,ne){me.get(I.texture).__webglTexture=Q,me.get(I.depthTexture).__webglTexture=ne;let se=me.get(I);se.__hasExternalTextures=!0,se.__autoAllocateDepthBuffer=ne===void 0,se.__autoAllocateDepthBuffer||fe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),se.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,Q){let ne=me.get(I);ne.__webglFramebuffer=Q,ne.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(I,Q=0,ne=0){k=I,S=Q,E=ne;let se=!0,Z=null,Ce=!1,Ne=!1;if(I){let Ue=me.get(I);if(Ue.__useDefaultFramebuffer!==void 0)de.bindFramebuffer(N.FRAMEBUFFER,null),se=!1;else if(Ue.__webglFramebuffer===void 0)P.setupRenderTarget(I);else if(Ue.__hasExternalTextures)P.rebindTextures(I,me.get(I.texture).__webglTexture,me.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Be=I.depthTexture;if(Ue.__boundDepthTexture!==Be){if(Be!==null&&me.has(Be)&&(I.width!==Be.image.width||I.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(I)}}let ke=I.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Ne=!0);let je=me.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(je[Q])?Z=je[Q][ne]:Z=je[Q],Ce=!0):I.samples>0&&P.useMultisampledRTT(I)===!1?Z=me.get(I).__webglMultisampledFramebuffer:Array.isArray(je)?Z=je[ne]:Z=je,D.copy(I.viewport),C.copy(I.scissor),F=I.scissorTest}else D.copy(H).multiplyScalar(U).floor(),C.copy(q).multiplyScalar(U).floor(),F=te;if(de.bindFramebuffer(N.FRAMEBUFFER,Z)&&se&&de.drawBuffers(I,Z),de.viewport(D),de.scissor(C),de.setScissorTest(F),Ce){let Ue=me.get(I.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ue.__webglTexture,ne)}else if(Ne){let Ue=me.get(I.texture),ke=Q||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ue.__webglTexture,ne||0,ke)}A=-1},this.readRenderTargetPixels=function(I,Q,ne,se,Z,Ce,Ne){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=me.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ne!==void 0&&(Me=Me[Ne]),Me){de.bindFramebuffer(N.FRAMEBUFFER,Me);try{let Ue=I.texture,ke=Ue.format,je=Ue.type;if(!Ee.textureFormatReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ee.textureTypeReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=I.width-se&&ne>=0&&ne<=I.height-Z&&N.readPixels(Q,ne,se,Z,Qe.convert(ke),Qe.convert(je),Ce)}finally{let Ue=k!==null?me.get(k).__webglFramebuffer:null;de.bindFramebuffer(N.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(I,Q,ne,se,Z,Ce,Ne){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=me.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ne!==void 0&&(Me=Me[Ne]),Me){let Ue=I.texture,ke=Ue.format,je=Ue.type;if(!Ee.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ee.textureTypeReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Q>=0&&Q<=I.width-se&&ne>=0&&ne<=I.height-Z){de.bindFramebuffer(N.FRAMEBUFFER,Me);let Be=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Be),N.bufferData(N.PIXEL_PACK_BUFFER,Ce.byteLength,N.STREAM_READ),N.readPixels(Q,ne,se,Z,Qe.convert(ke),Qe.convert(je),0);let nt=k!==null?me.get(k).__webglFramebuffer:null;de.bindFramebuffer(N.FRAMEBUFFER,nt);let bt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await nd(N,bt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Be),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Ce),N.deleteBuffer(Be),N.deleteSync(bt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,Q=null,ne=0){I.isTexture!==!0&&(Xr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Q=arguments[0]||null,I=arguments[1]);let se=Math.pow(2,-ne),Z=Math.floor(I.image.width*se),Ce=Math.floor(I.image.height*se),Ne=Q!==null?Q.x:0,Me=Q!==null?Q.y:0;P.setTexture2D(I,0),N.copyTexSubImage2D(N.TEXTURE_2D,ne,0,0,Ne,Me,Z,Ce),de.unbindTexture()},this.copyTextureToTexture=function(I,Q,ne=null,se=null,Z=0){I.isTexture!==!0&&(Xr("WebGLRenderer: copyTextureToTexture function signature has changed."),se=arguments[0]||null,I=arguments[1],Q=arguments[2],Z=arguments[3]||0,ne=null);let Ce,Ne,Me,Ue,ke,je,Be,nt,bt,tt=I.isCompressedTexture?I.mipmaps[Z]:I.image;ne!==null?(Ce=ne.max.x-ne.min.x,Ne=ne.max.y-ne.min.y,Me=ne.isBox3?ne.max.z-ne.min.z:1,Ue=ne.min.x,ke=ne.min.y,je=ne.isBox3?ne.min.z:0):(Ce=tt.width,Ne=tt.height,Me=tt.depth||1,Ue=0,ke=0,je=0),se!==null?(Be=se.x,nt=se.y,bt=se.z):(Be=0,nt=0,bt=0);let Ct=Qe.convert(Q.format),it=Qe.convert(Q.type),Ve;Q.isData3DTexture?(P.setTexture3D(Q,0),Ve=N.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(P.setTexture2DArray(Q,0),Ve=N.TEXTURE_2D_ARRAY):(P.setTexture2D(Q,0),Ve=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,Q.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,Q.unpackAlignment);let Ft=N.getParameter(N.UNPACK_ROW_LENGTH),xt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),ie=N.getParameter(N.UNPACK_SKIP_PIXELS),ae=N.getParameter(N.UNPACK_SKIP_ROWS),pe=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,tt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,tt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ue),N.pixelStorei(N.UNPACK_SKIP_ROWS,ke),N.pixelStorei(N.UNPACK_SKIP_IMAGES,je);let ze=I.isDataArrayTexture||I.isData3DTexture,ge=Q.isDataArrayTexture||Q.isData3DTexture;if(I.isRenderTargetTexture||I.isDepthTexture){let Je=me.get(I),Ke=me.get(Q),Ze=me.get(Je.__renderTarget),wt=me.get(Ke.__renderTarget);de.bindFramebuffer(N.READ_FRAMEBUFFER,Ze.__webglFramebuffer),de.bindFramebuffer(N.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let St=0;St<Me;St++)ze&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,me.get(I).__webglTexture,Z,je+St),I.isDepthTexture?(ge&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,me.get(Q).__webglTexture,Z,bt+St),N.blitFramebuffer(Ue,ke,Ce,Ne,Be,nt,Ce,Ne,N.DEPTH_BUFFER_BIT,N.NEAREST)):ge?N.copyTexSubImage3D(Ve,Z,Be,nt,bt+St,Ue,ke,Ce,Ne):N.copyTexSubImage2D(Ve,Z,Be,nt,bt+St,Ue,ke,Ce,Ne);de.bindFramebuffer(N.READ_FRAMEBUFFER,null),de.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ge?I.isDataTexture||I.isData3DTexture?N.texSubImage3D(Ve,Z,Be,nt,bt,Ce,Ne,Me,Ct,it,tt.data):Q.isCompressedArrayTexture?N.compressedTexSubImage3D(Ve,Z,Be,nt,bt,Ce,Ne,Me,Ct,tt.data):N.texSubImage3D(Ve,Z,Be,nt,bt,Ce,Ne,Me,Ct,it,tt):I.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Z,Be,nt,Ce,Ne,Ct,it,tt.data):I.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Z,Be,nt,tt.width,tt.height,Ct,tt.data):N.texSubImage2D(N.TEXTURE_2D,Z,Be,nt,Ce,Ne,Ct,it,tt);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ft),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,xt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,ie),N.pixelStorei(N.UNPACK_SKIP_ROWS,ae),N.pixelStorei(N.UNPACK_SKIP_IMAGES,pe),Z===0&&Q.generateMipmaps&&N.generateMipmap(Ve),de.unbindTexture()},this.copyTextureToTexture3D=function(I,Q,ne=null,se=null,Z=0){return I.isTexture!==!0&&(Xr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ne=arguments[0]||null,se=arguments[1]||null,I=arguments[2],Q=arguments[3],Z=arguments[4]||0),Xr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,Q,ne,se,Z)},this.initRenderTarget=function(I){me.get(I).__webglFramebuffer===void 0&&P.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?P.setTextureCube(I,0):I.isData3DTexture?P.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?P.setTexture2DArray(I,0):P.setTexture2D(I,0),de.unbindTexture()},this.resetState=function(){S=0,E=0,k=null,de.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Pt._getUnpackColorSpace()}};var Nn=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ua=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ul,this.updateRanges=[],this.version=0,this.uuid=oi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},gn=new K,fa=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ut(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Dn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Dn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Dn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Dn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ut(t,this.array),n=Ut(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ut(t,this.array),n=Ut(n,this.array),r=Ut(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ut(t,this.array),n=Ut(n,this.array),r=Ut(r,this.array),s=Ut(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new ct(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Yn=class extends Jt{constructor(e=null,t=1,n=1,r,s,a,o,l,h=xn,u=xn,c,f){super(null,a,o,l,h,u,r,s,c,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Kn=class extends ct{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},hr=new _t,Sh=new _t,Ys=[],Th=new ui,jg=new _t,Gr=new ht,Wr=new Ei,Tr=class extends ht{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Kn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,jg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ui),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hr),Th.copy(e.boundingBox).applyMatrix4(hr),this.boundingBox.union(Th)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ei),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hr),Wr.copy(e.boundingSphere).applyMatrix4(hr),this.boundingSphere.union(Wr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Gr.geometry=this.geometry,Gr.material=this.material,Gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wr.copy(this.boundingSphere),Wr.applyMatrix4(n),e.ray.intersectsSphere(Wr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,hr),Sh.multiplyMatrices(n,hr),Gr.matrixWorld=Sh,Gr.raycast(e,Ys);for(let a=0,o=Ys.length;a<o;a++){let l=Ys[a];l.instanceId=s,l.object=this,t.push(l)}Ys.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Kn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Yn(new Float32Array(r*this.count),r,this.count,Kl,qn));let s=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Tl=class extends fi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new st(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ah=new _t,Al=new ns,Ks=new Ei,Zs=new K,Ar=class extends an{constructor(e=new Dt,t=new Tl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ks.copy(n.boundingSphere),Ks.applyMatrix4(r),Ks.radius+=s,e.ray.intersectsSphere(Ks)===!1)return;Ah.copy(r).invert(),Al.copy(e.ray).applyMatrix4(Ah);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=n.index,c=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let g=f,v=m;g<v;g++){let p=h.getX(g);Zs.fromBufferAttribute(c,p),Eh(Zs,p,l,r,e,t,this)}}else{let f=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let g=f,v=m;g<v;g++)Zs.fromBufferAttribute(c,g),Eh(Zs,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Eh(i,e,t,n,r,s,a){let o=Al.distanceSqToPoint(i);if(o<t){let l=new K;Al.closestPointToPoint(i,l),l.applyMatrix4(n);let h=r.ray.origin.distanceTo(l);if(h<r.near||h>r.far)return;s.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var cn=class extends Jt{constructor(e,t,n,r,s,a,o,l,h){super(e,t,n,r,s,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},El=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,l=s-1,h;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),h=n[r]-a,h<0)o=r+1;else if(h>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);let u=n[r],f=n[r+1]-u,m=(a-u)/f;return(r+m)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new et:new K);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new K,r=[],s=[],a=[],o=new K,l=new _t;for(let m=0;m<=e;m++){let g=m/e;r[m]=this.getTangentAt(g,new K)}s[0]=new K,a[0]=new K;let h=Number.MAX_VALUE,u=Math.abs(r[0].x),c=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=h&&(h=u,n.set(1,0,0)),c<=h&&(h=c,n.set(0,1,0)),f<=h&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let m=1;m<=e;m++){if(s[m]=s[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(r[m-1],r[m]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ln(r[m-1].dot(r[m]),-1,1));s[m].applyMatrix4(l.makeRotationAxis(o,g))}a[m].crossVectors(r[m],s[m])}if(t===!0){let m=Math.acos(ln(s[0].dot(s[e]),-1,1));m/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(m=-m);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],m*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function tc(){let i=0,e=0,t=0,n=0;function r(s,a,o,l){i=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,h){r(a,o,h*(o-s),h*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,h,u,c){let f=(a-s)/h-(o-s)/(h+u)+(o-a)/u,m=(o-a)/u-(l-a)/(u+c)+(l-o)/c;f*=u,m*=u,r(a,o,f,m)},calc:function(s){let a=s*s,o=a*s;return i+e*s+t*a+n*o}}}var $s=new K,wo=new tc,So=new tc,To=new tc,da=class extends El{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new K){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let h,u;this.closed||o>0?h=r[(o-1)%s]:($s.subVectors(r[0],r[1]).add(r[0]),h=$s);let c=r[o%s],f=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:($s.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=$s),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(h.distanceToSquared(c),m),v=Math.pow(c.distanceToSquared(f),m),p=Math.pow(f.distanceToSquared(u),m);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),wo.initNonuniformCatmullRom(h.x,c.x,f.x,u.x,g,v,p),So.initNonuniformCatmullRom(h.y,c.y,f.y,u.y,g,v,p),To.initNonuniformCatmullRom(h.z,c.z,f.z,u.z,g,v,p)}else this.curveType==="catmullrom"&&(wo.initCatmullRom(h.x,c.x,f.x,u.x,this.tension),So.initCatmullRom(h.y,c.y,f.y,u.y,this.tension),To.initCatmullRom(h.z,c.z,f.z,u.z,this.tension));return n.set(wo.calc(l),So.calc(l),To.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new K().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var pa=class i extends Dt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),h=0,u=[],c=new K,f=new K,m=[],g=[],v=[],p=[];for(let d=0;d<=n;d++){let y=[],M=d/n,_=0;d===0&&a===0?_=.5/t:d===n&&l===Math.PI&&(_=-.5/t);for(let O=0;O<=t;O++){let S=O/t;c.x=-e*Math.cos(r+S*s)*Math.sin(a+M*o),c.y=e*Math.cos(a+M*o),c.z=e*Math.sin(r+S*s)*Math.sin(a+M*o),g.push(c.x,c.y,c.z),f.copy(c).normalize(),v.push(f.x,f.y,f.z),p.push(S+_,1-M),y.push(h++)}u.push(y)}for(let d=0;d<n;d++)for(let y=0;y<t;y++){let M=u[d][y+1],_=u[d][y],O=u[d+1][y],S=u[d+1][y+1];(d!==0||a>0)&&m.push(M,_,S),(d!==n-1||l<Math.PI)&&m.push(_,O,S)}this.setIndex(m),this.setAttribute("position",new Ot(g,3)),this.setAttribute("normal",new Ot(v,3)),this.setAttribute("uv",new Ot(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var zn=class extends fi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new st(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jl,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ma=class extends fi{static get type(){return"MeshPhongMaterial"}constructor(e){super(),this.isMeshPhongMaterial=!0,this.color=new st(16777215),this.specular=new st(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jl,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Wl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Js(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Qg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Er=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Cl=class extends Er{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cc,endingEnd:Cc}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Rc:s=e,o=2*t-n;break;case Ic:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Rc:a=e,l=2*n-t;break;case Ic:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let h=(n-t)*.5,u=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(l-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,u=this._offsetPrev,c=this._offsetNext,f=this._weightPrev,m=this._weightNext,g=(n-t)/(r-t),v=g*g,p=v*g,d=-f*p+2*f*v-f*g,y=(1+f)*p+(-1.5-2*f)*v+(-.5+f)*g+1,M=(-1-m)*p+(1.5+m)*v+.5*g,_=m*p-m*v;for(let O=0;O!==o;++O)s[O]=d*a[u+O]+y*a[h+O]+M*a[l+O]+_*a[c+O];return s}},Rl=class extends Er{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,u=(n-t)/(r-t),c=1-u;for(let f=0;f!==o;++f)s[f]=a[h+f]*c+a[l+f]*u;return s}},Il=class extends Er{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Fn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Js(t,this.TimeBufferType),this.values=Js(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Js(e.times,Array),values:Js(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Cl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ia:t=this.InterpolantFactoryMethodDiscrete;break;case hl:t=this.InterpolantFactoryMethodLinear;break;case Za:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ia;case this.InterpolantFactoryMethodLinear:return hl;case this.InterpolantFactoryMethodSmooth:return Za}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&Qg(r))for(let o=0,l=r.length;o!==l;++o){let h=r[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Za,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,h=e[o],u=e[o+1];if(h!==u&&(o!==1||h!==e[0]))if(r)l=!0;else{let c=o*n,f=c-n,m=c+n;for(let g=0;g!==n;++g){let v=t[c+g];if(v!==t[f+g]||v!==t[m+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let c=o*n,f=a*n;for(let m=0;m!==n;++m)t[f+m]=t[c+m]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,h=0;h!==n;++h)t[l+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=hl;var Hi=class extends Fn{constructor(e,t,n){super(e,t,n)}};Hi.prototype.ValueTypeName="bool";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=ia;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Pl=class extends Fn{};Pl.prototype.ValueTypeName="color";var Dl=class extends Fn{};Dl.prototype.ValueTypeName="number";var Ll=class extends Er{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),h=e*o;for(let u=h+o;h!==u;h+=4)Un.slerpFlat(s,0,a,h-o,a,h,l);return s}},ga=class extends Fn{InterpolantFactoryMethodLinear(e){return new Ll(this.times,this.values,this.getValueSize(),e)}};ga.prototype.ValueTypeName="quaternion";ga.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends Fn{constructor(e,t,n){super(e,t,n)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=ia;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ul=class extends Fn{};Ul.prototype.ValueTypeName="vector";var Ch={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Nl=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,c){return h.push(u,c),this},this.removeHandler=function(u){let c=h.indexOf(u);return c!==-1&&h.splice(c,2),this},this.getHandler=function(u){for(let c=0,f=h.length;c<f;c+=2){let m=h[c],g=h[c+1];if(m.global&&(m.lastIndex=0),m.test(u))return g}return null}}},ev=new Nl,ls=class{constructor(e){this.manager=e!==void 0?e:ev,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ls.DEFAULT_MATERIAL_NAME="__DEFAULT";var zl=class extends ls{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Ch.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;let o=ts("img");function l(){u(),Ch.add(e,this),t&&t(this),s.manager.itemEnd(e)}function h(c){u(),r&&r(c),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}};var Wi=class extends ls{constructor(e){super(e)}load(e,t,n,r){let s=new Jt,a=new zl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},cs=class extends an{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new st(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},va=class extends cs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new st(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ao=new _t,Rh=new K,Ih=new K,xa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new et(512,512),this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new as,this._frameExtents=new et(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Rh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Rh),Ih.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ih),t.updateMatrixWorld(),Ao.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ao),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ao)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ph=new _t,qr=new K,Eo=new K,Fl=class extends xa{constructor(){super(new Vt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new et(4,2),this._viewportCount=6,this._viewports=[new yt(2,1,1,1),new yt(0,1,1,1),new yt(3,1,1,1),new yt(1,1,1,1),new yt(3,0,1,1),new yt(1,0,1,1)],this._cubeDirections=[new K(1,0,0),new K(-1,0,0),new K(0,0,1),new K(0,0,-1),new K(0,1,0),new K(0,-1,0)],this._cubeUps=[new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,0,1),new K(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),qr.setFromMatrixPosition(e.matrixWorld),n.position.copy(qr),Eo.copy(n.position),Eo.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Eo),n.updateMatrixWorld(),r.makeTranslation(-qr.x,-qr.y,-qr.z),Ph.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ph)}},ya=class extends cs{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Fl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ol=class extends xa{constructor(){super(new Ri(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_a=class extends cs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new Ol}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Cr=class extends Dt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var nc="\\[\\]\\.:\\/",tv=new RegExp("["+nc+"]","g"),ic="[^"+nc+"]",nv="[^"+nc.replace("\\.","")+"]",iv=/((?:WC+[\/:])*)/.source.replace("WC",ic),rv=/(WCOD+)?/.source.replace("WCOD",nv),sv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ic),av=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ic),ov=new RegExp("^"+iv+rv+sv+av+"$"),lv=["material","materials","bones","map"],kl=class{constructor(e,t,n){let r=n||kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},kt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(tv,"")}static parseTrackName(e){let t=ov.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);lv.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===h){h=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[r];if(a===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};kt.Composite=kl;kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kt.prototype.GetterByBindingType=[kt.prototype._getValue_direct,kt.prototype._getValue_array,kt.prototype._getValue_arrayElement,kt.prototype._getValue_toArray];kt.prototype.SetterByBindingTypeAndVersioning=[[kt.prototype._setValue_direct,kt.prototype._setValue_direct_setNeedsUpdate,kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_array,kt.prototype._setValue_array_setNeedsUpdate,kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_arrayElement,kt.prototype._setValue_arrayElement_setNeedsUpdate,kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_fromArray,kt.prototype._setValue_fromArray_setNeedsUpdate,kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var s1=new Float32Array(1);var Dh=new _t,Ma=class{constructor(e,t,n=0,r=1/0){this.ray=new ns(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new is,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Dh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Dh),this}intersectObject(e,t=!0,n=[]){return Bl(e,this,n,t),n.sort(Lh),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Bl(e[r],this,n,t);return n.sort(Lh),n}};function Lh(i,e){return i.distance-e.distance}function Bl(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)Bl(s[a],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");/*!
fflate - fast JavaScript compression/decompression
<https://101arrowz.github.io/fflate>
Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
version 0.8.2
*/var Cn=Uint8Array,Pr=Uint16Array,cv=Int32Array,jh=new Cn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Qh=new Cn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),hv=new Cn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),eu=function(i,e){for(var t=new Pr(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var r=new cv(t[30]),n=1;n<30;++n)for(var s=t[n];s<t[n+1];++s)r[s]=s-t[n]<<5|n;return{b:t,r}},tu=eu(jh,2),nu=tu.b,uv=tu.r;nu[28]=258,uv[258]=28;var iu=eu(Qh,0),fv=iu.b,a1=iu.r,ac=new Pr(32768);for(Lt=0;Lt<32768;++Lt)di=(Lt&43690)>>1|(Lt&21845)<<1,di=(di&52428)>>2|(di&13107)<<2,di=(di&61680)>>4|(di&3855)<<4,ac[Lt]=((di&65280)>>8|(di&255)<<8)>>1;var di,Lt,fs=(function(i,e,t){for(var n=i.length,r=0,s=new Pr(e);r<n;++r)i[r]&&++s[i[r]-1];var a=new Pr(e);for(r=1;r<e;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(t){o=new Pr(1<<e);var l=15-e;for(r=0;r<n;++r)if(i[r])for(var h=r<<4|i[r],u=e-i[r],c=a[i[r]-1]++<<u,f=c|(1<<u)-1;c<=f;++c)o[ac[c]>>l]=h}else for(o=new Pr(n),r=0;r<n;++r)i[r]&&(o[r]=ac[a[i[r]-1]++]>>15-i[r]);return o}),ds=new Cn(288);for(Lt=0;Lt<144;++Lt)ds[Lt]=8;var Lt;for(Lt=144;Lt<256;++Lt)ds[Lt]=9;var Lt;for(Lt=256;Lt<280;++Lt)ds[Lt]=7;var Lt;for(Lt=280;Lt<288;++Lt)ds[Lt]=8;var Lt,ru=new Cn(32);for(Lt=0;Lt<32;++Lt)ru[Lt]=5;var Lt;var dv=fs(ds,9,1);var pv=fs(ru,5,1),rc=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},On=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},sc=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},mv=function(i){return(i+7)/8|0},gv=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new Cn(i.subarray(e,t))};var vv=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],kn=function(i,e,t){var n=new Error(e||vv[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,kn),!t)throw n;return n},xv=function(i,e,t,n){var r=i.length,s=n?n.length:0;if(!r||e.f&&!e.l)return t||new Cn(0);var a=!t,o=a||e.i!=2,l=e.i;a&&(t=new Cn(r*3));var h=function(Ge){var ce=t.length;if(Ge>ce){var ye=new Cn(Math.max(ce*2,Ge));ye.set(t),t=ye}},u=e.f||0,c=e.p||0,f=e.b||0,m=e.l,g=e.d,v=e.m,p=e.n,d=r*8;do{if(!m){u=On(i,c,1);var y=On(i,c+1,3);if(c+=3,y)if(y==1)m=dv,g=pv,v=9,p=5;else if(y==2){var S=On(i,c,31)+257,E=On(i,c+10,15)+4,k=S+On(i,c+5,31)+1;c+=14;for(var A=new Cn(k),T=new Cn(19),D=0;D<E;++D)T[hv[D]]=On(i,c+D*3,7);c+=E*3;for(var C=rc(T),F=(1<<C)-1,b=fs(T,C,1),D=0;D<k;){var R=b[On(i,c,F)];c+=R&15;var M=R>>4;if(M<16)A[D++]=M;else{var L=0,x=0;for(M==16?(x=3+On(i,c,3),c+=2,L=A[D-1]):M==17?(x=3+On(i,c,7),c+=3):M==18&&(x=11+On(i,c,127),c+=7);x--;)A[D++]=L}}var U=A.subarray(0,S),J=A.subarray(S);v=rc(U),p=rc(J),m=fs(U,v,1),g=fs(J,p,1)}else kn(1);else{var M=mv(c)+4,_=i[M-4]|i[M-3]<<8,O=M+_;if(O>r){l&&kn(0);break}o&&h(f+_),t.set(i.subarray(M,O),f),e.b=f+=_,e.p=c=O*8,e.f=u;continue}if(c>d){l&&kn(0);break}}o&&h(f+131072);for(var ee=(1<<v)-1,H=(1<<p)-1,q=c;;q=c){var L=m[sc(i,c)&ee],te=L>>4;if(c+=L&15,c>d){l&&kn(0);break}if(L||kn(2),te<256)t[f++]=te;else if(te==256){q=c,m=null;break}else{var G=te-254;if(te>264){var D=te-257,z=jh[D];G=On(i,c,(1<<z)-1)+nu[D],c+=z}var $=g[sc(i,c)&H],B=$>>4;$||kn(3),c+=$&15;var J=fv[B];if(B>3){var z=Qh[B];J+=sc(i,c)&(1<<z)-1,c+=z}if(c>d){l&&kn(0);break}o&&h(f+131072);var Y=f+G;if(f<J){var he=s-J,Se=Math.min(J,Y);for(he+f<0&&kn(3);f<Se;++f)t[f]=n[he+f]}for(;f<Y;++f)t[f]=t[f-J]}}e.l=m,e.p=q,e.b=f,e.f=u,m&&(u=1,e.m=v,e.d=g,e.n=p)}while(!u);return f!=t.length&&a?gv(t,0,f):t.subarray(0,f)};var yv=new Cn(0);var _v=function(i,e){return((i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31)&&kn(6,"invalid zlib data"),(i[1]>>5&1)==+!e&&kn(6,"invalid zlib data: "+(i[1]&32?"need":"unexpected")+" dictionary"),(i[1]>>3&4)+2};function Dr(i,e){return xv(i.subarray(_v(i,e&&e.dictionary),-4),{i:2},e&&e.out,e&&e.dictionary)}var Mv=typeof TextDecoder<"u"&&new TextDecoder,bv=0;try{Mv.decode(yv,{stream:!0}),bv=1}catch{}import su from"./fresh-data.js";var qi={interior:["\u041E\u0431\u0438\u0432\u043A\u0430 \u0441\u0430\u043B\u043E\u043D\u0430",["\u0413\u0440\u0430\u0444\u0438\u0442","#38383a"],["\u041A\u043E\u043D\u044C\u044F\u043A","#a45a2e"],["\u0411\u043E\u0440\u0434\u043E\u0432\u0430\u044F","#762531"],["\u041F\u0435\u0441\u043E\u0447\u043D\u0430\u044F","#ccae8a"],["\u041E\u043A\u0435\u0430\u043D","#2e4e6a"],["\u041E\u043B\u0438\u0432\u0430","#566149"]],inserts:["\u0412\u0441\u0442\u0430\u0432\u043A\u0438",["\u041E\u0440\u0435\u0445","#824530"],["\u0427\u0451\u0440\u043D\u044B\u0439 \u044F\u0441\u0435\u043D\u044C","#312e2e"],["\u0410\u043B\u044E\u043C\u0438\u043D\u0438\u0439","#b6c0c6"],["\u041A\u0430\u0440\u0431\u043E\u043D","#4b535c"]],wrap:["\u041A\u043E\u0436\u0430 \u0440\u0443\u043B\u044F",["\u0427\u0451\u0440\u043D\u0430\u044F","#2b292a"],["\u0428\u043E\u043A\u043E\u043B\u0430\u0434","#693921"],["\u0411\u043E\u0440\u0434\u043E\u0432\u0430\u044F","#862031"],["\u0414\u044B\u043C\u0447\u0430\u0442\u0430\u044F","#636873"],["\u0421\u043B\u043E\u043D\u043E\u0432\u0430\u044F \u043A\u043E\u0441\u0442\u044C","#d4c3a6"]],seam:["\u0421\u0442\u0440\u043E\u0447\u043A\u0430",["\u041B\u044C\u043D\u044F\u043D\u0430\u044F","#998777"],["\u041A\u0440\u0430\u0441\u043D\u0430\u044F","#eb3535"],["\u0417\u043E\u043B\u043E\u0442\u0430\u044F","#e29948"],["\u0413\u043E\u043B\u0443\u0431\u0430\u044F","#419cc5"],["\u0411\u0435\u043B\u0430\u044F","#ece2d5"]],gloves:["\u041F\u0435\u0440\u0447\u0430\u0442\u043A\u0438",["\u0413\u0440\u0430\u0444\u0438\u0442","#484445"],["\u041E\u0440\u0435\u0445\u043E\u0432\u044B\u0435","#ae5a2c"],["\u041A\u0440\u0430\u0441\u043D\u044B\u0435","#bf1c29"],["\u0427\u0451\u0440\u043D\u044B\u0435","#201f24"],["\u041A\u0440\u0435\u043C\u043E\u0432\u044B\u0435","#d6c6a9"],["\u0421\u0438\u043D\u0438\u0435","#274e98"]],texture:["\u0424\u0430\u043A\u0442\u0443\u0440\u0430 \u043F\u0435\u0440\u0447\u0430\u0442\u043E\u043A",["\u0413\u043B\u0430\u0434\u043A\u0430\u044F \u043A\u043E\u0436\u0430","\u041A\u043E\u0436\u0430"],["\u041F\u0435\u0440\u0444\u043E\u0440\u0430\u0446\u0438\u044F","\u041F\u0435\u0440\u0444\u043E\u0440\u0430\u0446\u0438\u044F"],["\u0417\u0430\u043C\u0448\u0430","\u0417\u0430\u043C\u0448\u0430"]],jacket:["\u0420\u0443\u043A\u0430\u0432\u0430",["\u0422\u0451\u043C\u043D\u043E-\u0441\u0438\u043D\u0438\u0435","#303540"],["\u0427\u0451\u0440\u043D\u044B\u0435","#191a1e"],["\u0425\u0430\u043A\u0438","#56604a"],["\u0421\u0432\u0435\u0442\u043B\u044B\u0435","#a59d90"],["\u0412\u0438\u043D\u043D\u044B\u0435","#692437"]],fresh:["\u0410\u0440\u043E\u043C\u0430\u0442\u0438\u0437\u0430\u0442\u043E\u0440",["\u0425\u0432\u043E\u044F","\u0401\u043B\u043E\u0447\u043A\u0430"],["\u0412\u0438\u0448\u043D\u044F","\u0412\u0438\u0448\u043D\u0438"],["\u041D\u043E\u0447\u043D\u043E\u0439 \u0434\u0436\u0430\u0437","\u0412\u0438\u043D\u0438\u043B"],["\u041A\u0435\u0434\u0440","\u0424\u043B\u0430\u043A\u043E\u043D"],["\u0426\u0438\u0442\u0440\u0443\u0441","\u041A\u0430\u0441\u0441\u0435\u0442\u0430"],["\u0411\u0435\u0437 \u043F\u043E\u0434\u0432\u0435\u0441\u043A\u0438","\u0421\u043D\u044F\u0442\u044C"]]},Ca=Object.fromEntries(Object.keys(qi).map(i=>[i,0]));function au(i){for(let e in qi)(!Number.isInteger(i[e])||i[e]<0||i[e]>=qi[e].length-1)&&(i[e]=0)}function oc(i,e){return new st(qi[i][1+e][1])}function wv(i,e){let t=Dr(Uint8Array.from(atob(e),o=>o.charCodeAt(0))),n=new DataView(t.buffer,t.byteOffset,t.byteLength),r=new Dt,s=new Float32Array(3*i),a=new Int8Array(3*i);for(let o=0;o<i;o++)for(let l=0;l<3;l++)s[3*o+l]=n.getInt16(9*o+2*l,!0)/1e5,a[3*o+l]=n.getInt8(9*o+6+l);return r.setAttribute("position",new ct(s,3)),r.setAttribute("normal",new ct(a,3,!0)),r.setIndex(new ct(new Uint16Array(t.slice(9*i+i%2).buffer),1)),r}var Sv=[];function lc(i,e=!1){let t=i.children.filter(a=>!a.userData.code),n={},r=-1,s;return(a,o)=>{if(a!==r){if(s&&(s.visible=!1),!e){i.visible=a!==5;for(let l of t)l.visible=a===0||l.name.endsWith("\u2022 thread")}if(r=a,s=n[a],!s&&su[a-1]){s=n[a]=new Zt,s.name="\u0410\u0440\u043E\u043C\u0430\u0442\u0438\u0437\u0430\u0442\u043E\u0440 \u2022 "+qi.fresh[a+1][1],i.add(s);let l=Sv[a]??=[];su[a-1].forEach(([h,u,c,f,m,g],v)=>{let p=l[v]??=wv(m,g),d=e?new wn({color:u}):new zn({color:u,roughness:c,metalness:f,envMapIntensity:.35,emissive:u,emissiveIntensity:.047}),y=new ht(p,d);y.castShadow=y.receiveShadow=!e,y.name=h,y.userData.color=u,s.add(y)})}s&&(s.visible=!0)}if(e&&s&&s.userData.day!==o){for(let l of s.children)l.material.color.setHex(l.userData.color).multiplyScalar(o?.68:.17);s.userData.day=o}}}function Tv(i){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d"),n=t.createImageData(512,512),r=8;for(let a=0;a<512;a++)for(let o=0;o<512;o++){let l=(a*512+o)*4;r=Math.imul(r,1664525)+1013904223>>>0;let h=r/4294967296,u=o+a+512>>3,c=a-o+512>>3,f=(u+c*3)%4<2,m=(f?o+a+512:a-o+512)%8,g=i?88+(f?38:4)+57*Math.sin(Math.PI*m/8)+13*(m%2)+h*7:174+14*Math.sin(a*4.4)+9*Math.sin(a*17.64)+17*h+9*Math.sin(o*.027+a*7.3);n.data[l]=n.data[l+1]=n.data[l+2]=g,n.data[l+3]=255}t.putImageData(n,0,0);let s=new cn(e);return s.wrapS=s.wrapT=$t,s.anisotropy=6,s.repeat.set(i?3:1,i?3:1),s}function ou(i,e,t){let n=lc(t),r=Object.fromEntries(Object.keys(i).map(c=>[c,i[c].color.clone()])),s=i.wood.map,a=i.wood.normalMap,o=[],l=(c,f)=>{let m=oc(c,f),g=oc(c,0);return m.setRGB(m.r/g.r,m.g/g.g,m.b/g.b)},h=(c,f,m=1)=>i[c].color.copy(r[c]).multiply(f.clone().lerp(new st(1,1,1),1-m)),u="";return(c,f)=>{if(!f)return;let m=f,g=[m.interior,m.inserts,m.wrap,m.seam,m.gloves,m.texture,m.jacket,m.fresh].join("/");if(g===u)return;u=g;let v=l("interior",m.interior);for(let O of["card","seat","saddle","leather"])h(O,v);for(let O of["matte","plastic","carpet"])h(O,v,O==="matte"?.52:O==="plastic"?.14:.3);for(let O of["rim","pad"])h(O,l("wrap",m.wrap),O==="rim"?1:.71);h("stitch",l("seam",m.seam));let p=i.wood,d=m.inserts;p.map=d<2?s:o[d]??=Tv(d===3),p.normalMap=a,p.normalScale.setScalar([.64,.52,.085,.16][d]),p.metalness=[0,.05,.67,.29][d],p.roughness=[.263,.29,.315,.225][d],p.envMapIntensity=d===2?.94:.49,p.color.copy(d===0?r.wood:oc("inserts",d)).multiplyScalar([1,1.39,1.85,.94][d]);let[y,M,_]=e;y.color.copy(l("gloves",m.gloves)),y.userData.finish.value=m.texture,y.normalScale.setScalar(m.texture===2?.32:.74),y.roughness=m.texture===2?1:[.93,.77,.71,.89,.76,.82][m.gloves],M.color.copy(l("jacket",m.jacket)),_.color.copy(l("seam",m.seam)),n(m.fresh,c.day)}}function lu(i,e){let t=new ss(256,{generateMipmaps:!0,minFilter:Ln}),n=new rs(.32,166,t),r=[0,5,1,4,2,3],{root:s,uniforms:a}=e,o=i.u,l=new K,h=new K,u=[];i.scene.traverse(y=>{(y.isPoints||y.renderOrder===5)&&u.push(y)});let c=-1,f=-1,m=-1,g=0,v=0,p=Array.from({length:6},()=>new K);a.facePos.value=p;function d(y,M,_,O){if(!O||!_.quality){a.live.value=0,f=-1;return}l.set(M.x,1.08,M.z);let S=_.time,E=l.distanceTo(h),k=c!==_.day||f<0||E>7||Math.abs(m-S)>2,A=_.light+(M.brake>.1?10:0);if(!k&&!(A!==f)&&S>=m&&S-m<(E<.022?.32:_.quality===1?.066:.018))return;v||(n.coordinateSystem=y.coordinateSystem,n.updateCoordinateSystem());let D=y.getRenderTarget(),C=o.wetActive.value;s.visible=!1;for(let b of u)b.userData.oldState=b.visible,b.visible=!1;o.wetActive.value=0,n.position.copy(l),n.updateMatrixWorld(!0);let F=k?6:1;try{for(let b=0;b<F;b++){let R=r[g++%6],L=n.children[R];p[R].copy(l),i.draw(L,!0,0),t.texture.generateMipmaps=b===F-1,y.setRenderTarget(t,R),y.clear(),y.render(i.scene,L)}}finally{y.setRenderTarget(D),s.visible=!0;for(let b of u)b.visible=b.userData.oldState;o.wetActive.value=C}a.live.value=1,a.street.value=t.texture,h.copy(l),c=_.day,f=A,m=S,v+=F}return d}var Bn=(i,e,t)=>Math.min(t,Math.max(e,i)),Ra=i=>Math.atan2(Math.sin(i),Math.cos(i)),cu=Math.PI/180;function hu(i){let e=null,t=0,n=0,r=0,s=0,a=!1;function o(){e=null,n=t=r=0,a=!1,s=0}function l(u,c){let f=Bn(c.speed*.24,0,1),m=c.yaw+Bn(c.drift,-1,1)*.52*f;e==null&&(e=m);let g=10.4;t+=u*(Ra(m-e)*g**2-t*(g*1.76)),e+=u*t,e=c.yaw+Bn(Ra(e-c.yaw),-1.08,1.08)}function h(u,c,f,m,g,v,p,d,y,M){e===null&&(e=c.yaw);let _=Math.hypot(c.speed,c.lateral),O=Bn(_/27,0,1),S=Bn(_/5,0,1),E=v+(d?Math.PI:0),k=e+E,A=-Math.sin(k),T=Math.cos(k),D=f.chaseDist+.48*O+.21*Math.min(.84,Math.abs(c.drift)),C=Bn(Math.atan2(f.chaseLift-.88,D)+p,-.036,1.05),F=Math.min(D,D*Math.cos(C)*1.045),b=F,R=i(c.x,c.z);for(let Y of R){let he=Y.x-c.x,Se=Y.z-c.z,Ge=A*he+T*Se,ce=Y.r+(Y.kind==="tree"?.51:.32),ye=Math.abs(A*Se-T*he);if(Ge<=0||Ge>F+ce||ye>=ce)continue;let N=Ge-Math.sqrt(ce*ce-ye*ye);Y.kind==="car"&&N>1.45&&1.46+Math.tan(C)*N>1.87||(b=Math.min(b,Math.max(.36,N)))}let x=d!==a||!n||!g?1:1-Math.exp(-g*5.4);n=n>=b?b:n+(b-n)*x;let U=Bn((3.93-n)/2.16,0,1);r=U>=r?U:r+(U-r)*x;let ee=Math.abs(c.x+A*n)<32&&Math.abs(c.z+T*n+5)<7.8?5.33:9.55,H=Bn(.88+Math.tan(C)*n+r*2.88+.34*c.heave+.088*O+.11*y*Math.sin(M*46),.83,ee),q=Bn(Math.abs(Ra(E)),0,Math.PI),te=1.22+.24*O+.095*S+r*.05-.21*Math.sin(q),G=48.5+(f.fov-66)*.6+6.6*O+r*12+Math.max(0,1.44-u.aspect)*14,z=2*Math.atan((1.66+1.47*Math.sin(q))/(Math.hypot(n,H-1)*u.aspect))/cu,$=Bn(Math.max(G,z),40,102);u.fov=$,u.position.set(c.x+A*n,H,c.z+T*n),u.rotation.set(-Math.atan2(H-te,n+.67)-.012*f.motion*Bn(c.az*.15,-1,1),-k,m.bank*cu*f.bank*.42*Math.cos(E)+y*.019*Math.sin(M*60),"YXZ"),u.updateProjectionMatrix(),u.updateMatrixWorld();let B=d!==a||Math.abs(Ra(k-s))>.47;return s=k,a=d,B}return{tick:l,update:h,reset:o}}var Xi=new K(-.395,.496,-.865).normalize(),Ia=`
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
`;function uu(i,e,t,n,r,s){let a=new Ri(-66,66,44,-44,.5,232),o=new K,l=new K,h=new K,u=new K,c=new K,f=new K;u.crossVectors(new K(0,1,0),Xi).normalize(),c.crossVectors(Xi,u);let m=132/s.width,g=-10;return(v,p,d)=>{let y=e.pose.value;o.set(y.x,3,y.y);let M=o.distanceToSquared(h)>36,_=p.quality===0?.36:p.quality===1?.18:.09;if(!d&&!M&&p.time-g<_)return;h.copy(o),g=p.time;for(let S of[u,c]){let E=o.dot(S);o.addScaledVector(S,Math.round(E/m)*m-E)}l.copy(o).addScaledVector(Xi,115),a.position.copy(l),a.lookAt(o),a.updateMatrixWorld(!0),e.sunProject.value.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),s.viewport.set(0,0,s.width,s.height),s.scissor.copy(s.viewport);let O=v.getRenderTarget();try{v.setRenderTarget(s),v.clear(),a.layers.set(1),i.overrideMaterial=n,v.render(i,a),t.draw(a,!0,0,o),a.layers.set(3),i.overrideMaterial=r,v.render(i,a)}finally{i.overrideMaterial=null,v.setRenderTarget(O)}}}import{model as Av}from"./e34Mesh.js";import{maps as Ev}from"./e34Maps.js";function Cv([i,e]){let t=atob(e),n=Uint8Array.from(t,u=>u.charCodeAt(0)),r=new DataView(n.buffer),s=new Float32Array(i*3),a=new Int8Array(i*3),o=new Uint8Array(i*4),l=new Uint16Array(i*2);for(let u=0,c=0;u<i;u++,c+=17){for(let f=0;f<3;f++)s[u*3+f]=r.getInt16(c+2*f,!0)*1e-4,a[u*3+f]=r.getInt8(c+6+f);for(let f=0;f<4;f++)o[u*4+f]=n[c+9+f];n[c+9]===179&&n[c+10]===173&&n[c+11]===162&&n[c+12]===0&&(o[4*u+3]=27),l[u*2]=r.getUint16(c+13,!0),l[u*2+1]=r.getUint16(c+15,!0)}let h=new Dt;return h.setAttribute("position",new ct(s,3)),h.setAttribute("normal",new ct(a,3,!0)),h.setAttribute("pigment",new ct(o,4)),h.setAttribute("uv",new ct(l,2,!0)),h.setIndex(new ct(new Uint16Array(n.buffer.slice(i*17)),1)),h}function Rv(){let i=document.createElement("canvas");i.width=1024,i.height=512;let e=i.getContext("2d");e.fillStyle="#eeeedd",e.fillRect(0,0,1024,228),e.fillStyle="#0c1012",e.strokeStyle=e.fillStyle,e.lineWidth=7,e.beginPath(),e.roundRect(7,7,1010,214,13),e.stroke(),e.fillRect(772,7,6,214),e.textAlign="center";function t(r,s,a,o,l){e.save(),e.translate(s,a),e.font="bold 100px Arial",e.scale(o/e.measureText(r).width,l/70),e.fillText(r,0,0),e.restore()}t("\u041A",106,188,86,118);for(let[r,s]of[..."525"].entries())t(s,237+r*116,188,111,155);t("\u0415",570,188,90,118),t("\u0410",683,188,100,118),t("82",893,126,150,102),t("RUS",846,191,96,39);for(let[r,s]of["#fffeef","#194287","#d51d1e"].entries())e.fillStyle=s,e.fillRect(909,148+r*14,71,14);e.lineWidth=2,e.strokeRect(909,148,71,42),e.translate(134,375),e.fillStyle="#090c0f",e.fillRect(-134,-134,268,268);for(let r=0;r<4;r++)e.beginPath(),e.moveTo(0,0),e.arc(0,0,88,r*Math.PI/2,(r+1)*Math.PI/2),e.closePath(),e.lineWidth=2,e.strokeStyle="#ddd",e.stroke(),e.fillStyle=r%2?"#f5f4ed":"#1481d9",e.fill();e.fillStyle="#fff";for(let r=0;r<3;r++)e.save(),e.rotate((r-1)*.719),t("BMW"[r],0,-94,32,27),e.restore();let n=new cn(i);return n.anisotropy=4,n}var Iv=`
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
 }`,Pv=Ia+`
 uniform sampler2D salt,probeMap,marks,prisms,badge,airFreshener,headNormal,rimLabel;
 uniform vec4 lamps[12],signals,run;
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
  bool body=m==1;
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
    if(body)crystals*=.84;
  } else if(m==14)crystals=.8;
  float wet=metal?.91:(glass||body||lens||m==17||m==12)?.86:.128;
  wet*=1.-crystals;
  float grazing=pow(1.-sat(dot(n,V)),3.);
  vec3 refl=reflect(-V,n);
  vec3 shine=surroundings(refl,m==2?.72:glass?.53:body?1.13:2.31);
  float fresnel=.048+.952*pow(1.-sat(dot(n,V)),4.8);
  float facing=sat(dot(n,V));
  vec3 lights=vec3(.246,.293,.375)*(.86+.24*n.y);
  vec3 spec=vec3(0.),coat=vec3(0.);
  vec3 flakeTint=vec3(.31,.53,1.);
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
  vec3 paint=base;
  if(body)paint*=.64+grit*.74;
  if(m==11)paint=texture2D(marks,vec2(tc.x,.555+tc.y*.444)).rgb;
  if(m==12)paint=texture2D(badge,tc).rgb;
  if(m==23)paint=texture2D(rimLabel,tc).rgb;
  if(m==26)paint=texture2D(airFreshener,tc).rgb;
  if(m==6||m==10)paint=mix(paint,texture2D(prisms,tc).rgb,.67);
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
    // Blue metallic base, broad flake response and a sharper dielectric coat.
    float dirty=(1.-smoothstep(.19,.62,local.y))*(.29+.48*b.r+.22*fine.g);
    vec3 primer=lights*base*(.5+grit*.84)*exposed;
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
 }`;function fu(i,e){let t=new Zt,n=new Zt;t.name="BMW \u2022 525i",t.visible=!1,i.add(t),t.add(n);let r=e;r||i.traverse(m=>{m.material?.uniforms?.probeMap&&(r=m.material.uniforms)});let s={...Object.fromEntries(["dayMode","solar","brightness","sunMap","sunProject","lampDepth"].map(m=>[m,r[m]])),...Object.fromEntries(["prisms","badge","airFreshener","headNormal","rimLabel"].map((m,g)=>{let v=new Wi().load(Ev[g]);return v.anisotropy=4,[m,{value:v}]})),aroma:{value:0},street:{value:null},live:{value:0},facePos:{value:Array.from({length:6},()=>new K)},salt:r?.salt??{value:null},probeMap:r?.probeMap??{value:null},lamps:r?.lamps??{value:Array.from({length:12},()=>new yt)},beamPower:{value:new K},signals:{value:new yt},run:{value:new yt},drivetrain:{value:new yt},marks:{value:Rv()},pane:{value:0},country:{value:0},dentL:{value:new K},dentR:{value:new K}};Dv(n,s);let a=Av.map(Cv),o=[],l=[];for(let m=0;m<4;m++){let g=new Rt({vertexShader:Iv,fragmentShader:Pv,uniforms:s,defines:m>=2?{WHEEL:1}:{},side:Wt,transparent:m===1,depthWrite:m!==1,forceSinglePass:!0});for(let v=0;v<(m>=2?4:1);v++){let p=new ht(a[m],g);p.layers.enable(2),m>=2?(t.add(p),(m===2?o:l).push(p),p.scale.x=v%2?1:-1):n.add(p)}}let h=new ht(new En(3.2,6.1),new Rt({transparent:!0,depthWrite:!1,vertexShader:`varying vec2 q;
   void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 q;
   void main(){
    vec2 d=abs(q);
    float t=1.-smoothstep(.067,.321,length((d-vec2(.748,1.38))*vec2(1.235,.89)));
    float a=1.-smoothstep(.01,.71,length(max(vec2(.0),d-vec2(.49,1.799))));
    gl_FragColor=vec4(.008,.012,.02,max(a*.83,t*.939));
   }`}));h.position.set(0,.034,.044),h.rotation.x=-Math.PI*.5,h.renderOrder=-2,t.add(h);let u=new Zt;u.position.set(0,1.281,-.211),n.add(u);let c=lc(u,!0);function f(m,g,v,p,d){if(t.visible=!!p,!p)return;s.aroma.value=d?.fresh||0,c(s.aroma.value,v.day),t.position.set(g.x,.002,g.z),t.rotation.y=-g.yaw,n.position.y=g.heave??0,n.rotation.set(g.pitch,0,-g.roll,"ZXY");for(let M=0;M<o.length;M++){let _=o[M],O=g.wheels[M];_.position.set(O.side,.32+(O.travel||0)*.43,-O.fwd);let S=M<2?-g.steer:0,E=(.026+(O.damage||0)*.17)*(M%2?1:-1);_.rotation.set((_.rotation.x-O.spin*m)%(Math.PI*2),S,E,"YZX"),l[M].position.copy(_.position),l[M].rotation.set(0,S,E,"YZX")}s.drivetrain.value.set(v.time||0,g.speed,g.lateral,g.rpm);let y=g.dent;s.dentL.value.set(y[0],y[2],y[4]),s.dentR.value.set(y[1],y[3],y[5]),s.run.value.set(v.light?1:0,g.brake,g.gear<0?1:0,g.running?1:0),s.signals.value.set(v.blink&&(v.turn<0||v.turn===2)?1:0,v.blink&&(v.turn>0||v.turn===2)?1:0,0,0),s.beamPower.value.set(v.light?g.leftLight:0,v.light?g.rightLight:0,v.light===2?1:0),s.pane.value=v.window||0,s.country.value=Math.min(1,Math.max(0,(Math.hypot(g.x,g.z)-124)/62))}return{root:t,update:f,uniforms:s,wheels:o,brakes:l}}function Dv(i,e){let t=[];for(let u of[-1,1])t.push([u*.582,.597,-2.041,0],[u*.407,.597,-2.077,1],[u*.699,.597,-2.012,2]),t.push([u*.67,.728,2.413,3],[u*.696,.843,2.399,4],[u*.411,.774,2.422,5]);t.push([0,1.04,1.65,6]);for(let u=0;u<32;u++)t.push([u%2?-.546:-.628,.31,2.435,7+u]);let n=new Dt,r=[],s=[],a=[];for(let[u,c,f,m]of t)for(let[g,v]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])r.push(u,c,f),a.push(g,v),s.push(m);n.setAttribute("position",new Ot(r,3)),n.setAttribute("uv",new Ot(a,2)),n.setAttribute("variant",new Ot(s,1));let o=new Rt({transparent:!0,blending:gr,depthWrite:!1,uniforms:e,vertexShader:`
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
  }`}),l=new Rt({vertexShader:o.vertexShader,fragmentShader:o.fragmentShader,uniforms:e,transparent:!0,depthWrite:!1});n.addGroup(0,78,0),n.addGroup(78,192,1);let h=new ht(n,[o,l]);h.frustumCulled=!1,h.renderOrder=2,h.layers.enable(2),i.add(h)}function du(){let i=Array.from({length:8},()=>({x:0,v:0})),e={side:0,lift:0,surge:0,nod:0,bank:0,look:0,focus:0,breath:0},t=(a,o=-1,l=1)=>Math.min(l,Math.max(o,a));function n(){for(let a of i)a.x=a.v=0;for(let a of Object.keys(e))e[a]=0}function r(a,o,l,h,u){let c=i[a];return c.v+=((o-c.x)*l*l-2*h*l*c.v)*u,c.x+=c.v*u,c.x}function s(a,o,l){let h=Math.hypot(o.speed,o.lateral),u=t((h-.25)/5,0,1),c=t(o.speed*.28,0,1),f=t(o.ax*.154),m=t(o.az*.146),g=t(o.yawRate*1.61),v=t(o.drift,-.89,.89)*c,p=Math.tanh(o.steer*6.25)*c,d=(f*.87+g*.41)*u,y=Math.tanh(d*1.17);e.side=r(0,-.062*y+.012*p,10.5,.76,a),e.surge=r(1,.069*m-.009*y*y,11.7,.77,a),e.lift=r(2,-.012*y*y-.008*m*m-o.heave*.535,13,.73,a),e.nod=r(3,-.054*m-.37*o.pitch-.008*Math.abs(d),11.2,.79,a),e.bank=r(4,y,10.8,.716,a);let M=t((.174*o.yawRate+.036*p)*c+.745*v,-.572,.572);e.look=r(5,M,12.8,.865,a),e.focus=r(6,t((h-3.4)/22,0,1)*4.64+Math.min(1.36,Math.abs(v)*2.4),6.4,.91,a);let _=l.time,O=o.running?23e-5*Math.sin(_*75):0;e.breath=O+.00143*Math.sin(_*1.43)+42e-5*Math.sin(_*2.87)}return{pose:e,tick:s,reset:n}}function pu(i){let e=new wr,t=new Nn,n={value:0},r={value:new et},s={value:1},a=17014,o=()=>(a=Math.imul(a,1664525)+1013904223>>>0)>>>24,l=new Uint8Array(256*256*2);for(let g=0;g<l.length;g++)l[g]=o();let h=new Yn(l,256,256,Sa);h.minFilter=h.magFilter=xn,h.wrapS=h.wrapT=$t,h.needsUpdate=!0;let u=new Rt({uniforms:{noise:{value:h},strength:n,offset:r,scale:s},transparent:!0,depthWrite:!1,depthTest:!1,blending:Hl,blendEquation:si,blendSrc:ba,blendDst:Jr,blendSrcAlpha:Gl,blendDstAlpha:ba,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
    }`}),c=new Dt;c.setAttribute("position",new Ot([-1,-1,0,3,-1,0,-1,3,0],3));let f=new ht(c,u);f.frustumCulled=!1,t.add(f);let m=-1;return(g,v)=>{if(v<=0)return;let p=Math.floor(g.time*24);p!==m&&(r.value.set(o(),o()),m=p),s.value=Math.min(1.25,1e3/i.domElement.height),n.value=v*(g.day?.54:1),i.render(t,e)}}function mu(i){let e=[1152,1600,2240],t=[2240,1888,1584,1360,1200],n=2240,r=2240,s=0,a=!1,o=2,l=[],h=0,u=0,c=0;function f(){let v=Math.min(n,r);v!==s&&(s=v,i(s))}function m(v,p){let d=!!p.adaptive&&p.quality!==0,y=Math.min(v,e[p.quality]);(r!==y||a!==d||o!==p.quality)&&(r=y,a=d,o=p.quality,n=2240,c=.5,u=0,l=[],h=0),s=0,f()}function g(v){if(!a||!(v>0))return;if(c>0){c-=v;return}if(h+=v,l.push(Math.min(.15,v)),h<.84||l.length<9)return;l.sort((M,_)=>M-_);let p=l[Math.floor(.5*l.length)],d=l[Math.floor(.75*l.length)],y=h;if(h=0,l.length=0,p>.0368||p>.031&&d>.045){let M=s*(p>.062?.69:p>.048?.82:.94),_=t.find(O=>O<M)??1200;_<s&&(n=_,c=.48,f()),u=0}else d<.025&&s<r?(u+=y,u>3.7&&(n=t.filter(M=>M>s*1.055).at(-1)??2240,c=.57,u=0,f())):u=0}return{configure:m,count:g,value:()=>s}}function gu(i){let e=new et,t=new Nn,n=new ht(new En(2,2)),r=new Ri(-1,1,1,-1,0,1);n.frustumCulled=!1,t.add(n);let s=new jt(2,2,{samples:2,depthBuffer:!0,depthTexture:new Xn(2,2)}),a=new jt(2,2,{depthBuffer:!1}),o=a.clone(),l=new Nn,h=null;function u(_,O){_.updateMatrixWorld(!0),h=O;let S=[],E=[];if(_.traverse(D=>{if(!D.isMesh||!D.visible||D.parent.name!=="shell"||!/^shell • (matte|dark|plastic|carpet|wood|card|case|metal|black|leather|seat)$/.test(D.name))return;let C=D.material,F=D.geometry;if(C.transparent||C.alphaTest||C.side===sn||!F.index)return;let b=F.attributes.position,R=new K,L=S.length/3;for(let x=0;x<b.count;x++)R.fromBufferAttribute(b,x).applyMatrix4(D.matrixWorld),S.push(R.x,R.y,R.z);for(let x of F.index.array)E.push(L+x)}),!E.length)return;let k=new Dt;k.setAttribute("position",new Ot(S,3)),k.setIndex(E);let A=new Rt({colorWrite:!1,depthTest:!0,depthWrite:!0,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"void main(){gl_FragDepth=0.;gl_FragColor=vec4(0.);}"}),T=new ht(k,A);T.frustumCulled=!1,l.add(T)}let c=new _t,f=new _t,m=!1,g={dayMode:{value:0},previous:{value:new _t},shutter:{value:0},plate:{value:s.texture},depthMap:{value:s.depthTexture},glow:{value:a.texture},pixel:{value:new et(1,1)},dir:{value:new et},t:{value:0},pass:{value:0}};function v(_){return new Rt({depthWrite:!1,depthTest:!1,uniforms:g,vertexShader:"varying vec2 tc;void main(){gl_Position=vec4(position.xy,0.,1.);tc=uv;}",fragmentShader:`
  uniform sampler2D plate,depthMap,glow;uniform vec2 pixel,dir;
  uniform float t,pass,shutter,dayMode;uniform mat4 previous;
  varying vec2 tc;
  `+_})}let p=v(`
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
 }`);function y(_,O){i.setRenderTarget(O),i.clear(),n.material=_,i.render(t,r)}return Object.assign((_,O,S,E=0,k=0,A=S.exterior)=>{if(i.getDrawingBufferSize(e),S.quality===0){m=!1,i.setRenderTarget(null),i.clear(),i.render(_,O);return}let T=e.x,D=e.y;(s.width!==T||s.height!==D)&&(s.setSize(T,D),a.setSize(Math.ceil(T/4),Math.ceil(D/4)),o.setSize(a.width,a.height),g.pixel.value.set(1/T,1/D)),i.setRenderTarget(s),i.clear(),h&&!A&&i.render(l,h),i.render(_,O),f.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),g.shutter.value=m&&E>0&&E<.15&&!S.paused?Math.min(.68,k*.011/E):0,g.shutter.value>0&&g.previous.value.copy(f).invert().premultiply(c),c.copy(f),m=!0,g.dayMode.value=S.day?1:0,g.t.value=S.time,g.plate.value=s.texture,g.pass.value=0,g.dir.value.set(2.8/D,0),y(p,o),g.plate.value=o.texture,g.pass.value=1,g.dir.value.set(0,3.45/D),y(p,a),g.plate.value=s.texture,y(d,null)},{cover:u,depthOnly:l,plate:{value:s.texture},bloom:{value:a.texture},px:g.pixel})}function vu(i,e){let t=document.createElement("canvas");t.width=1024,t.height=512;let n=t.getContext("2d");n.fillStyle="#101218",n.fillRect(0,0,1024,512);function r(l,h,u,c,f,m=15){n.fillStyle=f,n.shadowColor=f,n.shadowBlur=m,n.fillRect(l,h,u,c)}r(-20,159,198,123,"#253242"),r(245,192,162,96,"#273346"),r(452,192,130,91,"#1e2736"),r(658,159,209,123,"#2b3946"),r(892,159,172,123,"#293544"),r(616,248,239,22,"#536372",23),r(259,242,125,20,"#626267",27);for(let l of[2,299,542,731,894,961])r(l,203,41,3,l===299?"#99b6cd":"#dab284",45),r(l+13,206,5,72,"#79624765",28);r(346,302,70,2,"#d15216",17),r(648,292,162,3,"#f07323",18),n.shadowBlur=0,n.fillStyle="#11141a";for(let l of[84,288,473,802])n.save(),n.translate(l,180),n.rotate(.3),n.fillRect(0,-20,24,130),n.restore();let s=new cn(t);s.mapping=jr,s.colorSpace=on;let a=new Sr(i),o=a.fromEquirectangular(s);return e.environment=o.texture,a.dispose(),s.dispose(),l=>{e.environmentIntensity=(l.day?6.85:1.04+(l.lamp||0)*1.82+(l.traffic||0)*.34)*(l.brightness??1)**1.8,e.environmentRotation.y=.39*Math.sin((l.lampZ||0)*.15)}}import{parts as Lv,payload as Uv}from"./winterdata.js";var cc={};function Zn(i){if(!cc[i])throw Error("\u041C\u043E\u0434\u0435\u043B\u044C "+i);return cc[i]}async function xu(){let i=atob(Uv),e=new Uint8Array(i.length);for(let n=0;n<i.length;n++)e[n]=i.charCodeAt(n);let t=await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer();for(let[n,[r,s,a]]of Object.entries(Lv)){let o=cc[n]=new Dt,l=new Float32Array(t,r,s*5),h=new Int16Array(t,r,s*10),u=new Float32Array(s*3),c=new Float32Array(s*3),f=new Float32Array(s*2),m=new Uint8Array(s),g=new Float32Array(s*3),v=[5718325,2176041,3756355,16316401,11115400,4667699,12241114,7895414,14934743,789776,16011563,2110537,1853306,2171945,4999752,4478311].map(p=>new st(p));for(let p=0;p<s;p++){let d=h[p*10+9];d>=32&&(f[p*2]=(d-32)%101/100,f[p*2+1]=Math.floor((d-32)/101)/100,d=16),m[p]=d;for(let y=0;y<3;y++)u[p*3+y]=l[p*5+y],c[p*3+y]=h[p*10+y+6]/32767;(v[d]||v[3]).toArray(g,p*3)}o.setAttribute("position",new ct(u,3)),o.setAttribute("normal",new ct(c,3)),o.setAttribute("uv",new ct(f,2)),o.setAttribute("bark",new ct(m,1)),o.setAttribute("color",new ct(g,3)),o.setIndex(new ct(new Uint32Array(t,r+s*20,a),1)),o.computeBoundingSphere()}}function yu(i,e,t){let n=[],r=new an,s=new K,a=new K;for(let c=0;c<7;c++)for(let f=0;f<3;f++){let m=new Tr(Zn((c<3?"Spruce"+c:c<5?"Birch"+(c-3):"Thicket"+(c-5))+"L"+f),t,[120,520,1740][f]);m.frustumCulled=!1,m.instanceMatrix.setUsage(Sn),m.count=0,m.userData.trees=!0,n.push(m),i.add(m)}let o=e.map(({x:c,z:f,h:m,evergreen:g,shrub:v,variant:p},d)=>{let y=g?d%3:3+d%2,M=m/(g?12:10);return v&&(y=5+p,M=m),r.position.set(c,v?.17:-.24,f),r.scale.set(M,M,M),r.rotation.set(.016*Math.sin(c*5.7),c*12.86,.013*Math.sin(f*12.2)),r.updateMatrix(),{m:r.matrix.clone(),x:c,z:f,t:y*3}}),l=[];function h(c){l=o.filter(f=>(f.x-c.x)**2+(f.z-c.z)**2<13456)}function u(c,f,m,g){c.getWorldDirection(s);let v=c.matrixWorld.elements[12],p=c.matrixWorld.elements[14],d=Math.cos(Math.atan(Math.tan(Math.abs(c.fov)*Math.PI/360)*c.aspect)+.17+Math.abs(Math.asin(Math.max(-1,Math.min(1,s.y)))));g&&(v=g.x,p=g.z,d=-2);let y=f?80:116;for(let M of n)M.count=0;for(let M of l){let _=M.x-v,O=M.z-p,S=Math.hypot(_,O);if(M.t>=15&&S>(f?42:77)||S>y||S>5&&_*s.x+O*s.z<d*S-5)continue;let E=g?S<33?1:2:f?S<18?1:2:S<[13,20,25][m]?0:S<[36,55,62][m]?1:2;M.t>=15&&(E=S<16&&m&&!f?0:S<41&&!f?1:2);let k=n[M.t+E];k.count<k.instanceMatrix.count&&k.setMatrixAt(k.count++,M.m)}for(let M of n)M.visible=M.count>0,M.visible&&(M.instanceMatrix.clearUpdateRanges(),M.instanceMatrix.addUpdateRange(0,16*M.count),M.instanceMatrix.needsUpdate=!0)}return{draw:u,gather:h}}var Tt=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),hc=31794;function rt(){return hc=Math.imul(hc,1664525)+1013904223>>>0,hc/4294967296}var ps=640,_u=-60;function Lr(i,e=i){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function Pa(i){let e=new cn(i);return e.wrapS=e.wrapT=$t,e}function Mu(){let i=[];function e(v,p=11,d=!1,y="street"){let M=new da(v.map(([E,k])=>new K(E,0,k)),d);M.arcLengthDivisions=1200;let _=M.getLength();function O(E,k=0){let A=d?(E/_%1+1)%1:Tt(E/_),T=M.getPointAt(A),D=M.getTangentAt(A);return{x:T.x-D.z*k,z:T.z+D.x*k,yaw:Math.atan2(D.x,-D.z)}}let S=Array.from({length:Math.ceil(_/2)+1},(E,k)=>O(k*2));return i.push({a:S,at:O,len:_,w:p,loop:d,kind:y}),i.at(-1)}let t=e([[0,105],[0,60],[0,-15],[0,-79],[-7,-135],[11,-204],[2,-263],[-60,-303],[-126,-287],[-172,-229],[-222,-206],[-259,-145],[-236,-81],[-173,-47],[-154,16],[-202,98],[-190,155],[-133,194],[-61,188],[-11,157],[0,132]],11.8,!0,"forest"),n=e([[0,48],[0,1],[0,-46],[17,-91],[76,-102],[144,-85],[177,-40],[179,42],[160,110],[95,139],[31,141],[0,128],[0,97]],13.5,!0);e([[-112,50],[-58,50],[0,50],[69,50],[114,43],[180,25]],11),e([[-112,50],[-137,16],[-137,-28],[-109,-77],[-60,-87],[0,-79],[46,-60],[77,-18],[80,50],[91,139]],11),e([[-66,50],[-69,8],[-64,-55],[-56,-86]],8),e([[-80,50],[-84,88],[-70,128],[-25,143],[-2,134]],9),e([[80,0],[131,-10],[178,-16]],9),e([[0,1],[37,1],[80,0]],9),e([[80,87],[121,87],[163,96]],9);let r=3200,s=Lr(r),a=s.getContext("2d",{willReadFrequently:!0});a.fillStyle="rgb(0,255,0)",a.fillRect(0,0,r,r),a.setTransform(r/ps,0,0,r/ps,r/2,r*(.5-_u/ps)),a.lineJoin=a.lineCap="round";function o(v,p,d,y=0,M=0){a.beginPath();for(let{x:_,z:O,yaw:S}of v){let E=y+(M?(rt()-.5)*M:0);a.lineTo(_+E*Math.cos(S),O+E*Math.sin(S))}a.strokeStyle=d,a.lineWidth=p,a.stroke()}for(let[v,p]of[[6,15],[3.2,34],[1.3,48],[0,105]]){for(let{a:d,w:y}of i)o(d,y+v,"rgb("+p+",255,0)",0,v?.55:.28);a.fillStyle="rgb("+p+",255,0)",a.fillRect(22-v/2,12-v/2,45+v,43+v)}for(let[v,p,d,y]of[[[[0,35],[0,-26]],0,12,239],[[[91,47],[122,40],[135,36]],0,9,230],[[[-67,11],[-65,-30]],0,6,176]])o(v.map(([M,_])=>({x:M,z:_,yaw:0})),d,"rgb("+y+",255,0)",0,.65);for(let v of[t,n]){let p=v.a.filter(({x:d,z:y})=>v===t?y<-237&&d<0&&d>-150:y>27&&y<105&&d>152);o(p,v.w-.7,"rgb(173,255,0)",0,.42)}let l=a.getImageData(0,0,r,r).data;for(let{a:v,w:p}of i)for(let d of[-1,1])for(let y of[-1,1]){let M=d*p*.185+y*.756;for(let _=0;_<4;_++)o(v,[.87,.46,.29,.16][_],"rgba(115,255,240,.19)",M,[.46,.21,.06,.04][_])}function h(v,p){let d=Math.floor((.5+v/ps)*r),y=Math.floor((.5+(p-_u)/ps)*r);return d<0||d>=r||y<0||y>=r?0:l[(d+y*r)*4]}let u=[];function c(v,p,d,y,M){u.push({x:v,z:p,axisX:d,axisZ:y,half:M}),a.save(),a.translate(v,p),a.rotate(Math.atan2(-d,y)),a.globalCompositeOperation="lighten";let _=Math.sin(47*v+23*p)*.26;function O(S,E,k,A,T){for(let[D,C]of[[.88,36],[.47,58],[.22,87],[0,102]])a.lineWidth=T+D,a.strokeStyle="rgb("+C+",0,"+Math.floor(C*.86)+")",a.beginPath(),a.moveTo(S,E),a.quadraticCurveTo(.5*(S+k)+_,.5*(E+A)+_*.56,k,A),a.stroke()}O(-M,.04,M,.04,1.85),O(0,-.8,2.26*_,4.18,1.64),a.restore()}function f(v,p){let d=h(v,p);if(d<77&&v>-166&&v<252&&p>-159)for(let y of u){let M=v-y.x,_=p-y.z;if(M*M+_*_>64)continue;let O=M*y.axisZ-_*y.axisX,S=M*y.axisX+_*y.axisZ;if(Math.abs(O)<.87&&S<4.4&&S>-.85||Math.abs(S)<.92&&Math.abs(O)<y.half)return"packed"}return d<18?"loose":d<77?"slush":d>123?Math.abs(v)<8&&p<44&&p>-34||v>80&&v<144&&p>26&&p<56?d>164?"wet":"packed":"ice":"packed"}function m(v,p,d,y=d,M=.7,_=0){a.save(),a.translate(v,p),a.rotate(_),a.scale(d,y);let O=a.createRadialGradient(0,0,0,0,0,1);O.addColorStop(0,"rgba(255,0,255,"+M+")"),O.addColorStop(.45,"rgba(255,0,255,"+M*.75+")"),O.addColorStop(1,"rgba(255,0,255,0)"),a.globalCompositeOperation="multiply",a.fillStyle=O,a.fillRect(-1,-1,2,2),a.restore()}let g=Pa(s);return g.flipY=!1,g.anisotropy=4,{paths:i,ring:n,bypass:t,read:h,surface:f,ao:m,map:g,clearWalk:c}}function bu(i){let e=[],t=[0,0,0,0,0,0];for(let r=0;r<6;r+=2){let s=r===0,a=r===2,o=Zn("Panel"+r/2).clone(),l=new ma({color:2898244,specular:10464173,shininess:34,side:Wt,vertexColors:!0,emissive:395789}),h=o.attributes.position,u=h.array.slice(),c=new ct(new Float32Array(h.count*3),3);o.setAttribute("color",c);let f=new ht(o,l);f.frustumCulled=!1,i.add(f),e.push((m,g=!1)=>{if(!(!g&&t[r]===m.dent[r]&&t[r+1]===m.dent[r+1])){t[r]=m.dent[r],t[r+1]=m.dent[r+1];for(let v=0;v<h.count;v++){let p=u[3*v]-.335,d=a?(1.82-u[3*v+2])/3.7:s?(-u[3*v+2]-1.014)/1.38:(u[3*v+2]-1.555)/1.38,y=0,M=1,_=0;if(a){let O=p<0?t[2]:t[3],S=Math.exp(-((d-.53)**2)*34);h.setXYZ(v,.335+p*(1-O*S*.24),-.91+Math.abs(p)*.19+.036*S*O,1.82-d*3.7)}else{for(let O of[-1,1]){let S=t[r+(O===1?1:0)],E=p-O*.608,k=Math.exp(-E*E*8.4),A=Math.exp(-((d-.75-.23*E)**2)*26);y+=S*(.364*k+.065)*d*d*d;let T=1-Math.abs(Math.sin(44*d-15*E+Math.cos(p*17)*.65));_+=S*(k+.21)*A*(.218+.046*T-.043*Math.sin(E*12)),S>.01&&Math.abs(d-.845+.058*Math.cos(p*8))<.012&&k>.7&&(M=4.1)}h.setXYZ(v,u[3*v],u[3*v+1]+_,u[3*v+2]+(s?y:-y))}c.setXYZ(v,M,M,M)}h.needsUpdate=c.needsUpdate=!0,o.computeVertexNormals()}})}let n=!0;return r=>{for(let s of e)s(r,n);n=!1}}function wu(i,e){let n=new Cr,r=new Kn(new Float32Array(896),4).setUsage(Sn),s=new Kn(new Float32Array(896),4).setUsage(Sn);n.setAttribute("position",new Ot([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),n.setIndex([0,1,2,1,3,2]),n.setAttribute("centerSize",r),n.setAttribute("phase",s),n.instanceCount=0;let a=new Rt({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:`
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
   }`}),o=new ht(n,a);o.name="\u0421\u043D\u0435\u0436\u043D\u0430\u044F \u0432\u0437\u0432\u0435\u0441\u044C",o.frustumCulled=!1,o.renderOrder=3.7,i.add(o);let l=Array.from({length:224},()=>({})),h=[0,0,0,0],u=0,c=75441,f=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296;function m(g,v,p,d){d&&(u=0,h.fill(0));let y=Math.sin(v.yaw),M=Math.cos(v.yaw),_=Math.hypot(v.speed,v.lateral);for(let O=0;O<4;O++){let S=v.wheels[O],E=S.side>0?1:-1,k=O>=2,A=S.surface;if(A==="wet"||A==="ice"||S.spray<.005)continue;let T=A==="loose"||A==="slush",D=v.lateral+S.fwd*v.yawRate,C=S.spin*.317-v.speed,F=Tt(Math.abs(D)*.158+S.slip*.36),b=Tt((Math.abs(C)*.092+F*.81)*(k?1:.57)),R=Tt((_-.92)/9.65+.32*b),L=Tt(S.spray*1.05+.15*(1-S.rut));if(R<.025)continue;let x=Tt((.18+L*.34+b*.61+.16*F+(T?.18:0))*(k?1.14:.77)),U=p.quality===0?.55:1;h[O]+=g*R*(k?22:11)*(1+.51*x)*U;let J=Math.floor(h[O]);h[O]-=J;for(let ee=0;ee<J&&u<224;ee++){let H=l[u++],q=g*(ee+f())/J,te=f(),G=f(),z=-Math.sign(v.speed)*(.77+1.46*f())-.181*Tt(C,-18,18)+.058*v.speed,$=E*(.61+1.54*f()+x*.44)+.75*D;H.vx=M*$+y*z,H.vz=y*$-M*z,H.x=S.x-(M*D+y*v.speed)*q+E*.095*M,H.z=S.z-(y*D-M*v.speed)*q+E*.095*y,H.y=.057+f()*.105,H.vy=(.72+1.78*G+2.27*b)*(k?1:.82),H.time=0,H.life=(.89+f()*.61+.79*x)*(k?1:.82),H.radius=.124+.16*te,H.alpha=R*(.167+.305*x)*(.89+.39*f())*(k?1:.81)/Math.sqrt(U),H.angle=f(),H.power=x}}for(let O=0;O<u;){let S=l[O];S.time+=g;let E=S.time/S.life;if(E>=1){l[O]=l[--u],l[u]=S;continue}let k=Math.exp(-2.61*g);S.vx*=k,S.vz*=k,S.x+=g*(S.vx+.42*E),S.z+=g*S.vz,S.vy=S.vy*k-.74*g,S.y+=S.vy*g;let A=S.radius+(.87+.79*S.power)*(1-Math.exp(-1.41*S.time));r.setXYZW(O,S.x,S.y,S.z,A),s.setXYZW(O,E,S.alpha*(1-E)**1.58*Tt(.23+S.time*13),S.angle,S.power),O++}n.instanceCount=u,o.visible=u>0,u&&(r.needsUpdate=!0,s.needsUpdate=!0)}return m}function Su(i,e){let t=wu(i,e),n=2070,r=new Dt,s=new Float32Array(n*3),a=new Float32Array(n*4),o=new ct(s,3).setUsage(Sn),l=new ct(a,4).setUsage(Sn);r.setAttribute("position",o),r.setAttribute("particle",l);let h=new Rt({uniforms:e,depthWrite:!1,transparent:!0,vertexShader:`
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
 `}),u=new Ar(r,h);u.name="\u0412\u044B\u0431\u0440\u043E\u0441 \u0438\u0437-\u043F\u043E\u0434 \u043A\u043E\u043B\u0451\u0441",i.add(u),u.frustumCulled=!1,u.renderOrder=4;let c=new et;u.onBeforeRender=M=>{let _=M.getRenderTarget();e.pixels.value=_?_.height:M.getDrawingBufferSize(c).y};let f=Array.from({length:n},()=>({})),m=[0,0,0,0],g,v,p=0,d=202702,y=()=>(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296;return(M,_,O)=>{let S=Math.hypot(g-_.x,v-_.z)>Math.max(4.7,M*Math.hypot(_.speed,_.lateral)*1.42);t(M,_,O,S),S&&(p=0),g=_.x,v=_.z;let E=Math.cos(_.yaw),k=Math.sin(_.yaw),A=Math.hypot(_.speed,_.lateral),T=Tt((A-1.65)/13);if(T>.001)for(let D=0;D<4;D++){let C=_.wheels[D],F=D%2?1:-1,b=Tt(C.spray),R=Tt(C.slip+Math.abs(_.drift)*.83);if(C.surface==="wet"||C.surface==="ice"||b<.018)continue;let L=C.surface==="slush"||C.surface==="loose",x=Tt((.25+.72*b+.5*R)*(D>=2?1.12:.69));m[D]+=M*T*x*(296+R*485)*(O.quality===0?.38:1);let U=Math.floor(m[D]);m[D]-=U;for(let J=0;J<U&&p<n;J++){let ee=f[p++],H=y()<.067,q=C.spin*.318,te=y()-.5,G=-Math.sign(_.speed)*(y()*2.81+.64)+_.speed*(H?.07:.21)-.39*Tt(q-_.speed,-21,21),z=F*(.52+1.5*y()+.79*x)+.62*(_.lateral+_.yawRate*C.fwd)+.74*te,$=y()*M;ee.x=C.x+(y()-.5)*.215-(k*_.speed+E*_.lateral)*$,ee.z=C.z+(y()-.5)*.215+(E*_.speed-k*_.lateral)*$,ee.y=(L?.14:.057)+y()*.043,ee.vx=E*z+k*G,ee.vz=k*z-E*G,ee.vy=(H?.56+y()*.91:.46+y()*2.73)*(.62+x*.71+R*.79),ee.age=0,ee.duration=H?.58+y()*.83:.42+y()*.46,ee.radius=H?.22+.34*y():.005+y()**2*.058,ee.alpha=H?.17+.27*x:.48+.44*y(),ee.flake=+H,ee.random=y(),ee.stuck=!1}}for(let D=0;D<p;){let C=f[D];if(C.age+=M,C.age>=C.duration||C.y<-.015||C.stuck){f[D]=f[--p],f[p]=C;continue}let F=C.flake,b=1-C.age/C.duration,R=1/(1+M*(F?2.86:.86));C.vx*=R,C.vz*=R,C.x+=M*(C.vx+(F?.47:0)),C.z+=M*C.vz,C.vy=(C.vy-(F?.58:9.81)*M)*R,C.y+=C.vy*M,C.y<.013&&C.vy<0&&(C.age<.45&&!F&&C.vy<-1.1?(C.vy*=-.24,C.y=.014,C.vx*=.51,C.vz*=.51):C.stuck=!0),o.setXYZ(D,C.x,C.y,C.z),l.setXYZW(D,C.radius+(F?1.94*C.age:0),C.alpha*b*(F?b:1),F,C.random),D++}r.setDrawRange(0,p),u.visible=p>0,p&&(o.clearUpdateRanges(),o.addUpdateRange(0,p*3),o.needsUpdate=!0,l.clearUpdateRanges(),l.addUpdateRange(0,p*4),l.needsUpdate=!0)}}var Ii=768,ms=3,fc=2,uc=ms*fc;function Tu(i,e,t,n,r,s){let a=new Vt(146,1,.22,22);a.rotation.set(-Math.PI/2,0,0);let o=new Xn(Ii*ms,Ii*fc,hi);o.compareFunction=Aa,o.minFilter=o.magFilter=Kt;let l=new jt(Ii*ms,Ii*fc,{depthTexture:o});l.scissorTest=!0,e.lampDepth={value:o};let h=Array.from({length:12},()=>new K);e.lampTile={value:h};let u=Array.from({length:uc},(p,d)=>({i:d,x:d%ms,y:d/ms|0,source:null,stamp:0})),c=[];function f(p,d,y,M){d.source=y,d.stamp=M,a.position.set(y.x,y.y,y.z),a.updateMatrixWorld(),l.viewport.set(d.x*Ii,d.y*Ii,Ii,Ii),l.scissor.copy(l.viewport),p.setRenderTarget(l),p.clear(),a.layers.set(1),i.overrideMaterial=r,p.render(i,a),n.draw(a,!0,0),a.layers.set(3),i.overrideMaterial=s,p.render(i,a),i.overrideMaterial=null,p.setRenderTarget(null)}let m=uu(i,e,n,r,s,l),g=!1,v=!1;return(p,d,y)=>{if(e.sunMap.value=Number(d.day),d.day){m(p,d,!v),v=!0;return}if(v){for(let E of u)E.source=null;v=g=!1}let M=d.quality===2?6:d.quality===1?4:0;for(let E of h)E.set(0,0,0);if(!M&&g)return;let _=t.lamps;c.length=0;for(let E of t.traffic)if(!(!E.route&&!E.free)&&(E.mesh.visible&&(c.push(E.mesh),E.mesh.visible=!1),E.free&&!E.route&&!E.invalidated)){for(let k of u)k.source&&(k.source.x-E.x)**2+(k.source.z-E.z)**2<576&&(k.source=null);E.invalidated=!0}let O=_.slice(0,12).filter(E=>E.d<(E.y<4?361:2025)).sort((E,k)=>{let A=T=>(T.d+1)/Math.abs(T.k)**1.48;return A(E)-A(k)}).slice(0,M),S=g?1:uc;for(let E of O){if(!S||u.some(A=>A.source===E))continue;let k=u.find(A=>!A.source);k||(k=u.filter(A=>!O.includes(A.source)).sort((A,T)=>A.stamp-T.stamp)[0]),k&&(f(p,k,E,d.time),S--)}!g&&S===uc&&(p.setRenderTarget(l),p.clear(),p.setRenderTarget(null));for(let E of u){let k=E.source,A=_.indexOf(k);if(!k||A<0||A>11)continue;let T=Math.min(1,Math.max(0,((k.y<4?19:45)-Math.sqrt(k.d))/6));g&&y>5&&E.stamp>.25&&(T*=Math.min(1,(d.time-E.stamp)*6+Math.abs(k.d<100?.25:0))),h[A].set(E.x,E.y,T)}for(let E of c)E.visible=!0;g=!0}}var Au=`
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
 }`;var Ur=32,pi=128,vs=16,Da=pi*vs,Eu=pi*pi*4,gs=(i,e)=>i+e*2048,Cu={packed:.069,loose:.166,slush:.114,wet:0,ice:0},Nr=i=>i<=0?0:i>=1?1:i*i*(3-2*i);function Ru(i,e){let t=new Map,n=new Array(vs*vs).fill(null),r=new Yn(new Uint8Array(Da*Da*4),Da,Da);r.wrapS=r.wrapT=$t,r.magFilter=r.minFilter=Kt,r.generateMipmaps=!1,r.needsUpdate=!0,e.packedSnow={value:r};let s=new Uint8Array(Eu),a=new Yn(s,pi,pi),o=new et,l=1/0,h=1/0,u=!0,c=[],f=[],m=[],g=0;function v(C,F){let b=gs(C,F),R=t.get(b);if(!R){if(t.size>=1730){let L=t.keys().next().value;t.delete(L)}R={key:b,x:C,z:F,pixels:new Uint8Array(Eu),dirty:!0},t.set(b,R),u=!0}return R.dirty||(t.delete(b),t.set(b,R),R.dirty=!0),R}function p(C,F,b=0){let R=Math.floor(C*.25),L=Math.floor(F*.25),x=t.get(gs(R,L));if(!x)return 0;let U=Math.floor(C*Ur)&127,J=Math.floor(F*Ur)&127;return x.pixels[(J*pi+U)*4+b]/255}function d(C,F){return p(C,F,1)*.08-p(C,F)*.19}function y(C,F,b,R,L,x,U,J,ee,H){let q=Math.min(1,J*6.88),te=0,G=C*Ur-.5,z=F*Ur-.5,$=Math.floor(G),B=Math.floor(z),Y=.112+.012*x+.021*U,he=1/0,Se,Ge=L*255/.19;for(let ce=B-8;ce<=B+8;ce++){let ye=(ce-z)/Ur;for(let N=$-8;N<=$+8;N++){let Re=(N-G)/Ur,fe=R*Re-b*ye;if(Math.abs(fe)>.127)continue;let Ee=b*Re+R*ye,de=Math.abs(Ee);if(de>Y+.119)continue;let Le=gs(N>>7,ce>>7);Le!==he&&(he=Le,Se=v(N>>7,ce>>7).pixels);let me=((N&127)+pi*(ce&127))*4,P=((N*1597334677^ce*3812015801)>>>23)/512,w=(((N>>1)*374761393^(ce>>1)*668265263)>>>23)/512,W=Y+.017*(w-.47)+.008*P,X=Nr((.123-Math.abs(fe))*14.87),oe=X*Nr((W-de)*26.4),re=Se[me];if(oe>.001){let be=(ee+fe-.84*de+.022*Math.sign(Ee))*7.93,Te=1-Nr((Math.abs(be-Math.round(be))-.061)/.205),$e=(1-Nr(Math.abs(de-.052)*53))*.76,Ae=Math.max($e*.91,Te)*(.95-.82*U),De=oe*(.88+.083*x+.054*P)*(.98-.156*Ae),He=Ge*De,Xe=Math.max(re,Math.max(He*.34,re+(He-re)*.609*q)),Fe=Math.max(0,Math.round(Xe)-re);Fe>0&&(Se[me]=Xe+.5,Se[me+1]*=1-.95*oe,Se[me+2]=Tt(oe*(.05+.94*Ae)+.03*P)*255,Se[me+3]=Math.max(Se[me+3],Math.min(255,Math.round(251*Xe/Ge))),te+=Fe)}let Pe=de-W-.009-.047*P-.018*w;if(Math.abs(Pe)<.106&&oe<.5){let Te=(1-Nr(Math.abs(Pe)*10.43))*X*(.21+.69*P+.22*w)*(.56+.42*U+.26*x),$e=Math.min(250,L*(H?992:1430)*Te);Se[me+1]=Math.max(Se[me+1],$e*(1-Nr(re/Ge*1.52)))}}}return te/255}function M(C,F){for(let b=0;b<4;b++){let R=C.wheels[b],L=c[b]??={x:R.x,z:R.z,dir:C.yaw,phase:0},x=C.yaw+(b<2?C.steer:0),U=R.x-L.x,J=R.z-L.z,ee=Math.sqrt(U*U+J*J),H=Cu[R.surface]||0,q=Math.cos(x),te=Math.sin(x),G=Math.max(-.17,Math.min(.055,d(R.x,R.z))),z=C.speed<-.08?-1:1,$=p(R.x+z*te*.124,R.z-z*q*.124,3);if(R.rut=(R.rut||0)+((H?$:0)-(R.rut||0))*Math.min(1,F*26),R.bed=(R.bed||0)+((H?G*.49:0)-(R.bed||0))*Math.min(1,F*16),R.spray=(R.spray||0)*Math.exp(-F*11),!(ee<.019)){if(ee<1.8&&H){let B=Math.ceil(ee/.044),Y=ee/B,he=(U*te-J*q)/B,Se=Tt(R.load/3690,.37,1.91),Ge=Tt(R.slip+Math.abs(C.drift)*.57+(R.locked?.5:0)),ce=0;for(let ye=1;ye<=B;ye++)L.phase+=he,ce+=y(L.x+U*ye/B,L.z+J*ye/B,q,te,H,Se,Ge,Y,L.phase,R.surface==="slush");g+=ce,R.spray=Math.min(1.6,R.spray+ce*.018+.012*Ge)}L.x=R.x,L.z=R.z}}}let _=new WeakMap;function O(C,F,b){for(let R of F){if(!(R.route||R.free))continue;if((R.x-C.x)**2+(R.z-C.z)**2>2304){_.delete(R);continue}let x=_.get(R);x||_.set(R,x=[]);let U=Math.cos(R.yaw),J=Math.sin(R.yaw);for(let ee=0;ee<4;ee++){let H=ee%2?.756:-.756,q=ee<2?1.317:-1.343,te=R.x+H*U+q*J,G=R.z+H*J-q*U,z=x[ee]??={x:te,z:G,phase:0},$=te-z.x,B=G-z.z,Y=Math.hypot($,B);if(Y<.032)continue;let he=b(te,G),Se=Cu[he]||0;if(Se&&Y<1.75){let Ge=Math.ceil(Y/.062),ce=Y/Ge;for(let ye=1;ye<=Ge;ye++)z.phase+=($*J-B*U)/Ge,g+=y(z.x+$*ye/Ge,z.z+B*ye/Ge,U,J,Se,.91,R.free?.49:0,ce,z.phase,he==="slush")}z.x=te,z.z=G}}}function S(C,F){let b=Math.round(F.x/4)-8,R=Math.round(F.z/4)-8;if(l!==b||h!==R||u){l=b,h=R,u=!1;for(let L=R;L<R+vs;L++)for(let x=b;x<b+vs;x++){let U=(x&15)+16*(L&15),J=t.get(gs(x,L))||null;n[U]!==J&&(J?(n[U]=J,J.dirty=!0):n[U]=!1)}}for(let L=0;L<n.length;L++){let x=n[L];x===null||x&&!x.dirty||(a.image.data=x?x.pixels:s,o.set((L&15)*pi,(L>>4)*pi),C.copyTextureToTexture(a,r,null,o),x?x.dirty=!1:n[L]=null)}}let E=new _t,k=new K;function A(C){for(let[F,b]of[["Road1",300],["Road0",90],["Drift0",600],["Drift1",240],["Drift2",96]]){let R=new Tr(Zn(F),C,b);R.frustumCulled=!1,R.instanceMatrix.setUsage(Sn),R.count=0,i.add(R),f.push(R)}}function T(C,F){m.length=0;let b=Math.floor(C.x/20),R=Math.floor(C.z/20);for(let L=R-7;L<=R+7;L++)for(let x=b-7;x<=b+7;x++){if(x<-16||x>=16||L<-19||L>=13)continue;let U=x*20+10,J=L*20+10,ee=Math.hypot(U-C.x,J-C.z);if(!(ee>138)){if(ee>41){m.push({x:U,z:J,group:ee<65?1:0,s:15});continue}for(let H=L*5;H<L*5+5;H++)for(let q=x*5;q<x*5+5;q++){let te=q*4+2,G=H*4+2,z=Math.hypot(te-C.x,G-C.z),B=t.has(gs(q,H))&&z<30?z<(F===2?13:8)&&F?4:3:2;m.push({x:te,z:G,group:B,s:3})}}}}function D(C,F,b){C.getWorldDirection(k);let R=C.matrixWorld.elements[12],L=C.matrixWorld.elements[14],x=Math.cos(Math.min(2.62,Math.atan(Math.tan(Math.abs(C.fov)*Math.PI/360)*C.aspect)+Math.abs(Math.asin(Tt(k.y,-1,1)))+.08));for(let U of f)U.count=0;for(let U=0;U<m.length;U++){let J=m[U],ee=J.x-R,H=J.z-L,q=Math.sqrt(ee*ee+H*H);if(q>J.s*1.9&&ee*k.x+H*k.z<q*x-J.s*1.54||q>(F?94:130)+J.s)continue;let te=f[J.group];te.count<te.instanceMatrix.count&&te.setMatrixAt(te.count++,E.makeTranslation(J.x,0,J.z))}for(let U of f)U.visible=U.count>0,U.visible&&(U.instanceMatrix.clearUpdateRanges(),U.instanceMatrix.addUpdateRange(0,16*U.count),U.instanceMatrix.needsUpdate=!0)}return{tick:M,convoy:O,upload:S,terrain:A,gather:T,draw:D,height:d,depth:p,stats:()=>[t.size,g,f.map(C=>C.count)]}}function Iu(i,e,t,n,r){let s=[],a=[],o=new wn({vertexColors:!0,side:Wt,color:4409942});function l(u,c,f,m){let g=new ht(Zn(u),o);return g.position.set(c,0,f),g.rotation.y=-m,g.userData.fixture=!0,i.add(g),a.push(g),g}function h(u,c,f,m,g){let v=Lr(512,234),p=v.getContext("2d");p.fillStyle="#184387",p.fillRect(0,0,512,234),p.lineWidth=7,p.strokeStyle="#dfebed",p.strokeRect(8,8,496,218),p.fillStyle="#f6f4ea",p.textAlign="left",p.textBaseline="middle";for(let[M,_]of[m,g].entries())p.font="bold 68px Arial",p.fillText(_[0],35,56+M*110),p.font="bold 49px Arial",p.fillText(_.slice(1),118,64+M*108,358);p.lineWidth=3,p.beginPath(),p.moveTo(15,116),p.lineTo(496,116),p.stroke();let d=new cn(v);d.colorSpace=Wn,d.anisotropy=4;let y=new ht(new En(3.15,1.44),new wn({map:d}));y.rotation.y=-f,y.position.set(u-Math.sin(f)*.159,2.69,c+Math.cos(f)*.159),i.add(y),l("Wayfinding",u,c,f),t(u,c,.091,"pole"),s.push(y)}h(7.85,61,0,"\u2191\u041E\u0411\u042A\u0415\u0417\u0414\u041D\u0410\u042F","\u2192\u041F\u0410\u0420\u041A\u041E\u0412\u041A\u0410"),h(7.64,-33,0,"\u2191\u041B\u0415\u0421","\u2192\u0421\u0415\u0412\u0415\u0420\u041D\u042B\u0419"),h(16.7,56,Math.PI/2,"\u2191\u0421\u0415\u0412\u0415\u0420\u041D\u042B\u0419","\u2190\u041F\u0410\u0420\u041A\u041E\u0412\u041A\u0410"),h(-17,155,1.08,"\u2191\u0416\u0418\u041B\u041E\u0419 \u0420\u0410\u0419\u041E\u041D","\u2190\u0413\u0410\u0420\u0410\u0416\u0418");for(let u=229;u<1206;u+=21)for(let c of[-1,1]){let{x:f,z:m,yaw:g}=n.bypass.at(u,6.36*c);n.read(f,m)>78||l("Marker",f,m,g)}return(u,c)=>{for(let f of a)f.visible=f.position.distanceToSquared(new K(u.x,0,u.z))<7800;o.color.setScalar((c.day?.873:c.light?.34:.15)*(c.brightness??1));for(let f of s){let m=f.position.x-u.x,g=f.position.z-u.z,v=Math.hypot(m,g);f.visible=v<88;let p=(m*Math.sin(u.yaw)-g*Math.cos(u.yaw))/v;f.material.color.setScalar((c.day?.89:.211+.633*(c.light?1:0)*us.smoothstep(p,.74,.98))*(c.brightness??1)),f.material.transparent=!0,f.material.opacity=1-us.smoothstep(v,57,88)}}}import Bv from"./townMesh.js";import{images as Nv}from"./townTextures.js";import zv,{plates as Fv}from"./townLabels.js";import{rooms as Ov}from"./scans3.js";import kv from"./reflections.js";var Yi=[...Nv,zv,Ov,Fv,kv].map(i=>{let e=new Image,t=new Jt(e);return t.wrapS=t.wrapT=$t,t.anisotropy=4,e.onload=()=>{t.needsUpdate=!0},e.src=i,t});async function La(){await Promise.all(Yi.map(i=>i.image.decode()))}var Pu=()=>({townRock:{value:Yi[0]},townBump:{value:Yi[1]},townLabels:{value:Yi[2]},roomsMap:{value:Yi[3]},plateMap:{value:Yi[4]},probeMap:{value:Yi[5]},probeActive:{value:1}}),Du=`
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
`,Lu=`
 if(kind>3.5&&kind<4.5){
   vec3 sub=texture2D(townRock,tc).rgb/vec3(.356,.316,.271);
   vec3 bump=texture2D(townBump,tc).rgb-.5;
   float leak=texture2D(salt,vec2((p.x+p.z)*.068,p.y*.006)).r;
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
   base+=vec3(.39,.424,.41)*sill;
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
`;async function Vv(){let i=atob(Bv),e=new Uint8Array(i.length);for(let o=0;o<e.length;o++)e[o]=i.charCodeAt(o);let t=new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip")),n=await new Response(t).arrayBuffer(),r={},s=new TextDecoder,a=0;for(;a<n.byteLength;){let o=s.decode(new Uint8Array(n,a,16)).split("\0")[0],[l,h]=new Uint32Array(n,a+16,2);a+=24;let u=new Float32Array(n,a,l*9);a+=u.byteLength;let c=new(l<65536?Uint16Array:Uint32Array)(n,a,h);if(a+=c.byteLength,o.startsWith("Auto")){let v=16*(1+Number(o.slice(4,6)));for(let p=8;p<u.length;p+=9)u[p]+=v}let f=new Int8Array(n,a,l*3);a+=f.byteLength,a=a+3&-4;let m=new Dt,g=new ua(u,9);for(let[v,p,d]of[["position",3,0],["tint",3,3],["uv",2,6],["mode",1,8]])m.setAttribute(v,new fa(g,p,d));m.setAttribute("normal",new ct(f,3,!0)),m.setIndex(new ct(c,1)),m.computeBoundingSphere(),m.computeBoundingBox(),m.name=o,r[o]=m}return r}async function Uu(i,e,t,n){let[r]=await Promise.all([Vv(),La()]),s=[],a=[];function o(b,R,L,x=0,U=1,J=null){let ee=new ht(r[b],t);ee.scale.x=U,ee.position.set(R,0,L),ee.rotation.y=-x,ee.updateMatrix(),ee.matrixAutoUpdate=!1,ee.name=b,i.add(ee),s.push([b,R,L,x,U]);let H=r[b].boundingSphere.radius;return a.push({mesh:ee,radius:H,near:r[b],far:J&&r[J],x:R,z:L,lod:b.startsWith("Flat")?48:39}),ee}let l=new Map,h=[],u=[],c=[],f=(b,R,L=12)=>Math.floor(b/L)*1e4+Math.floor(R/L),m=(b,R)=>{let L=l.get(f(b,R))||[];for(let x of c)(x.x-b)**2+(x.z-R)**2<75&&(L=L.concat(x.parts));return L};function g(b,R,L,x="wall"){let U={x:b,z:R,r:L,kind:x};for(let J=-1;J<=1;J++)for(let ee=-1;ee<=1;ee++){let H=f(b+J*12,R+ee*12);l.has(H)||l.set(H,[]),l.get(H).push(U)}return U}function v(b,R,L,x=1,U=1){h.push({x:b,y:R,z:L,k:x,d:0}),n(b,R,L,x,U)}let p=[],d=[];function y(b,R,L,x=0){let U=Math.cos(x),J=Math.sin(x),ee=(z,$,B)=>[b+z*U-J*B,$,R+z*J+U*B],H=L*.5,q=~~(rt()*4),te=Math.round(L/12),G=L/te;for(let z=0;z<te;z++){let $=q%2?te-z-1:z,[B,,Y]=ee(-H+(z+.5)*G,0,0);o("Flat"+$,B,Y,x,G/12,"FlatFar"+$)}p.push([b,R,U,J,H+1,7]);for(let z of[-1,1]){let[$,,B]=ee(H*z,0,0);o("Gable",$,B,x);for(let Y=0;Y<te;Y++){let he=z===1||Y<4&&rt()<.4,[Se,Ge,ce]=ee(-H+(Y+.5)*G,2.546,z*6.88);d.push({x:Se,z:ce,ax:-J*z,az:U*z}),e.clearWalk(Se,ce,-J*z,U*z,G*.5),he?v(Se,Ge,ce,.39,.23):h.push({x:Se,y:Ge,z:ce,k:.22,d:0})}if(z<0)for(let Y=te;Y<4;Y++)rt();for(let Y=0;Y<32;Y++)rt();for(let Y=-H;Y<H;Y+=1.6){let[he,,Se]=ee(Y,0,5.65*z);g(he,Se,.88)}for(let Y=-6;Y<=6;Y+=1.6){let[he,,Se]=ee((H-.37)*z,0,Y);g(he,Se,.79)}}e.ao(b,R,L*.655,8.85,.82,x)}function M(b,R,L){for(let x=0;x<L;x++){let U=b+x*3.45;o("Garage"+x,U,R,0,1,"GarageFar"+x);for(let J of[-1.7,0,1.7])g(U,R+J,1.48);e.ao(U,R,3.13,4.88,.69)}p.push([b+1.7*(L-1),R,1,0,L*1.72,3])}y(-17,91,57,Math.PI/2),y(24,92,54,Math.PI/2),y(-36,33,44),y(51,61.9,36),y(-51,93,48,Math.PI/2),y(-58,157,42),y(47,96,49,Math.PI/2),y(124,108,51),y(110,25,39),y(157,61,45,Math.PI/2),y(103,-34,51),y(145,-49,45,Math.PI/2),y(35,-22,42),y(32,-44,42),y(-35,-19,45,Math.PI/2),y(-93,-27,54,Math.PI/2),y(-92,25,39),y(-35,-65,36),y(74,-123,66),y(199,42,59,Math.PI/2),M(-54,63,8),M(97,63,13),M(-49,10,10),M(11,123,6);function _(b,R,L,x=!1){let U=Math.cos(L),J=Math.sin(L);o(x?"Mercury":"Sodium",b,R,L,1,x?"MercuryFar":"SodiumFar"),v(b+1.95*U,6.955,R+1.95*J,x?-.86:1),g(b,R,.145,"pole"),e.ao(b,R,1.55)}_(5.25,85,Math.PI),_(-5.37,65,0,!0),_(7.47,39,Math.PI),_(-7.68,15,0),_(7.7,-15,Math.PI,!0),_(-7.53,-45,0),_(-6.8,108.8,0);for(let[b,{at:R,len:L,w:x}]of e.paths.entries())for(let U=17;U<L-7;U+=b===0?41:b===1?30:35){let J=rt()>.68?-1:1,{x:ee,z:H,yaw:q}=R(U,J*(x/2+.75));Math.abs(ee)<10&&H<126&&H>-65||b===1&&ee<8&&H<132||e.read(ee,H)>77||_(ee,H,q+(J>0?Math.PI:0),rt()<.27)}for(let[b,R,L,x]of[[-6.8,108.8,-5.37,65],[5.25,85,7.47,39],[-5.37,65,-7.68,15]])o("Catenary",b,R,Math.atan2(x-R,L-b),Math.hypot(L-b,x-R)/20);o("Bridge",0,-5);for(let b of[-23,-9,9,23])for(let R of[-4,2.4])g(b,R-5,.94),e.ao(b,R-5,3),Math.abs(b)<10&&v(b*.72,5.4,R-5,.4,.42);function O(b,R,L,x=!0){for(let J of d){let ee=b-J.x,H=R-J.z,q=J.az,te=-J.ax;if(ee*ee+H*H>35)continue;let G=ee*J.ax+H*J.az,z=ee*q+H*te;if(G>-.31&&G<4.61&&Math.abs(z)<1.41){let $=(z<0?-1:1)*(1.94-Math.abs(z));b+=q*$,R+=te*$}}u.push({x:b,z:R,h:L,evergreen:x});let U=L*(x?.344:.473);rt(),rt(),g(b,R,L*.018,"tree"),e.ao(b,R,U*.89,U*.9,.73)}for(let b of[[8.7,79,11],[-7.5,69,10.5],[-10,59,13],[12.4,68,12],[10,100,14],[-8.23,94.19,12],[15,61,12],[-8,106,11]])O(...b,rt()<.55);for(let b=0;b<11030;b++){let R=rt()*630-315,L=rt()*606-360,x=R>-145&&R<206&&L>-118&&L<163;x&&rt()<.62||e.read(R,L)>5||R>-12&&R<17&&L>61&&L<116||p.some(([U,J,ee,H,q,te])=>Math.abs((R-U)*ee+(L-J)*H)<q+1&&Math.abs((L-J)*ee-(R-U)*H)<te+1)||m(R,L).some(U=>(R-U.x)**2+(L-U.z)**2<6)||O(R,L,(x?5:7)+rt()*10,rt()>(x?.48:.07))}let S=51526,E=()=>(S=S*16807%2147483647)/2147483647;function k(b,R,L,x){e.read(b,R)>48||d.some(U=>Math.abs((b-U.x)*U.az-(R-U.z)*U.ax)<1.44&&Math.hypot(b-U.x,R-U.z)<4.84)||p.some(([U,J,ee,H,q,te])=>Math.abs((b-U)*ee+(R-J)*H)<q&&Math.abs((R-J)*ee-(b-U)*H)<te-.38)||m(b,R).some(U=>(b-U.x)**2+(R-U.z)**2<(U.r+.51)**2)||(u.push({x:b,z:R,h:L,shrub:!0,variant:x}),e.ao(b,R,L*1.18,L,.37))}for(let{at:b,w:R,len:L}of e.paths)for(let x=2.2;x<L;x+=6.7+E()*21.3){let U=E()>.5?-1:1,J=1+Math.floor(E()*4.3);for(let ee=0;ee<J;ee++){let H=x+ee*(1.14+.58*E()),q=b(H,U*(R*.5+1.13+2.22*E()));k(q.x,q.z,.68+.61*E(),+(E()<.33))}}for(let[b,R,L,x]of[[-7.03,86,1,0],[-7.38,87.8,.96,1],[-8.35,104,.88,0],[7.41,82,1.13,1],[8.09,88.74,1.08,0],[8.41,90.19,1.2,1],[7.62,95.6,.89,0],[10.9,95.1,1.06,1],[-7.31,73.5,.84,1],[7.36,69.56,.91,0],[-7.32,98.82,.98,1]])k(b,R,L,x);function A(b,R,L,x,U=0,J=0){let ee=!!x,H="Auto"+String(c.length).padStart(2,"0"),q=new ht(r[H],t);q.name=H;let te=[];for(let $ of[-1,1])for(let B of[-1.317,1.343]){let Y=new ht(r["Wheel"+c.length%3],t);Y.name=H+" \u2022 "+($<0?"L":"R")+(B<0?"F":"R"),Y.position.set($*.756,.311,B),Y.scale.x=$,q.add(Y),te.push(Y)}rt(),ee||e.ao(b,R,1.55,3.19,.67,L);let G={x:b,z:R,yaw:L,route:x,d:U,speed:J,mesh:q,wheels:te,near:r[H],far:r[H+"Far"],parts:[],vx:0,vz:0,damage:0,free:!1};i.add(q);function z($,B,Y,he){let Se=Math.cos(G.yaw),Ge=Math.sin(G.yaw),ce=Math.max(.001,Math.hypot($,B)),ye=($*Se+B*Ge)/ce,N=(-$*Ge+B*Se)/ce;if(G.free=!0,G.vx+=$,G.vz+=B,G.spin=Tt((G.spin||0)+ye*ce*he*.28,-4,4),Y<.018)return;let Re=Math.min(.14*Y+1.19*Y*Y,1-G.damage);if(G.damage+=Re,Re<=0)return;q.geometry=G.near;let{position:fe,tint:Ee}=G.near.attributes;for(let de=0;de<fe.count;de++){let Le=fe.getX(de),me=fe.getZ(de),P=fe.getY(de),w=(Le+.9*ye)**2+(me+he+.9*N)**2+1.4*(P-.6)**2,W=Re*Math.exp(-w*1.2);W<.001||(fe.setXYZ(de,Le+.55*ye*W,P+.075*W*Math.sin(11*me+7*Le),me+.55*N*W),Ee.setXYZ(de,Ee.getX(de)*(1-.45*W),Ee.getY(de)*(1-.45*W),Ee.getZ(de)*(1-.45*W)))}fe.needsUpdate=!0}for(let $ of[-1.27,0,1.27])G.parts.push({x:b,z:R,r:.9,kind:"car",offset:$,hit:(B,Y,he)=>z(B,Y,he,$)});if(c.push(G),ee)for(let $ of[-1,1])n(.6*$,.67,-2.38,1,.42,q);T(G,0),s.push([H,G.x,G.z,G.yaw,1])}function T(b,R){b.free?(b.x+=b.vx*R,b.z+=b.vz*R,b.yaw+=b.spin*R,b.vx*=Math.exp(-1.43*R),b.vz*=Math.exp(-1.43*R),b.spin*=Math.exp(-1.8*R)):b.route&&(b.d+=R*b.speed,Object.assign(b,b.route.at(b.d,b.speed<0?-2.72:2.35)),b.speed<0&&(b.yaw+=Math.PI),b.vx=Math.abs(b.speed)*Math.sin(b.yaw),b.vz=-Math.abs(b.speed)*Math.cos(b.yaw));let L=b.vx*Math.sin(b.yaw)-b.vz*Math.cos(b.yaw);for(let x of b.wheels)x.rotation.x-=L*R/.323;b.mesh.position.set(b.x,0,b.z),b.mesh.rotation.y=-b.yaw;for(let x of b.parts)Object.assign(x,{x:b.x+Math.sin(b.yaw)*x.offset,z:b.z-Math.cos(b.yaw)*x.offset,vx:b.vx,vz:b.vz})}for(let[b,R,L]of[[-5.4,80,0],[5.58,72,3.19],[-5.2,97,3.09],[5.44,109,0],[-5.4,119,.18],[-28,43,1.57],[-35,43,1.6],[90,57,1.5],[139,53,-1.6],[68,-97,0],[-118,10,3.14],[68,134,-1.5],[98,82,0]])A(b,R,L);A(0,0,0,e.ring,143,-9.1),A(0,0,0,e.ring,280,7.4),A(0,0,0,e.bypass,470,10.7);let D=Iu(i,null,g,e);function C(b){for(let R of c)(R.free||R.route)&&T(R,b)}function F(b,R,L){D(b,R);for(let te of a){let G=(te.x-b.x)**2+(te.z-b.z)**2,z=te.mesh;z.visible=G<(119+te.radius)**2,te.far&&(z.geometry=G<(te.lod*(R.quality===0?.69:R.quality===2?1.26:1))**2?te.near:te.far)}let x=1e8,U=null;for(let te of c){let G=(te.x-b.x)**2+(te.z-b.z)**2;te.mesh.visible=G<16e3;let z=te.damage>.001||G<(R.quality===0?23:42)**2;te.mesh.geometry=z?te.near:te.far;for(let $ of te.wheels)$.visible=z;te.route&&G<x&&(x=G,U=te)}let J=0;for(let te of d)if(!((te.x-b.x)**2+(te.z-b.z)**2>169)&&(L.approaches.value[J++].set(te.x,te.z,te.ax,te.az),J===4))break;for(;J<4;)L.approaches.value[J++].set(999,999,1,0);c.slice().sort((te,G)=>(te.x-b.x)**2+(te.z-b.z)**2-(G.x-b.x)**2-(G.z-b.z)**2).slice(0,6).forEach((te,G)=>L.contactCars.value[G].set(te.x,te.z,Math.cos(te.yaw),Math.sin(te.yaw))),U&&L.rush.value.set(U.x,U.z,Math.sin(U.yaw),-Math.cos(U.yaw)),R.city=b.x>-145&&b.x<206&&b.z>-118&&b.z<163,R.traffic=Tt(1-Math.sqrt(x)/48),U&&R.traffic>.08?R.passSide=Tt(((U.x-b.x)*Math.cos(b.yaw)+(U.z-b.z)*Math.sin(b.yaw))/Math.max(3,Math.sqrt(x)),-.95,.95):R.passSide=void 0;for(let te of h)te.d=((te.x-b.x)**2+(te.z-b.z)**2)*(Math.abs(te.k)<.4?3.3:1);h.sort((te,G)=>te.d-G.d);let H=Math.max(1,Math.min(7396,h[12].d)),q=0;for(let te=0;te<12;te++){let G=h[te],z=Tt((H-G.d)/(.54*H)),$=R.day?0:G.k*z*z*(3-2*z);if(L.lamps.value[te].set(G.x,G.y,G.z,$),te<8){let Y=he=>{let Se=Tt((h[he].d-G.d)/Math.max(5,.32*h[he].d));return Se*Se*(3-2*Se)};L.ranks.value[te].set(Y(3),Y(6),Y(8))}let B=Tt(1-Math.sqrt(G.d)/14)**1.55*Math.abs($);B>q&&(q=B,R.cold=G.k<0,R.lampX=(G.x-b.x)*Math.cos(b.yaw)+(G.z-b.z)*Math.sin(b.yaw),R.lampZ=(G.z-b.z)*Math.cos(b.yaw)-(G.x-b.x)*Math.sin(b.yaw))}R.lamp=q}return{nearby:m,tick:C,update:F,lamps:h,traffic:c,allTrees:u,instances:s}}import{bark as Kv}from"./birch.js";import{branch as Zv}from"./frond.js";import Hv from"./scan-0.js";import Gv from"./scan-1.js";import Wv from"./scan-2.js";import qv from"./scan-3.js";import Xv from"./scan-4.js";import Yv from"./scan-5.js";var Nu={...Hv,...Gv,...Wv,...qv,...Xv,...Yv};function zu(){let i=Lr(2048),e=i.getContext("2d");function t(s,a,o,l,h){e.fillStyle=h,e.fillRect(s,a,o,l)}function n(s,a,o,l,h,u){e.strokeStyle=u,e.lineWidth=h,e.beginPath(),e.moveTo(s,a),e.lineTo(o,l),e.stroke()}for(let s=0;s<4;s++){e.save(),e.translate(0,s*384),t(0,0,2048,384,["#706b60","#696762","#6d655d","#7a7771"][s]);for(let a=0;a<5;a++)for(let o=0;o<25;o++){let l=o*82,h=10+a*71;t(l,h,81,70,"rgba(20,20,24,"+rt()*.22+")"),t(l,h,81,1,"#948777"),t(l,h+1,1,69,"#3a3936");let u=o%6===3;u&&(t(l+20,h,41,71,"#484947"),h+=22);let c=u?29:rt()<.7?39:52,f=l+(82-c)*.5,m=h+12,g=rt()<(u?.69:.193),v=.55+rt()*.45;t(f-4,m-3,c+8,45,"#292823"),t(f,m,c,39,"#89857d");let p=g?u?"#ffb147":["#ffd18d","#ffe3ad","#ff9a47","#fcbe71","#cfdde4"][Math.floor(rt()*5)]:["#151923","#222733","#2c333c","#161824"][Math.floor(rt()*4)];if(t(f+2,m+2,c-4,35,p),g){let d=e.createRadialGradient(f+c/2,m+14,0,f+c/2,m+14,63);d.addColorStop(0,"#ffca723b"),d.addColorStop(.44,"#ffab412b"),d.addColorStop(1,"#ff8a2200"),t(f-36,m-36,c+72,104,d),t(f+2,m+2,c-4,35,"rgba(70,30,0,"+(1-v)+")")}for(let d=0;d<7;d++)t(f+2+rt()*(c-5),m+2,1+rt()*4,35,"rgba(25,23,21,"+rt()*.22+")");if(t(f+2,m+2,c-4,rt()*9,"#18171c60"),t(f+2,m+30+rt()*3,rt()*(c-4),5,"#1b161591"),t(f+c*.6,m,2,39,"#554f45"),t(f+2,m+9,c*.6,1.8,"#504b45"),t(f-5,m+40,c+10,4,"#b9b5ab"),o%6===1||o%6===5){t(l+4,h+3,76,65,"#141621b0"),t(l+4,h+41,76,23,["#675448","#51595b","#716f6a"][Math.floor(rt()*3)]);for(let d=0;d<6;d++)t(l+4+d*14.8,h+4,2,38,"#988e7d");t(l+3,h+2,78,4,"#b8b6b3"),t(l+4,h+40,76,2,"#cecec3")}}t(0,361,2048,23,"#454342");for(let a=0;a<2048;a+=9)t(a,0,2,384,"#100c0808");t(0,0,2048,8,"#bebdb6"),e.restore()}for(let s=0;s<6;s++){if(e.save(),e.translate(s*340+170,2045),e.lineCap="round",s<4){n(0,0,0,-490,7,"#372e2a");for(let a=0;a<62;a++){let o=a/62,l=-77-o*417,h=(1-o)**.77*150+2;for(let u of[-1,1]){let c=h*(.35+.65*rt()),f=.1+rt()*.55,m=v=>l+c*(v*f+.16*Math.sin(v*3));n(0,l,u*c,m(1),4,"#191e1e");let g=95+Math.floor(rt()*80);for(let v=0;v<45;v++){let p=rt(),d=u*p*c,y=m(p),M=(.3+rt())*(1-p*.6)*(h*.17+6);n(d,y,d+u*M*.66,y+M,M*.5+2,"#1b2423"),n(d,y+2,d+u*M*.54,y-M*.25,3+rt()*5,"#384040"),rt()>.23&&n(d,y-2,d+u*M*.42,y-4-rt()*4,1+rt()*4,"rgb("+g+","+(g+3)+","+(g+7)+")")}}}}else{let a=function(o,l,h,u,c,f){for(let m=0;m<4;m++){let g=o+Math.sin(u)*h*.24,v=l-Math.cos(u)*h*.24;n(o,l,g,v,c,"#443e3c"),c>1.3&&n(o-1,l-1,g-1,v-1,c*.35,"#a69e96"),o=g,l=v,u+=rt()*.39-.195,c*=.94,f>0&&m>0&&a(o,l,h*(.48+rt()*.24),u+(rt()>.5?1:-1)*(.2+rt()*.86),c*.5,f-1)}};n(0,0,0,-109,10,"#423535");for(let o=-2;o<=2;o++)a(0,-92,155+rt()*40,o*.26,6,5)}e.restore()}let r=Pa(i);return r.flipY=!1,r.anisotropy=4,r}function Fu(){let i=Lr(512),e=i.getContext("2d"),t=e.createImageData(512,512);for(let r=0;r<t.data.length;r+=4)t.data[r]=rt()*255,t.data[r+1]=rt()*255,t.data[r+2]=rt()*255,t.data[r+3]=255;e.putImageData(t,0,0);let n=Pa(i);return n.anisotropy=4,n}async function Ou(i){let e={};await Promise.all([La(),...Object.entries({...Nu,...Kv,branch:Zv}).map(async([u,c])=>{let f=new Image;f.src=c,await f.decode();let m=new Jt(f);m.wrapS=m.wrapT=$t,m.anisotropy=6,m.needsUpdate=!0,e[u]={value:m}})]);let t={solar:{value:Xi},dayMode:{value:0},sunMap:{value:0},sunProject:{value:new _t},brightness:{value:1},approaches:{value:Array.from({length:4},()=>new yt)},contactCars:{value:Array.from({length:6},()=>new yt)},ranks:{value:Array.from({length:8},()=>new K)},...e,...Pu(),wetImage:{value:null},wetProject:{value:new _t},wetActive:{value:0},shadowDepth:{value:null},shadowTransform:{value:new _t},shadowsOn:{value:0},road:{value:i.map},salt:{value:Fu()},book:{value:zu()},lamps:{value:Array.from({length:12},()=>new yt)},pose:{value:new yt},beam:{value:new yt},tail:{value:new et},rush:{value:new yt},sky:{value:new K(.112,.137,.167)},time:{value:0}},n=Ia+`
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
 `+Au+`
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
 `,a=new Rt({uniforms:t,defines:{GROUND:1},vertexShader:n+s+`
 uniform sampler2D snow_02_Displacement;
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
  if(mass>0.)p.y+=compression(texture2D(packedSnow,p.xz/64.))*mass;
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
 }`}),o=new Rt({uniforms:t,side:Wt,vertexShader:`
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
 `+Du+`
 void main(){
  vec3 base=col;vec3 emissive=vec3(0.);
  if(kind>.5&&kind<2.5){vec4 t=texture2D(book,tc);if(t.a<.39)discard;base*=t.rgb;if(kind<1.5)emissive=t.rgb*smoothstep(.58,.865,t.r+.11*(t.r-t.b));}
  if(kind>2.5&&kind<3.5)emissive=col;
  vec3 E=normalize(cameraPosition-p);
  vec3 N=normalize(worldNormal);
  if(dot(N,E)<0.)N=-N;
  `+Lu+`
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
 }`}),l=new Rt({uniforms:t,side:Wt,vertexShader:`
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
 }`}),h=new Rt({uniforms:t,side:sn,depthWrite:!1,vertexShader:`varying vec3 d;
 void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:n+`
 varying vec3 d;void main(){
 vec3 ray=normalize(d);
 gl_FragColor=vec4(cameraGrade(night(ray)+mist(ray,176.)),1.);
 }`});return{u:t,ground:a,prop:o,trees:l,sky:h}}function $v(i,e){let t=new Dt,n=[];for(let l=0;l<9800;l++)n.push(rt(),rt(),rt());t.setAttribute("position",new Ot(n,3)),e.pixels={value:820},e.exposureHeight={value:820},e.velocity={value:new K};let r=new Rt({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:`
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
 `}),s=new Ar(t,r);s.frustumCulled=!1,s.renderOrder=5,i.add(s);let a=new et;s.onBeforeRender=l=>{let h=l.getRenderTarget();e.exposureHeight.value=h?h.height:l.getDrawingBufferSize(a).y};let o=Su(i,e);return(l,h,u)=>{s.geometry.setDrawRange(0,u.quality==0?3860:9800);let c=Math.cos(h.yaw),f=Math.sin(h.yaw);e.velocity.value.set(h.lateral*c+h.speed*f,0,h.lateral*f-h.speed*c),o(l,h,u)}}async function ku(){let i=xu(),e=new Nn,t=Mu(),n=await Ou(t),r=n.u;await i;let s=new ht(new pa(157,28,12),n.sky);s.renderOrder=100,e.add(s);let a=Ru(e,r);a.terrain(n.ground);let o=[],l=new En(1,1),h={};function u(C,F,b,R,L,x=e){let U=[R,L].join(),J=h[U]??=new Rt({uniforms:{k:{value:R},rad:{value:L},dayMode:r.dayMode},transparent:!0,depthWrite:!1,blending:gr,vertexShader:`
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
    }`}),ee=new ht(l,J);ee.position.set(C,F,b),ee.frustumCulled=!1,ee.renderOrder=3,x.add(ee),x===e&&o.push(ee)}let c=await Uu(e,t,n.prop,u),f=$v(e,r),m=yu(e,c.allTrees||[],n.trees),g=new Vt(53,2,.38,62),v=new jt(1024,512,{depthTexture:new Xn(1024,512)}),p=new os({colorWrite:!1,side:Wt}),d=new Rt({uniforms:{branch:r.branch},side:Wt,colorWrite:!1,vertexShader:`attribute float bark;varying vec3 cutout;
  void main(){
   cutout=vec3(uv,bark);
   gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
  }`,fragmentShader:`varying vec3 cutout;uniform sampler2D branch;
  void main(){
   if(cutout.z>15.5&&texture2D(branch,cutout.xy).a<.39)discard;
   gl_FragColor=vec4(1.);
  }`});e.traverse(C=>{C.material===n.trees?C.layers.enable(3):(C.material===n.prop||C.userData.fixture)&&C.layers.enable(1)}),g.layers.set(1);let y=Tu(e,r,c,m,p,d),M=null;function _(C,F,b,R){if(y(C,b,R),r.shadowsOn.value=+(b.light>0&&b.quality>0),!r.shadowsOn.value){M=null;return}let L=M;L&&Math.hypot(L.x-F.x,L.z-F.z)<.008&&Math.abs(L.yaw-F.yaw)<36e-5&&Math.abs(L.pitch-F.pitch)<38e-5&&b.time-L.time<.36&&!c.traffic.some(U=>(U.route||U.free)&&Math.hypot(F.x-U.x,F.z-U.z)<64&&Math.hypot(U.vx,U.vz)>.018)||(M={x:F.x,z:F.z,yaw:F.yaw,pitch:F.pitch,time:b.time},g.position.set(F.x+Math.sin(F.yaw)*1.68,.662,F.z-Math.cos(F.yaw)*1.68),g.rotation.set(-.086+F.pitch,-F.yaw,0,"YXZ"),g.updateMatrixWorld(),m.draw(g,!0,0),e.overrideMaterial=p,r.shadowDepth.value=null,C.setRenderTarget(v),C.clear(),C.render(e,g),g.layers.set(3),e.overrideMaterial=d,C.render(e,g),C.setRenderTarget(null),g.layers.set(1),e.overrideMaterial=null,r.shadowDepth.value=v.depthTexture,r.shadowTransform.value.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse))}function O(C,F,b){r.dayMode.value=b.day?1:0,r.brightness.value=b.brightness??1,c.update(F,b,r),m.gather(F);for(let R of o)R.visible=!b.day&&(R.position.x-F.x)**2+(R.position.z-F.z)**2<11e3;a.gather(F,b.quality),s.position.set(F.x,0,F.z),r.time.value=b.time,r.pixels.value=innerHeight,r.pose.value.set(F.x,F.z,Math.cos(F.yaw),Math.sin(F.yaw)),r.beam.value.set(b.light?F.leftLight:0,b.light?F.rightLight:0,b.light===2?1:0,F.pitch),r.tail.value.set(F.brake+(b.light?.14:0),F.gear<0?1:0),f(C,F,b)}let S=new Vt,E=new jt(576,344);e.traverse(C=>{(C.material===n.prop||C.material===n.trees||C.userData.fixture||C.renderOrder===3||C===s)&&C.layers.enable(2)});let k=new K,A=new K;function T(C,F,b,R,L){let x=b.z<-188||b.x>110&&b.z>0,U=Math.abs(b.x)<78&&b.z>-85&&b.z<88,J=b.x>37&&b.x<207&&b.z>-17&&b.z<105;if(R.quality===0||!(x||U||J)){r.wetActive.value=0;return}S.copy(F,!1),S.layers.set(2),S.position.y=-F.position.y,F.getWorldDirection(k),k.y=-k.y,A.set(0,1,0).applyQuaternion(F.quaternion),A.y*=-1,S.up.copy(A),S.lookAt(k.add(S.position)),S.updateMatrixWorld(),r.wetProject.value.multiplyMatrices(S.projectionMatrix,S.matrixWorldInverse),m.draw(S,!0,0),C.setRenderTarget(E),C.clear(),r.wetActive.value=0,r.wetImage.value=null,C.render(e,S),C.setRenderTarget(null),r.wetImage.value=E.texture,r.wetActive.value=1}function D(C,F,b){m.draw(C,F,b),a.draw(C,F,b)}return{scene:e,road:t,town:c,update:O,shadows:_,reflect:T,draw:D,pack:a,u:r}}import ys from"./cabin-data.js";import{skins as jv}from"./scans3.js";import Ua from"./hands-data.js";function Vu(i){let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return Dr(t)}function dc(i,e){let t=new Yn(i,e,e,Mn);return t.wrapS=t.wrapT=$t,t.anisotropy=3,t.generateMipmaps=!0,t.minFilter=Ln,t.magFilter=Kt,t.needsUpdate=!0,t}function Bu([i,e]){let t=Vu(e),n=new Uint8Array(t.length),r=new Uint8Array(t.length),s=new Uint8Array(t.length);for(let a=0;a<t.length;a+=4){n[a]=n[a+1]=n[a+2]=t[a],s[a]=s[a+1]=s[a+2]=t[a+1];let o=(r[a]=t[a+2])/127.5-1,l=(r[a+1]=t[a+3])/127.5-1;r[a+2]=Math.round(127.5*(1+Math.sqrt(Math.max(0,1-o*o-l*l)))),n[a+3]=r[a+3]=s[a+3]=255}return{map:dc(n,i),normalMap:dc(r,i),roughnessMap:dc(s,i)}}function Jv({n:i,data:e,pose:t}){let n=Vu(e),r=new DataView(n.buffer,n.byteOffset,n.byteLength),s=0;function a(l,h,u=!1){let c=new Float32Array(i*l);for(let f=0;f<c.length;f++)h===127?c[f]=r.getInt8(s++)/127:(c[f]=(u?r.getUint16(s,!0):r.getInt16(s,!0))/h,s+=2);return new ct(c,l)}let o=new Dt;if(o.setAttribute("position",a(3,64e3)),o.setAttribute("normal",a(3,127)),t){o.morphAttributes.position=[],o.morphAttributes.normal=[];for(let l=0;l<t;l++)o.morphAttributes.position.push(a(3,64e3)),o.morphAttributes.normal.push(a(3,127))}return o.setAttribute("uv",a(2,4e3)),o.setAttribute("color",a(3,1023,!0)),o.setIndex(new ct(new Uint16Array(n.buffer.slice(n.byteOffset+s,n.byteOffset+n.length)),1)),o}async function Hu(i,e={value:new K},t){let n=[new zn({...Bu(Ua.maps[0]),vertexColors:!0,roughness:.93,normalScale:new et(.74,.74)}),new zn({...Bu(Ua.maps[1]),vertexColors:!0,roughness:1,normalScale:new et(.57,.57)}),new zn({vertexColors:!0,roughness:.71}),new zn({vertexColors:!0,roughness:.37,metalness:.67})],r={value:0};n[0].userData.finish=r;for(let l of n){let h=l===n[0],u=l===n[1];l.customProgramCacheKey=()=>h?"leather-hand":u?"weave-sleeve":"glove-trim",l.onBeforeCompile=c=>{if(h||u){c.uniforms.fibre={value:h?t.pores:t.weave},c.uniforms.fabric={value:h?t.hide:t.weave};let f=h?"vec2 pore=texture2D(fibre, vNormalMapUv*.49).rg*2.-vec2(.948,.993);mapN.xy=mapN.xy*normalScale*.73+1.62*pore;":"vec2 pore=texture2D(fibre, vNormalMapUv*.69).rg*2.-1.;mapN.xy=mapN.xy*normalScale*.66+1.12*pore;",m=dt.normal_fragment_maps.replace("mapN.xy *= normalScale;",f);c.fragmentShader=`uniform sampler2D fibre,fabric;
`+c.fragmentShader.replace("#include <normal_fragment_maps>",m),h&&(c.uniforms.finish=r,c.fragmentShader=`uniform float finish;
`+c.fragmentShader.replace("#include <map_fragment>",dt.map_fragment+`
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
        `),c.fragmentShader=c.fragmentShader.replace("#include <opaque_fragment>",`
          if(finish>1.5)outgoingLight+=diffuseColor.rgb*.376*pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.);
          #include <opaque_fragment>`))}c.uniforms.portal=e,c.vertexShader=`varying vec3 vCloth;
`+c.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vCloth=(modelMatrix*vec4(transformed,1.)).xyz;`),c.fragmentShader=`uniform vec3 portal;varying vec3 vCloth;
`+c.fragmentShader.replace("#include <opaque_fragment>",`
        float gap=vCloth.z-(portal.y+1.8)*.12+vCloth.x*portal.x*.071;
        float band=exp(-gap*gap*39.)*smoothstep(-9.,-6.,portal.y);
        float under=1.-smoothstep(-.55,-.18,vCloth.y-.17*abs(vCloth.x-.34));
        float edge=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
        outgoingLight+=vec3(.0024,.0026,.0032)*edge;
        outgoingLight*=mix(1.,.784+band*1.84,portal.z)*(1.-.46*under);
        #include <opaque_fragment>`)}}let s=Ua.meshes.map(Jv),a=l=>l<=0?0:l>=1?1:l*l*(3-2*l),o=[];for(let l of[-1,1]){let h=new Zt,u=new Zt,c=[];h.scale.x=u.scale.x=l,i.add(h,u),Ua.meshes.forEach(({name:m,mat:g,arm:v,pose:p},d)=>{let y=new ht(s[d],n[g]);y.name=m,y.castShadow=y.receiveShadow=!0,(v?u:h).add(y),p&&c.push(y)});let f=(m,g,v,{release:p=0,shifting:d=0,radio:y=0})=>{let M=l===1?Math.max(d,y):0,_=l===1?a((y-.26)/.57):0,O=Math.max(a(p*1.72)*.812,a(M/.142)*(1-a((M-.55)/.4))*.93),S=Math.sin(Math.PI*Math.min(1,Math.pow(O/.634,.72)));for(let E of c)E.morphTargetInfluences[0]=O*(1-_),E.morphTargetInfluences[1]=_,E.morphTargetInfluences[2]=S*(1-_)};o.push({hand:h,sleeve:u,d:l,offset:0,grip:0,theta:0,update:f})}return o.materials=n,o}var{sin:Vn,cos:Na,PI:Fa,abs:Pi,min:qt,max:tn}=Math,pc=Fa/180,za=(...i)=>new K(...i);function xs(i,e){let t=document.createElement("canvas");t.width=i,t.height=e;let n=new cn(t);return n.colorSpace=on,n.anisotropy=4,n}function Tn(i,e,t,n,r,s="#ff8236",a="500",o="Arial"){i.fillStyle=s,i.font=a+" "+r+"px "+o,i.textAlign="center",i.textBaseline="middle",i.fillText(e,t,n)}var gc=["BracketLeft","KeyK","BracketRight","KeyL","Minus","Equal"];function Qv(i){let e=i.image.getContext("2d"),t="Menlo, Courier New, monospace",n=118,r=493,s="",a=0,o="",l=0,h=0;return(u,c)=>{let f=!!u.ym,m=!f&&u.playing,g=String(u.track||""),v=g.match(/^(\d+)\s+/),p=Number.isInteger(u.trackIndex)?u.trackIndex+1:Number(v?.[1]||1),d=f?"--":String(p).padStart(2,"0"),y=f?"\u042F\u041D\u0414\u0415\u041A\u0421 \u041C\u0423\u0417\u042B\u041A\u0410":String(u.trackTitle||g.slice(v?.[0].length||0)||"\u041D\u041E\u0427\u041D\u041E\u0419 \u042D\u0424\u0418\u0420").trim().toUpperCase(),M=f?"AUX":(u.radioFx??.67)>0?"FM":"\u0427\u0418\u0421\u0422\u041E",_=f?"\u042F\u041D\u0414\u0415\u041A\u0421":m?"PLAY":"\u041F\u0410\u0423\u0417\u0410",O=d+" "+y;if(s!==O||u.time<a){a=u.time,s=O,e.font="bold 59px "+t;let F=e.measureText(y).width;h=F<=r*1.17?qt(59,Math.floor(59*r/tn(1,F))):57,e.font="bold "+h+"px "+t,l=e.measureText(y).width}let S=0,E=85;if(l>r){let F=l-r,b=3.35+(l+E)/94,R=(u.time-a)%b;S=Math.floor(tn(0,qt(F,(R-2.05)*94))+tn(0,(R-3.35)*94-F))}let k=Math.round(100*u.volume),A=m?Math.floor(u.time*9):0,T=!f&&u.trackDuration>0?Math.round(r*qt(1,tn(0,u.trackTime/u.trackDuration||0))):0,D=[O,M,_,S,k,c,A,T].join("|");if(o===D)return;o=D,e.fillStyle="#0d0805",e.fillRect(0,0,744,146),e.shadowColor="#ff4c0e",e.shadowBlur=5,e.save(),e.transform(1,0,-.25,1,7,0),Tn(e,"Pioneer",94,28,34,"#f68b4b","900"),e.restore(),Tn(e,M,258,28,32,"#ffb461","bold",t),Tn(e,_,426,28,31,"#ff8640","bold",t),Tn(e,f?"MUSIC":"VOL "+String(k).padStart(2,"0"),632,28,30,c?"#ffd090":"#fb8a40","bold",t),e.shadowBlur=0,e.fillStyle="#693618",e.fillRect(20,49,704,2),e.fillRect(99,64,2,57),e.shadowBlur=6,Tn(e,d,54,93,qt(58,126/d.length),"#ffa657","bold",t),e.save(),e.beginPath(),e.rect(n,53,r,77),e.clip();let C=l>r?n+l/2-S:n+r/2;Tn(e,y,C,93,h,"#ff9b48","bold",t),l>r&&S>l+E-r&&Tn(e,y,C+l+E,93,h,"#ff9b48","bold",t),e.restore(),e.shadowBlur=0,f||(e.fillStyle="#492510",e.fillRect(n,130,r,3),e.fillStyle="#ed7433",e.fillRect(n,130,T,3));for(let F=0;F<6;F++){let b=c?k*.42-F*7:m?2.5+1.6*Vn(A*1.19+F)+2.4*Pi(Vn(F*3.5-A*.79)):1;for(let R=0;R<7;R++)e.fillStyle=R<b?R>4?"#ffb757":"#f58030":"#37200e",e.fillRect(634+15*F,124-10*R,12,7)}i.needsUpdate=!0}}var mc;function Gu(){return vc()}function vc(){if(!mc){let i=new Wi;mc=Promise.all(Object.entries(jv).map(async([e,t])=>{let n=await i.loadAsync(t);return n.wrapS=n.wrapT=$t,n.anisotropy=6,n.repeat.setScalar(e==="wood"||e==="veins"?.29:e==="weave"?.69:.39),n.name="\u0421\u0430\u043B\u043E\u043D \xB7 "+e,[e,n]})).then(Object.fromEntries)}return mc}function e1(i,e){i.onBeforeCompile=t=>{t.uniforms.portal=e,t.vertexShader=`varying vec3 vInside;
`+t.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vInside=(modelMatrix*vec4(transformed,1.)).xyz;`),t.fragmentShader=`uniform vec3 portal;varying vec3 vInside;
`+t.fragmentShader.replace("#include <opaque_fragment>",`
    float distanceZ=vInside.z-(portal.y+1.8)*.12+vInside.x*portal.x*.071;
    float wash=exp(-distanceZ*distanceZ*39.)*smoothstep(-9.,-6.,portal.y);
    float shadow=1.-smoothstep(-.59,-.185,vInside.y-.15*abs(vInside.x-.31));
    float rim=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),4.);
    outgoingLight+=vec3(.0011,.0013,.0017)*rim;
    outgoingLight*=mix(1.,.861+wash*1.46,portal.z)*(1.-.59*shadow);
    #include <opaque_fragment>`)}}async function t1(i,e){let t=await vc(),n={},r=new Wi,s={mileage:xs(456,120),trip:xs(456,78),lcdMat:xs(744,146),clockMat:xs(420,184),readout:xs(640,54)},a=async o=>{let l=await r.loadAsync("data:image/png;base64,"+o);return l.colorSpace=on,l.anisotropy=4,l};return await Promise.all(Object.entries(ys.materials).map(async([o,l])=>{let h={color:l.color,opacity:l.alpha,transparent:l.alpha<1||o==="Frost"||o==="Sheen",side:l.side};if(h.transparent&&(h.depthWrite=!1),l.png&&(h.map=await a(l.png)),l.mask&&(h.alphaMap=await a(l.mask),h.alphaTest=.5),o.startsWith("reflection_")&&(h.map=i[o.slice(11)]),s[o]&&(h.map=s[o]),!l.lit){n[o]=new wn({...h,toneMapped:!1});return}h.roughness=l.rough??.5,h.metalness=l.metal??0,h.envMapIntensity=.32;let u={denim:1.55,matte:.62,plastic:.76,leather:1.25,card:.93,saddle:1.15,carpet:2.08,seat:1.62,pad:1.32,rim:1.16,dark:.54}[o],c=o==="denim"||o==="carpet";u&&(h.normalMap=c?t.weave:t.pores,h.normalScale=new et(u*1.15,u*1.15),c||(h.map=t.hide,h.roughnessMap=t.rough,h.color=new st(l.color).multiply(new st(1.61,1.63,1.81)),h.roughness*=o==="rim"?1.32:o==="leather"?1.34:1.57)),o==="wood"&&(h.map=t.wood,h.normalMap=t.veins,h.color=new st(.108,.047,.022),h.normalScale=new et(.64,.64),h.roughness=.263,h.envMapIntensity=.49),(o==="green"||o==="firEdge"||o==="firInk")&&(h.normalMap=t.weave,h.normalScale=new et(1.79,1.79),h.emissive=o==="green"?1537:463883,h.envMapIntensity=.15),(o==="Enamel"||o==="ShiftPattern")&&(h.emissiveMap=h.map,h.emissive=2171169),(o==="rim"||o==="chrome"||o==="edge")&&(h.envMapIntensity=.46);let f=new zn(h);if(h.transparent||e1(f,e),u&&!c){let m=f.onBeforeCompile;f.customProgramCacheKey=()=>"grain-pbr",f.onBeforeCompile=g=>{m(g);let v=dt.normal_fragment_maps.replace("mapN.xy *= normalScale;","mapN.xy=(mapN.xy+vec2(.052,.007))*normalScale;");g.fragmentShader=g.fragmentShader.replace("#include <normal_fragment_maps>",v).replace("#include <roughnessmap_fragment>",dt.roughnessmap_fragment.replace("roughnessFactor *= texelRoughness.g;","roughnessFactor *= clamp(.617+(texelRoughness.g-.617)*2.4,.39,.85);")).replace("#include <map_fragment>",dt.map_fragment.replace("diffuseColor *= sampledDiffuseColor;","diffuseColor.rgb *= max(vec3(.22),sampledDiffuseColor.rgb*1.61-vec3(.351,.344,.299));"))}}n[o]=f})),n}function n1(i,e){let t=atob(ys.data),n=new Uint8Array(t.length);for(let p=0;p<t.length;p++)n[p]=t.charCodeAt(p);let r=Dr(n),s=r.buffer,a=r.byteOffset;function o(p,d){a&1&&a++;let y=new p(s,a,d);return a+=y.byteLength,y}let l={},h=[];function u(p,d,y){new _t().fromArray(y).decompose(p.position,p.quaternion,p.scale),d.add(p)}for(let[p,d]of Object.entries(ys.nodes)){let y=new Zt;y.name=p,l[p]=y,u(y,l[d.parent]||i,d.m)}for(let[p,d,y,M,_,O,S,E,k,A]of ys.meshes){let T=new Dt,D=o(Uint16Array,y*3),C=new Float32Array(y*3);for(let L=0;L<D.length;L+=3)C[L]=D[L]/65535*E+_,C[L+1]=D[L+1]/65535*k+O,C[L+2]=D[L+2]/65535*A+S;T.setAttribute("position",new ct(C,3)),T.setAttribute("normal",new ct(o(Int8Array,y*3),3,!0));let F=o(Int16Array,y*2),b=new Float32Array(y*2);for(let L=0;L<b.length;L++)b[L]=F[L]/4096;T.setAttribute("uv",new ct(b,2)),T.setIndex(new ct(o(Uint16Array,M),1));let R=new ht(T,e[d]);R.material.isMeshStandardMaterial&&!R.material.transparent&&(R.castShadow=!0,R.receiveShadow=!0),R.name=p+" \u2022 "+d,l[p].add(R)}for(let p of ys.targets){let d=p.node==="consoleFace"&&p.code==="KeyK"&&p.size[0]>.1,y=p.node==="consoleFace"&&gc.includes(p.code)&&p.size[0]<.03,M=d?[.143,.033,.001]:y?[.0233,.0175,.001]:p.size,_=new ht(new Ci(...M),e.black);_.visible=!1,_.userData.code=d?"KeyO":p.code,u(_,l[p.node],p.m),y&&(_.position.z=.021),h.push(_)}let c=new ht(new Ci(.074,.086,.024),e.black);c.userData.code="Digit5",c.position.y=-.102,c.visible=!1,l.branch.add(c),h.push(c);let f=[],m=[],g=l.stalks1.children.filter(p=>p.visible&&p.isMesh);function v(p){f.length=0,p.intersectObjects(h,!1,f);let d=f[0]?.object;if(d===c&&!l.branch.visible)return null;if(d?.parent===l.stalks1){let y=f.find(M=>M.object.parent===l.consoleFace&&(M.object.userData.code==="KeyO"||gc.includes(M.object.userData.code)));if(y&&(m.length=0,p.intersectObjects(g,!1,m),!m.length||m[0].distance>y.distance))return y.object.userData.code}return d?.userData.code??null}return{nodes:l,pick:v}}async function Wu(i,e){let t={value:new K},n=await t1(e,t),{nodes:r,pick:s}=n1(i,n),{sideGlass:a,branch:o,spd:l,tach:h,temp:u,left:c,right:f,bright:m,controls:g,volume:v,fogKey:p,haz:d,shifter:y,ignition:M,rack:_,wheel:O}=r,{brakeStrip:S,dial:E,rimMat:k,needleMat:A,amber:T,defog:D,hazard:C}=n,F=n.readout.map,b=n.lcdMat.map,R=n.clockMat.map,L=Qv(b),x=(_e,ue)=>Array.from({length:ue},(we,At)=>r[_e+At]),U=x("warn",4),J=x("win",4),ee=x("stalks",2),H=x("rockers",2),q=x("fans",3),te=x("littleKeys",6),G=.172,z=await Hu(_,t,await vc()),$=ou(n,z.materials,o),B=new va(12375807,5782827,.5),Y=new _a(16764036,1),he=new ya(16741428,.007,.57,1.45);Y.position.set(-.38,.56,-.45),he.position.set(.015,-.257,-.589),i.add(B,Y,he),Y.castShadow=!0,Object.assign(Y.shadow.camera,{near:.075,far:28,left:-1.48,right:1.48,top:1.48,bottom:-1.48}),Y.shadow.camera.updateProjectionMatrix(),Y.shadow.mapSize.set(1024,1024),Y.shadow.bias=-75e-6,Y.shadow.normalBias=.00182,Y.shadow.radius=2.1;let Se=new st(16759158),Ge=new st(12771071),ce=new st(12897249),ye=new st(14992548);Y.shadow.autoUpdate=!1;let N,Re=-10,fe=-10,Ee=-10,de=0,Le=0,me=-1,P=0,w=1,W=1,X=0,oe=0,re=0,Pe=0,be=0,Te="",$e="",Ae=null,De=0,He=0,Xe=za(),Fe=za(),qe=za(),Qe=za(0,0,1),ut=new Un,j=new Un,Ie=new bn,le=_e=>_e<=0?0:_e>=1?1:_e*_e*(3-2*_e);function xe(_e,ue,we,At){$(we,At);let gt=we.time,ft=!!(ue.running||ue.starting),mt=ft||we.light;_e=qt(.066,tn(0,_e));let Ye=tn(0,qt(1,we.lamp||0)),Bt=we.lampX??-2.7,Nt=we.lampZ??-4.9,Gt=we.day||Ye>.004,fn=Pi(ue.speed)<.12&&Pi(ue.yawRate)<.012&&Pi(fe-ue.steer)<.001&&Pi(Ye-Ee)<.02&&X<=0&&we.radioTouch<=0;Y.shadow.needsUpdate=Gt&&(!fn||gt-Re>.14||gt<.15||N!==we.day),N=we.day,Y.shadow.needsUpdate&&(Re=gt,fe=ue.steer,Ee=Ye),Y.intensity=Ye*(2.482+.75*(1-le((Nt+4.1)*.4))),Y.color.lerp(we.cold?Ge:Se,Math.min(1,_e*12)),Y.position.lerp(Xe.set(Bt,5.2,Nt),Math.min(1,_e*21.5)),t.value.set(Bt,Nt,qt(1,Ye*2.18)),B.color.lerpColors(ce,ye,(we.light?.174:0)+.24*Ye*(we.cold?0:1)),S.color.setHex(ue.brake>.07?11869198:1508356);let nn=(we.brightness??1)**1.88;if(B.intensity=(.778+Ye*.44+(we.light?.06:0))*nn,B.groundColor.setHex(8218718),Y.intensity*=nn,we.day){let{x:Me,y:Ue,z:ke}=Xi,je=Vn(ue.yaw),Be=Na(ue.yaw);Y.position.set(Be*Me+je*ke,Ue,Be*ke-je*Me).multiplyScalar(5.2),Y.color.setHex(16770758),Y.intensity=2.28*nn,B.color.setHex(15003647),B.groundColor.setHex(12044250),B.intensity=2.85*nn}he.intensity=mt?.0098:96e-5,n.green.color.setHex(2446902).multiplyScalar(.47+.56*Ye),n.green.emissive.setHex(266758).multiplyScalar(.52+.65*Ye);let at=mt?ue.starting?.75:1.14:.46;E.color.setScalar(at),k.color.setHex(16756325).multiplyScalar(at),A.color.setHex(16731929).multiplyScalar(at),A.color.multiplyScalar(1.03+Ye*.13),T.color.setHex(15362343).multiplyScalar(at),l.rotation.z=-(134+qt(1,Math.hypot(ue.speed,ue.lateral)*3.6/260)*272)*pc,h.rotation.z=-(169+qt(1,ue.rpm/7e3)*202)*pc;let V=ue.running?qt(20,(.75+ue.rpm*19e-5+(ue.engineLoad||0)*ue.rpm*.0059)*100/tn(5,Pi(ue.speed)*3.6)):0;if(P+=(V-P)*(1-Math.exp(-_e*4.3)),r.economy.rotation.z=(-137+94*P/20)*pc,de+=tn(0,(ue.distance||0)-tn(0,Le)),Le=ue.distance||0,n.mileage.color.setScalar(at),n.trip.color.setScalar(at),me!==Math.floor(de/100)){me=Math.floor(de/100);let Me=(Ue,ke,je)=>{let Be=n[Ue].map,nt=Be.image.getContext("2d");nt.fillStyle="#050403",nt.fillRect(0,0,456,120),nt.shadowColor="#ff5604",nt.shadowBlur=6,Tn(nt,ke,228,Be.image.height*.52,je,"#ff883a","bold","Menlo, monospace"),Be.needsUpdate=!0};Me("mileage",String(241586+Math.floor(de/1e3)),104),Me("trip",((894+me)/10%1e3).toFixed(1).padStart(5,"0"),73)}u.rotation.z+=(ft?1.55-u.rotation.z:2.49-u.rotation.z)*_e*.077,c.visible=!!((we.turn===-1||we.turn===2)&&we.blink||ue.starting),f.visible=!!((we.turn===1||we.turn===2)&&we.blink||ue.starting),m.visible=we.light===2||!!ue.starting,U[0].visible=!!ue.starting||ue.damage>.53,U[1].visible=!!ue.starting||ue.hand>.1||ue.damage>.28,U[2].visible=!!ue.starting||!!ue.disabled,U[3].visible=!!ue.starting||ue.damage>.73;let ve=ue.gear===-1?"R":ue.gear===0?"N":String(ue.gear),Oe=ue.disabled?"\u0420\u0415\u041C\u041E\u041D\u0422 \u2022 "+(we.repairKey||"M"):ue.damage>.3?"CHECK CONTROL":ue.starting?"CHECK":ft?"\u2212 12.5 \xB0C":"",ot=ve+" "+Oe+" "+we.clock;if(Te!==ot){let Me=F.image.getContext("2d");Me.fillStyle="#080608",Me.fillRect(0,0,640,54),Me.shadowColor="#ff3f18",Me.shadowBlur=6,Tn(Me,ve,47,29,39,"#ff8c3a","bold","Menlo, Courier New, monospace"),Tn(Me,Oe,302,29,31,"#ff7334","bold","Menlo, Courier New, monospace"),Tn(Me,we.clock,550,29,37,"#ff8030","bold","Menlo, Courier New, monospace"),F.needsUpdate=!0,Te=ot}if($e!==we.clock){let Me=R.image.getContext("2d");Me.fillStyle="#0a0808",Me.fillRect(0,0,420,184),Me.shadowColor="#ff570e",Me.shadowBlur=7,Tn(Me,we.clock,210,78,99,"#ff762d","bold","Menlo, Courier New, monospace"),Tn(Me,"H R   \u2022   M I N",210,149,20,"#e87332"),R.needsUpdate=!0,$e=we.clock}Ae!=null&&Ae!==we.volume&&(De=1.14),De=tn(0,De-_e),L(we,De>0&&!we.ym),Ae=we.volume;let lt=we.radioTouch||0,Et=gc.indexOf(we.radioKey);lt>0&&Et>=0&&(w=Et);let pt=le(qt((.38-lt)/.055,(lt-.22)/.05));for(let Me=0;Me<te.length;Me++){let Ue=Me===w?pt:0;te[Me].position.z=.018-.0032*Ue,n["label_littleKeys"+Me].color.setScalar(1+Ue*.86)}v.rotation.z=2.5-we.volume*5,q[1].rotation.z=2.14-we.heat*1.395,q[0].rotation.z=q[2].rotation.z=.87-we.heat*.69,D.color.setHex(we.defrost?16764007:9322002),p.position.z=we.defrost?.005:.008,C.color.setHex(we.turn===2&&we.blink?16730646:9970713),d.position.z=we.turn===2?.006:.009,H[0].rotation.x=we.light?-.24:.24,H[1].rotation.x=we.light===2?-.25:.25,M.rotation.z=ue.starting?-1.05:ue.running?-.58:0,ee[0].rotation.z=Pi(we.turn)===1?-we.turn*.12:0,ee[0].rotation.y=we.light===2?-.052:0,ee[1].rotation.z=.035*we.wiper+(we.wipe||0)*.045,a.position.y=-.187-we.window*.446;for(let Me=0;Me<J.length;Me++)J[Me].rotation.x=(Me%2?we.window:we.window-1)*.17;let Mt=tn(1,Math.ceil(120*_e)),I=_e/Mt;for(let Me=0;Me<Mt;Me++)Pe+=I*((-9.81*Vn(oe)-tn(-14,qt(14,ue.ax))*Na(oe))/.126-2.86*Pe),be+=I*((-9.81*Vn(re)-tn(-14,qt(14,ue.az))*Na(re))/.126-3.33*be),oe=qt(.9,tn(-.9,oe+I*Pe)),re=qt(.79,tn(-.65,re+I*be));o.rotation.set(we.studio?0:re,we.studio?-.345:-.295+Vn(gt*1.43)*.052+oe*.43,we.studio?0:oe,"ZXY"),_.position.y=-.288+(ue.starting?.0016:ue.running?41e-5:0)*Vn(gt*82.4);let Q=-ue.steer*16.3,ne=Q-O.rotation.z;O.rotation.z=Q,He+=(Pi(ne)/tn(.001,_e)-He)*qt(1,_e*9),ue.gear!==W&&(X=.57,W=ue.gear),X=tn(0,X-_e);let se=le(qt(X/.21,(.57-X)/.18)),Z=le(qt((we.radioTouch||0)/.22,(.6-(we.radioTouch||0))/.22)),Ce=ue.gear<0?-.24:(Math.ceil(ue.gear/2)-2)*.206,Ne=ue.gear<0||ue.gear%2?-.17:.17;y.rotation.z+=(-Ce-y.rotation.z)*qt(1,_e*13),y.rotation.x+=(Ne-y.rotation.x)*qt(1,_e*13),_.updateMatrix(),ut.copy(_.quaternion).invert();for(let Me=0;Me<2;Me++){let Ue=z[Me],{hand:ke,sleeve:je,d:Be}=Ue,nt=Be*(Me?.438:.452),bt=Ue.theta+ne,tt=Be===1?-.51:-.62,Ct=Be===1?.65:.53;(bt<tt||bt>Ct)&&!Ue.grip&&(Ue.grip=.27,Ue.offset=Ue.theta),Ue.grip?(Ue.grip=tn(0,Ue.grip-_e),Ue.theta=Ue.offset*(1-le(1-Ue.grip/.27))):Ue.theta=bt*(1-qt(1,_e*(He<.22?2.76:.51)));let it=nt+Ue.theta,Ve=Vn(Fa*Ue.grip/.27);if(ke.position.set(Be*(G+.021*Ve)*Na(it),Be*(G+.021*Ve)*Vn(it),Ve*.022),ke.rotation.set(0,0,it),Me&&(se||Z)){let Ft=le((tn(se,Z)-.13)/.87);if(Z>=se){j.setFromEuler(Ie.set(-.13,-.22,.13));let xt=qe.set(.016,.033,-.079).applyQuaternion(j).applyQuaternion(_.quaternion);Xe.copy(te[w].position),Xe.z+=.0048,Xe.applyQuaternion(g.quaternion).add(g.position).sub(xt)}else Xe.set(0,.151,0).applyQuaternion(y.quaternion).add(y.position),j.setFromEuler(Ie.set(-.44,-.69,.44));Xe.sub(_.position).applyQuaternion(ut),ke.position.lerp(Xe,Ft),ke.position.x+=.067*Vn(Ft*Fa),ke.position.z+=.089*Vn(Ft*Fa),ke.quaternion.slerp(j,Ft)}Ue.update?.(_e,ue,we,{release:Ve,shifting:se,radio:Z,th:it,steerV:He}),qe.set(Be*.001,-.075,.082).applyQuaternion(ke.quaternion).add(ke.position),je.position.copy(qe),Fe.set(Be*.201,-.145,.592).sub(qe),je.scale.z=Fe.length()/.42,je.quaternion.setFromUnitVectors(Qe,Fe.normalize())}}return{update:xe,pick:s}}function qu(i,e=()=>[],t=()=>{}){let n=(z,$,B)=>Math.max($,Math.min(z,B)),r=z=>n(z,0,1),s=(z,$,B,Y)=>z+($-z)*(1-Math.exp(-B*Y)),a={wet:[.96,.012,.0024,.085],packed:[.66,.019,.004,.111],loose:[.51,.044,.009,.147],ice:[.24,.009,.0017,.07],slush:[.435,.057,.012,.171]},o=1510,l=2450,h=9.81,u=.317,c=3.23,f=[0,4.23,2.52,1.66,1.22,1],m=2.76,g=.54,v=[[-.745,1.346],[.745,1.346],[-.748,-1.414],[.748,-1.414]].map(([z,$])=>({side:z,fwd:$})),p=0,d=0,y=0,M=0,_,O,S,E,k,A,T,D,C,F,b=0,R=0,L=0,x={wheels:v,reset:J,repair:ee,ignite:H,shift:q,step:G};function U(){let z=Math.cos(x.yaw),$=Math.sin(x.yaw);for(let B of v)B.x=x.x+B.side*z+B.fwd*$,B.z=x.z+B.side*$-B.fwd*z,B.surface=i(B.x,B.z)||"packed"}function J(z=0,$=0,B=0){Object.assign(x,{x:z,z:$,yaw:B,gear:1,running:!1,rpm:0,starting:0,distance:0,throttle:0,brake:0,clutch:0,hand:0}),ee()}function ee(){Object.assign(x,{lateral:0,speed:0,steer:0,yawRate:0,ax:0,az:0,pitch:0,roll:0,heave:0,slip:0,drift:0,damage:0,dent:[0,0,0,0,0,0],leftLight:1,rightLight:1,pull:0,disabled:!1,shock:0,shiftTime:0,rumble:0,feedback:0}),b=R=L=0,p=d=y=M=_=O=S=E=k=A=T=D=C=F=0;for(let z of v)Object.assign(z,{load:o*h/4,travel:0,velocity:0,bed:0,rut:0,spray:0,spin:0,shear:0,slip:0,skid:0,locked:!1,damage:0});U()}function H(){if(x.running||x.starting>0){x.running=!1,x.starting=0;return}x.disabled||(x.starting=.56)}function q(z){if(!z||E>.18)return;let $=n(x.gear+Math.sign(z),-1,5);$===x.gear||$*x.speed<-2||(x.gear=$,E=.246,M=.76)}function te(){let z=Math.cos(x.yaw),$=Math.sin(x.yaw);for(let B of e(x.x,x.z)){let Y=B.x-x.x,he=B.z-x.z,Se=B.r+.18;if(Y*Y+he*he>(Se+2.36)**2)continue;let Ge=z*Y+$*he,ce=$*Y-z*he,ye=n(Ge,-.7,.7),N=n(ce,-2.24,2.12),Re=ye-Ge,fe=N-ce,Ee=Math.sqrt(Re*Re+fe*fe);if(Ee>=Se)continue;Ee>1e-6?(Re/=Ee,fe/=Ee):(Re=Ge>0?-1:1,fe=0);let de=Se-Ee+1e-4;x.x+=de*(Re*z+fe*$),x.z+=de*(Re*$-fe*z),ye-=Re*.18,N-=fe*.18;let Le=B.vx||0,me=B.vz||0,P=B.kind==="car",w=x.lateral+x.yawRate*N-(Le*z+me*$),W=x.speed-x.yawRate*ye-(Le*$-me*z),X=-(Re*w+fe*W);if(X<=0)continue;let oe=N*Re-ye*fe,re=1/o+(P?1/1450:0),Pe=X*1.13/(re+oe*oe/l),be=n((fe*w-Re*W)/(re+(N*fe+ye*Re)**2/l),-Pe*.43,Pe*.43),Te=Re*Pe-fe*be,$e=fe*Pe+Re*be;x.lateral+=Te/o,x.speed+=$e/o,x.yawRate=n(x.yawRate+(N*Te-ye*$e)/l,-4.7,4.7);let Ae=ye<0?-1:1,De=n(N/1.68,-1,1),He=r(X/(P?20:17));if(P&&B.hit&&B.hit(-(Te*z+$e*$)/1450,-(Te*$-$e*z)/1450,He),X<.62||A>0&&He<x.shock*.8)continue;let Xe=(B.kind==="pole"?1.24:1)*He,Fe=(N>1?0:N<-.95?4:2)+(ye>0?1:0),qe=.12*Xe+1.15*Xe**1.8;x.dent[Fe]=r(x.dent[Fe]+qe),Math.abs(ye)<.44&&(x.dent[Fe^1]=r(x.dent[Fe^1]+qe*(1-Math.abs(ye)/.44))),x.damage=r(x.damage+qe*(N>1?.78:.49));let Qe=v[(N<0?2:0)+(ye>0?1:0)];Qe.damage=r(Qe.damage+qe*(Math.abs(ye)>.48?1:.45)*(Math.abs(N)>.6?1:.55)),Qe.locked=Qe.damage>.88,x.pull=n((v[1].damage-v[0].damage)*.087+(v[3].damage-v[2].damage)*.023,-.085,.085),x.leftLight=1-r((x.dent[0]-.1)*3.25),x.rightLight=1-r((x.dent[1]-.1)*3.25),(x.damage>=.94||x.dent[0]+x.dent[1]>1.5)&&(x.disabled=!0),(x.disabled||Xe>.79)&&(x.running=!1,x.starting=0),A=.17,x.shock=He,C+=He*.15,F-=He*De*.53,t(He,Ae,De,B.kind)}}function G(z,$={}){M-=z,A-=z,E=Math.max(0,E-z),T-=z,x.shiftTime=E,x.shock*=Math.exp(-6.4*z);let B=Math.abs(x.speed),Y=Math.hypot(x.speed,x.lateral),he=r($.gas||0),Se=r($.brake||0),Ge=!!$.manual,ce=$.arcade===!0,ye=$.sport===!1?0:1,N=r(1-Math.abs(x.drift)*4.4-Math.abs(x.yawRate)*.38-x.hand*1.3);if(!Ge){if(x.gear===0&&E===0&&(x.gear=1),x.gear<0){let at=Se;Se=he,he=at}if(Se>.1&&he<.1&&B<.55&&E===0?(k+=z,k>(x.gear<0?.12:.36)&&(x.gear=x.gear<0?1:-1,k=0,E=.21,he=Se,Se=0)):k=0,x.gear>0&&E===0){let at=B*c*f[x.gear]*30/(Math.PI*u);(!(Math.abs(x.drift)>.124||S>.145||$.hand>.3)&&M<=0||at<1260||at>6390)&&(at>2920+2710*he+126*ye&&x.gear<5?q(1):at<1370+1100*he&&x.gear>1&&q(-1))}}_=s(_,he,he>_?7+ye*4.5:13,z),O=s(O,Se,14,z),S=s(S,r($.hand||0),20,z),x.throttle=_,x.brake=O,x.hand=S;let Re=n($.steer||0,-1,1),fe=ce&&!x.disabled?r((x.speed-2.8)/3.7)*(1-.67*x.damage)*(1-r(x.shock*3)):0;if(ce){b=s(b,Re,Re*b<0?10:Re?12:7,z);let at=x.running&&x.gear>0?_*(1-r($.clutch||0)):0;L=Math.max(S,L*Math.exp(-z*(at>.3?.87:1.55)));let V=r((Math.abs(b)-.28)/.72)*at;R=s(R,V,V>R?4.7:5.7,z)}else b=R=L=0;let Ee=Re*x.lateral>0&&x.speed>1,de=Ee?Math.min(.39,Math.abs(x.drift)*.86):0,Le=.081+.509/(1+(B/8.03)**2.13),me=$.wheel?.59:Math.min(.59,Le+de),P=Re*me,w=$.wheel?35:P*x.steer<0?15:Re===0?11:9;if($.keys){let at=Math.sign(Re),V=Re*x.steer<-.005;at!==d&&(p=0),d=at,p+=z;let ve=r(p/(Ee?.28:.375)),Oe=ve*ve*(3-2*ve),ot=ce?.674+.326*Oe:.313+.687*Oe,lt=Re*Math.min(.59,Le*ot+de*(.69+.31*Oe));if(ce&&at&&$.trail!==!1){let Mt=r((Math.abs(x.drift)-.135)/.34)*fe;lt+=Mt*(n(x.drift+Re*.17,-.55,.55)-lt)}if(!at&&$.trail!==!1&&x.speed>1){let Mt=Math.atan2(x.lateral+1.346*x.yawRate,Math.max(3,x.speed)),I=r((Math.abs(Mt)-.016)/.113);lt=n((Mt-.115*Math.tanh(Mt/.117)-x.yawRate*.126)*I,-.56,.56)}let Et=ce?32:V?28:at===0?21:22,pt=(lt-x.steer)*Et*Et-y*2*Et;y=ce?n(y+z*n(pt,-38,38),-3.23,3.23):n(y+z*n(pt,-19,19),-1.97,1.97),x.steer=n(x.steer+z*y,-.59,.59),!at&&Math.abs(x.steer)<8e-5&&(x.steer=0,y=0)}else{y=p=d=0;let at=P;if(ce&&!$.wheel&&$.trail!==!1){let V=r((Math.abs(x.drift)-.135)/.34)*fe;at+=V*(n(x.drift+Re*.17,-.55,.55)-at)}x.steer+=n((at-x.steer)*(1-Math.exp(-w*z)),-z*2.24,z*2.24)}let W=x.steer+x.pull;x.starting>0&&(x.starting=Math.max(0,x.starting-z),x.starting===0&&(x.running=!0,D=1)),D*=Math.exp(-3*z);let X=c*(x.gear===-1?-3.89:f[x.gear]),oe=Math.max(0,(v[2].spin+v[3].spin)*X*15/Math.PI),re=1-r($.clutch||0),Pe=x.running&&X?re*r(1-E/.212)*(1-S)*r((oe-480)/560+_*1.38):0;x.clutch=1-Pe;let be=780+D*1220,Te=!Ge&&E>0&&X!==0,$e=Te?Math.max(be,Math.abs(x.speed*X)*30/(Math.PI*u)):!Ge&&X&&S<.12&&re>.85?780+_*1570:be+_*5640,Ae=x.starting>0?225:x.running?Math.max(be,oe*Pe+(1-Pe)*$e,be+_*940*Pe):0;x.rpm=s(x.rpm,Math.min(6770,Ae),x.running?13:6,z),x.rpm>6480&&(T=.087);let De=(245-6e-6*(x.rpm-4220)**2)*(1+ye*(.31+.074*r(1-B/20)));x.firing=x.running&&!x.disabled&&T<=0,x.engineLoad=x.firing?_*(Te?r(1-E/.184):1):0;let He=x.engineLoad*De*(1-.44*x.damage),Xe=(1-_)*Math.min(31,oe*.009),Fe=1-r((x.rpm-5670)/860)*.45,qe=Ge?1:x.gear===1?.65+.14*ye:x.gear===-1?.52-.06*ye:x.gear===2?.92+.05*ye:1,Qe=Pe*(He*Fe*qe-Xe)*X*.91/u,ut=n((v[3].spin-v[2].spin)*41,-220-Math.abs(Qe)*.14,220+Math.abs(Qe)*.14),j=o*h,Ie=0,le=0,xe=0,_e=0,ue=0,we=0,At=0,gt=0,ft=0;for(let at=0;at<4;at++){let V=v[at],ve=at>=2,Oe=at&1,[ot,lt,Et,pt]=a[V.surface]||a.packed,Mt=V.bed+Et*(Math.sin(V.x*2.14-V.z*1.93)+.56*Math.sin(V.x*6.52+V.z*6.72)+.24*Math.sin(V.z*19.8-V.x*14.6)),I=o*g*((ve?1:-1)*x.az/(m*2)+(Oe?-1:1)*x.ax/2.98),Q=j*(ve?.244:.256)+I,ne=Mt+I/40500;V.velocity+=((ne-V.travel)*830-V.velocity*35)*z,V.travel+=V.velocity*z,V.load=Math.max(220,Q+n(Mt-V.travel+I/40500,-.026,.026)*23800),At+=V.travel*.25,gt+=(Oe?-1:1)*V.travel*.33,ft+=(ve?1:-1)*V.travel*.181;let se=ve?0:W*(1+(Oe?1:-1)*W*.24),Z=Math.cos(se),Ce=Math.sin(se),Ne=x.lateral+x.yawRate*V.fwd,Me=x.speed-x.yawRate*V.side,Ue=Ne*Z-Me*Ce,ke=Ne*Ce+Me*Z,je=ot*V.load*(o*h/(4*V.load))**.14*(1-V.damage*.27),Be=n((ve?O*.89+S*1.7:O*1.22)+(V.locked||x.disabled?1.6:0),0,1.7),nt=ve?Qe*.5+(at===2?ut:-ut):0,bt=V.spin*u-ke,tt={packed:.355,wet:.12,slush:.365,loose:.31,ice:.11}[V.surface]||0,Ct=je*(1+ye*tt*(.32+.68*N));if(ce&&(Ie+=je/j,ve&&x.gear>0&&nt>0&&(Ct*=1+(.236+.157*ye)*N*r((21-B)/10))),ve&&!Ge&&_>.14&&nt*ke>=-.25){let pn=Math.abs(bt),Fr=N*r((pn-.45-.062*B)/(.98+.04*B)),Ki=Ct*(.98-.16*r(pn/5));nt+=(n(nt,-Ki,Ki)-nt)*Fr}let it=Be*(4200+350*ye),Ve=nt+bt*25/z;Ve-=n(Ve+ke*o/(4*z),-it,it);let Ft=r(Math.abs(bt)/(3+Math.abs(ke)*.55)),xt=Math.atan2(Ue,Math.max(3.6,Math.abs(ke))),ie=ve?.385:.224;V.shear=s(V.shear,xt,Math.max(6.7,Math.abs(ke))/ie,z);let ae=V.shear/pt*(ve?1.135:.924),pe=Ct*(1-.16*Ft)*(1-.24*r(Math.abs(ae)/2)),ze=n(Ve,-pe,pe),ge=nt-ze,Je=V.spin*u+ge*z/25;V.spin=n(Je-n(Je,-it*z/25,it*z/25),-70,83)/u,(V.locked||x.disabled)&&(V.spin=0);let Ke=Math.abs(ze/Ct),Ze=ve?Ft*_*(1-S):0,St=Math.sqrt(Math.max(.064,1-(.323+.09*Ze)*Ke*Ke))*(1-.047*Ft)*(1-(ve?S*.695:0)),Xt=r((Math.abs(ae)-1.34)/3.48),dn=1-(ve?.07:.307)*Xt,It=-je*St*Math.tanh(ae*1.54)*dn;ve||(ue-=It*.044/(1+.56*ae*ae));let Hn=(lt*(1-.31*V.rut)*V.load+V.damage*140)*Math.tanh(ke*1.7),zr=It*Z+(ze-Hn)*Ce,$n=(ze-Hn)*Z-It*Ce;le+=zr,xe+=$n,_e+=V.fwd*zr-V.side*$n,V.skid=Ft,V.slip=Math.max(Ft,r((Math.abs(xt)-pt*.75)/.43)),ve&&(we=Math.max(we,V.slip))}if(le-=x.lateral*Y*1.65,xe-=x.speed*Y*.44,fe>0){let at=x.speed/Y,V=x.lateral/Y,ve=le*V+xe*at,Oe=le*at-xe*V,ot=r((Y-3.9)/4.5),lt=r(Math.abs(x.drift)/.49),Et=b*Ie*j*(1.12+.18*ot)*(1-.24*S);Oe+=(Et-Oe)*fe*(.39+.32*lt);let pt=x.running&&x.gear>0?_*re*(1-S)*(1-O)*r(1-E/.21):0,Mt=r((22-Y)/9),I=B*X*30/(Math.PI*u),Q=r((6510-I)/530),ne=De*qe*X*.91/u*Q,se=o*Ie*pt*(1-.65*x.damage)*(.17+Mt*2.36);ve+=fe*lt*n(se-ve,0,Math.max(0,Math.min(ne,j*Ie*.69)))*pt,le=Oe*at+ve*V,xe=ve*at-Oe*V;let Z=.53*R,Ce=L*(.609-.456*R),Ne=b*ot*(.079+Z+Ce)*n(1.165-.257*Ie,.894,1.061),Me=Oe/(Y*o),Ue=(Ne+x.drift)*(Re===0?3.17:b*x.drift>0?3.25:3.85),ke=Me+1.52*Math.tanh(Ue/1.52),je=7.6+Ie*4.1,Be=l*je*(ke-x.yawRate);_e+=fe*.884*(Be-_e)}let mt=le/o,Ye=xe/o;x.ax=s(x.ax,mt,8,z),x.az=s(x.az,Ye,8,z),C+=((At-x.heave)*98-C*13)*z,x.heave+=C*z,F+=((ft-x.pitch)*122-F*14)*z,x.pitch+=F*z,x.roll=s(x.roll,gt,9,z),x.feedback=s(x.feedback,n(ue/154,-1,1),29,z),x.rumble=s(x.rumble,Math.abs(At-x.heave)*75,8,z),x.slip=s(x.slip,we,9,z);let Bt=x.lateral+z*mt,Nt=x.speed+z*Ye;x.yawRate+=z*_e/l;let Gt=z*x.yawRate,fn=Math.cos(Gt),nn=Math.sin(Gt);if(x.lateral=fn*Bt-nn*Nt,x.speed=fn*Nt+nn*Bt,Y<.024&&Math.abs(x.yawRate)<.06&&Math.abs(Qe)<100){x.lateral=x.speed=x.yawRate=0;for(let at of v)at.spin=0}x.yaw+=Gt,x.x+=z*(Math.cos(x.yaw)*x.lateral+Math.sin(x.yaw)*x.speed),x.z+=z*(Math.sin(x.yaw)*x.lateral-Math.cos(x.yaw)*x.speed),x.distance+=Y*z,te(),U(),x.drift=Math.atan2(x.lateral,Math.max(1.5,Math.abs(x.speed)))}return J(),x}import{samples as i1}from"./recordings.js";function Xu(i,e={}){let t=(ie,ae=0,pe=1)=>Math.min(pe,Math.max(ae,ie)),n=Math.sin,r=Math.random,s=[{title:"NEVA",bpm:86,root:38,swing:.055,chords:[[0,3,7,10,14],[-4,0,3,7,10],[-9,-2,2,5,9],[-2,2,5,9,14]],lead:[15,0,0,14,0,10,0,0,0,7,0,10,0,0,0,0,0,0,0,7,10,0,14,0,12,0,0,0,0,0,0,0]},{title:"VIADUCT",bpm:108,root:33,swing:0,chords:[[0,3,7,10,14],[3,7,10,14,17],[-2,2,5,9,14],[-4,0,3,7,14]],lead:[19,0,0,15,0,0,14,0,12,0,7,0,0,0,10,0,9,0,0,12,0,0,14,0,0,7,0,12,0,0,0,0]},{title:"BLUE HOUR",bpm:71,root:40,swing:.09,chords:[[-4,0,3,7,14],[-2,2,5,7,12],[0,3,7,14,19],[-5,2,5,7,10]],lead:[0,0,7,0,0,0,10,0,0,0,14,0,0,0,0,0,15,0,14,0,0,0,0,0,10,0,0,0,7,0,0,0]}],a,o,l,h,u,c,f,m,g,v,p,d,y,M,_,O,S,E,k,A,T,D,C,F,b,R,L,x=[],U="",J=0,ee=0,H=0,q,te,G,z,$,B,Y,he,Se=!1,Ge,ce,ye,N,Re,fe,Ee,de=!0,Le=-1,me,P,w,W,X,oe,re=!1,Pe=!1,be=0,Te=!1,$e=0,Ae=0,De=0,He=!1,Xe=!1,Fe=-1,qe=-1,Qe=!1,ut=!1,j=0,Ie={},le={},xe={},_e=(ie,ae,pe)=>{let ze=t((ie-ae)/(pe-ae));return ze*ze*(3-2*ze)},ue={};for(let[ie,[ae,pe,ze]]of Object.entries(i1)){let ge=atob(ze),Je=new Float32Array(ge.length/2);for(let Ke=0;Ke<Je.length;Ke++)Je[Ke]=(ge.charCodeAt(Ke*2)|ge.charCodeAt(Ke*2+1)<<24>>16)/32768;ue[ie]=[ae,Je],xe[ie]=pe*20}i.playing=!1,i.audioError="",i.radioFx=t(i.radioFx??.67);let we=ie=>ie.name.replace(/\.[^.]+$/,"")||"AUX",At=()=>[...s.map(ie=>ie.title),...x.map(we)];function gt(){let ie=s[J];i.trackIndex=J,i.trackTitle=ie?.title||we(x[J-s.length]),i.track=String(J+1).padStart(2,"0")+"  "+i.trackTitle,i.trackTime=0,i.trackDuration=ie?7680/ie.bpm:0}gt();let ft=()=>a.currentTime;function mt(ie,ae,pe=.038){Number.isFinite(ae)&&ie.goal!==ae&&(ie.setTargetAtTime(ae,ft(),pe),ie.goal=ae)}function Ye(ie,ae=0){let pe=a.createGain();return pe.gain.value=ae,ie&&pe.connect(ie),pe}function Bt(ie,ae=0){let pe=a.createStereoPanner();return pe.pan.value=ae,pe.connect(ie),pe}function Nt(ie,ae,pe,ze=.75){let ge=a.createBiquadFilter();return ge.type=ae,ge.frequency.value=pe,ge.Q.value=ze,ge.connect(ie),ge}function Gt(ie,ae,pe,ze){let ge=a.createDelay(1),Je=Ye(Nt(ie,"lowpass",ze),pe);return ge.delayTime.value=ae,ge.connect(Je),{d:ge,mix:Je}}function fn(ie){return a.createPeriodicWave(new Float32Array(ie.length+1),new Float32Array([0,...ie]))}function nn(ie,ae){let pe=a.createOscillator();return typeof ie=="string"?pe.type=ie:pe.setPeriodicWave(ie),pe.frequency.value=ae,pe}function at(ie){let ae=a.createBuffer(1,Math.round(a.sampleRate*2.77),a.sampleRate),pe=ae.getChannelData(0),ze=0;for(let ge=0;ge<pe.length;ge++)ie&&(ze*=.991,r()<.0017&&(ze+=r()*.84)),pe[ge]=(r()*2-1)*(ie?Math.min(1,ze+.024):1);return ae}function V(ie,ae=1){let pe=a.createBufferSource();return pe.buffer=ie,pe.loop=!0,pe.playbackRate.value=ae,pe}function ve(ie,ae,pe,ze,ge,Je){let Ke=Ye(ie),Ze=ze&&Nt(Ke,ze,ge,Je),wt=ae===_,St=wt?V(ae,pe):nn(ae,pe);return St.connect(Ze||Ke),wt?St.start(0,r()*ae.duration):St.start(),{n:St,g:Ke.gain,p:wt?St.playbackRate:St.frequency,b:Ze?.frequency}}function Oe(ie,ae,pe,ze,ge=.04){mt(ie.g,ae,ge),mt(ie.p,pe,ge),ie.b&&mt(ie.b,ze,ge)}function ot(ie,ae,pe,ze,ge,Je=.002,Ke=null,Ze=null){let wt=Ye(ae);ie.connect(wt);let St=wt.gain;St.setValueAtTime(1e-5,ze),St.linearRampToValueAtTime(Math.max(1e-4,pe),ze+Je),St.exponentialRampToValueAtTime(1e-5,ze+ge),Ze&&Ke&&(ie.frequency.setValueAtTime(Ke,ze),ie.frequency.exponentialRampToValueAtTime(Ze,ze+ge*.52)),ie.buffer?ie.start(ze,r()*ie.buffer.duration):ie.start(ze),ie.stop(ze+ge+.012)}function lt(ie,ae,pe,ze,ge,Je="sine",Ke=h,Ze=.002){ot(nn(Je,ie),Ke,pe,ze,ge,Ze,ie,ae)}function Et(ie,ae,pe,ze,ge,Je=h,Ke=.0015,Ze="bandpass"){let wt=V(_);ot(wt,Nt(Je,Ze,ie,ae),pe,ze,ge,Ke)}function pt(ie,ae,pe=0,ze=0,ge=ie){let Je=le[ie],Ke=Ye(pe?Bt(ae,pe):ae),Ze=a.createBufferSource();Ze.buffer=Je,Ze.loop=!0,Ze.connect(Ke),Ze.playbackRate.value=xe[ie]?780/xe[ie]:1,Ze.start(0,ze),Ie[ge]={n:Ze,g:Ke.gain,p:Ze.playbackRate}}function Mt(ie,ae,pe=h,ze=1,ge=0,Je=0,Ke=0){let Ze=a.createBufferSource(),wt=Ye(ge?Bt(pe,ge):pe,ae);return Ze.buffer=le[ie],Ze.playbackRate.value=ze,Ze.connect(wt),Ze.start(ft()+.002+Je,Ke),wt.gain}function I(){Ge=Ye(l),ce=Ye(Ge,1),Re=a.createDynamicsCompressor(),Re.threshold.value=-17,Re.ratio.value=1,Re.knee.value=9,Re.attack.value=.012,Re.release.value=.195,Re.connect(ce),p=Ye(null,1),ye=Ye(Re,1),N=Ye(Re),p.connect(ye),me=Nt(N,"lowpass",6650,-1);let ie=(Je,Ke,Ze,wt)=>{let St=Nt(Je,"peaking",Ke,Ze);return St.gain.value=wt,St};X=ie(me,1740,.91,2.7);let ae=W=ie(ie(X,550,.84,-1.8),154,.99,3.8),pe=a.createWaveShaper();pe.curve=Float32Array.from({length:4097},(Je,Ke)=>{let Ze=Ke/2048-1;return .51*Math.tanh(Ze*(2.64+.38*Ze))}),w=Nt(ae,"highpass",73,-1),pe.connect(w),P=Nt(pe,"lowpass",9100,-1);let ze=Ye(P,.69);ze.channelCount=1,ze.channelCountMode="explicit",p.connect(ze),p.connect(Ye(P,.31));for(let[Je,Ke,Ze]of[[-.66,.0042,.074],[.48,.0073,.057]]){let wt=Gt(Bt(ae,Je),Ke,Ze,3250);ze.connect(wt.d)}fe=Nt(N,"highpass",930,-2),oe=Ye(fe),Ee=ve(Nt(fe,"lowpass",7780,-2),_,1.1,"bandpass",4220,.93);let ge=nn("sine",.59);ge.connect(Ye(Ee.b,575)),ge.start(),Q()}function Q(){let ie=t(i.radioFx??.67);if(ie===Le)return;let ae=ie*ie,pe=1+2.45*ie,ze=.73*10**(-.37*(1-1/pe)),ge=(Je,Ke)=>{Le<0?Je.value=Ke:mt(Je,Ke,.018)};ge(ye.gain,1-ie),ge(N.gain,ie),ge(Re.ratio,pe),ge(me.frequency,8120-5140*ae),ge(P.frequency,10220-6610*ae),ge(w.frequency,52+116*ae),ge(W.frequency,136+115*ae),ge(W.gain,3.4+2.8*ae),ge(X.gain,1.9+3.1*ae),ge(ce.gain,ze),ge(Ee.g,.004+.025*ae),ge(oe.gain,.36+.64*ae),Le=ie}function ne(){let ie=ft()+.002,ae=Nt(oe,"bandpass",1560,1.35),pe=V(_),ze=Ye(ae);pe.connect(ze),pe.start(ie,r()*_.duration),pe.stop(ie+.257);for(let[ge,Je,Ke]of[[0,1130,0],[16,2690,.24],[53,5810,.16],[78,3290,.07],[96,2030,.225],[165,3980,.025],[245,2540,0]])ae.frequency.linearRampToValueAtTime(Je,ie+ge*.001),ze.gain.linearRampToValueAtTime(Ke,ie+ge*.001);Et(3700,.72,.14,ie+.059,.24,oe,.017),lt(1860,910,.024,ie+.032,.21,"sine",oe,.018)}function se(){a=new(globalThis.AudioContext||globalThis.webkitAudioContext)({latencyHint:"interactive"});for(let[pe,[ze,ge]]of Object.entries(ue))(le[pe]=a.createBuffer(1,ge.length,ze)).copyToChannel(ge,0),delete ue[pe];_=at(!1),o=a.createDynamicsCompressor(),o.threshold.value=-10,o.ratio.value=5,o.knee.value=10,o.attack.value=.003,o.release.value=.18;let ie=a.createWaveShaper();ie.curve=Float32Array.from({length:4097},(pe,ze)=>.963*Math.tanh((ze/2048-1)*1.11)),o.connect(ie),ie.connect(a.destination),l=Ye(Nt(o,"highpass",27,.57),i.paused?0:.94),d=Ye(l,e.motorLevel??1),y=Ye(l,e.roadLevel??.9),M=Ye(l,e.fxLevel??.8),h=Ye(M,1),c=Nt(y,"lowpass",1400,.64),u=Ye(c,.46),f=Nt(d,"lowpass",1720,.61),m=Ye(f,1),A=Nt(d,"lowpass",490,.72),g=Ye(A,.57);for(let[pe,ze,ge,Je]of[[-.67,.0036,.14,3600],[.72,.0087,.118,3020],[.23,.015,.089,1960]]){let Ke=Gt(Bt(M,pe),ze,ge,Je);h.connect(Ke.d)}E=Gt(Bt(d,-.76),.061,.035,1650),k=Gt(Bt(d,.75),.103,.028,1920),m.connect(E.d),g.connect(k.d),m.connect(k.d),g.connect(E.d);for(let pe of["idle","low","pull","cruise","manifold","head","intake"])pt(pe,m);for(let pe of["idleTail","exhaust","runoff","throat"])pt(pe,g);pt("wind",u,-.31),pt("wet",u,.15),pt("snow",u,-.23),pt("scrub",u,.14),pt("granules",u,-.095),pt("road",y);let ae=Nt(Nt(y,"lowpass",4540,.57),"highpass",372,.59);pt("snow",ae,-.69,1.47,"sprayL"),pt("snow",ae,.63,.37,"sprayR"),pt("granules",ae,-.47,.88,"crushL"),pt("granules",ae,.54,2.39,"crushR"),pt("up",h,-.59),pt("down",h,-.61),C=Bt(u,0),v=Ye(C,1),O=ve(Bt(h,.22),_,.88,"bandpass",460,.8),S=ve(h,_,1,"lowpass",200,.58),D=ve(Bt(u,-.68),_,1,"lowpass",236,.67),I(),te=fn([1,.36,.26,.11,.085,.054,.039,.025]),G=fn([1,.26,.02,.18,.015,.11,.03,.02,.01]),z=fn([1,.34,.13,.04]),$=fn([1,.24,.14,.07,.034,.028,.016]),J>=s.length&&bt()}function Z(){if(!a){if(!(globalThis.AudioContext||globalThis.webkitAudioContext))return;se()}(a.state==="suspended"||a.state==="interrupted")&&a.resume().catch(()=>{})}function Ce(ie,ae=1){if(!a)return;let pe=ft()+.002,ze=.958+r()*.08;if(ie==="impact"){if(ae=t(ae,.04),pe-Fe<.118)return;Fe=pe,Mt("impact",.26+1.38*ae,h,.87+.16*r(),0,0,.032),ae>.28&&Mt("glass",Math.min(.96,1.25*(ae-.27)),h,.84+r()*.22,0,.022),lt(101,33,.04+.38*ae,pe,.24+.15*ae),Et(142,.83,.15+ae*.76,pe,.16+.31*ae)}else ie==="washer"?Et(2950,.7,.25*ae,pe+.082,.91,h,.094):ie==="horn"?Mt("horn",.83*ae,m,.955,.012):ie==="door"?Mt("latch",.52*ae,h,ze,-.51):ie==="relay"?Mt(Te?"signalOn":"signalOff",.396*ae,h,ze,-.19):ie==="hand"?Mt("leverB",.41*ae,h,.78,.31):Mt("switch",.31*ae,h,ze,.17)}function Ne(){q&&mt(q.gain,0,.009),q=Ye(p,1.57),Y=Ye(q,.86);let ie=Gt(Bt(q,.41),he*.75,.21,3600);Y.connect(ie.d),B=Gt(Bt(q,-.53),he,.13,2400),Y.connect(B.d)}function Me(ie,ae,pe,ze,ge,Je=Y,Ke=.012,Ze=0){let wt=440*2**((ae-69)/12),St=nn(ie,wt);St.detune.value=Ze;let Xt=Ye(Je),dn=Xt.gain;St.connect(Xt),dn.setValueAtTime(1e-5,pe),dn.linearRampToValueAtTime(ge,pe+Ke),dn.exponentialRampToValueAtTime(ge*.38,pe+ze*.6+Ke),dn.exponentialRampToValueAtTime(1e-5,pe+ze+Ke),St.start(pe),St.stop(pe+ze+Ke+.01)}function Ue(ie,ae){let pe=s[J],ze=ie>>4,ge=ie%16,Je=pe.chords[ze%4],Ke=pe.root,Ze=J===1,wt=J===2,St=ze>>2,Xt=St!==4&&(!wt||St>0);if(ge%2&&(ae+=he*pe.swing),!ge)for(let It=1;It<5;It++){let Hn=Ke+Je[It]+12;Me(te,Hn,ae+It*.01,he*5.15,.046,Y,Ze?.14:.31),Me("sine",Hn,ae+It*.012,he*5.4,.018,Y,.22,-7)}if(!ge||Ze&&ge%4===2||!Ze&&ge===10||!wt&&ge===14&&ze%2){let It=ge===14,Hn=Ze&&ge%4===2;Me(z,Ke+Je[0]+(Hn?12:It?7:0),ae+.005,he*(Ze?.48:It?.5:ge?1.6:2.67),Hn?.079:.154,q,.016)}if(Ze&&ge%2===0||!Ze&&ge%4===2&&(!wt||St>1)){let It=[2,4,3,1,2,4,3,2][ge>>1];Me(Ze?$:G,Ke+Je[It]+24,ae,he*(Ze?.84:1.75),.048,Y,.011)}let dn=pe.lead[ie%32];if(dn&&St!==3&&St!==7){let It=Ke+dn+24+(ze%8===7?-5:0);Me(G,It,ae,he*(wt?3:1.7),.084,Y,.012),Me("sine",It+12,ae,he*.59,.018,Y,.007,3)}Xt&&((Ze&&ge%4===0||!Ze&&(ge===0||ge===10||ze%2===1&&ge===7))&&(lt(127,42,.28,ae,.35,"sine",q,.004),Et(1500,.85,.09,ae,.033,q)),(ge===4||ge===12)&&(lt(205,112,.076,ae,.13,"sine",q),Et(2100,.79,wt?.095:.16,ae+.01,.205,q),Et(1260,1.5,.082,ae+.021,.13,Y)),ge%2===0&&Et(7400,.88,ge%4?.059:.032,ae,ge%4?.13:.061,q,.002,"highpass"))}function ke(ie,ae){if(ie.goal===ae)return;let pe=ft();if(ie.cancelAndHoldAtTime)ie.cancelAndHoldAtTime(pe);else{let ze=ie.value;ie.cancelScheduledValues(pe),ie.setValueAtTime(ze,pe)}ie.linearRampToValueAtTime(ae,pe+(ae?.024:.012)),ie.goal=ae}function je(){if(!b)return;let ie=b,ae=R,pe=L,ze=U;ie.onerror=ie.onended=ie.onloadedmetadata=ie.onplaying=null,b=R=L=null,U="",ke(pe.gain,0),setTimeout(()=>{ie.pause(),ae.disconnect(),pe.disconnect(),ie.removeAttribute("src"),ie.load(),URL.revokeObjectURL(ze)},42)}function Be(){i.audioError="\u0424\u0430\u0439\u043B \u043D\u0435 \u0432\u043E\u0441\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0438\u0442\u0441\u044F. \u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 MP3, AAC \u0438\u043B\u0438 WAV.",i.playing=!1,Se=!1,ke(Ge.gain,0)}function nt(){let ie=U;b.play().catch(ae=>{ie===U&&ae.name!=="AbortError"&&i.playing&&!i.paused&&!i.ym&&Be()})}function bt(){b=new Audio,L=Ye(p),R=a.createMediaElementSource(b),R.connect(L),b.onended=()=>{i.playing&&!i.paused&&!i.ym&&Ct(1)},b.onerror=Be,b.onloadedmetadata=()=>{Number.isFinite(b.duration)&&(i.trackDuration=b.duration)},b.onplaying=()=>{b&&Ft()},U=URL.createObjectURL(x[J-s.length]),b.src=U}function tt(ie){!Number.isInteger(ie)||ie<0||ie>=s.length+x.length||(Z(),je(),q&&ke(q.gain,0),q=null,J=ie,ee=0,Se=!1,de=!0,i.playing=!0,i.audioError="",gt(),a&&(ie>=s.length&&bt(),Ft()))}function Ct(ie=1){let ae=s.length+x.length;tt(((J+ie)%ae+ae)%ae)}function it(){if(Z(),i.playing=!i.playing,i.audioError="",!!a){if(b?.error&&i.playing){tt(J);return}Ft()}}function Ve(ie){ie?.length&&(x=Array.from(ie),tt(s.length))}function Ft(){Q();let ie=!!i.playing&&!i.paused&&!i.ym,ae=ft(),pe=J>=s.length;if(Se!==ie)if(Se=ie,pe)ie?(ke(L.gain,1),nt()):b.pause();else if(ie){he=60/s[J].bpm;let Ke=de&&i.volume!==0?.138*Le*Le:0;Ne(),H=ae+.012+Ke-i.trackTime,ee=Math.ceil(i.trackTime*4/he)}else i.trackTime=t(ae-H,0,i.trackDuration),q&&ke(q.gain,0),q=null;let ze=ie&&(!pe||!b.paused&&b.readyState>=3),ge=ze?t(i.volume??.52):0;if(ke(Ge.gain,ge),ze&&de&&(de=!1,ge&&Le&&ne()),pe){Number.isFinite(b.currentTime)&&(i.trackTime=b.currentTime);return}if(!ie)return;if(i.trackTime=t(ae-H,0,i.trackDuration),i.trackTime>=i.trackDuration){Ct(1);return}let Je=he/4;for(H+ee*Je<ae-.1&&(ee=Math.ceil((ae-H)/Je));ee<512&&H+ee*Je<ae+.13;)Ue(ee,Math.max(H+ee*Je,ae+.002)),ee++}function xt(ie,ae){if(!a||(mt(l.gain,i.paused?0:.94,.016),Ft(),mt(d.gain,e.motorLevel??1),mt(M.gain,e.fxLevel??.82),mt(y.gain,e.roadLevel??.91),i.paused))return;let pe=ft(),ze=i.time??pe,ge=Math.sqrt(t(i.window||0)),Je=i.city===!1?0:1,Ke=!!ae.running,Ze=ae.starting>0,wt=t(i.gas||0),St=t(ae.damage||0),Xt=t(ae.rpm||0,650,6900),dn=Math.hypot(ae.speed||0,ae.lateral||0),It=t(dn/31),Hn=t(dn/4),zr=Je*_e(11-Math.abs(ae.x||0),0,4)*_e(14-Math.abs((ae.z||0)+5),0,8),$n=i.exterior?1:0;mt(h.gain,$n?.45:1,.16),mt(c.frequency,$n?9650:1470+ge*10500,.12),mt(u.gain,$n?.985:.492+.61*ge,.12),mt(f.frequency,$n?3550+wt*1500:1370+ge*3500+wt*930,.08),mt(A.frequency,$n?4320+wt*2260:682+ge*4020+wt*1290,.09),mt(g.gain,$n?1.27:.61+.49*ge,.12),mt(E.mix.gain,.008+Je*(.042+.058*ge)+zr*.192,.15),mt(k.mix.gain,.005+Je*(.033+.018*ge)+zr*.136,.18),Ze&&!Pe&&(Mt("key",.295,h,1.08,-.1,0,.16),F=Mt("start",.635,m,1.07),Mt("turnover",.465,g,1.22,0,0,.095)),!Ke&&re&&(Mt("stop",.449,m,1.03),F&&mt(F,0,.055)),Pe&&!Ze&&!Ke&&F&&mt(F,0,.04),Pe=Ze,re=Ke;let pn=(ae.engineLoad??wt)*(1-.59*t(ae.clutch||0)),Fr=_e(Xt,1150,4950),Ki=Ke?(.82+.035*n(5.7*pe)+.011*n(71*pe))*(1-St*.23):0,Oa=1-_e(Xt,816,1188),ka=1-_e(Xt,1170,1610),Or=1-_e(Xt,1500,2760),Ba=1-_e(Xt,2720,4210),ju=Xt*(1+.0027*n(pe*7.2)+.0012*n(pe*28.7)+St*.008*n(70*pe)),Jn=(mn,gi,Ss=1)=>{let Ts=Ie[mn];mt(Ts.g,gi*Ki,.039),mt(Ts.p,ju*Ss/xe[mn],.031)};Jn("idle",.48*Oa),Jn("idleTail",.55*Oa,2),Jn("low",(.51+.21*pn)*(1-Oa)*ka),Jn("pull",.69*pn*(1-ka)*Or),Jn("cruise",.47*(1-.89*pn)*(1-ka)*Or),Jn("manifold",(.158+.39*pn)*(1-Or)*Ba),Jn("head",(.315+.22*pn)*(1-Ba),.5),Jn("exhaust",(.367+.73*pn)*(1-Or)*(.66+.34*Ba)),Jn("runoff",(.41+.16*Fr)*(1-pn)*(1-Or),.5),Oe(Ie.throat,Ki*(.032+.276*Fr+.08*pn)*(.18+pn),.566+.0037*Math.sqrt(Xt)+Xt*1e-4,0,.062),Oe(Ie.intake,Ki*pn*(.13+.26*Fr),.67+Xt*131e-6,0,.052),j>.54&&pn<.39&&Xt>2600&&Ke&&ae.shiftTime<.05&&Et(400,.63,.138,pe,.27,m,.019),j=pn,ae.gear!==be&&Ke&&dn>1.3&&Mt(ae.gear%2?"leverA":"leverB",.289,h,.94+.12*r(),.32),be=ae.gear,ae.hand>.46&&!Xe&&Ce("hand"),Xe=ae.hand>.46;let Zi=0,_s=0,Ms=0,Va=0,xc=0;for(let mn of ae.wheels||[])switch(xc+=.25*(mn.rut||0),mn.surface){case"ice":Va+=.25;break;case"wet":Zi+=.25;break;case"loose":_s+=.25;break;case"slush":Ms+=.25;break}let mi=t(Math.max(ae.slip||0,Math.abs(ae.drift||0)*2.5)),yc=Math.max(0,1-Zi-Va),Ha=t(dn/7+.24*mi);for(let mn=0;mn<2;mn++){let gi=ae.wheels?.[2+mn],Ss=mn?"R":"L",Ts=gi&&gi.surface!=="wet"&&gi.surface!=="ice"?1:0,Ya=t((gi?.slip??mi)*.77+Math.abs(ae.drift||0)*1.47),ef=t(gi?.spray??.65),Mc=t((gi?.load??3720)/3750,.52,1.42),bc=Ha*Ts*(.22+.78*ef)*Mc*(.22+.78*Ya),wc=(mn?1.047:.957)+.082*Mc,Sc=mn?1:1+.37*ge;Oe(Ie["spray"+Ss],.37*bc*Sc,(.77+.4*It+.16*Ya)*wc,0,.075),Oe(Ie["crush"+Ss],.216*bc*Sc*(1-.35*It),(.8+.43*It+.075*Ya)*wc,0,.054)}let Ga=Ha*yc*(1-.18*xc);Oe(Ie.road,Hn*(.056+.126*It+.122*Zi)*(1-.8*Va),.73+.41*It,0,.102),Oe(Ie.snow,Ga*(.196+.16*It+.23*Ms+.21*_s+.29*mi),.56+.65*It+.16*mi,0,.077),Oe(Ie.wet,Ha*(.495*Zi+.28*Ms+.058*yc),.73+.51*It,0,.068),Oe(Ie.scrub,Ga*(.048+.465*mi+.21*_s+.13*Ms),.82+.42*mi+.27*It,0,.056),Oe(Ie.granules,Ga*(.24+.18*_s+.13*mi)*(.96-.51*It),.75+.46*It+.19*mi,0,.05),Zi>0&&!He&&dn>4&&Et(205,.79,.358,pe,.45,y,.034),He=Zi>0,Oe(Ie.wind,.084+ge*.112+.139*It*It,.96+.21*It,0,.22),Oe(D,(.07+.54*It*It)*(.12+ge),1,128+143*It+30*n(.77*ze),.12);let Qu=t(i.traffic||0);Qe||(Qe=!0,Je&&ze<6&&Mt("passing",.123,v,1.05,0,0,2.2)),Qu>.4&&pe-qe>6&&(Mt("passing",.39,v,1.24,0,0,2.96),qe=pe),mt(C.pan,t(i.passSide??.85*Math.tanh(ze-2.9),-1,1),.12);let bs=t(((i.heat||0)+(i.defrost?1.75:0))/4.3);Oe(O,.227*bs,1,454+bs*625,.22),Oe(S,bs*.29,1,136+160*bs,.23);let Wa=i.window-$e,Xa=Math.abs(Wa)>1e-6;Xa&&!ut&&Mt("latch",.2,h,1.15,-.62),!Xa&&ut&&(i.window===0||i.window>=1)&&Mt("latch",.31,h,.98,-.63),ut=Xa,Oe(Ie.down,Wa>1e-6?.258:0,1.07,0,.032),Oe(Ie.up,Wa<-1e-6?.27:0,1.12,0,.032),$e=i.window;let ws=Math.sign((i.wipe||0)-Ae);if(ws!==De){let mn=i.wiper===3?1.5:1;ws>0?Mt("sweepOut",.286,h,mn*1.066,-.13):ws<0&&Mt("sweepIn",.24,h,mn*.92,.17),De=ws}Ae=i.wipe||0;let _c=!!(i.turn&&i.blink);Te!==_c&&(Te=_c,Ce("relay"))}return{unlock:Z,update:xt,fx:Ce,load:Ve,next:Ct,toggle:it,tracks:At,select:tt}}function Yu(i,e){let n=Math.hypot(.37,.39),r=1104,s=Math.random,{sin:a,cos:o,PI:l}=Math,h=new Zt;h.position.set(-.4,-.16,-.89),h.rotation.x=Math.atan2(.39,.37),i.add(h);function u(ce,ye){let N=document.createElement("canvas");return N.width=ce,N.height=ye,N.getContext("2d")}let c=u(1.5*r,Math.round(n*r)),f=new cn(c.canvas);c.translate(0,c.canvas.height),c.scale(r,-r),f.generateMipmaps=!1,f.minFilter=Kt;let m=48,g=u(m*24,m*2);for(let ce=0;ce<24;ce++){g.save(),g.translate(m*(ce+.5),m*.5);let ye=3+Math.floor(s()*5);g.save(),g.rotate(s()*2*l);for(let Re=0;Re<ye;Re++){let fe=11+s()*11,Ee=(de,Le,me,P,w,W)=>{g.lineCap="round",g.strokeStyle="rgba(255,66,5,"+W+")",g.lineWidth=w,g.beginPath(),g.moveTo(de,Le),g.lineTo(me,P),g.stroke()};Ee(0,0,0,fe,.75+s()*1.93,.37+s()*.57);for(let de=1;de<7;de++){let Le=fe*de/7;for(let me of[-1,1]){let P=(1-de/8)*(.47+.48*s())*fe*.55;Ee(0,Le,me*P,Le+P*.8,.54+s()*1.6,.31+s()*.59),de<4&&Ee(me*P*.61,Le+P*.48,me*P*.65,Le+P*.91,.71,.51)}}g.rotate(2*l/ye)}g.restore();for(let Re=0;Re<39;Re++){let fe=s()*l*2,Ee=s()**1.65*18;g.fillStyle="rgba(255,"+Math.floor(s()*65)+",9,"+(.16+.53*s())+")",g.beginPath(),g.ellipse(Ee*o(fe),Ee*a(fe),.42+s()*2.84,.56+s()*3.21,fe,0,2*l),g.fill()}g.translate(0,m),g.rotate(s()*.93-.5),g.scale(.71+s()*.288,1);let N=g.createRadialGradient(0,1,0,0,0,m*.46);N.addColorStop(0,"#01ff03ff"),N.addColorStop(.35,"#02ec0dfd"),N.addColorStop(.65,"#009b28fb"),N.addColorStop(.78,"#00557aea"),N.addColorStop(.845,"#001adad0"),N.addColorStop(1,"#00003d00"),g.fillStyle=N,g.fillRect(-23,-23,46,46),g.restore()}function v(ce,ye,N,Re,fe=!1){c.globalAlpha=Re,c.drawImage(g.canvas,m*Math.floor(s()*24),fe?m:0,m,m,ce-N,ye-N,N*2,N*2)}function p(ce,ye=0){for(let N=0;N<ce;N++){let Re=s()*1.5,fe=s()*n,Ee=s(),de=s()<.52+.41*ye;v(Re,fe,65e-5+Ee**3*(de?.00319:.0046),.18+s()*.75,de)}}function d(ce){for(let ye=0;ye<ce;ye++){let N=s(),Re=s(),fe=s()**2.21,Ee=89e-5+s()**1.81*.0079,de=1.5*Re,Le=.023+.0075*a(11*de+2)+.0115*a(16*de-.2)+.0063*a(47*de)+.005*a(91*de)+.0065*s(),me=n-(.014+Le+.108*Math.abs(Re-.5)**2.6)*fe;N<.44&&(me=(.019+.667*Le)*fe),N>.78&&(me=Re*n,de=.042*Re+(.045+.017*a(18*Re))*fe,N>.89&&(de=1.5-de)),v(de,me,Ee,.23+s()*.734,s()<.267)}}function y(ce){c.lineCap="round",c.strokeStyle="rgb(255,52,2)";for(let ye=0;ye<ce;ye++){let N=s()*1.5,Re=s()<.55?0:n,fe=Re===0?1:-1,Ee=(s()-.5)*1.81,de=.013+s()**2*(fe===1?.02:.041);c.save(),c.translate(N,Re),c.rotate(Ee);for(let Le=0;Le<21;Le++){let me=Le/21;c.globalAlpha=(.075+.36*s())*(1.13-me);let P=de*(.026+s()*.32)*(1-me);c.lineWidth=37e-5+s()*76e-5,c.beginPath(),c.moveTo(0,fe*de*me),c.lineTo((Le%2?1:-1)*P,fe*(de*me+P*.86)),c.stroke()}c.restore()}}let M={dayMode:{value:0},behind:e.plate,bloom:e.bloom,px:e.px,canBend:{value:1},lantern:{value:new et(.38,1.12)},glassPixel:{value:new et(1/c.canvas.width,1/c.canvas.height)},film:{value:f},smear:{value:0},lamp:{value:0},beam:{value:0},cold:{value:0},traffic:{value:0},mist:{value:0}},_=new Rt({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:M,vertexShader:`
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
    `}),O=Zn("Glass"),S=O.attributes.position,E=new Float32Array(S.count*2);for(let ce=0;ce<S.count;ce++)E[2*ce]=.5+S.getX(ce)/1.5,E[2*ce+1]=.5+S.getY(ce)/n;O.setAttribute("uv",new ct(E,2));let k=new ht(O,_);k.position.set(1.5/2,n/2,0),h.add(k);let A=new cn(g.canvas);A.minFilter=Kt,A.generateMipmaps=!1;let T=2180,D=new Cr,C=new Kn(new Float32Array(T*4),4).setUsage(Sn),F=new Kn(new Float32Array(T*4),4).setUsage(Sn);D.setAttribute("position",new Ot([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),D.setIndex([0,1,2,0,2,3]),D.instanceCount=0,D.setAttribute("water",C),D.setAttribute("freeze",F);let b=new ht(D,new Rt({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{...M,flakes:{value:A}},vertexShader:`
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
    `}));b.name="Snow \u2022 melting on windscreen",b.frustumCulled=!1,b.renderOrder=1,h.add(b);let R=new wn({vertexColors:!0,toneMapped:!1});function L(ce,ye,N,Re,fe){let Le=Zn(ce<.5?"Blade0":"Blade1"),me=new ht(Le,R);me.position.set(ce,-.018,0),me.rotation.z=Re,h.add(me);let P=[];for(let w=0;w<15;w++){let W=ye+s()*(N-ye);P.push([W,88e-5+.0016*s(),.127+.18*s()]),P.push([W+.0025+s()*.001,84e-5,.09+.107*s()]),w%3===0&&P.push([W-.003,.004+s()*.006,.06])}return{x:ce,y:-.018,lo:ye,hi:N,extra:.027,start:Re,end:fe,model:me,marks:P}}let x=[L(.136,.061,.551,.054,1.644),L(.716,.072,.546,.051,1.967)];function U(ce,ye,N){let Re=ce.start+(ce.end-ce.start)*ye,fe=ce.start+(ce.end-ce.start)*N,Ee=fe>Re?1:-1,{x:de,y:Le,lo:me,hi:P,extra:w}=ce,W=Math.atan2(w,me),X=Math.atan2(w,P),oe=Math.hypot(P,w),re=Math.hypot(me,w);c.save(),c.translate(de,Le),c.globalCompositeOperation="destination-out",c.globalAlpha=.976,c.beginPath(),c.arc(0,0,oe,Re+X-.009*Ee,fe+X+.009*Ee,Ee<0),c.arc(0,0,re,fe+W+.009*Ee,Re+W-.009*Ee,Ee>0),c.closePath(),c.fill(),c.globalCompositeOperation="source-over",c.strokeStyle="#00b5ff";for(let[Pe,be,Te]of ce.marks){let $e=Math.atan2(w,Pe);c.globalAlpha=Te*(.68+.32*s()),c.lineWidth=be,c.beginPath(),c.arc(0,0,Math.hypot(Pe,w),Re+$e-.009*Ee,fe+$e+.009*Ee,Ee<0),c.stroke()}for(let Pe=0;Pe<Math.ceil(Math.abs(Re-fe)*121);Pe++){let be=Re+X+s()*(fe-Re),Te=oe+s()*.007;v(Te*o(be),Te*a(be),.001+s()*.004,s()*.55)}if(N>.976&&Ee>0||N<.025&&Ee<0){c.rotate(fe);for(let Pe=0;Pe<92;Pe++)v(me+s()*(P-me),w+Ee*s()*.009,.001+s()*.004,.1+s()*.46)}c.restore()}let J=0,ee=0,H=0,q=0,te=0,G=.085,z=0,$=-1,B=[],Y=new Int16Array(8100);function he(ce,ye,N,Re=!1,fe=!1){if(B.length>=T)return;let Ee=s(),de=!fe&&s()<.415-.217*N,Le=fe?.0016+.007*s():.00181+.00593*Ee*Ee,me=de?.48+4.25*s():0,P=fe?.27+s()*1.7:2.22+s()*4.83,w=Re?s()*(me+P):0,W=fe||s()<(Le-.0015)*58;B.push({x:ce,y:ye,ox:ce,oy:ye,r:Le,snowLife:me,life:me+P,age:w,slip:W,wash:fe,seed:s(),phase:s()*l*2,alpha:.64+.33*s(),drag:.19+s()*.84,dx:0,dy:0})}function Se(ce,ye,N){let Re=ce.start+(ce.end-ce.start)*Math.min(ye,N),fe=ce.start+(ce.end-ce.start)*Math.max(ye,N),Ee=o(Re),de=a(Re),Le=o(fe),me=a(fe);for(let P=0;P<B.length;P++){let w=B[P],W=w.x-ce.x,X=w.y-ce.y,oe=W*W+X*X,re=w.r+.003;oe<(ce.lo-re)**2||oe>(ce.hi+re)**2||X*Ee-W*de>ce.extra-re&&X*Le-W*me<ce.extra+re&&(w.life=0)}}function Ge(ce,ye,N,Re,fe,Ee,de,Le){let me=Re/1.65;for(z+=ce*(77+101*N)*(1+ye*.36)*me;z>=1;z--)he(s()*1.5,s()*n,ye);if(Ee>1.08||Ee>q)for(let W of[.32,.94])for(let X=0;X<Math.ceil(242*ce);X++){let oe=Math.sqrt(s());he(W+oe*(s()-.5)*.51,.06+oe*(.11+.244*s()),0,!1,!0)}if(H!==Le)for(let W of x)Se(W,H,Le);let P=0,w=Math.min(1,Math.max(-1,-(fe.ax||0)*.05));Y.fill(-1);for(let W=0;W<B.length;W++){let X=B[W];X.age+=ce*(1+.31*N+ye*(X.age<X.snowLife?3.7:1.04));let oe=X.life-X.age;if(oe<=0||X.y<0||X.y>n||X.x<0||X.x>1.5)continue;let re=X.snowLife>0?Math.min(1,Math.max(0,1.31-1.31*X.age/X.snowLife)):0,Pe=X.r*(1+re*.978)+re*.0019,be=X.alpha*Math.min(1,oe*1.48)*Math.min(1,.53+X.age*8.5);if(re<.23&&X.slip){let Ae=.53+.47*a(X.age*4.53+X.phase),De=((.017+6.84*X.r)*X.drag*(.1+Ae*1.36)+ye*.016)*(X.wash?2.36:1);X.dy+=(-De+.024*N-X.dy)*Math.min(1,ce*11);let He=(.48*w+.26*a(X.phase+X.age*8.4))*De;X.dx+=(He-X.dx)*Math.min(1,ce*7),X.y+=X.dy*ce,X.x+=X.dx*ce,de&&(c.strokeStyle="#00db8a",c.globalAlpha=.22,c.lineCap="round",c.lineWidth=X.r*.515,c.beginPath(),c.moveTo(X.ox,X.oy),c.lineTo(X.x,X.y),c.stroke(),s()<.24&&v(X.ox,X.oy,X.r*.455,.55,!0),X.ox=X.x,X.oy=X.y)}let Te=Math.floor(X.y*100)*150+Math.floor(X.x*100);if(re<.25&&Te>=0&&Te<Y.length){let Ae=Y[Te],De=Ae<0?null:B[Ae];if(De&&(De.x-X.x)**2+(De.y-X.y)**2<.42*(De.r+X.r)**2){De.r=Math.min(.0084,Math.hypot(X.r,De.r)),De.slip=De.r>.0055;continue}Y[Te]=P}B[P]=X;let $e=Math.min(.61,Math.abs(X.dy)*7);C.setXYZW(P,X.x,X.y,Pe,$e),F.setXYZW(P,re,X.seed,be,-X.dx*5),P++}B.length=P,D.instanceCount=P,C.needsUpdate=F.needsUpdate=!0}return function(ye,N,Re,fe=1.65){let Ee=Number.isFinite(fe)?Math.max(0,Math.min(2.5,fe)):1.65,de=Ee/1.65,Le=N.wipe||0,me=N.light||0,P=N.lamp||0,w=N.wash||0,W=N.defrost?1:(N.heat||0)*.066;if(M.dayMode.value=N.day?1:0,M.canBend.value=+(N.quality>0),M.lantern.value.set(.294+.063*(N.lampX||0),.924+.052*(N.lampZ||0)),M.lamp.value=P,M.cold.value=N.cold?1:0,M.traffic.value=N.traffic||0,M.beam.value=me===2?1:me*.66,R.color.setScalar(.39+.91*P+.18*me),G+=(.12-.108*W-G)*(1-Math.exp(-ye*(.058+.63*W))),M.mist.value=G*Math.min(1,de),Le!==H)for(let be of x)be.model.rotation.z=be.start+(be.end-be.start)*Le;if(te=w>0?3.8:Math.max(0,te-ye),!Ee&&!te){k.visible&&(k.visible=b.visible=!1,B.length=D.instanceCount=0,c.clearRect(-.01,-.01,1.5+.02,n+.02),M.smear.value=z=ee=J=0),$=0,H=Le,q=w;return}k.visible=b.visible=!0;let X=Ee!==$;if(X){let be=(Ee-Math.max(0,$))/1.65;if(be<0){c.globalCompositeOperation="destination-out",c.globalAlpha=Math.min(1,1-Ee/$),c.fillRect(0,0,1.5,n),c.globalCompositeOperation="source-over";for(let Te of B)!Te.wash&&s()*$>Ee&&(Te.life=0)}else if(be>0){p(1920*be,W),d(11440*be),y(216*be);for(let Te=0;Te<Math.ceil(482*be);Te++)he(s()*1.5,s()*n,W,!0)}$=Ee}if(ye<=0&&!X)return;ee+=ye,J+=ye;let oe=Le!==H,re=Math.min(1,Math.abs(Re.speed||0)/24);M.smear.value=oe?Math.min(1,de+w):M.smear.value*Math.exp(-ye*(.87+.96*W));let Pe=ee>=.097;if(Pe&&(J>.8-.46*W&&(c.globalCompositeOperation="destination-out",c.globalAlpha=1-Math.exp(-J*(.049+.081*re+W*.24)),c.fillRect(0,0,1.5,n),c.globalCompositeOperation="source-over",J=0),p(Math.floor((82+193*re)*de*ee),W),d(Math.floor((204+171*re)*de*ee)),s()<.49*de&&!W&&y(1),ee=0),Ge(ye,W,re,Ee,Re,w,Pe,Le),!X&&!Pe&&!oe&&w===0){q=w;return}if(w>0&&(w>q||w>1.08))for(let be of[.32,.94])for(let Te=0;Te<Math.ceil(720*ye);Te++){let $e=Math.sqrt(s());v(be+$e*(s()-.5)*.53,.033+$e*(.115+.24*s()),s()*.009+.001,.63,!0)}if(oe)for(let be of x)U(be,H,Le);H=Le,q=w,f.needsUpdate=!0}}function Ku({s:i,opt:e,action:t,save:n,sound:r,ym:s,bind:a}){let o=B=>document.getElementById(B),l={back:"M6 4h2v16H6z M19 4v16L8 12z",next:"M16 4h2v16h-2z M5 4l11 8-11 8z",play:"M6 3.8v16.4l14-8.2z",pause:"M5 4h5v16H5z M14 4h5v16h-5z",list:"M3 5h14v2H3z M3 11h10v2H3z M3 17h8v2H3z M15 12l7 4.5-7 4.5z",close:"M5 6.4 6.4 5l5.6 5.6L17.6 5 19 6.4 13.4 12l5.6 5.6-1.4 1.4L12 13.4 6.4 19 5 17.6l5.6-5.6z",file:"M2 5h8l2 2h10v13H2z M11 9v3H8v2h3v3h2v-3h3v-2h-3V9z"},h=B=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="'+l[B]+'"/></svg>',u=(B,Y,he)=>'<button type="button" id="'+B+'" data-action="'+Y+'">'+h(he)+"</button>",c=o("deck");c.innerHTML=`
  <div id="dList" hidden>
   <div class="dHead"><strong>\u0421\u043F\u0438\u0441\u043E\u043A \u0442\u0440\u0435\u043A\u043E\u0432</strong><button id="dAdd" data-action="KeyL">+ \u0410\u0443\u0434\u0438\u043E\u0444\u0430\u0439\u043B\u044B</button><button id="dFold" aria-label="\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u0441\u043F\u0438\u0441\u043E\u043A">`+h("close")+`</button></div>
   <div id="dTracks"></div>
  </div>
  <div id="dBar">
   <div class="dKeys">`+u("dPrev","BracketLeft","back")+u("dPlay","KeyK","play")+u("dNext","BracketRight","next")+`</div>
   <button id="dDial" aria-controls="dList" aria-expanded="false" title="\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0441\u043F\u0438\u0441\u043E\u043A \u0442\u0440\u0435\u043A\u043E\u0432">
    <span class="dMeta"><span id="dSource"></span><span id="dCount"></span><span id="dTime"></span></span>
    <span class="dName"><strong id="dSong"></strong>`+h("list")+`</span><i id="dProgress"></i>
   </button>
   <div id="dMix">
    <div><button id="dFM" data-action="Digit2" aria-label="\u042D\u0444\u0444\u0435\u043A\u0442 \u0440\u0430\u0434\u0438\u043E">FM</button><input id="dRange" type="range" min="0" max="100" step="1" aria-label="\u042D\u0444\u0444\u0435\u043A\u0442 \u0440\u0430\u0434\u0438\u043E"><output id="dFx"></output></div>
    <div><button id="dMute" title="\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0438\u043B\u0438 \u0432\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A \u043C\u0443\u0437\u044B\u043A\u0438">VOL</button><input id="dLevel" type="range" min="0" max="100" step="1" aria-label="\u0413\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u044C \u043C\u0443\u0437\u044B\u043A\u0438"><output id="dVol"></output></div>
   </div>
   <div class="dTools">`+u("dFile","KeyL","file")+`<button id="dLink" data-action="KeyY">\u042F</button></div>
   `+u("dClose","KeyO","close")+`
  </div>`;let f=o("dBar"),m=o("dList"),g=o("dTracks"),v=o("dNote"),p=o("dHint"),d=o("pause"),y={Digit5:"\u0421\u043C\u0435\u043D\u0438\u0442\u044C \u0430\u0440\u043E\u043C\u0430\u0442\u0438\u0437\u0430\u0442\u043E\u0440",KeyO:"\u041C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u0430",KeyY:"\u042F\u043D\u0434\u0435\u043A\u0441 \u041C\u0443\u0437\u044B\u043A\u0430 \u0438 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438",KeyK:"\u0418\u0433\u0440\u0430\u0442\u044C",KeyL:"\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0430\u0443\u0434\u0438\u043E\u0444\u0430\u0439\u043B\u044B",BracketLeft:"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0439 \u0442\u0440\u0435\u043A",BracketRight:"\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u0442\u0440\u0435\u043A",Minus:"\u0422\u0438\u0448\u0435",Equal:"\u0413\u0440\u043E\u043C\u0447\u0435",Digit2:"\u042D\u0444\u0444\u0435\u043A\u0442 \u0440\u0430\u0434\u0438\u043E"},M=i.radioFx||.67,_=i.volume||.48,O=r.tracks(),S="",E=-1,k=i.trackIndex,A,T=B=>String(B).padStart(2,"0"),D=B=>Math.floor(B/60)+":"+T(Math.floor(B%60)),C=B=>Math.round(B*100);function F(){for(let[B,Y,he]of[["dRange","dFx",i.radioFx],["dLevel","dVol",i.volume]]){let Se=C(he);o(B).value=Se,o(B).style.setProperty("--pos",Se+"%"),o(B).setAttribute("aria-valuetext",Se+"%"),o(Y).textContent=Se+"%"}o("dFM").setAttribute("aria-pressed",!!i.radioFx),o("dMute").setAttribute("aria-pressed",!i.volume),o("dMute").setAttribute("aria-label",i.volume?"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A \u043C\u0443\u0437\u044B\u043A\u0438":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A \u043C\u0443\u0437\u044B\u043A\u0438")}function b(B,Y){let he=Math.max(0,Math.min(1,C(Y)/100));B==="volume"?(i.radioKey=he>i.volume?"Equal":"Minus",i.radioTouch=.6,he&&(_=he)):he&&(M=he),i[B]=e[B]=he,n(),F()}function R(){b("radioFx",i.radioFx?0:M)}function L(){return m.hidden?!1:(m.hidden=!0,o("dDial").setAttribute("aria-expanded","false"),!0)}function x(B){if(m.hidden)return;g.querySelector("[aria-current]")?.removeAttribute("aria-current");let Y=g.children[i.trackIndex];Y?.setAttribute("aria-current","true"),B&&Y?.scrollIntoView({block:"nearest"})}function U(){if(!L()){if(!g.childElementCount){let B=document.createDocumentFragment();O.forEach((Y,he)=>{let Se=document.createElement("button");Se.dataset.track=he,Se.innerHTML="<small>"+T(he+1)+"</small><span></span>"+h("play"),Se.querySelector("span").textContent=Y,Se.title=Y,B.append(Se)}),g.append(B)}m.hidden=!1,o("dDial").setAttribute("aria-expanded","true"),x(!0)}}function J(){O=r.tracks(),L(),g.replaceChildren(),S=""}function ee(B){if(k=i.trackIndex,i.paused||i.deck||i.ym)return;let Y=B==="Digit2"?i.radioFx?"\u042D\u0444\u0444\u0435\u043A\u0442 FM   "+C(i.radioFx)+"%":"\u0427\u0438\u0441\u0442\u044B\u0439 \u0437\u0432\u0443\u043A":B==="Minus"||B==="Equal"?"\u0413\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u044C   "+C(i.volume)+"%":i.audioError||(i.playing?"\u25B6  ":"\u2161  ")+i.track;v.textContent=Y,v.hidden=!1,clearTimeout(A),A=setTimeout(()=>v.hidden=!0,1950)}function H(){if(i.paused||i.ym||(i.trackIndex!==k&&(ee(),x(!0)),!i.deck))return;let B=i.trackTitle,Y=[i.trackIndex,i.playing,i.radioFx,i.audioError].join("/");Y!==S&&(S=Y,o("dPlay").innerHTML=h(i.playing?"pause":"play"),o("dPlay").setAttribute("aria-label",i.playing?"\u041F\u0430\u0443\u0437\u0430":"\u0418\u0433\u0440\u0430\u0442\u044C"),o("dPlay").title=(i.playing?"\u041F\u0430\u0443\u0437\u0430":"\u0418\u0433\u0440\u0430\u0442\u044C")+" \xB7 "+a("KeyK"),o("dCount").textContent=T(i.trackIndex+1)+" / "+T(O.length),o("dSource").textContent=(i.radioFx?"FM":"HI-FI")+(i.playing?"":" \xB7 \u2161"),o("dSong").textContent=i.audioError||B,o("dDial").setAttribute("aria-label",B+" \xB7 \u0421\u043F\u0438\u0441\u043E\u043A \u0442\u0440\u0435\u043A\u043E\u0432"),o("dDial").title=B+" \xB7 \u0421\u043F\u0438\u0441\u043E\u043A \u0442\u0440\u0435\u043A\u043E\u0432",x(!0),E=-1);let he=i.trackTime||0;Math.floor(he*5)!==E&&(E=Math.floor(he*5),o("dTime").textContent=D(he)+(i.trackDuration?" / "+D(i.trackDuration):""),o("dProgress").style.transform="scaleX("+Math.min(1,he/(i.trackDuration||1))+")")}function q(){if(i.deck&&i.ym){let B=Math.min(.83,(innerWidth-38)/560,(innerHeight-96)/380);o("ySlot").style.setProperty("--scale",Math.max(.25,B))}}function te(){G(),L(),v.hidden=!0,c.hidden=!i.deck||i.ym;let B=i.deck&&i.ym;if(d.setAttribute("aria-label",B?"\u041F\u043B\u0435\u0435\u0440 \u042F\u043D\u0434\u0435\u043A\u0441\u0430":"\u041F\u0430\u0443\u0437\u0430"),d.classList.toggle("quick",B),i.paused||(d.hidden=!B),!!i.deck)if(B)o("ym").hidden=!1,o("yReturn").textContent="\u041A \u0440\u0443\u043B\u044E  \xB7  "+a("KeyO"),o("scroller").scrollTop=0,q();else{for(let Y of f.querySelectorAll("button[data-action]")){let he=Y.dataset.action,Se=he==="KeyO"?"\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u043C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u0443":y[he];Y.title=Se+" \xB7 "+a(he),Y.setAttribute("aria-label",Se)}S="",F(),H()}}function G(B,Y){if(p.hidden=!B||!y[Y]||i.paused,p.hidden)return;let he=i.ym&&Y!=="KeyL"&&Y!=="Digit5"?"\u041F\u043B\u0435\u0435\u0440 \u042F\u043D\u0434\u0435\u043A\u0441\u0430":Y==="KeyK"&&i.playing?"\u041F\u0430\u0443\u0437\u0430":y[Y];p.textContent=he+"  \xB7  "+a(Y),p.style.left=Math.max(6,Math.min(innerWidth-p.offsetWidth-6,B.clientX+12))+"px",p.style.top=Math.max(4,B.clientY-39)+"px"}function z(B){if(B.ctrlKey||B.metaKey||!B.deltaY||i.ym||i.paused)return;B.preventDefault();let Y=B.target===o("dRange")?"radioFx":"volume",he=Math.min(5,Math.max(1,Math.round(Math.abs(B.deltaY)/20)))/100;b(Y,i[Y]-Math.sign(B.deltaY)*he),ee(Y==="volume"?"Equal":"Digit2")}function $(){o("game").focus({preventScroll:!0})}return c.addEventListener("click",B=>{let Y=B.target.closest("button");if(Y){if(r.unlock(),Y.dataset.action)t(Y.dataset.action,!0);else if(Y.hasAttribute("data-track")){let he=Number(Y.dataset.track);i.radioKey=he<i.trackIndex?"BracketLeft":"BracketRight",i.radioTouch=.6,r.select(he),r.fx("click"),L()}else Y.id==="dDial"?U():Y.id==="dFold"?L():Y.id==="dMute"&&b("volume",i.volume?0:_);H(),i.paused||$()}}),o("dRange").oninput=B=>b("radioFx",B.target.value/100),o("dLevel").oninput=B=>b("volume",B.target.value/100),f.addEventListener("wheel",z,{passive:!1}),o("yReturn").onclick=()=>{t("KeyO"),$()},o("yChange").onclick=()=>t("KeyY"),o("yRadio").onclick=()=>{s.disconnect(),te(),$()},addEventListener("resize",q),{show:te,update:H,flip:R,adjust:b,fold:L,hint:G,notice:ee,library:J,wheel:z}}function Zu(i){let e=String(i??"").trim();if(e.length>4096)return null;/^<iframe\s/i.test(e)&&(e=e.match(/\ssrc\s*=\s*["']([^"']+)["']/i)?.[1]||""),e.startsWith("//")&&(e="https:"+e),/^music\.yandex\./i.test(e)&&(e="https://"+e);let t;try{t=new URL(e)}catch{return null}if(!/^https?:$/.test(t.protocol)||t.username||t.password||t.port||!/^music\.yandex\.(ru|com|by|kz|uz|net|com\.tr)$/.test(t.hostname))return null;let n=t.pathname.replace(/^\/(iframe\/?)?/,"").replace(/\/+$/,"");!n&&t.hash&&(n=t.hash.replace(/^#\/?/,"").split("?")[0]);let r=n.match(/^track\/(\d{1,15})\/(\d{1,15})$/);r&&(n="album/"+r[2]+"/track/"+r[1]);let s=n.match(/^users\/([a-z0-9_@.-]{1,100})\/playlists\/(\d{1,15})$/i);s&&(n="playlist/"+s[1]+"/"+s[2]);let a=n.match(/^artist\/(\d{1,15})(?:\/(?:tracks|albums|info|similar|compilations))?$/);a&&(n="artist/"+a[1]);let o=/^(?:album\/\d{1,15}\/)?track\/\d{1,15}$/.test(n),l=/^album\/\d{1,15}$/.test(n),h=/^playlists\/(?:[a-z]{1,10}\.)?[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(n),u=n.match(/^playlist\/([a-z0-9_@.-]{1,100})\/(\d{1,15})$/i);if(!(a||o||l||h||u)||u&&/^\.+$/.test(u[1]))return null;let c="https://music.yandex.ru/";return{url:c+(u?"users/"+u[1]+"/playlists/"+u[2]:n),src:c+"iframe/"+n,track:o,artist:!!a}}function $u(i,e,t){let n=v=>document.getElementById(v),r=n("musicUrl"),s=n("yMessage"),a=n("ySlot"),o=n("yLink"),l=n("yVisit"),h="N5-Music-URL",u=null,c=v=>{s.textContent=v};function f(){i.ym=!1,u=null,a.replaceChildren(),a.hidden=!0,n("yStop").hidden=!0,n("yConnect").textContent="\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u044C",n("yStatus").textContent="\u041F\u043E \u0441\u0441\u044B\u043B\u043A\u0435",l.href="https://music.yandex.ru/",l.textContent="\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u042F\u043D\u0434\u0435\u043A\u0441 \u041C\u0443\u0437\u044B\u043A\u0443 \u2197",c("\u0412\u0441\u0442\u0430\u0432\u044C \u0441\u0441\u044B\u043B\u043A\u0443 \u0438\u0437 \u043C\u0435\u043D\u044E \xAB\u041F\u043E\u0434\u0435\u043B\u0438\u0442\u044C\u0441\u044F\xBB. \u0412\u0445\u043E\u0434 \u0432 \u0441\u0432\u043E\u0439 \u0430\u043A\u043A\u0430\u0443\u043D\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u0443 \u042F\u043D\u0434\u0435\u043A\u0441\u0430.")}function m(){f(),t()}function g(){let v=Zu(r.value);if(!v){r.setCustomValidity("\u041D\u0443\u0436\u043D\u0430 \u0441\u0441\u044B\u043B\u043A\u0430 music.yandex.ru \u043D\u0430 \u0438\u0441\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044F, \u0442\u0440\u0435\u043A, \u0430\u043B\u044C\u0431\u043E\u043C \u0438\u043B\u0438 \u043E\u0442\u043A\u0440\u044B\u0442\u044B\u0439 \u043F\u043B\u0435\u0439\u043B\u0438\u0441\u0442."),r.reportValidity();return}if(r.value=v.url,i.playing&&e.toggle(),!u||u.src!==v.src){let p=document.createElement("iframe");p.title="\u041F\u043B\u0435\u0435\u0440 \u042F\u043D\u0434\u0435\u043A\u0441 \u041C\u0443\u0437\u044B\u043A\u0438",p.allow="autoplay; encrypted-media; fullscreen",p.referrerPolicy="no-referrer",p.src=v.src,p.height="414",a.hidden=!1,a.replaceChildren(p),u=p}i.ym=!0,l.href=v.url,l.textContent="\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0432 \u042F\u043D\u0434\u0435\u043A\u0441 \u041C\u0443\u0437\u044B\u043A\u0435 \u2197",n("yStatus").textContent="\u041F\u043B\u0435\u0435\u0440 \u042F\u043D\u0434\u0435\u043A\u0441\u0430",n("yStop").hidden=!1,n("yConnect").textContent="\u0417\u0430\u043C\u0435\u043D\u0438\u0442\u044C",c(v.artist?"\u0412\u044B\u0431\u0435\u0440\u0438 \u043F\u0435\u0441\u043D\u044E \u0432 \u043F\u043B\u0435\u0435\u0440\u0435 \u0438 \u043D\u0430\u0436\u043C\u0438 \u25B6, \u0437\u0430\u0442\u0435\u043C \xAB\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C\xBB. \u0412 \u043F\u043E\u0435\u0437\u0434\u043A\u0435 \u043E\u0442\u043A\u0440\u043E\u0439 \u044D\u0442\u043E\u0442 \u0436\u0435 \u043F\u043B\u0435\u0435\u0440 \u0441 \u043C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u044B.":"\u041D\u0430\u0436\u043C\u0438 \u25B6 \u0432 \u043F\u043B\u0435\u0435\u0440\u0435, \u0437\u0430\u0442\u0435\u043C \xAB\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C\xBB. \u0415\u0441\u043B\u0438 \u043F\u043B\u0435\u0435\u0440 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D, \u043E\u0442\u043A\u0440\u043E\u0439 \u0441\u0441\u044B\u043B\u043A\u0443 \u0443 \u042F\u043D\u0434\u0435\u043A\u0441\u0430. \u0421\u0432\u043E\u0435\u0439 \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u043E\u0439 \u0443\u043F\u0440\u0430\u0432\u043B\u044F\u0439 \u043D\u0430 \u0441\u0430\u0439\u0442\u0435 \u0441\u0435\u0440\u0432\u0438\u0441\u0430.");try{localStorage.setItem(h,v.url)}catch{}t()}f();try{r.value=Zu(localStorage.getItem(h))?.url||""}catch{}return o.onsubmit=v=>{v.preventDefault(),g()},r.oninput=()=>r.setCustomValidity(""),n("yStop").onclick=()=>{r.value="",r.setCustomValidity("");try{localStorage.removeItem(h)}catch{}m()},{disconnect:m}}function Ju({opt:i,preset:e,s:t,car:n,maps:r,save:s,action:a,world:o,resize:l,pause:h,sound:u}){let c=H=>document.getElementById(H),f=c("pane"),m=document.querySelector("nav"),g={packed:"\u0423\u043A\u0430\u0442\u0430\u043D\u043D\u044B\u0439 \u0441\u043D\u0435\u0433",loose:"\u0420\u044B\u0445\u043B\u044B\u0439 \u0441\u043D\u0435\u0433",wet:"\u041C\u043E\u043A\u0440\u044B\u0439 \u0430\u0441\u0444\u0430\u043B\u044C\u0442",ice:"\u041B\u0451\u0434",slush:"\u0421\u043D\u0435\u0436\u043D\u0430\u044F \u043A\u0430\u0448\u0430"},v=c("scroller"),p=$u(t,u,x),d={Digit5:"\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430 \u0441\u0430\u043B\u043E\u043D\u0430",Digit4:"\u0421\u043C\u0435\u043D\u0438\u0442\u044C \u0434\u0435\u043D\u044C \u0438 \u043D\u043E\u0447\u044C",Digit3:"\u0421\u043C\u0435\u043D\u0438\u0442\u044C \u0432\u0438\u0434 \u043A\u0430\u043C\u0435\u0440\u044B",Digit1:"\u0412\u0438\u0434 \u0438\u0437 \u0441\u0430\u043B\u043E\u043D\u0430",KeyY:"\u042F\u043D\u0434\u0435\u043A\u0441 \u041C\u0443\u0437\u044B\u043A\u0430",Enter:"\u0417\u0430\u0436\u0438\u0433\u0430\u043D\u0438\u0435",KeyW:"\u0413\u0430\u0437",KeyS:"\u0422\u043E\u0440\u043C\u043E\u0437 \u0438 \u0437\u0430\u0434\u043D\u0438\u0439 \u0445\u043E\u0434",KeyA:"\u041F\u043E\u0432\u043E\u0440\u043E\u0442 \u0432\u043B\u0435\u0432\u043E",KeyD:"\u041F\u043E\u0432\u043E\u0440\u043E\u0442 \u0432\u043F\u0440\u0430\u0432\u043E",Space:"\u0420\u0443\u0447\u043D\u0438\u043A",Period:"\u041F\u0435\u0440\u0435\u0434\u0430\u0447\u0430 \u0432\u044B\u0448\u0435",Comma:"\u041F\u0435\u0440\u0435\u0434\u0430\u0447\u0430 \u043D\u0438\u0436\u0435",ShiftLeft:"\u0421\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0435",KeyU:"\u041F\u043E\u043C\u043E\u0449\u044C \u0441 \u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0430\u043C\u0438",KeyF:"\u0411\u043B\u0438\u0436\u043D\u0438\u0439 \u0441\u0432\u0435\u0442",KeyG:"\u0414\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0432\u0435\u0442",KeyQ:"\u041B\u0435\u0432\u044B\u0439 \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u043D\u0438\u043A",KeyR:"\u041F\u0440\u0430\u0432\u044B\u0439 \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u043D\u0438\u043A",KeyV:"\u0410\u0432\u0430\u0440\u0438\u0439\u043A\u0430",KeyE:"\u041E\u0434\u0438\u043D \u0432\u0437\u043C\u0430\u0445",KeyC:"\u0420\u0435\u0436\u0438\u043C \u0449\u0451\u0442\u043E\u043A",KeyT:"\u041E\u043C\u044B\u0432\u0430\u0442\u0435\u043B\u044C",KeyB:"\u041F\u0435\u0447\u043A\u0430",KeyN:"\u041E\u0431\u0434\u0443\u0432 \u0441\u0442\u0435\u043A\u043B\u0430",KeyZ:"\u041E\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u0441\u0442\u0435\u043A\u043B\u043E",KeyX:"\u041F\u043E\u0434\u043D\u044F\u0442\u044C \u0441\u0442\u0435\u043A\u043B\u043E",KeyJ:"\u0421\u0438\u0433\u043D\u0430\u043B",KeyI:"\u0412\u0437\u0433\u043B\u044F\u0434 \u043D\u0430 \u0434\u043E\u0440\u043E\u0433\u0443",Tab:"\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0432 \u0437\u0435\u0440\u043A\u0430\u043B\u043E, \u043F\u043E\u043A\u0430 \u043D\u0430\u0436\u0430\u0442\u0430",KeyO:"\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u0443",Digit2:"\u042D\u0444\u0444\u0435\u043A\u0442 \u0440\u0430\u0434\u0438\u043E",KeyK:"\u041F\u0443\u0441\u043A \u0438 \u043F\u0430\u0443\u0437\u0430",BracketLeft:"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0439 \u0442\u0440\u0435\u043A",BracketRight:"\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u0442\u0440\u0435\u043A",Minus:"\u0422\u0438\u0448\u0435",Equal:"\u0413\u0440\u043E\u043C\u0447\u0435",KeyL:"\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0430\u0443\u0434\u0438\u043E\u0444\u0430\u0439\u043B\u044B",KeyM:"\u0420\u0435\u043C\u043E\u043D\u0442 \u043D\u0430 \u0434\u043E\u0440\u043E\u0433\u0435",KeyP:"\u0412\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u0434\u043E\u043C\u043E\u0439",Digit0:"\u0412\u044B\u0435\u0445\u0430\u0442\u044C \u043D\u0430 \u043F\u0430\u0440\u043A\u043E\u0432\u043A\u0443",KeyH:"\u041F\u043E\u0434\u0441\u043A\u0430\u0437\u043A\u0438"},y=["\u041F\u043E\u0435\u0437\u0434\u043A\u0430","\u041A\u0430\u043C\u0435\u0440\u0430","\u041A\u043B\u0430\u0432\u0438\u0448\u0438","\u0420\u0443\u043B\u044C","\u041C\u0443\u0437\u044B\u043A\u0430","\u0421\u0430\u043B\u043E\u043D"],M=0,_=null,O=H=>({Period:">",Comma:"<",ArrowLeft:"\u2190",ArrowRight:"\u2192",ArrowUp:"\u2191",ArrowDown:"\u2193",BracketLeft:"[",BracketRight:"]",Minus:"\u2212",Equal:"+",Space:"\u041F\u0440\u043E\u0431\u0435\u043B",ShiftLeft:"Shift",ShiftRight:"Shift R"})[H]||H.replace(/^Key|^Digit/,""),S=H=>O(r[H]||H),E=Ku({s:t,opt:i,action:a,save:s,sound:u,ym:p,bind:S}),k=(H,q)=>'<div class="line"><span>'+H+"</span>"+q+"</div>",A=(H,q)=>'<button id="'+H+'">'+q+"</button>",T=(H,q)=>'<label class="line">'+q+'<input type=checkbox data-k="'+H+'" '+(i[H]?"checked":"")+"></label>";function D(H,q,te,G,z=1,$=""){return'<label class="slider"><div class="title">'+q+"<output>"+i[H]+$+'</output></div><input data-k="'+H+'" type="range" min="'+te+'" max="'+G+'" step="'+z+'" value="'+i[H]+'" data-unit="'+$+'"></label>'}function C(H,q,te,G=0){return k(q,'<select data-k="'+H+'">'+te.map((z,$)=>"<option "+($+G===i[H]?"selected":"")+' value="'+($+G)+'">'+z+"</option>").join("")+"</select>")}function F(H,q){return'<label class="slider"><div class="title">'+q+"<output>"+Math.round(i[H]*100)+'%</output></div><input type="range" min="0" max="1" step="0.01" value="'+i[H]+'" data-k="'+H+'"></label>'}function b(){let H=c("map"),q=H.getContext("2d");q.scale(1.14,1.14),q.translate(344,340),q.strokeStyle="#1c252b",q.lineWidth=1;for(let te=-350;te<450;te+=50)q.beginPath(),q.moveTo(-400,te),q.lineTo(400,te),q.moveTo(te,-400),q.lineTo(te,250),q.stroke();q.lineCap=q.lineJoin="round",q.fillStyle="#525f62",q.fillRect(22,12,45,43);for(let te of o.road.paths.slice().reverse()){q.beginPath();for(let{x:G,z}of te.a)q.lineTo(G,z);te.loop&&q.closePath(),q.strokeStyle=te.kind==="forest"?"#94bcb4":"#566368",q.lineWidth=te.w*.75,q.stroke()}q.strokeStyle="#c2c3b8",q.lineWidth=3,q.strokeRect(-21,-11,42,12),q.font="bold 19px Arial",q.fillStyle="#c5dcd5",q.fillText("\u041E\u0431\u044A\u0435\u0437\u0434\u043D\u0430\u044F",-144,-175),q.fillStyle="#dde2dd",q.fillText("\u041F\u0430\u0440\u043A\u043E\u0432\u043A\u0430",79,35),q.fillText("\u0414\u0432\u043E\u0440",20,111),q.fillStyle="#ff994e",q.translate(n.x,n.z),q.rotate(n.yaw),q.beginPath(),q.moveTo(0,-18),q.lineTo(12,11),q.lineTo(0,7),q.lineTo(-12,11),q.closePath(),q.strokeStyle="#121415",q.lineWidth=5,q.stroke(),q.fill()}let R={cabin:"\u041E\u0431\u0449\u0438\u0439 \u0432\u0438\u0434",wheel:"\u0420\u0443\u043B\u044C",wood:"\u0412\u0441\u0442\u0430\u0432\u043A\u0438",scent:"\u041F\u043E\u0434\u0432\u0435\u0441\u043A\u0430"};function L(){let H=t.studio,q=Object.entries(R).map(([G,z])=>'<button data-inspect="'+G+'" class="'+(G===H?"active":"")+'">'+z+"</button>").join(""),te="";for(let[G,[z,...$]]of Object.entries(qi)){let B=i[G],Y=G==="fresh"||G==="texture",he=$.map(([Se,Ge],ce)=>{let ye=Y?Ge:'<i style="--dye:'+Ge+'"></i>';return'<button type="button" aria-pressed="'+(B===ce)+'" aria-label="'+z+" \xB7 "+Se+'" title="'+Se+'" data-part="'+G+'" data-number="'+ce+'">'+ye+"</button>"}).join("");te+='<section class="choice"><div class="title"><strong>'+z+"</strong><span>"+$[B][0]+'</span></div><div class="'+(Y?"scents":"tones")+'">'+he+"</div></section>"}f.innerHTML='<div class="inspect">'+q+"</div>"+te+'<button id="stockInterior">\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u0437\u0430\u0432\u043E\u0434\u0441\u043A\u043E\u0439 \u0441\u0430\u043B\u043E\u043D</button>'}function x(){let H=t.studio;t.studio=M===5?H||"cabin":null,c("pause").classList.toggle("studio",M===5),(t.preview||H||t.studio)&&(t.preview=null,l());let q=v.scrollTop;m.innerHTML=y.map((z,$)=>'<button data-tab="'+$+'" class="'+($===M?"active":"")+'">'+z+"</button>").join(""),document.querySelector("time").textContent=t.clock,c("ym").hidden=M!==4,c("pause").classList.toggle("withMusic",M===4);let te='<div class="pair viewmode daylight" role="group" aria-label="\u0412\u0440\u0435\u043C\u044F \u0441\u0443\u0442\u043E\u043A"><button data-sun="day" aria-pressed="'+t.day+'" class="'+(t.day?"active":"")+'">\u0414\u0435\u043D\u044C</button><button data-sun="night" aria-pressed="'+!t.day+'" class="'+(t.day?"":"active")+'">\u041D\u043E\u0447\u044C</button></div>',G=()=>'<div class="pair viewmode"><button data-view="in" class="'+(t.exterior?"":"active")+'">\u0421\u0430\u043B\u043E\u043D\u3000'+S("Digit1")+'</button><button data-view="out" class="'+(t.exterior?"active":"")+'">\u041E\u0442 \u0442\u0440\u0435\u0442\u044C\u0435\u0433\u043E \u043B\u0438\u0446\u0430\u3000'+S("Digit3")+"</button></div>";if(M===0){let z=n.disabled?"\u041D\u0435\u0442 \u0445\u043E\u0434\u0430":n.damage>.02?"\u041F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u044F "+Math.round(n.damage*100)+"%":n.running?"\u041C\u043E\u0442\u043E\u0440 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442":"\u041C\u043E\u0442\u043E\u0440 \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D";if(f.innerHTML=G()+te+'<div class="title"><strong>525i\u3000E34</strong><span>'+z+'</span></div><canvas id="map" width=680 height=640></canvas><div class="pair">'+A("repair","\u0420\u0435\u043C\u043E\u043D\u0442")+A("park","\u041D\u0430 \u043F\u0430\u0440\u043A\u043E\u0432\u043A\u0443")+A("home","\u0414\u043E\u043C\u043E\u0439")+"</div><p>"+S("Enter")+" \u0437\u0430\u0436\u0438\u0433\u0430\u043D\u0438\u0435\u3000 "+S("KeyF")+" \u0444\u0430\u0440\u044B\u3000 "+S("KeyE")+" \u0434\u0432\u043E\u0440\u043D\u0438\u043A\u0438<br>"+["KeyW","KeyA","KeyS","KeyD"].map(S).join(" ")+" \u0438\u043B\u0438 \u0441\u0442\u0440\u0435\u043B\u043A\u0438\u3000 "+S("Space")+" \u0440\u0443\u0447\u043D\u0438\u043A\u3000 "+S("KeyH")+" \u043F\u043E\u0434\u0441\u043A\u0430\u0437\u043A\u0438<br>"+S("Digit0")+" \u043F\u0430\u0440\u043A\u043E\u0432\u043A\u0430\u3000 "+S("KeyP")+" \u0434\u0432\u043E\u0440\u3000 "+S("KeyM")+" \u0440\u0435\u043C\u043E\u043D\u0442</p>"+C("quality","\u0413\u0440\u0430\u0444\u0438\u043A\u0430",["\u042D\u043A\u043E\u043D\u043E\u043C\u043D\u0430\u044F","\u041E\u0431\u044B\u0447\u043D\u0430\u044F","\u0412\u044B\u0441\u043E\u043A\u0430\u044F"])+T("adaptive","\u041F\u043E\u0434\u0441\u0442\u0440\u0430\u0438\u0432\u0430\u0442\u044C \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u0435 \u043F\u043E\u0434 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0443")+T("arcade","\u0410\u0440\u043A\u0430\u0434\u043D\u044B\u0439 \u0434\u0440\u0438\u0444\u0442")+T("sport","\u0423\u0441\u043A\u043E\u0440\u0435\u043D\u043D\u044B\u0439 \u0440\u0430\u0437\u0433\u043E\u043D")+T("manual","\u041F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0442\u044C \u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0438 \u0432\u0440\u0443\u0447\u043D\u0443\u044E")+"<p>\u041C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u0430 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043A\u043B\u0430\u0432\u0438\u0448\u0435\u0439 "+S("KeyO")+", \u042F\u043D\u0434\u0435\u043A\u0441 \u041C\u0443\u0437\u044B\u043A\u0430 \u2014 "+S("KeyY")+". \u0423\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0439 "+S("Tab")+", \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043D\u0430\u0437\u0430\u0434. \u0412\u0440\u0430\u0449\u0430\u0439 \u043A\u0430\u043C\u0435\u0440\u0443 \u043C\u044B\u0448\u044C\u044E. \u041F\u0440\u0430\u0432\u044B\u0439 \u043A\u043B\u0438\u043A \u0438\u043B\u0438 "+S("KeyI")+" \u0432\u0435\u0440\u043D\u0451\u0442 \u0432\u0437\u0433\u043B\u044F\u0434 \u043D\u0430 \u0434\u043E\u0440\u043E\u0433\u0443. \u041D\u0430 \u043F\u0440\u0438\u0431\u043E\u0440\u043D\u043E\u0439 \u043F\u0430\u043D\u0435\u043B\u0438 \u043C\u043E\u0436\u043D\u043E \u043D\u0430\u0436\u0438\u043C\u0430\u0442\u044C \u043A\u043D\u043E\u043F\u043A\u0438.</p>",f.insertAdjacentHTML("beforeend",'<p class="credits">\u041C\u043E\u0434\u0435\u043B\u044C <a target="_blank" rel="noopener noreferrer" href="https://sketchfab.com/3d-models/bmw-e34-stance-style-ffe1a3a1bcb34e0bb80f1aa41c9edb46">BMW E34 [stance style]</a> \xB7 Myedsu<br>\u0414\u0438\u0441\u043A\u0438 <a target="_blank" rel="noopener noreferrer" href="https://sketchfab.com/3d-models/bbs-lm-93fbcf56ebab4be99f00b8b1246b6010">BBS LM</a> \xB7 Lexyc16\u3000<a target="_blank" rel="noopener noreferrer" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a><br>\u0414\u043B\u044F \u0438\u0433\u0440\u044B \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u044B \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B, \u0441\u0432\u0435\u0442, \u043F\u043E\u0434\u0432\u0435\u0441\u043A\u0430, \u043D\u043E\u043C\u0435\u0440\u043D\u044B\u0435 \u0437\u043D\u0430\u043A\u0438 \u0438 \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u044F.</p>'),b(),n.damage>0){let $=[n.leftLight<.7&&"\u041B\u0435\u0432\u0430\u044F \u0444\u0430\u0440\u0430 \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0430",n.rightLight<.7&&"\u041F\u0440\u0430\u0432\u0430\u044F \u0444\u0430\u0440\u0430 \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0430",n.wheels.some(B=>B.locked)&&"\u0417\u0430\u043A\u043B\u0438\u043D\u0438\u043B\u043E \u043A\u043E\u043B\u0435\u0441\u043E",Math.abs(n.pull)>.014&&"\u041D\u0430\u0440\u0443\u0448\u0435\u043D\u043E \u0440\u0443\u043B\u0435\u0432\u043E\u0435 \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435",!n.running&&"\u0414\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u044C \u0437\u0430\u0433\u043B\u043E\u0445"].filter(Boolean);$.length&&c("map").insertAdjacentHTML("afterend","<p>"+$.join(" \xB7 ")+"</p>")}c("repair").onclick=()=>{a("KeyM",!0),h(!1)},c("home").onclick=()=>{a("KeyP",!0),h(!1)},c("park").onclick=()=>{a("Digit0",!0),h(!1)},c("map").insertAdjacentHTML("afterend",i.arcade?"<p>\u0414\u043B\u044F \u0434\u0440\u0438\u0444\u0442\u0430 \u0440\u0430\u0437\u0433\u043E\u043D\u0438\u0441\u044C \u043D\u0430 \u043F\u0430\u0440\u043A\u043E\u0432\u043A\u0435, \u0434\u0435\u0440\u0436\u0438 \u0433\u0430\u0437 \u0438 \u043F\u043E\u0432\u0435\u0440\u043D\u0438. \u041A\u043E\u0440\u043E\u0442\u043A\u043E \u043D\u0430\u0436\u043C\u0438 "+S("Space")+", \u0447\u0442\u043E\u0431\u044B \u0443\u0432\u0435\u043B\u0438\u0447\u0438\u0442\u044C \u0443\u0433\u043E\u043B \u0437\u0430\u043D\u043E\u0441\u0430. \u041E\u0442\u043F\u0443\u0441\u0442\u0438 \u0440\u0443\u043B\u044C \u0434\u043B\u044F \u0432\u044B\u0445\u043E\u0434\u0430.</p>":"<p>\u0414\u043B\u044F \u0437\u0430\u043D\u043E\u0441\u0430 \u043D\u0430 \u043F\u0430\u0440\u043A\u043E\u0432\u043A\u0435 \u043D\u0430\u0431\u0435\u0440\u0438 45\u201350 \u043A\u043C/\u0447. \u0423\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u044F \u0433\u0430\u0437, \u043D\u0430\u0436\u043C\u0438 "+S("KeyA")+" \u0438 \u043D\u0430 \u043F\u043E\u043B\u0441\u0435\u043A\u0443\u043D\u0434\u044B \u0437\u0430\u0436\u043C\u0438 "+S("Space")+". \u041E\u0442\u043F\u0443\u0441\u0442\u0438 \u0440\u0443\u0447\u043D\u0438\u043A, \u0447\u0435\u0440\u0435\u0437 \u0441\u0435\u043A\u0443\u043D\u0434\u0443 \u043E\u0442\u043F\u0443\u0441\u0442\u0438 "+S("KeyA")+" \u0438 \u0441\u0431\u0440\u043E\u0441\u044C \u0433\u0430\u0437.</p>")}if(M===1&&(f.innerHTML=G()+te+D("brightness","\u042F\u0440\u043A\u043E\u0441\u0442\u044C \u043A\u0430\u043C\u0435\u0440\u044B",65,155,5,"%")+(t.exterior?"<h2>\u041A\u0430\u043C\u0435\u0440\u0430 \u0437\u0430 \u043C\u0430\u0448\u0438\u043D\u043E\u0439</h2>"+D("chaseDist","\u0420\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0435",4.7,9.5,.1," \u043C")+D("chaseLift","\u0412\u044B\u0441\u043E\u0442\u0430",1.45,3.8,.05," \u043C")+"<p>\u041F\u043E\u0442\u044F\u043D\u0438 \u043C\u044B\u0448\u044C\u044E, \u0447\u0442\u043E\u0431\u044B \u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043C\u0430\u0448\u0438\u043D\u0443. \u041A\u043E\u043B\u0435\u0441\u043E \u043C\u0435\u043D\u044F\u0435\u0442 \u0440\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0435. \u0423\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0439 "+S("Tab")+", \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043D\u0430\u0437\u0430\u0434.</p>":"")+"<h2>\u042D\u0444\u0444\u0435\u043A\u0442\u044B</h2>"+D("grain","\u0417\u0435\u0440\u043D\u043E \u043F\u043B\u0451\u043D\u043A\u0438",0,2.8,.05)+D("precip","\u041A\u0430\u043F\u043B\u0438 \u0438 \u0441\u043D\u0435\u0433 \u043D\u0430 \u0441\u0442\u0435\u043A\u043B\u0435",0,2.5,.05)+D("blur","\u0421\u043C\u0430\u0437 \u0432 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0438",0,1.5,.05)+"<h2>\u041F\u043E\u0441\u0430\u0434\u043A\u0430</h2>"+D("height","\u0412\u044B\u0441\u043E\u0442\u0430",-6,7,.5," \u0441\u043C")+D("seat","\u0412\u043F\u0435\u0440\u0451\u0434 / \u043D\u0430\u0437\u0430\u0434",-5,10,.5," \u0441\u043C")+D("back","\u0421\u043F\u0438\u043D\u043A\u0430",-6,12,.5,"\xB0")+"<h2>\u041E\u0431\u044A\u0435\u043A\u0442\u0438\u0432 \u0438 \u0432\u0437\u0433\u043B\u044F\u0434</h2>"+D("fov","\u041F\u043E\u043B\u0435 \u0437\u0440\u0435\u043D\u0438\u044F",50,88,1,"\xB0")+D("pitch","\u041D\u0430\u043A\u043B\u043E\u043D \u0433\u043E\u043B\u043E\u0432\u044B",-3,25,.5,"\xB0")+D("sens","\u0427\u0443\u0432\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C \u043C\u044B\u0448\u0438",.25,2.7,.05)+D("motion","\u041F\u043E\u043A\u0430\u0447\u0438\u0432\u0430\u043D\u0438\u0435",0,1.5,.05)+D("shake","\u0422\u0440\u044F\u0441\u043A\u0430 \u043F\u0440\u0438 \u0443\u0434\u0430\u0440\u0435",0,1.5,.05)+D("bank","\u041D\u0430\u043A\u043B\u043E\u043D \u0432 \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u0430\u0445",0,10,.5,"\xB0")+T("lead","\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u0443 \u0432\u044B\u0445\u043E\u0434\u0430 \u0438\u0437 \u0437\u0430\u043D\u043E\u0441\u0430")+"<h2>\u0417\u0435\u0440\u043A\u0430\u043B\u0430</h2>"+[["rear","\u0421\u0430\u043B\u043E\u043D\u043D\u043E\u0435"],["left","\u041B\u0435\u0432\u043E\u0435"],["right","\u041F\u0440\u0430\u0432\u043E\u0435"]].map(([z,$])=>D(z,$+" \u043F\u043E \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u0438",-25,25,1,"\xB0")+D(z+"Y",$+" \u043F\u043E \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u0438",-13,13,1,"\xB0")).join("")+A("defaultCam","\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u0438\u0441\u0445\u043E\u0434\u043D\u0443\u044E \u043F\u043E\u0441\u0430\u0434\u043A\u0443"),c("defaultCam").onclick=()=>{for(let z of f.querySelectorAll("[data-k]"))i[z.dataset.k]=e[z.dataset.k];s(),l(),x()}),M===2&&(f.innerHTML="<h2>\u041A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u0430</h2><p>\u041D\u0430\u0436\u043C\u0438 \u043D\u0430 \u043A\u043B\u0430\u0432\u0438\u0448\u0443 \u0432 \u0441\u043F\u0438\u0441\u043A\u0435 \u0438 \u0437\u0430\u0434\u0430\u0439 \u043D\u043E\u0432\u0443\u044E. Esc \u043E\u0442\u043C\u0435\u043D\u0438\u0442 \u0432\u044B\u0431\u043E\u0440. \u041F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u043A\u043B\u0430\u0432\u0438\u0448 \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u0435\u0442\u0441\u044F \u043F\u0440\u0438 \u0441\u043C\u0435\u043D\u0435 \u044F\u0437\u044B\u043A\u0430.</p>"+Object.entries(d).map(([z,$])=>k($,'<button data-key="'+z+'">'+(_===z?"\u041D\u0430\u0436\u043C\u0438\u2026":S(z))+"</button>")).join("")+"<p>\u0412 \u0440\u0443\u0447\u043D\u043E\u043C \u0440\u0435\u0436\u0438\u043C\u0435 \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0439 \u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0438 \u043A\u043B\u0430\u0432\u0438\u0448\u0430\u043C\u0438 &lt; \u0438 &gt;. \u041C\u0435\u0436\u0434\u0443 \u043F\u0435\u0440\u0432\u043E\u0439 \u0438 \u0437\u0430\u0434\u043D\u0435\u0439 \u0435\u0441\u0442\u044C \u043D\u0435\u0439\u0442\u0440\u0430\u043B\u044C. \u0423\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0439 \u0441\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0435, \u0447\u0442\u043E\u0431\u044B \u0440\u0430\u0437\u044A\u0435\u0434\u0438\u043D\u0438\u0442\u044C \u0434\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u044C \u0438 \u043A\u043E\u0440\u043E\u0431\u043A\u0443.</p>"+A("resetKey","\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u043A\u043B\u0430\u0432\u0438\u0448\u0438"),c("resetKey").onclick=()=>{for(let z in r)delete r[z];_=null,s(),x()}),M===3){let z=["\u041E\u0441\u044C 1","\u041E\u0441\u044C 2","\u041E\u0441\u044C 3","\u041E\u0441\u044C 4","\u041E\u0441\u044C 5","\u041E\u0441\u044C 6","\u041E\u0441\u044C 7","\u041E\u0441\u044C 8"];f.innerHTML='<h2>\u041A\u043E\u043D\u0442\u0440\u043E\u043B\u043B\u0435\u0440</h2><p id="padinfo"></p>'+D("curve","\u0427\u0443\u0432\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C \u0440\u0443\u043B\u044F",.35,1.65,.05)+D("dead","\u041C\u0451\u0440\u0442\u0432\u0430\u044F \u0437\u043E\u043D\u0430",0,.4,.01)+D("haptic","\u0421\u0438\u043B\u0430 \u0432\u0438\u0431\u0440\u0430\u0446\u0438\u0438",0,1,.05)+T("trail","\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u0445\u043E\u0434 \u0440\u0443\u043B\u044F \u043F\u0440\u0438 \u043E\u0442\u043F\u0443\u0441\u043A\u0430\u043D\u0438\u0438 \u043A\u043B\u0430\u0432\u0438\u0448")+T("wheel","\u0418\u0433\u0440\u043E\u0432\u043E\u0439 \u0440\u0443\u043B\u044C \u0441 \u043F\u0435\u0434\u0430\u043B\u044F\u043C\u0438")+C("steerAxis","\u0420\u0443\u043B\u044C",z)+C("gasAxis","\u0413\u0430\u0437",z)+C("brakeAxis","\u0422\u043E\u0440\u043C\u043E\u0437",z)+C("clutchAxis","\u0421\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0435",["\u041D\u0435\u0442",...z],-1)+T("invert","\u0418\u043D\u0432\u0435\u0440\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0445\u043E\u0434 \u043F\u0435\u0434\u0430\u043B\u0435\u0439")+"<p>\u041D\u0430 \u0433\u0435\u0439\u043C\u043F\u0430\u0434\u0435 \u043B\u0435\u0432\u044B\u0439 \u0441\u0442\u0438\u043A \u0443\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u0442 \u0440\u0443\u043B\u0451\u043C, \u043F\u0440\u0430\u0432\u044B\u0439 \u2014 \u0432\u0437\u0433\u043B\u044F\u0434\u043E\u043C. \u041A\u0440\u0435\u0441\u0442\u043E\u0432\u0438\u043D\u0430 \u0432\u043D\u0438\u0437 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u043C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u0443. \u041F\u043E\u043A\u0430 \u043E\u043D\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u0430, LB \u0438 RB \u043C\u0435\u043D\u044F\u044E\u0442 \u043F\u0435\u0441\u043D\u0438, Y \u0443\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u0442 \u043F\u0430\u0443\u0437\u043E\u0439. RT \u0438 LT \u043E\u0442\u0432\u0435\u0447\u0430\u044E\u0442 \u0437\u0430 \u0433\u0430\u0437 \u0438 \u0442\u043E\u0440\u043C\u043E\u0437. A \u0437\u0430\u043F\u0443\u0441\u043A\u0430\u0435\u0442 \u0434\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u044C, X \u0432\u043A\u043B\u044E\u0447\u0430\u0435\u0442 \u0444\u0430\u0440\u044B, B \u2014 \u0449\u0451\u0442\u043A\u0438, \u043D\u0430\u0436\u0430\u0442\u0438\u0435 \u043F\u0440\u0430\u0432\u043E\u0433\u043E \u0441\u0442\u0438\u043A\u0430 \u2014 \u0440\u0443\u0447\u043D\u0438\u043A. \u0414\u043B\u044F \u0432\u0438\u0431\u0440\u0430\u0446\u0438\u0438 \u043D\u0443\u0436\u043D\u0430 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0430 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430 \u0438 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430. \u0421\u0438\u043B\u043E\u0432\u043E\u0435 \u0441\u043E\u043F\u0440\u043E\u0442\u0438\u0432\u043B\u0435\u043D\u0438\u0435 \u0440\u0443\u043B\u044F \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E.</p>",U()}if(M===4){f.innerHTML='<div class="title" style="margin-bottom:12px"><strong style="font-size:18px">\u041C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u0430</strong>'+A("toDeck","\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0432 \u0438\u0433\u0440\u0435 \xB7 "+S("KeyO"))+'</div><div class="title"><span id="song"></span><b>'+(t.playing?"\u0418\u0433\u0440\u0430\u0435\u0442":"\u041F\u0430\u0443\u0437\u0430")+"</b></div><p>\u041D\u0430\u0436\u043C\u0438 "+S("KeyO")+", \u0447\u0442\u043E\u0431\u044B \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u043C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u0443. \u041D\u0430\u0436\u043C\u0438 \u043D\u0430 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043F\u0435\u0441\u043D\u0438 \u0434\u043B\u044F \u0432\u044B\u0431\u043E\u0440\u0430 \u0438\u0437 \u0441\u043F\u0438\u0441\u043A\u0430. \u041A\u043B\u0430\u0432\u0438\u0448\u0438 "+S("BracketLeft")+" \u0438 "+S("BracketRight")+" \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u044E\u0442 \u0442\u0440\u0435\u043A\u0438, "+S("KeyK")+' \u0432\u043A\u043B\u044E\u0447\u0430\u0435\u0442 \u043F\u0430\u0443\u0437\u0443.</p><div class="pair">'+A("prev","\u041D\u0430\u0437\u0430\u0434")+A("pp",t.playing?"\u041F\u0430\u0443\u0437\u0430":"\u0418\u0433\u0440\u0430\u0442\u044C")+A("next","\u0414\u0430\u043B\u044C\u0448\u0435")+"</div><br>"+F("volume","\u0413\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u044C")+F("radioFx","\u042D\u0444\u0444\u0435\u043A\u0442 \u0440\u0430\u0434\u0438\u043E \xB7 FM")+'<p id="radioHelp">\u041F\u0440\u0438 0% \u0437\u0432\u0443\u043A \u0447\u0438\u0441\u0442\u044B\u0439. \u0427\u0435\u043C \u0432\u044B\u0448\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435, \u0442\u0435\u043C \u0441\u0438\u043B\u044C\u043D\u0435\u0435 \u0438\u0441\u043A\u0430\u0436\u0435\u043D\u0438\u044F \u0438 \u0448\u0443\u043C \u044D\u0444\u0438\u0440\u0430. \u041A\u043B\u0430\u0432\u0438\u0448\u0430 '+S("Digit2")+" \u0432\u043A\u043B\u044E\u0447\u0430\u0435\u0442 \u0438 \u043E\u0442\u043A\u043B\u044E\u0447\u0430\u0435\u0442 \u044D\u0444\u0444\u0435\u043A\u0442.</p>"+A("local","\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0430\u0443\u0434\u0438\u043E\u0444\u0430\u0439\u043B\u044B")+"<h2>\u0417\u0432\u0443\u043A \u0432 \u0441\u0430\u043B\u043E\u043D\u0435</h2>"+D("motorLevel","\u0414\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u044C",0,1.35,.05)+D("roadLevel","\u0414\u043E\u0440\u043E\u0433\u0430 \u0438 \u0432\u0435\u0442\u0435\u0440",0,1.35,.05)+D("fxLevel","\u041C\u0435\u0445\u0430\u043D\u0438\u0437\u043C\u044B \u0438 \u0443\u0434\u0430\u0440\u044B",0,1.35,.05)+"<p>\u041C\u0443\u0437\u044B\u043A\u0430 \u0441 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u0434\u043E \u0437\u0430\u043A\u0440\u044B\u0442\u0438\u044F \u0438\u0433\u0440\u044B. \u0417\u0432\u0443\u043A \u0432\u043E\u0437\u043E\u0431\u043D\u043E\u0432\u0438\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u0432\u044B\u0445\u043E\u0434\u0430 \u0438\u0437 \u043C\u0435\u043D\u044E.</p><p>"+t.audioError+"</p>",c("toDeck").onclick=()=>{h(!1),a("KeyO")},t.ym?(c("song").textContent="\u0412\u0445\u043E\u0434 AUX",c("song").nextElementSibling.textContent="\u042F\u043D\u0434\u0435\u043A\u0441",c("pp").parentElement.hidden=!0,c("pane").querySelector("[data-k=volume]").closest("label").hidden=!0,c("pane").querySelector("[data-k=radioFx]").closest("label").hidden=!0,c("radioHelp").hidden=!0,c("song").parentElement.nextElementSibling.textContent="\u0412 \u0434\u043E\u0440\u043E\u0433\u0435 \u043D\u0430\u0436\u043C\u0438 "+S("KeyO")+", \u0447\u0442\u043E\u0431\u044B \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u043F\u043B\u0435\u0435\u0440 \u042F\u043D\u0434\u0435\u043A\u0441\u0430. \u041E\u043D \u0432\u043E\u0441\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0438\u0442 \u043C\u0443\u0437\u044B\u043A\u0443 \u043D\u0430\u043F\u0440\u044F\u043C\u0443\u044E, \u0431\u0435\u0437 \u044D\u0444\u0444\u0435\u043A\u0442\u0430 FM.",c("local").insertAdjacentHTML("beforebegin",A("radioBack","\u0412\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043A \u043C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u0435")),c("radioBack").onclick=()=>p.disconnect()):c("song").textContent=t.track;for(let[z,$]of[["prev","BracketLeft"],["next","BracketRight"],["pp","KeyK"],["local","KeyL"]])c(z).onclick=()=>{a($,!0),x()}}M===5&&L(),v.scrollTop=q}function U(H){c("padinfo")&&(c("padinfo").textContent=H?H.id+" \xB7 "+H.axes.map((q,te)=>te+1+" = "+q.toFixed(2)).join("\u3000"):"\u041D\u0430\u0436\u043C\u0438 \u043B\u044E\u0431\u0443\u044E \u043A\u043D\u043E\u043F\u043A\u0443 \u043D\u0430 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0451\u043D\u043D\u043E\u043C \u0433\u0435\u0439\u043C\u043F\u0430\u0434\u0435 \u0438\u043B\u0438 \u0440\u0443\u043B\u0435.")}m.onclick=H=>{H.target.dataset.tab&&(M=Number(H.target.dataset.tab),_=null,v.scrollTop=0,x())},f.onclick=H=>{let q=H.target.closest("button");if(q?.dataset.part){let te=q.dataset.part;i[te]=Number(q.dataset.number),t.studio={fresh:"scent",texture:"wheel",gloves:"wheel",wrap:"wheel",seam:"wheel",inserts:"wood"}[te]||"cabin",s(),x();return}if(q?.dataset.inspect){t.studio=q.dataset.inspect,x();return}if(q?.id==="stockInterior"){Object.assign(i,Ca),t.studio="cabin",s(),x();return}if(H.target.dataset.sun){H.target.dataset.sun==="day"!==t.day&&a("Digit4",!0);return}if(H.target.dataset.view){H.target.dataset.view==="out"!==t.exterior&&(a("Digit3",!0),x());return}H.target.dataset.key&&(_=H.target.dataset.key,x())},f.oninput=H=>{let q=H.target,te=q.dataset.k;if(te){if(te==="radioFx"||te==="volume"){E.adjust(te,Number(q.value)),q.parentNode.querySelector("output").textContent=Math.round(100*i[te])+"%";return}if(i[te]=q.type==="checkbox"?q.checked:Number(q.value),te==="arcade"){s(),x();return}q.type==="range"&&(q.parentNode.querySelector("output").textContent=q.value+q.dataset.unit),t.preview=te.match(/^(left|rear|right)/)?.[1],t.volume=i.volume,s(),l()}};function J(H){if(!_)return!1;if(H!=="Escape"){let q=Object.keys(d).find(te=>(r[te]||te)===H);q&&(r[q]=r[_]||_),r[_]=H}return _=null,s(),x(),!0}c("play").onclick=()=>h(!1),c("settings").onclick=()=>h(!0),c("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{c("full").textContent="\u041D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E"}},document.onfullscreenchange=()=>c("full").textContent=document.fullscreenElement?"\u0412 \u043E\u043A\u043D\u043E":"\u0412\u043E \u0432\u0435\u0441\u044C \u044D\u043A\u0440\u0430\u043D";function ee(){let H=Math.hypot(n.speed,n.lateral)*3.6,q=H>8&&n.speed>1?Math.round(Math.abs(n.drift)*180/Math.PI):0,te=q>=4?"\u3000<strong>\u0417\u0430\u043D\u043E\u0441 "+q+"\xB0</strong>":"";c("read").innerHTML="<strong>"+Math.round(H)+" \u043A\u043C/\u0447</strong>\u3000"+(n.gear===0?"N":n.gear<0?"R":n.gear)+"\u3000"+(i.manual?"\u041C\u041A\u041F\u041F":"\u0410\u0432\u0442\u043E")+"\u3000"+g[n.wheels[0].surface]+te,c("tip").textContent=n.disabled?S("KeyM")+"  \u0440\u0435\u043C\u043E\u043D\u0442":(n.running?"":S("Enter")+"  \u0437\u0430\u0436\u0438\u0433\u0430\u043D\u0438\u0435\u3000"+S("KeyW")+"  \u043F\u043E\u0435\u0445\u0430\u0442\u044C\u3000")+S("KeyF")+"  \u0444\u0430\u0440\u044B\u3000"+S("KeyE")+"  \u0449\u0451\u0442\u043A\u0438\u3000"+S("Digit3")+"  \u043A\u0430\u043C\u0435\u0440\u0430\u3000"+S("Digit4")+(t.day?"  \u043D\u043E\u0447\u044C\u3000":"  \u0434\u0435\u043D\u044C\u3000")+S("Digit5")+"  \u0441\u0430\u043B\u043E\u043D\u3000"+S("KeyO")+"  \u043C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u0430\u3000"+S("Tab")+(t.exterior?"  \u043D\u0430\u0437\u0430\u0434\u3000":"  \u0437\u0435\u0440\u043A\u0430\u043B\u043E\u3000")+S("Digit0")+"  \u043F\u0430\u0440\u043A\u043E\u0432\u043A\u0430\u3000"+S("KeyH")+"  \u0441\u043A\u0440\u044B\u0442\u044C"}return{pad:U,capture:J,refresh:x,status:ee,ym:p,deck:E,open(H=0){M=H,_=null,c("pause").hidden=!1,x(),v.scrollTop=t.studio==="scent"?v.scrollHeight:0},close(){c("pause").hidden=!0,c("pause").classList.remove("studio"),_=null},hud(H){c("hud").hidden=!H}}}async function r1(){let i=V=>document.getElementById(V),e=Math.PI/180,t=(V,ve,Oe)=>V+(ve-V)*Oe,n={...Ca,day:!0,brightness:100,seat:1.5,height:0,back:0,fov:66,pitch:9.5,sens:1,motion:.88,bank:5,grain:1.55,precip:1.65,chaseDist:6.1,chaseLift:2.15,exterior:!1,blur:.55,trail:!0,shake:.84,lead:!0,dead:.09,curve:1,quality:2,adaptive:!0,manual:!1,rear:0,rearY:0,left:0,leftY:0,right:0,rightY:0,motorLevel:1,fxLevel:.85,roadLevel:.92,volume:.48,radioFx:.67,wheel:!1,steerAxis:0,gasAxis:2,brakeAxis:3,clutchAxis:-1,invert:!0,haptic:.54,arcade:!0,sport:!0},r={};try{r=JSON.parse(localStorage.getItem("N5-03")||"{}")}catch{}let s=r.keys||{},a={...n,...r.opt};au(a),!r.v32&&a.grain===.6&&(a.grain=n.grain),!r.v33&&a.chaseDist===6.7&&a.chaseLift===2.55&&(a.chaseDist=n.chaseDist,a.chaseLift=n.chaseLift);function o(){try{localStorage.setItem("N5-03",JSON.stringify({opt:a,keys:s,v32:!0,v33:!0}))}catch{}}let l={day:a.day,brightness:a.brightness/100,exterior:a.exterior,time:0,clock:a.day?"12:17":"02:17",light:0,window:0,heat:0,defrost:!1,turn:0,blink:!1,wiper:0,wipe:0,wash:0,sweep:0,lamp:0,cold:!1,traffic:0,paused:!1,playing:!1,volume:a.volume,radioFx:a.radioFx,deck:!1,track:"",radioTouch:0,gas:0,hand:0,quality:a.quality};document.querySelector("#boot b").textContent=l.clock;function h(){let V=(l.day?737:137)+Math.floor(l.time/60);l.clock=String(Math.floor(V/60)%24).padStart(2,"0")+":"+String(V%60).padStart(2,"0")}let u=i("game").getContext("webgl2",{antialias:!0,powerPreference:"high-performance",alpha:!1});if(!u)throw i("fail").hidden=!1,Error("WebGL 2");let c=new ha({canvas:i("game"),context:u,antialias:!0});c.autoClear=!1,c.shadowMap.enabled=!0,c.shadowMap.type=Vl;let f=gu(c),m=pu(c),g=du(),v=Xu(l,a),p=new Set,d=!1,y=!1,M=!1,_=null,O=null;function S(V){if(V.metaKey||V.ctrlKey||V.altKey)return;let ve=At(V);["KeyO","KeyY","KeyK","Digit5"].includes(E(ve))&&!V.repeat&&(O=E(ve)),E(ve)==="Digit4"&&!V.repeat&&(d=!d),E(ve)==="Enter"&&!V.repeat&&(y=!0),E(ve)==="Digit0"&&!V.repeat&&(M=!0),["Digit3","Digit1"].includes(E(ve))&&!V.repeat&&(_=E(ve)),p.add(ve);try{v.unlock()}catch{}}function E(V){return Object.keys(s).find(ve=>s[ve]===V)||V}function k(V){p.delete(At(V))}function A(){p.clear(),d=y=M=!1,_=O=null}addEventListener("keydown",S,!0),addEventListener("keyup",k,!0),addEventListener("blur",A),Gu().catch(()=>{});let D=await ku(),C=qu(D.road.surface,D.town.nearby,(V,ve,Oe,ot)=>{v.fx("impact",V),Te=Math.max(Te,V),$e=ve,Ae=ot});C.reset(0,105,0);let F=hu(D.town.nearby),b=fu(D.scene,D.u),R=lu(D,b);b.root.visible=!1;let L=new Nn,x=new Vt(64,1,.015,7),U=new Vt(64,1,.045,182),J={},ee=[],H={};for(let[V,ve,Oe,ot]of[["rear",640,180,20],["left",384,220,36],["right",384,220,36]]){let lt=J[V]=new jt(ve,Oe);H[V]=lt.texture,ee.push({id:V,cam:new Vt(ot,ve/Oe,.12,180),tex:lt})}let q=bu(L),te=await Wu(L,H),G=Yu(L,f),z=vu(c,L);f.cover(L,x);let $,B,Y=0,he=!0,Se=mu(V=>{let ve=V/Math.max($,B);c.setDrawingBufferSize($,B,ve),l.renderWidth=c.domElement.width});function Ge(){$=innerWidth,B=innerHeight,l.quality=a.quality,l.brightness=a.brightness/100,Se.configure(Math.max($,B)*(devicePixelRatio||1),a),x.aspect=U.aspect=$/B,he=!0}addEventListener("resize",Ge),Ge();let ce=!1,ye=!1,N=new Set,Re=!1,fe=-1,Ee=0,de=0,Le=0,me=0,P=0,w=0,W=!1,X=0,oe=null,re=[],Pe=!1,be=0,Te=0,$e=1,Ae="",De=0,He=0,Xe=0,Fe=0,qe=Ju({opt:a,preset:n,s:l,car:C,maps:s,save:o,action:ue,world:D,resize:Ge,pause:_e,sound:v}),Qe={KeyW:"ArrowUp",KeyS:"ArrowDown",KeyA:"ArrowLeft",KeyD:"ArrowRight"},ut=V=>N.has(s[V]||V)||!!Qe[V]&&N.has(Qe[V])&&!Object.values(s).includes(Qe[V]);function j(){C.disabled||!C.running&&!C.starting&&(a.manual||(C.gear=1),C.ignite(),l.light||(l.light=1))}function Ie(V){l.deck=V,W=V&&!l.exterior&&!l.ym&&Math.abs(C.speed)<1,W&&(de=Le=X=0),qe.deck.show()}function le(){Ie(!1),de=Le=X=0,N.delete(s.Tab||"Tab")}function xe(V){l.exterior=a.exterior=!!V,le(),P=w=me=0,F.reset(),he=!0,o()}function _e(V=!l.paused,ve=0,Oe=null){l.paused=V,ye=!1,N.clear(),He=0,X=0,he=!0,l.preview=null,l.studio=Oe,l.paused?(Ie(!1),qe.open(ve)):(qe.close(),Ye.focus({preventScroll:!0})),v.update(0,C)}function ue(V,ve=!1){if(ve&&(V==="ArrowUp"||V==="ArrowDown")&&(V=V==="ArrowUp"?"Period":"Comma"),V==="Escape"){l.deck?qe.deck.fold()||Ie(!1):_e();return}if(l.paused&&!ve)return;if(V==="KeyY"){_e(!0,4);return}if(V==="Digit5"){_e(!0,5,ve?"scent":"cabin");return}let Oe=["KeyK","BracketLeft","BracketRight","Minus","Equal","Digit2"];if(l.ym&&Oe.includes(V)){Ie(!0);return}switch(Oe.includes(V)&&(l.radioKey=V),V){case"KeyW":case"KeyS":case"ArrowUp":case"ArrowDown":j();return;case"KeyA":case"KeyD":case"Space":case"ShiftLeft":case"Tab":return;case"Enter":C.ignite();break;case"KeyF":l.light=l.light?0:1;break;case"KeyG":l.light=l.light===2?1:2;break;case"KeyQ":case"KeyR":case"KeyV":{let ot=V==="KeyQ"?-1:V==="KeyR"?1:2;l.turn=ot===l.turn?0:ot,Pe=!1,be=l.time;break}case"KeyE":fe<0&&(fe=0);break;case"KeyT":l.wash=1.5,fe=Math.max(fe,0),v.fx("washer");break;case"KeyC":l.wiper=(l.wiper+1)%4,l.wiper&&fe<0&&(fe=0);break;case"KeyB":l.heat=(l.heat+1)%4;break;case"KeyN":l.defrost=!l.defrost;break;case"KeyZ":case"KeyX":De=V==="KeyZ"?1:0,He=ve?0:l.time+.001;break;case"KeyH":Re=!Re,qe.hud(Re);return;case"Digit4":l.day=a.day=!l.day,h(),he=!0,o(),l.paused&&qe.refresh();return;case"Digit3":xe(!l.exterior);return;case"Digit1":xe(!1);return;case"KeyO":Ie(!l.deck);break;case"Digit2":qe.deck.flip();break;case"KeyI":le();return;case"KeyK":v.toggle(),l.radioTouch=.6;break;case"BracketLeft":case"BracketRight":v.next(V==="BracketLeft"?-1:1),l.radioTouch=.6;break;case"Minus":case"Equal":qe.deck.adjust("volume",a.volume+(V==="Minus"?-.05:.05));break;case"KeyL":i("songs").click();return;case"Period":case"Comma":a.manual=!0,C.shift(V==="Period"?1:-1),o();break;case"KeyU":a.manual=!a.manual,o();break;case"KeyJ":v.fx("horn");return;case"KeyM":we(!1);break;case"KeyP":we(!0);break;case"Digit0":we("parking");break;default:return}Oe.includes(V)&&qe.deck.notice(V),v.fx("click")}function we(V){if(V==="parking")C.reset(8,50,Math.PI/2),l.light=1,l.turn=0,C.ignite();else if(V)C.reset(0,105,0),l.light=0,l.turn=0;else{let ve=null,Oe=1/0;for(let ot of D.road.paths)for(let lt of ot.a){let Et=(lt.x-C.x)**2+(lt.z-C.z)**2;Et<Oe&&!D.town.nearby(lt.x,lt.z).some(pt=>(lt.x-pt.x)**2+(lt.z-pt.z)**2<(pt.r+2.45)**2)&&(ve=lt,Oe=Et)}if(ve){let ot=ve.yaw;Math.cos(ot-C.yaw)<0&&(ot+=Math.PI),C.reset(ve.x,ve.z,ot)}else C.reset(0,105,0);C.ignite()}Te=me=P=w=0,g.reset(),F.reset(),le(),he=!0}function At(V){if(/^Numpad[012345]$/.test(V.code))return"Digit"+V.code.at(-1);if(V.code&&V.code!=="Unidentified")return V.code==="NumpadEnter"?"Enter":V.code;let ve=(V.key||"").toLowerCase(),Oe="\u0439\u0446\u0443\u043A\u0435\u043D\u0433\u0448\u0449\u0437\u0444\u044B\u0432\u0430\u043F\u0440\u043E\u043B\u0434\u044F\u0447\u0441\u043C\u0438\u0442\u044C".indexOf(ve);return Oe>=0&&ve?"Key"+"QWERTYUIOPASDFGHJKLZXCVBNM"[Oe]:/^[a-z]$/.test(ve)?"Key"+ve.toUpperCase():["\u0445","\u044A","[","]","-","=","+"].includes(ve)?{\u0445:"BracketLeft",\u044A:"BracketRight","[":"BracketLeft","]":"BracketRight","-":"Minus","=":"Equal","+":"Equal"}[ve]:/^[012345]$/.test(ve)?"Digit"+ve:ve===" "?"Space":V.key||""}addEventListener("keydown",V=>{if(V.metaKey||V.altKey||V.ctrlKey)return;let ve=At(V);if(qe.capture(ve)){V.preventDefault();return}if(ye&&["KeyW","KeyS","ArrowUp","ArrowDown","Enter","Digit0","KeyP","KeyM"].includes(E(ve))&&_e(!1),l.paused&&ve!=="Escape"){!V.repeat&&V.target.id!=="musicUrl"&&(E(ve)==="Digit4"?(V.preventDefault(),ue("Digit4",!0)):E(ve)==="Digit5"?(V.preventDefault(),l.studio?_e(!1):_e(!0,5)):E(ve)==="KeyY"?(V.preventDefault(),_e(!1)):E(ve)==="KeyO"&&i("toDeck")&&(V.preventDefault(),_e(!1),ue("KeyO")));return}V.preventDefault();let Oe=N.has(ve);N.add(ve),(!Oe||["Minus","Equal"].includes(E(ve)))&&ue(E(ve));try{v.unlock()}catch{}},!0),addEventListener("keyup",V=>{let ve=At(V);N.delete(ve),["KeyX","KeyZ"].includes(E(ve))&&He&&(l.time-He>.25&&(De=l.window),He=0)},!0),i("songs").onchange=V=>{V.target.files.length&&(l.ym&&qe.ym.disconnect(),v.load(V.target.files),l.radioKey="KeyL",l.radioTouch=.6,qe.deck.library(),l.paused?qe.refresh():qe.deck.show()),V.target.value=""};let gt=null,ft=new Ma;function mt(V){return l.exterior?null:(ft.setFromCamera(new et(V.clientX/$*2-1,1-V.clientY/B*2),x),te.pick(ft))}let Ye=i("game");if(Ye.tabIndex=0,Ye.focus({preventScroll:!0}),removeEventListener("keydown",S,!0),removeEventListener("keyup",k,!0),removeEventListener("blur",A),!document.hidden){d&&ue("Digit4"),_&&ue(_),M?ue("Digit0"):y&&ue("Enter");for(let V of p)["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowLeft","ArrowDown","ArrowRight","Space","ShiftLeft"].includes(E(V))&&(N.add(V),ue(E(V)));O&&ue(O)}p.clear(),Ye.oncontextmenu=V=>V.preventDefault();let Bt;Ye.addEventListener("wheel",V=>{if(l.paused||V.ctrlKey||V.metaKey)return;if(!l.exterior){!l.ym&&["Equal","Minus","BracketLeft","BracketRight","KeyK","KeyO","KeyL"].includes(mt(V))&&qe.deck.wheel(V);return}V.preventDefault();let ve=V.deltaY*(V.deltaMode===1?12:1);a.chaseDist=Math.round(100*Tt(a.chaseDist+ve*.007,4.7,9.5))/100,clearTimeout(Bt),Bt=setTimeout(o,330)},{passive:!1}),Ye.onpointerleave=()=>qe.deck.hint(),Ye.onpointerdown=V=>{if(qe.deck.hint(),!l.paused){if(Ye.focus({preventScroll:!0}),v.unlock(),V.button===2){le();return}gt={x:V.clientX,y:V.clientY,dist:0},Ye.setPointerCapture(V.pointerId)}},Ye.onpointermove=V=>{if(l.paused)return;if(!gt){let ot=mt(V);Ye.style.cursor=ot?"pointer":"grab",qe.deck.hint(V,ot);return}let ve=V.clientX-gt.x,Oe=V.clientY-gt.y;gt.x=V.clientX,gt.y=V.clientY,gt.dist+=Math.abs(ve)+Math.abs(Oe),!(gt.dist<3)&&(Ye.style.cursor="grabbing",W&&(de=.14*me,Le=.35*me,W=!1),de+=ve*.0041*a.sens,Le=Tt(Le+Oe*.0035*a.sens,-1.48,1.24),X=V.clientX<5?-1:V.clientX>$-5?1:0)},Ye.onpointerup=V=>{if(!l.paused&&gt?.dist<4){let ve=mt(V);ve&&ue(ve,!0)}gt=null,X=0,Ye.style.cursor="grab"},Ye.onpointercancel=()=>{gt=null,X=0},addEventListener("blur",()=>{N.clear(),gt=null,X=0;function V(){(C.running||C.starting)&&!l.paused&&(_e(!0),ye=!0)}l.ym&&l.deck?setTimeout(()=>{document.hasFocus()||V()},0):V()}),addEventListener("visibilitychange",()=>{document.hidden&&!l.paused&&(_e(!0),ye=!0),Xe=0});function Nt(){try{oe=Array.from(navigator.getGamepads?.()||[]).find(Boolean)}catch{return}if(!oe)return;let V=oe.buttons,ve={0:"Enter",1:"KeyE",2:"KeyF",3:"KeyK",4:"Comma",5:"Period",8:"KeyM",9:"Escape",10:"KeyI",12:"KeyG",13:"KeyO",14:"KeyQ",15:"KeyR"};l.deck&&!l.ym&&(ve[4]="BracketLeft",ve[5]="BracketRight");for(let Oe in ve){let ot=V[Oe]?.pressed;ot&&!re[Oe]&&(v.unlock(),ue(ve[Oe])),re[Oe]=ot}if(Y%5===0&&a.haptic&&!l.paused){let Oe=oe.vibrationActuator,ot=Tt(.4*C.rumble+Te+Math.abs(C.feedback||0)*.6),lt=Tt(.55*C.slip+.08*C.rumble);if(Oe?.playEffect&&ot+lt>.04)try{Oe.playEffect("dual-rumble",{duration:95,strongMagnitude:ot*a.haptic,weakMagnitude:lt*a.haptic}).catch(()=>{})}catch{}}}function Gt(){let V=oe?.buttons,ve=oe?.axes,Oe=!!oe&&a.wheel,ot=ne=>Math.sign(ne)*Tt((Math.abs(ne)-a.dead)/(1-a.dead)),lt=ne=>ne<0||ve?.[ne]===void 0?0:Tt((1+(a.invert?-1:1)*ve[ne])*.5),Et=ot(ve?.[Oe?a.steerAxis:0]||0),pt=Number(ut("KeyD"))-Number(ut("KeyA")),Mt=ut("KeyD")||ut("KeyA"),I=Tt((Mt?pt:Et)*a.curve,-1,1),Q=V?.[7]?.value>.05||V?.[6]?.value>.05||Oe&&lt(a.gasAxis)>.55;return Q&&!ce&&j(),ce=Q,{steer:I,keys:!Oe&&(Mt||Math.abs(Et)<.001),gas:ut("KeyW")?1:Oe?lt(a.gasAxis):V?.[7]?.value||0,brake:ut("KeyS")?1:Oe?lt(a.brakeAxis):V?.[6]?.value||0,hand:ut("Space")?1:V?.[11]?.value||0,clutch:ut("ShiftLeft")?1:Oe?lt(a.clutchAxis):0,manual:a.manual,wheel:Oe,arcade:a.arcade,sport:a.sport,trail:a.trail}}function fn(V,ve){D.town.tick(V),C.step(V,ve),D.pack.tick(C,V),D.pack.convoy(C,D.town.traffic,D.road.surface),(Math.abs(C.x)>306||Math.abs(C.z+60)>306)&&we(!1),l.gas=C.throttle,l.hand=C.hand,l.repairKey=(s.KeyM||"KeyM").replace(/^Key|^Digit/,""),l.time+=V,Te*=Math.exp(-V*5);let Oe=pt=>1-Math.exp(-V*pt);l.turn&&l.turn!==2&&(l.turn*C.steer>.035&&(Pe=!0),Pe&&C.steer*l.turn<.012&&(l.turn=0)),l.blink=!!l.turn&&(l.time-be)%.84<.42,l.window+=Tt(De-l.window,-V*.54,V*.54),l.wash=Math.max(0,l.wash-V),fe<0?(Ee-=V,(l.wash>0||l.wiper&&Ee<=0)&&(fe=0)):(fe+=V*(l.wiper===3?1.52:1.01),fe>=1&&(fe=-1,Ee=l.wiper===1?3.3:.076)),l.wipe=l.sweep=fe<0?0:Math.sin(Math.PI*fe)**2,l.radioTouch=Math.max(0,l.radioTouch-V),W&&(Math.abs(C.speed)>1.4||ve.gas>.1)&&(W=!1),me+=((W?1:0)-me)*Oe(8);let ot=ut("Tab")?1:0;w+=((ot-P)*21*21-42*w)*V,P+=w*V,Math.abs(ot-P)<1e-4&&(P=ot,w=0),g.tick(V,C,l),l.exterior&&F.tick(V,C);let lt=oe&&!a.wheel&&oe.axes[2]||0,Et=oe&&!a.wheel&&oe.axes[3]||0;de+=V*a.sens*(X*2.25+(Math.abs(lt)>.18?lt*2.74:0)),Math.abs(Et)>.18&&(Le=Tt(Le+V*Et*2.2,-1.48,1.24)),h()}function nn(V){let ve=Math.sin(C.yaw),Oe=Math.cos(C.yaw),ot=Te*a.shake,lt=a.motion,Et=l.time,pt=g.pose,Mt=1-me,I=a.lead?pt.look:0,Q=pt.bank*e*a.bank*Mt*(1-.91*P),ne=de+I,se=a.pitch*e+Le+lt*pt.nod+Q*Math.sin(ne)*.66+ot*.047*Math.sin(Et*77),Z=pt.side*lt+$e*ot*.036*Math.sin(Et*53),Ce=a.height*.01+lt*(pt.lift+pt.breath)+ot*.039*Math.sin(Et*78),Ne=(a.seat+a.back*.49)*.01+pt.surge*lt;Z+=.295*us.smoothstep(-Math.cos(ne),.15,.98),Z=t(Z,.255,me),Ce=t(Ce,0,me),Ne=t(Ne,0,me);let Me=t(se,.49,me);ne=t(ne,.14,me);let Ue=pt.focus*Math.min(1,a.motion*1.15);if(x.fov=U.fov=t(Math.max(a.fov+Ue,2*Math.atan(.79/x.aspect)/e),Math.max(30,2*Math.atan(.28/x.aspect)/e),me),P>0){let tt=Math.atan2(.248192-Z,.48384+Ne),Ct=Math.atan2(Ce-.12096,Math.hypot(.248192-Z,.48384+Ne)),it=tt-ne;ne+=Math.atan2(Math.sin(it),Math.cos(it))*P,Me=t(Me,Ct+.056,P),x.fov=U.fov=t(x.fov,Math.max(24,2*Math.atan(.264/x.aspect)/e),P)}if(x.fov=U.fov=Math.min(114,x.fov),l.paused&&l.preview){let tt={left:[-.52,.16],right:[1.24,.11],rear:[.69,-.214]}[l.preview];tt&&([ne,Me]=tt,x.fov=U.fov=43,Z=Ce=Ne=0)}if(l.studio&&l.paused){let tt=i("pause").getBoundingClientRect(),Ct=tt.width>$*.92,it=Ct?0:tt.width,Ve=Ct?tt.height:0,Ft={cabin:[.01,.021,.081,.254,.39,61,.724],wheel:[0,-.076,.046,0,.399,48,.522],scent:[.059,.022,.005,.381,.066,16,.146],wood:[.242,-.024,.016,.208,.47,41,.397]}[l.studio],xt,ie;[Z,Ce,Ne,ne,Me,xt,ie]=Ft,x.fov=U.fov=Math.min(125,2*Math.atan(Math.max(Math.tan(.5*xt*e)*B/(B-Ve),ie*B/($-it)))/e);for(let ae of[x,U])ae.setViewOffset($,B,it*.5,Ve*.5,$,B)}else x.view?.enabled&&(x.clearViewOffset(),U.clearViewOffset());x.updateProjectionMatrix(),U.updateProjectionMatrix(),x.position.set(Z,Ce,Ne),x.rotation.set(-Me,-ne,l.studio?0:(l.preview?0:Q*Math.cos(ne))+ot*.035*Math.sin(Et*67),"YXZ");let ke=l.exterior&&!(l.paused&&(l.preview||l.studio)),je=ke&&F.update(U,C,a,pt,V,de,Le,ut("Tab"),ot,Et),Be=(tt,Ct,it,Ve)=>tt.position.set(C.x+Oe*Ct-ve*Ve,it,C.z+ve*Ct+Oe*Ve);ke||(Be(U,Z-.335,1.254+Ce+C.heave,Ne+.1),U.rotation.set(-Me,-ne-C.yaw,x.rotation.z+Math.max(-.012,Math.min(.012,C.roll*.21))*lt*Math.cos(ne),"YXZ")),D.update(V,C,l),D.pack.upload(c,C),D.shadows(c,C,l,Y),b.update(V,C,l,ke,a),R(c,C,l,ke),G(V,l,C,a.precip),z(l),q(C),te.update(V,C,l,a),v.update(V,C);let nt=a.quality===0?6:3;if(!ke)for(let tt=0;tt<3;tt++){let{id:Ct,tex:it,cam:Ve}=ee[tt];!he&&Y%nt!==tt&&!(tt===0&&P>.24)||(Be(Ve,[0,-.88,.88][tt],tt?1.13:1.35,tt?-.5:1.97),Ve.rotation.set(-.114+a[Ct+"Y"]*e,-C.yaw+Math.PI+[0,-.255,.255][tt]-a[Ct]*e,0,"YXZ"),D.draw(Ve,!0,l.quality),c.setRenderTarget(it),c.clear(),c.render(D.scene,Ve))}let bt=he||je;he=!1,D.reflect(c,U,C,l,Y),D.draw(U,!1,l.quality),f(D.scene,U,l,V,bt?0:a.blur,ke),ke||(c.clearDepth(),c.render(L,x)),m(l,a.grain),qe.deck.update(),Re&&qe.status(),Y<3&&(i("boot").hidden=!0)}function at(V){requestAnimationFrame(at);let ve=Xe?Tt((V-Xe)/1e3,0,.22):.016;if(Xe=V,Y++,Nt(),l.paused){he&&nn(0),Y%18===0&&qe.pad(oe);return}Y>=10&&Se.count(ve),Fe+=ve;let Oe=Gt();for(;Fe+1e-11>=1/120;)fn(1/120,Oe),Fe-=1/120;nn(ve)}requestAnimationFrame(at)}r1().catch(i=>{document.getElementById("boot").hidden=!0;let e=document.getElementById("fail");e.hidden=!1,e.textContent="\u041D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u0438\u0433\u0440\u0443. "+i.message,console.error(i)});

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
