(()=>{var Np=0,td=1,Up=2;var sc=1,Op=2,Ha=3,rs=0,Rn=1,Tn=2,Ci=0,ka=1,yn=2,nd=3,id=4,Bp=5;var Nr=100,Hp=101,kp=102,zp=103,Gp=104,Vp=200,Wp=201,qp=202,Xp=203,sd=204,rd=205,jp=206,Kp=207,Yp=208,Jp=209,Zp=210,$p=211,Qp=212,e0=213,t0=214,_l=0,yl=1,vl=2,_a=3,Ml=4,El=5,Sl=6,Tl=7,Yl=0,n0=1,i0=2,ki=0,rc=1,ac=2,oc=3,Qn=4,cc=5,lc=6,hc=7,Hu="attached",s0="detached",ad=300,js=301,Ur=302,Jl=303,Zl=304,uc=306,Ji=1e3,wi=1001,ya=1002,xn=1003,$l=1004;var Or=1005;var _n=1006,za=1007;var zi=1008;var oi=1009,od=1010,cd=1011,Ga=1012,Ql=1013,Gi=1014,xi=1015,Bn=1016,eh=1017,th=1018,Va=1020,ld=35902,hd=35899,ud=1021,dd=1022,_i=1023,Zi=1026,Ks=1027,nh=1028,ih=1029,Ys=1030,sh=1031;var rh=1033,dc=33776,fc=33777,pc=33778,mc=33779,ah=35840,oh=35841,ch=35842,lh=35843,hh=36196,uh=37492,dh=37496,fh=37488,ph=37489,gc=37490,mh=37491,gh=37808,bh=37809,xh=37810,_h=37811,yh=37812,vh=37813,Mh=37814,Eh=37815,Sh=37816,Th=37817,wh=37818,Ah=37819,Rh=37820,Ch=37821,Ph=36492,Ih=36494,Lh=36495,Dh=36283,Fh=36284,bc=36285,Nh=36286;var _r=2300,yr=2301,gl=2302,ku=2303,zu=2400,Gu=2401,Vu=2402,r0=2500;var fd=0,xc=1,Wa=2,a0=3200;var _c=0,o0=1,Cs="",Wt="srgb",Zn="srgb-linear",Co="linear",zt="srgb";var bl=7680;var c0=519,l0=512,h0=513,u0=514,Uh=515,d0=516,f0=517,Oh=518,p0=519,pd=35044;var md="300 es",Oi=2e3,va=2001;function qm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Xm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ma(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function m0(){let i=Ma("canvas");return i.style.display="block",i}var zf={},Ea=null;function Po(...i){let e="THREE."+i.shift();Ea?Ea("log",e,...i):console.log(e,...i)}function g0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function at(...i){i=g0(i);let e="THREE."+i.shift();if(Ea)Ea("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function pt(...i){i=g0(i);let e="THREE."+i.shift();if(Ea)Ea("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function xr(...i){let e=i.join(" ");e in zf||(zf[e]=!0,at(...i))}function b0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var x0={[_l]:yl,[vl]:Sl,[Ml]:Tl,[_a]:El,[yl]:_l,[Sl]:vl,[Tl]:Ml,[El]:_a},$i=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gf=1234567,ba=Math.PI/180,vr=180/Math.PI;function Ai(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gn[i&255]+Gn[i>>8&255]+Gn[i>>16&255]+Gn[i>>24&255]+"-"+Gn[e&255]+Gn[e>>8&255]+"-"+Gn[e>>16&15|64]+Gn[e>>24&255]+"-"+Gn[t&63|128]+Gn[t>>8&255]+"-"+Gn[t>>16&255]+Gn[t>>24&255]+Gn[n&255]+Gn[n>>8&255]+Gn[n>>16&255]+Gn[n>>24&255]).toLowerCase()}function Ct(i,e,t){return Math.max(e,Math.min(t,i))}function gd(i,e){return(i%e+e)%e}function jm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Km(i,e,t){return i!==e?(t-i)/(e-i):0}function wo(i,e,t){return(1-t)*i+t*e}function Ym(i,e,t,n){return wo(i,e,1-Math.exp(-t*n))}function Jm(i,e=1){return e-Math.abs(gd(i,e*2)-e)}function Zm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function $m(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Qm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function eg(i,e){return i+Math.random()*(e-i)}function tg(i){return i*(.5-Math.random())}function ng(i){i!==void 0&&(Gf=i);let e=Gf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ig(i){return i*ba}function sg(i){return i*vr}function rg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function ag(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function og(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function cg(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),d=r((e-n)/2),u=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*d,c*u,o*l);break;case"YZY":i.set(c*u,o*h,c*d,o*l);break;case"ZXZ":i.set(c*d,c*u,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*f,o*h,o*l);break;default:at("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ui(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Yt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var ei={DEG2RAD:ba,RAD2DEG:vr,generateUUID:Ai,clamp:Ct,euclideanModulo:gd,mapLinear:jm,inverseLerp:Km,lerp:wo,damp:Ym,pingpong:Jm,smoothstep:Zm,smootherstep:$m,randInt:Qm,randFloat:eg,randFloatSpread:tg,seededRandom:ng,degToRad:ig,radToDeg:sg,isPowerOfTwo:rg,ceilPowerOfTwo:ag,floorPowerOfTwo:og,setQuaternionFromProperEuler:cg,normalize:Yt,denormalize:Ui},Md=class Md{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Md.prototype.isVector2=!0;var he=Md,Dn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],g=r[a+2],y=r[a+3];if(d!==y||c!==u||l!==f||h!==g){let m=c*u+l*f+h*g+d*y;m<0&&(u=-u,f=-f,g=-g,y=-y,m=-m);let p=1-o;if(m<.9995){let b=Math.acos(m),_=Math.sin(b);p=Math.sin(p*b)/_,o=Math.sin(o*b)/_,c=c*p+u*o,l=l*p+f*o,h=h*p+g*o,d=d*p+y*o}else{c=c*p+u*o,l=l*p+f*o,h=h*p+g*o,d=d*p+y*o;let b=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=b,l*=b,h*=b,d*=b}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*d+c*f-l*u,e[t+1]=c*g+h*u+l*d-o*f,e[t+2]=l*g+h*f+o*u-c*d,e[t+3]=h*g-o*d-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),u=c(n/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"YZX":this._x=u*h*d+l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d-u*f*g;break;case"XZY":this._x=u*h*d-l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d+u*f*g;break;default:at("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ed=class Ed{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return hu.copy(this).projectOnVector(e),this.sub(hu)}reflect(e){return this.sub(hu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ed.prototype.isVector3=!0;var A=Ed,hu=new A,Vf=new Dn,Sd=class Sd{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],y=s[0],m=s[3],p=s[6],b=s[1],_=s[4],x=s[7],E=s[2],S=s[5],R=s[8];return r[0]=a*y+o*b+c*E,r[3]=a*m+o*_+c*S,r[6]=a*p+o*x+c*R,r[1]=l*y+h*b+d*E,r[4]=l*m+h*_+d*S,r[7]=l*p+h*x+d*R,r[2]=u*y+f*b+g*E,r[5]=u*m+f*_+g*S,r[8]=u*p+f*x+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*a-o*l,u=o*c-h*r,f=l*r-a*c,g=t*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=d*y,e[1]=(s*l-h*n)*y,e[2]=(o*n-s*a)*y,e[3]=u*y,e[4]=(h*t-s*c)*y,e[5]=(s*r-o*t)*y,e[6]=f*y,e[7]=(n*c-l*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return xr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(uu.makeScale(e,t)),this}rotate(e){return xr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(uu.makeRotation(-e)),this}translate(e,t){return xr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(uu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Sd.prototype.isMatrix3=!0;var Et=Sd,uu=new Et,Wf=new Et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qf=new Et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lg(){let i={enabled:!0,workingColorSpace:Zn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===zt&&(s.r=ys(s.r),s.g=ys(s.g),s.b=ys(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===zt&&(s.r=xa(s.r),s.g=xa(s.g),s.b=xa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Cs?Co:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return xr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return xr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Zn]:{primaries:e,whitePoint:n,transfer:Co,toXYZ:Wf,fromXYZ:qf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:e,whitePoint:n,transfer:zt,toXYZ:Wf,fromXYZ:qf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}}),i}var At=lg();function ys(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Qr,wl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Qr===void 0&&(Qr=Ma("canvas")),Qr.width=e.width,Qr.height=e.height;let s=Qr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Qr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ma("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ys(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ys(t[n]/255)*255):t[n]=ys(t[n]);return{data:t,width:e.width,height:e.height}}else return at("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},hg=0,Sa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=Ai(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(du(s[a].image)):r.push(du(s[a]))}else r=du(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function du(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(at("Texture: Unable to serialize Texture."),{})}var ug=0,fu=new A,An=class i extends $i{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=wi,s=wi,r=_n,a=zi,o=_i,c=oi,l=i.DEFAULT_ANISOTROPY,h=Cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=Ai(),this.name="",this.source=new Sa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(fu).x}get height(){return this.source.getSize(fu).y}get depth(){return this.source.getSize(fu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){at(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){at(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ad)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ji:e.x=e.x-Math.floor(e.x);break;case wi:e.x=e.x<0?0:1;break;case ya:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ji:e.y=e.y-Math.floor(e.y);break;case wi:e.y=e.y<0?0:1;break;case ya:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=ad;An.DEFAULT_ANISOTROPY=1;var Td=class Td{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],g=c[9],y=c[2],m=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,x=(f+1)/2,E=(p+1)/2,S=(h+u)/4,R=(d+y)/4,v=(g+m)/4;return _>x&&_>E?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=S/n,r=R/n):x>E?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=S/s,r=v/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=R/r,s=v/r),this.set(n,s,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(d-y)/b,this.z=(u-h)/b,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this.w=Ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this.w=Ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Td.prototype.isVector4=!0;var Jt=Td,Al=class extends $i{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Jt(0,0,e,t),this.scissorTest=!1,this.viewport=new Jt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new An(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Sa(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sn=class extends Al{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Io=class extends An{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rl=class extends An{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Kl=class Kl{constructor(e,t,n,s,r,a,o,c,l,h,d,u,f,g,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,d,u,f,g,y,m)}set(e,t,n,s,r,a,o,c,l,h,d,u,f,g,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Kl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ea.setFromMatrixColumn(e,0).length(),r=1/ea.setFromMatrixColumn(e,1).length(),a=1/ea.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,g=o*h,y=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=f+g*l,t[5]=u-y*l,t[9]=-o*c,t[2]=y-u*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,f=c*d,g=l*h,y=l*d;t[0]=u+y*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=y+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,f=c*d,g=l*h,y=l*d;t[0]=u-y*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=y-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,f=a*d,g=o*h,y=o*d;t[0]=c*h,t[4]=g*l-f,t[8]=u*l+y,t[1]=c*d,t[5]=y*l+u,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,f=a*l,g=o*c,y=o*l;t[0]=c*h,t[4]=y-u*d,t[8]=g*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*d+g,t[10]=u-y*d}else if(e.order==="XZY"){let u=a*c,f=a*l,g=o*c,y=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+y,t[5]=a*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*h,t[10]=y*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dg,e,fg)}lookAt(e,t,n){let s=this.elements;return pi.subVectors(e,t),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),Us.crossVectors(n,pi),Us.lengthSq()===0&&(Math.abs(n.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),Us.crossVectors(n,pi)),Us.normalize(),Oc.crossVectors(pi,Us),s[0]=Us.x,s[4]=Oc.x,s[8]=pi.x,s[1]=Us.y,s[5]=Oc.y,s[9]=pi.y,s[2]=Us.z,s[6]=Oc.z,s[10]=pi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],y=n[6],m=n[10],p=n[14],b=n[3],_=n[7],x=n[11],E=n[15],S=s[0],R=s[4],v=s[8],w=s[12],P=s[1],D=s[5],H=s[9],k=s[13],U=s[2],G=s[6],Q=s[10],Y=s[14],me=s[3],J=s[7],se=s[11],re=s[15];return r[0]=a*S+o*P+c*U+l*me,r[4]=a*R+o*D+c*G+l*J,r[8]=a*v+o*H+c*Q+l*se,r[12]=a*w+o*k+c*Y+l*re,r[1]=h*S+d*P+u*U+f*me,r[5]=h*R+d*D+u*G+f*J,r[9]=h*v+d*H+u*Q+f*se,r[13]=h*w+d*k+u*Y+f*re,r[2]=g*S+y*P+m*U+p*me,r[6]=g*R+y*D+m*G+p*J,r[10]=g*v+y*H+m*Q+p*se,r[14]=g*w+y*k+m*Y+p*re,r[3]=b*S+_*P+x*U+E*me,r[7]=b*R+_*D+x*G+E*J,r[11]=b*v+_*H+x*Q+E*se,r[15]=b*w+_*k+x*Y+E*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],y=e[7],m=e[11],p=e[15],b=c*f-l*u,_=o*f-l*d,x=o*u-c*d,E=a*f-l*h,S=a*u-c*h,R=a*d-o*h;return t*(y*b-m*_+p*x)-n*(g*b-m*E+p*S)+s*(g*_-y*E+p*R)-r*(g*x-y*S+m*R)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],y=e[13],m=e[14],p=e[15],b=t*o-n*a,_=t*c-s*a,x=t*l-r*a,E=n*c-s*o,S=n*l-r*o,R=s*l-r*c,v=h*y-d*g,w=h*m-u*g,P=h*p-f*g,D=d*m-u*y,H=d*p-f*y,k=u*p-f*m,U=b*k-_*H+x*D+E*P-S*w+R*v;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/U;return e[0]=(o*k-c*H+l*D)*G,e[1]=(s*H-n*k-r*D)*G,e[2]=(y*R-m*S+p*E)*G,e[3]=(u*S-d*R-f*E)*G,e[4]=(c*P-a*k-l*w)*G,e[5]=(t*k-s*P+r*w)*G,e[6]=(m*x-g*R-p*_)*G,e[7]=(h*R-u*x+f*_)*G,e[8]=(a*H-o*P+l*v)*G,e[9]=(n*P-t*H-r*v)*G,e[10]=(g*S-y*x+p*b)*G,e[11]=(d*x-h*S-f*b)*G,e[12]=(o*w-a*D-c*v)*G,e[13]=(t*D-n*w+s*v)*G,e[14]=(y*_-g*E-m*b)*G,e[15]=(h*E-d*_+u*b)*G,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,d=o+o,u=r*l,f=r*h,g=r*d,y=a*h,m=a*d,p=o*d,b=c*l,_=c*h,x=c*d,E=n.x,S=n.y,R=n.z;return s[0]=(1-(y+p))*E,s[1]=(f+x)*E,s[2]=(g-_)*E,s[3]=0,s[4]=(f-x)*S,s[5]=(1-(u+p))*S,s[6]=(m+b)*S,s[7]=0,s[8]=(g+_)*R,s[9]=(m-b)*R,s[10]=(1-(u+y))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ea.set(s[0],s[1],s[2]).length(),o=ea.set(s[4],s[5],s[6]).length(),c=ea.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Di.copy(this);let l=1/a,h=1/o,d=1/c;return Di.elements[0]*=l,Di.elements[1]*=l,Di.elements[2]*=l,Di.elements[4]*=h,Di.elements[5]*=h,Di.elements[6]*=h,Di.elements[8]*=d,Di.elements[9]*=d,Di.elements[10]*=d,t.setFromRotationMatrix(Di),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=Oi,c=!1){let l=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),g,y;if(c)g=r/(a-r),y=a*r/(a-r);else if(o===Oi)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===va)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Oi,c=!1){let l=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),g,y;if(c)g=1/(a-r),y=a/(a-r);else if(o===Oi)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===va)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Kl.prototype.isMatrix4=!0;var bt=Kl,ea=new A,Di=new bt,dg=new A(0,0,0),fg=new A(1,1,1),Us=new A,Oc=new A,pi=new A,Xf=new bt,jf=new Dn,Ri=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ct(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ct(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:at("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Xf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jf.setFromEuler(this),this.setFromQuaternion(jf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ri.DEFAULT_ORDER="XYZ";var Ta=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},pg=0,Kf=new A,ta=new Dn,ps=new bt,Bc=new A,po=new A,mg=new A,gg=new Dn,Yf=new A(1,0,0),Jf=new A(0,1,0),Zf=new A(0,0,1),$f={type:"added"},bg={type:"removed"},na={type:"childadded",child:null},pu={type:"childremoved",child:null},Kt=class i extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=Ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new A,t=new Ri,n=new Dn,s=new A(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new bt},normalMatrix:{value:new Et}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ta.setFromAxisAngle(e,t),this.quaternion.multiply(ta),this}rotateOnWorldAxis(e,t){return ta.setFromAxisAngle(e,t),this.quaternion.premultiply(ta),this}rotateX(e){return this.rotateOnAxis(Yf,e)}rotateY(e){return this.rotateOnAxis(Jf,e)}rotateZ(e){return this.rotateOnAxis(Zf,e)}translateOnAxis(e,t){return Kf.copy(e).applyQuaternion(this.quaternion),this.position.add(Kf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Yf,e)}translateY(e){return this.translateOnAxis(Jf,e)}translateZ(e){return this.translateOnAxis(Zf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ps.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Bc.copy(e):Bc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ps.lookAt(po,Bc,this.up):ps.lookAt(Bc,po,this.up),this.quaternion.setFromRotationMatrix(ps),s&&(ps.extractRotation(s.matrixWorld),ta.setFromRotationMatrix(ps),this.quaternion.premultiply(ta.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(pt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($f),na.child=e,this.dispatchEvent(na),na.child=null):pt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bg),pu.child=e,this.dispatchEvent(pu),pu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ps.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ps.multiply(e.parent.matrixWorld)),e.applyMatrix4(ps),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($f),na.child=e,this.dispatchEvent(na),na.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(po,e,mg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(po,gg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Kt.DEFAULT_UP=new A(0,1,0);Kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ot=class extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},xg={type:"move"},wa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),p=this._getHandJoint(l,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ot;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},_0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Os={h:0,s:0,l:0},Hc={h:0,s:0,l:0};function mu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Oe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=At.workingColorSpace){return this.r=e,this.g=t,this.b=n,At.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=At.workingColorSpace){if(e=gd(e,1),t=Ct(t,0,1),n=Ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=mu(a,r,e+1/3),this.g=mu(a,r,e),this.b=mu(a,r,e-1/3)}return At.colorSpaceToWorking(this,s),this}setStyle(e,t=Wt){function n(r){r!==void 0&&parseFloat(r)<1&&at("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:at("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);at("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){let n=_0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):at("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ys(e.r),this.g=ys(e.g),this.b=ys(e.b),this}copyLinearToSRGB(e){return this.r=xa(e.r),this.g=xa(e.g),this.b=xa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return At.workingToColorSpace(Vn.copy(this),e),Math.round(Ct(Vn.r*255,0,255))*65536+Math.round(Ct(Vn.g*255,0,255))*256+Math.round(Ct(Vn.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.workingToColorSpace(Vn.copy(this),t);let n=Vn.r,s=Vn.g,r=Vn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=At.workingColorSpace){return At.workingToColorSpace(Vn.copy(this),t),e.r=Vn.r,e.g=Vn.g,e.b=Vn.b,e}getStyle(e=Wt){At.workingToColorSpace(Vn.copy(this),e);let t=Vn.r,n=Vn.g,s=Vn.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Os),this.setHSL(Os.h+e,Os.s+t,Os.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Os),e.getHSL(Hc);let n=wo(Os.h,Hc.h,t),s=wo(Os.s,Hc.s,t),r=wo(Os.l,Hc.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vn=new Oe;Oe.NAMES=_0;var Aa=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Oe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Lo=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Oe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Nn=class extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ri,this.environmentIntensity=1,this.environmentRotation=new Ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Fi=new A,ms=new A,gu=new A,gs=new A,ia=new A,sa=new A,Qf=new A,bu=new A,xu=new A,_u=new A,yu=new Jt,vu=new Jt,Mu=new Jt,ji=class i{constructor(e=new A,t=new A,n=new A){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Fi.subVectors(e,t),s.cross(Fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Fi.subVectors(s,t),ms.subVectors(n,t),gu.subVectors(e,t);let a=Fi.dot(Fi),o=Fi.dot(ms),c=Fi.dot(gu),l=ms.dot(ms),h=ms.dot(gu),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(l*c-o*h)*u,g=(a*h-o*c)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,gs)===null?!1:gs.x>=0&&gs.y>=0&&gs.x+gs.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,gs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,gs.x),c.addScaledVector(a,gs.y),c.addScaledVector(o,gs.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return yu.setScalar(0),vu.setScalar(0),Mu.setScalar(0),yu.fromBufferAttribute(e,t),vu.fromBufferAttribute(e,n),Mu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(yu,r.x),a.addScaledVector(vu,r.y),a.addScaledVector(Mu,r.z),a}static isFrontFacing(e,t,n,s){return Fi.subVectors(n,t),ms.subVectors(e,t),Fi.cross(ms).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fi.subVectors(this.c,this.b),ms.subVectors(this.a,this.b),Fi.cross(ms).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ia.subVectors(s,n),sa.subVectors(r,n),bu.subVectors(e,n);let c=ia.dot(bu),l=sa.dot(bu);if(c<=0&&l<=0)return t.copy(n);xu.subVectors(e,s);let h=ia.dot(xu),d=sa.dot(xu);if(h>=0&&d<=h)return t.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(ia,a);_u.subVectors(e,r);let f=ia.dot(_u),g=sa.dot(_u);if(g>=0&&f<=g)return t.copy(r);let y=f*l-c*g;if(y<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(sa,o);let m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return Qf.subVectors(r,s),o=(d-h)/(d-h+(f-g)),t.copy(s).addScaledVector(Qf,o);let p=1/(m+y+u);return a=y*p,o=u*p,t.copy(n).addScaledVector(ia,a).addScaledVector(sa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pn=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ni):Ni.fromBufferAttribute(r,a),Ni.applyMatrix4(e.matrixWorld),this.expandByPoint(Ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),kc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),kc.copy(n.boundingBox)),kc.applyMatrix4(e.matrixWorld),this.union(kc)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ni),Ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(mo),zc.subVectors(this.max,mo),ra.subVectors(e.a,mo),aa.subVectors(e.b,mo),oa.subVectors(e.c,mo),Bs.subVectors(aa,ra),Hs.subVectors(oa,aa),pr.subVectors(ra,oa);let t=[0,-Bs.z,Bs.y,0,-Hs.z,Hs.y,0,-pr.z,pr.y,Bs.z,0,-Bs.x,Hs.z,0,-Hs.x,pr.z,0,-pr.x,-Bs.y,Bs.x,0,-Hs.y,Hs.x,0,-pr.y,pr.x,0];return!Eu(t,ra,aa,oa,zc)||(t=[1,0,0,0,1,0,0,0,1],!Eu(t,ra,aa,oa,zc))?!1:(Gc.crossVectors(Bs,Hs),t=[Gc.x,Gc.y,Gc.z],Eu(t,ra,aa,oa,zc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},bs=[new A,new A,new A,new A,new A,new A,new A,new A],Ni=new A,kc=new pn,ra=new A,aa=new A,oa=new A,Bs=new A,Hs=new A,pr=new A,mo=new A,zc=new A,Gc=new A,mr=new A;function Eu(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){mr.fromArray(i,r);let o=s.x*Math.abs(mr.x)+s.y*Math.abs(mr.y)+s.z*Math.abs(mr.z),c=e.dot(mr),l=t.dot(mr),h=n.dot(mr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var En=new A,Vc=new he,_g=0,St=class extends $i{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_g++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=pd,this.updateRanges=[],this.gpuType=xi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Vc.fromBufferAttribute(this,t),Vc.applyMatrix3(e),this.setXY(t,Vc.x,Vc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyMatrix3(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyMatrix4(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyNormalMatrix(e),this.setXYZ(t,En.x,En.y,En.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.transformDirection(e),this.setXYZ(t,En.x,En.y,En.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ui(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Yt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ui(t,this.array)),t}setX(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ui(t,this.array)),t}setY(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ui(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ui(t,this.array)),t}setW(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),n=Yt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),n=Yt(n,this.array),s=Yt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),n=Yt(n,this.array),s=Yt(s,this.array),r=Yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var Do=class extends St{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Fo=class extends St{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var mt=class extends St{constructor(e,t,n){super(new Float32Array(e),t,n)}},yg=new pn,go=new A,Su=new A,si=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):yg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;go.subVectors(e,this.center);let t=go.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(go,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Su.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(go.copy(e.center).add(Su)),this.expandByPoint(go.copy(e.center).sub(Su))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},vg=0,Ti=new bt,Tu=new Kt,ca=new A,mi=new pn,bo=new pn,Ln=new A,Ye=class i extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=Ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qm(e)?Fo:Do)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ti.makeRotationFromQuaternion(e),this.applyMatrix4(Ti),this}rotateX(e){return Ti.makeRotationX(e),this.applyMatrix4(Ti),this}rotateY(e){return Ti.makeRotationY(e),this.applyMatrix4(Ti),this}rotateZ(e){return Ti.makeRotationZ(e),this.applyMatrix4(Ti),this}translate(e,t,n){return Ti.makeTranslation(e,t,n),this.applyMatrix4(Ti),this}scale(e,t,n){return Ti.makeScale(e,t,n),this.applyMatrix4(Ti),this}lookAt(e){return Tu.lookAt(e),Tu.updateMatrix(),this.applyMatrix4(Tu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ca).negate(),this.translate(ca.x,ca.y,ca.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new mt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&at("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];mi.setFromBufferAttribute(r),this.morphTargetsRelative?(Ln.addVectors(this.boundingBox.min,mi.min),this.boundingBox.expandByPoint(Ln),Ln.addVectors(this.boundingBox.max,mi.max),this.boundingBox.expandByPoint(Ln)):(this.boundingBox.expandByPoint(mi.min),this.boundingBox.expandByPoint(mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(e){let n=this.boundingSphere.center;if(mi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];bo.setFromBufferAttribute(o),this.morphTargetsRelative?(Ln.addVectors(mi.min,bo.min),mi.expandByPoint(Ln),Ln.addVectors(mi.max,bo.max),mi.expandByPoint(Ln)):(mi.expandByPoint(bo.min),mi.expandByPoint(bo.max))}mi.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ln.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ln));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ln.fromBufferAttribute(o,l),c&&(ca.fromBufferAttribute(e,l),Ln.add(ca)),s=Math.max(s,n.distanceToSquared(Ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new St(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[];for(let v=0;v<n.count;v++)o[v]=new A,c[v]=new A;let l=new A,h=new A,d=new A,u=new he,f=new he,g=new he,y=new A,m=new A;function p(v,w,P){l.fromBufferAttribute(n,v),h.fromBufferAttribute(n,w),d.fromBufferAttribute(n,P),u.fromBufferAttribute(r,v),f.fromBufferAttribute(r,w),g.fromBufferAttribute(r,P),h.sub(l),d.sub(l),f.sub(u),g.sub(u);let D=1/(f.x*g.y-g.x*f.y);isFinite(D)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(D),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(D),o[v].add(y),o[w].add(y),o[P].add(y),c[v].add(m),c[w].add(m),c[P].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let v=0,w=b.length;v<w;++v){let P=b[v],D=P.start,H=P.count;for(let k=D,U=D+H;k<U;k+=3)p(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let _=new A,x=new A,E=new A,S=new A;function R(v){E.fromBufferAttribute(s,v),S.copy(E);let w=o[v];_.copy(w),_.sub(E.multiplyScalar(E.dot(w))).normalize(),x.crossVectors(S,w);let D=x.dot(c[v])<0?-1:1;a.setXYZW(v,_.x,_.y,_.z,D)}for(let v=0,w=b.length;v<w;++v){let P=b[v],D=P.start,H=P.count;for(let k=D,U=D+H;k<U;k+=3)R(e.getX(k+0)),R(e.getX(k+1)),R(e.getX(k+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new St(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new A,r=new A,a=new A,o=new A,c=new A,l=new A,h=new A,d=new A;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),y=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ln.fromBufferAttribute(e,t),Ln.normalize(),e.setXYZ(t,Ln.x,Ln.y,Ln.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),f=0,g=0;for(let y=0,m=c.length;y<m;y++){o.isInterleavedBufferAttribute?f=c[y]*o.data.stride+o.offset:f=c[y]*h;for(let p=0;p<h;p++)u[g++]=l[f++]}return new St(u,h,d)}if(this.index===null)return at("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=e(u,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=pd,this.updateRanges=[],this.version=0,this.uuid=Ai()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}},Jn=new A,Gs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Jn.fromBufferAttribute(this,t),Jn.applyMatrix4(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jn.fromBufferAttribute(this,t),Jn.applyNormalMatrix(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jn.fromBufferAttribute(this,t),Jn.transformDirection(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ui(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Yt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Yt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ui(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ui(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ui(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ui(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Yt(t,this.array),n=Yt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Yt(t,this.array),n=Yt(n,this.array),s=Yt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Yt(t,this.array),n=Yt(n,this.array),s=Yt(s,this.array),r=Yt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Po("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new St(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Po("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},wu=new A,Mg=new A,Eg=new Et,Wn=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=wu.subVectors(n,t).cross(Mg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(wu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Eg.getNormalMatrix(e),s=this.coplanarPoint(wu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Sg=0,qn=class extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=Ai(),this.name="",this.type="Material",this.blending=ka,this.side=rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sd,this.blendDst=rd,this.blendEquation=Nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=_a,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=c0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bl,this.stencilZFail=bl,this.stencilZPass=bl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){at(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){at(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Oe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Wn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new he().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new he().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Er=class extends qn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},la,xo=new A,ha=new A,ua=new A,da=new he,_o=new he,y0=new bt,Wc=new A,yo=new A,qc=new A,ep=new he,Au=new he,tp=new he,Ra=class extends Kt{constructor(e=new Er){if(super(),this.isSprite=!0,this.type="Sprite",la===void 0){la=new Ye;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Mr(t,5);la.setIndex([0,1,2,0,2,3]),la.setAttribute("position",new Gs(n,3,0,!1)),la.setAttribute("uv",new Gs(n,2,3,!1))}this.geometry=la,this.material=e,this.center=new he(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&pt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ha.setFromMatrixScale(this.matrixWorld),y0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ua.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ha.multiplyScalar(-ua.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Xc(Wc.set(-.5,-.5,0),ua,a,ha,s,r),Xc(yo.set(.5,-.5,0),ua,a,ha,s,r),Xc(qc.set(.5,.5,0),ua,a,ha,s,r),ep.set(0,0),Au.set(1,0),tp.set(1,1);let o=e.ray.intersectTriangle(Wc,yo,qc,!1,xo);if(o===null&&(Xc(yo.set(-.5,.5,0),ua,a,ha,s,r),Au.set(0,1),o=e.ray.intersectTriangle(Wc,qc,yo,!1,xo),o===null))return;let c=e.ray.origin.distanceTo(xo);c<e.near||c>e.far||t.push({distance:c,point:xo.clone(),uv:ji.getInterpolation(xo,Wc,yo,qc,ep,Au,tp,new he),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Xc(i,e,t,n,s,r){da.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(_o.x=r*da.x-s*da.y,_o.y=s*da.x+r*da.y):_o.copy(da),i.copy(e),i.x+=_o.x,i.y+=_o.y,i.applyMatrix4(y0)}var xs=new A,Ru=new A,jc=new A,Kc=new A,Vs=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xs.copy(this.origin).addScaledVector(this.direction,t),xs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ru.copy(e).add(t).multiplyScalar(.5),jc.copy(t).sub(e).normalize(),Kc.copy(this.origin).sub(Ru);let r=e.distanceTo(t)*.5,a=-this.direction.dot(jc),o=Kc.dot(this.direction),c=-Kc.dot(jc),l=Kc.lengthSq(),h=Math.abs(1-a*a),d,u,f,g;if(h>0)if(d=a*c-o,u=a*o-c,g=r*h,d>=0)if(u>=-g)if(u<=g){let y=1/h;d*=y,u*=y,f=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ru).addScaledVector(jc,u),f}intersectSphere(e,t){if(e.radius<0)return null;xs.subVectors(e.center,this.origin);let n=xs.dot(this.direction),s=xs.dot(xs)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,xs)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,g=t.x-a.x,y=t.y-a.y,m=t.z-a.z,p=n.x-a.x,b=n.y-a.y,_=n.z-a.z,x=Math.abs(c),E=Math.abs(l),S=Math.abs(h),R,v,w,P,D,H,k,U,G,Q,Y,me;if(x>=E&&x>=S?(w=c,H=d,G=g,me=p,c>=0?(R=l,v=h,P=u,D=f,k=y,U=m,Q=b,Y=_):(R=h,v=l,P=f,D=u,k=m,U=y,Q=_,Y=b)):E>=S?(w=l,H=u,G=y,me=b,l>=0?(R=h,v=c,P=f,D=d,k=m,U=g,Q=_,Y=p):(R=c,v=h,P=d,D=f,k=g,U=m,Q=p,Y=_)):(w=h,H=f,G=m,me=_,h>=0?(R=c,v=l,P=d,D=u,k=g,U=y,Q=p,Y=b):(R=l,v=c,P=u,D=d,k=y,U=g,Q=b,Y=p)),w===0)return null;let J=R/w,se=v/w,re=1/w,je=P-J*H,Ae=D-se*H,_t=k-J*G,yt=U-se*G,vt=Q-J*me,q=Y-se*me,le=vt*yt-q*_t,we=je*q-Ae*vt,ht=_t*Ae-yt*je;if(s){if(le<0||we<0||ht<0)return null}else if((le<0||we<0||ht<0)&&(le>0||we>0||ht>0))return null;let pe=le+we+ht;if(pe===0)return null;let De=re*(le*H+we*G+ht*me);return(pe>0?De<0:De>0)?null:this.at(De/pe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pt=class extends qn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=Yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},np=new bt,gr=new Vs,Yc=new si,ip=new A,Jc=new A,Zc=new A,$c=new A,Cu=new A,Qc=new A,sp=new A,el=new A,$=class extends Kt{constructor(e=new Ye,t=new Pt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Qc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],d=r[c];h!==0&&(Cu.fromBufferAttribute(d,e),a?Qc.addScaledVector(Cu,h):Qc.addScaledVector(Cu.sub(t),h))}t.add(Qc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yc.copy(n.boundingSphere),Yc.applyMatrix4(r),gr.copy(e.ray).recast(e.near),!(Yc.containsPoint(gr.origin)===!1&&(gr.intersectSphere(Yc,ip)===null||gr.origin.distanceToSquared(ip)>(e.far-e.near)**2))&&(np.copy(r).invert(),gr.copy(e.ray).applyMatrix4(np),!(n.boundingBox!==null&&gr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gr)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let m=u[g],p=a[m.materialIndex],b=Math.max(m.start,f.start),_=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=b,E=_;x<E;x+=3){let S=o.getX(x),R=o.getX(x+1),v=o.getX(x+2);s=tl(this,p,e,n,l,h,d,S,R,v),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let b=o.getX(m),_=o.getX(m+1),x=o.getX(m+2);s=tl(this,a,e,n,l,h,d,b,_,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let m=u[g],p=a[m.materialIndex],b=Math.max(m.start,f.start),_=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let x=b,E=_;x<E;x+=3){let S=x,R=x+1,v=x+2;s=tl(this,p,e,n,l,h,d,S,R,v),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let b=m,_=m+1,x=m+2;s=tl(this,a,e,n,l,h,d,b,_,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Tg(i,e,t,n,s,r,a,o){let c;if(e.side===Rn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===rs,o),c===null)return null;el.copy(o),el.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(el);return l<t.near||l>t.far?null:{distance:l,point:el.clone(),object:i}}function tl(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,Jc),i.getVertexPosition(c,Zc),i.getVertexPosition(l,$c);let h=Tg(i,e,t,n,Jc,Zc,$c,sp);if(h){let d=new A;ji.getBarycoord(sp,Jc,Zc,$c,d),s&&(h.uv=ji.getInterpolatedAttribute(s,o,c,l,d,new he)),r&&(h.uv1=ji.getInterpolatedAttribute(r,o,c,l,d,new he)),a&&(h.normal=ji.getInterpolatedAttribute(a,o,c,l,d,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new A,materialIndex:0};ji.getNormal(Jc,Zc,$c,u.normal),h.face=u,h.barycoord=d}return h}var vo=new Jt,rp=new Jt,ap=new Jt,wg=new Jt,op=new bt,nl=new A,Pu=new si,cp=new bt,Iu=new Vs,No=class extends ${constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Hu,this.bindMatrix=new bt,this.bindMatrixInverse=new bt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new pn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,nl),this.boundingBox.expandByPoint(nl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new si),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,nl),this.boundingSphere.expandByPoint(nl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pu.copy(this.boundingSphere),Pu.applyMatrix4(s),e.ray.intersectsSphere(Pu)!==!1&&(cp.copy(s).invert(),Iu.copy(e.ray).applyMatrix4(cp),!(this.boundingBox!==null&&Iu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Iu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Jt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Hu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===s0?this.bindMatrixInverse.copy(this.bindMatrix).invert():at("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;rp.fromBufferAttribute(s.attributes.skinIndex,e),ap.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(vo.copy(t),t.set(0,0,0,0)):(vo.set(...t,1),t.set(0,0,0)),vo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=ap.getComponent(r);if(a!==0){let o=rp.getComponent(r);op.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(wg.copy(vo).applyMatrix4(op),a)}}return t.isVector4&&(t.w=vo.w),t.applyMatrix4(this.bindMatrixInverse)}},Ca=class extends Kt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Pa=class extends An{constructor(e=null,t=1,n=1,s,r,a,o,c,l=xn,h=xn,d,u){super(null,a,o,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},lp=new bt,Ag=new bt,Uo=class i{constructor(e=[],t=[]){this.uuid=Ai(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){at("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new bt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new bt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Ag;lp.multiplyMatrices(o,t[r]),lp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Pa(t,e,e,_i,xi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(at("Skeleton: No bone found with UUID:",r),a=new Ca),this.bones.push(a),this.boneInverses.push(new bt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},vs=class extends St{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},fa=new bt,hp=new bt,il=[],up=new pn,Rg=new bt,Mo=new $,Eo=new si,Sr=class extends ${constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Rg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fa),up.copy(e.boundingBox).applyMatrix4(fa),this.boundingBox.union(up)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new si),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fa),Eo.copy(e.boundingSphere).applyMatrix4(fa),this.boundingSphere.union(Eo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Mo.geometry=this.geometry,Mo.material=this.material,Mo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eo.copy(this.boundingSphere),Eo.applyMatrix4(n),e.ray.intersectsSphere(Eo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,fa),hp.multiplyMatrices(n,fa),Mo.matrixWorld=hp,Mo.raycast(e,il);for(let a=0,o=il.length;a<o;a++){let c=il[a];c.instanceId=r,c.object=this,t.push(c)}il.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new vs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Pa(new Float32Array(s*this.count),s,this.count,nh,xi));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},br=new si,Cg=new he(.5,.5),sl=new A,Ia=class{constructor(e=new Wn,t=new Wn,n=new Wn,s=new Wn,r=new Wn,a=new Wn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Oi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],y=r[9],m=r[10],p=r[11],b=r[12],_=r[13],x=r[14],E=r[15];if(s[0].setComponents(l-a,f-h,p-g,E-b).normalize(),s[1].setComponents(l+a,f+h,p+g,E+b).normalize(),s[2].setComponents(l+o,f+d,p+y,E+_).normalize(),s[3].setComponents(l-o,f-d,p-y,E-_).normalize(),n)s[4].setComponents(c,u,m,x).normalize(),s[5].setComponents(l-c,f-u,p-m,E-x).normalize();else if(s[4].setComponents(l-c,f-u,p-m,E-x).normalize(),t===Oi)s[5].setComponents(l+c,f+u,p+m,E+x).normalize();else if(t===va)s[5].setComponents(c,u,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),br.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),br.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(br)}intersectsSprite(e){br.center.set(0,0,0);let t=Cg.distanceTo(e.center);return br.radius=.7071067811865476+t,br.applyMatrix4(e.matrixWorld),this.intersectsSphere(br)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(sl.x=s.normal.x>0?e.max.x:e.min.x,sl.y=s.normal.y>0?e.max.y:e.min.y,sl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(sl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Zt=class extends qn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Cl=new A,Pl=new A,dp=new bt,So=new Vs,rl=new si,Lu=new A,fp=new A,tn=class extends Kt{constructor(e=new Ye,t=new Zt){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Cl.fromBufferAttribute(t,s-1),Pl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Cl.distanceTo(Pl);e.setAttribute("lineDistance",new mt(n,1))}else at("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rl.copy(n.boundingSphere),rl.applyMatrix4(s),rl.radius+=r,e.ray.intersectsSphere(rl)===!1)return;dp.copy(s).invert(),So.copy(e.ray).applyMatrix4(dp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let y=f,m=g-1;y<m;y+=l){let p=h.getX(y),b=h.getX(y+1),_=al(this,e,So,c,p,b,y);_&&t.push(_)}if(this.isLineLoop){let y=h.getX(g-1),m=h.getX(f),p=al(this,e,So,c,y,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let y=f,m=g-1;y<m;y+=l){let p=al(this,e,So,c,y,y+1,y);p&&t.push(p)}if(this.isLineLoop){let y=al(this,e,So,c,g-1,f,g-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function al(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Cl.fromBufferAttribute(o,s),Pl.fromBufferAttribute(o,r),t.distanceSqToSegment(Cl,Pl,Lu,fp)>n)return;Lu.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Lu);if(!(l<e.near||l>e.far))return{distance:l,point:fp.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var pp=new A,mp=new A,Un=class extends tn{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)pp.fromBufferAttribute(t,s),mp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+pp.distanceTo(mp);e.setAttribute("lineDistance",new mt(n,1))}else at("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Oo=class extends tn{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},gi=class extends qn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gp=new bt,Wu=new Vs,ol=new si,cl=new A,Xn=class extends Kt{constructor(e=new Ye,t=new gi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ol.copy(n.boundingSphere),ol.applyMatrix4(s),ol.radius+=r,e.ray.intersectsSphere(ol)===!1)return;gp.copy(s).invert(),Wu.copy(e.ray).applyMatrix4(gp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){let u=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=u,y=f;g<y;g++){let m=l.getX(g);cl.fromBufferAttribute(d,m),bp(cl,m,c,s,e,t,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=u,y=f;g<y;g++)cl.fromBufferAttribute(d,g),bp(cl,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function bp(i,e,t,n,s,r,a){let o=Wu.distanceSqToPoint(i);if(o<t){let c=new A;Wu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Bo=class extends An{constructor(e=[],t=js,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},mn=class extends An{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ws=class extends An{constructor(e,t,n=Gi,s,r,a,o=xn,c=xn,l,h=Zi,d=1){if(h!==Zi&&h!==Ks)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Sa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Il=class extends Ws{constructor(e,t=Gi,n=js,s,r,a=xn,o=xn,c,l=Zi){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ho=class extends An{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Gt=class i extends Ye{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new mt(l,3)),this.setAttribute("normal",new mt(h,3)),this.setAttribute("uv",new mt(d,2));function g(y,m,p,b,_,x,E,S,R,v,w){let P=x/R,D=E/v,H=x/2,k=E/2,U=S/2,G=R+1,Q=v+1,Y=0,me=0,J=new A;for(let se=0;se<Q;se++){let re=se*D-k;for(let je=0;je<G;je++){let Ae=je*P-H;J[y]=Ae*b,J[m]=re*_,J[p]=U,l.push(J.x,J.y,J.z),J[y]=0,J[m]=0,J[p]=S>0?1:-1,h.push(J.x,J.y,J.z),d.push(je/R),d.push(1-se/v),Y+=1}}for(let se=0;se<v;se++)for(let re=0;re<R;re++){let je=u+re+G*se,Ae=u+re+G*(se+1),_t=u+(re+1)+G*(se+1),yt=u+(re+1)+G*se;c.push(je,Ae,yt),c.push(Ae,_t,yt),me+=6}o.addGroup(f,me,w),f+=me,u+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Tr=class i extends Ye{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],h=t/2,d=Math.PI/2*e,u=t,f=2*d+u,g=n*2+r,y=s+1,m=new A,p=new A;for(let b=0;b<=g;b++){let _=0,x=0,E=0,S=0;if(b<=n){let w=b/n,P=w*Math.PI/2;x=-h-e*Math.cos(P),E=e*Math.sin(P),S=-e*Math.cos(P),_=w*d}else if(b<=n+r){let w=(b-n)/r;x=-h+w*t,E=e,S=0,_=d+w*u}else{let w=(b-n-r)/n,P=w*Math.PI/2;x=h+e*Math.sin(P),E=e*Math.cos(P),S=e*Math.sin(P),_=d+u+w*d}let R=Math.max(0,Math.min(1,_/f)),v=0;b===0?v=.5/s:b===g&&(v=-.5/s);for(let w=0;w<=s;w++){let P=w/s,D=P*Math.PI*2,H=Math.sin(D),k=Math.cos(D);p.x=-E*k,p.y=x,p.z=E*H,o.push(p.x,p.y,p.z),m.set(-E*k,S,E*H),m.normalize(),c.push(m.x,m.y,m.z),l.push(P+v,R)}if(b>0){let w=(b-1)*y;for(let P=0;P<s;P++){let D=w+P,H=w+P+1,k=b*y+P,U=b*y+P+1;a.push(D,H,k),a.push(H,U,k)}}}this.setIndex(a),this.setAttribute("position",new mt(o,3)),this.setAttribute("normal",new mt(c,3)),this.setAttribute("uv",new mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Bi=class i extends Ye{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new A,h=new he;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let f=n+d/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,c.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new mt(a,3)),this.setAttribute("normal",new mt(o,3)),this.setAttribute("uv",new mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},on=class i extends Ye{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,y=[],m=n/2,p=0;b(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new mt(d,3)),this.setAttribute("normal",new mt(u,3)),this.setAttribute("uv",new mt(f,2));function b(){let x=new A,E=new A,S=0,R=(t-e)/n;for(let v=0;v<=r;v++){let w=[],P=v/r,D=P*(t-e)+e;for(let H=0;H<=s;H++){let k=H/s,U=k*c+o,G=Math.sin(U),Q=Math.cos(U);E.x=D*G,E.y=-P*n+m,E.z=D*Q,d.push(E.x,E.y,E.z),x.set(G,R,Q).normalize(),u.push(x.x,x.y,x.z),f.push(k,1-P),w.push(g++)}y.push(w)}for(let v=0;v<s;v++)for(let w=0;w<r;w++){let P=y[w][v],D=y[w+1][v],H=y[w+1][v+1],k=y[w][v+1];(e>0||w!==0)&&(h.push(P,D,k),S+=3),(t>0||w!==r-1)&&(h.push(D,H,k),S+=3)}l.addGroup(p,S,0),p+=S}function _(x){let E=g,S=new he,R=new A,v=0,w=x===!0?e:t,P=x===!0?1:-1;for(let H=1;H<=s;H++)d.push(0,m*P,0),u.push(0,P,0),f.push(.5,.5),g++;let D=g;for(let H=0;H<=s;H++){let U=H/s*c+o,G=Math.cos(U),Q=Math.sin(U);R.x=w*Q,R.y=m*P,R.z=w*G,d.push(R.x,R.y,R.z),u.push(0,P,0),S.x=G*.5+.5,S.y=Q*.5*P+.5,f.push(S.x,S.y),g++}for(let H=0;H<s;H++){let k=E+H,U=D+H;x===!0?h.push(U,U+1,k):h.push(U+1,U,k),v+=3}l.addGroup(p,v,x===!0?1:2),p+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Qi=class i extends on{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ko=class i extends Ye{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new mt(r,3)),this.setAttribute("normal",new mt(r.slice(),3)),this.setAttribute("uv",new mt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let _=new A,x=new A,E=new A;for(let S=0;S<t.length;S+=3)f(t[S+0],_),f(t[S+1],x),f(t[S+2],E),c(_,x,E,b)}function c(b,_,x,E){let S=E+1,R=[];for(let v=0;v<=S;v++){R[v]=[];let w=b.clone().lerp(x,v/S),P=_.clone().lerp(x,v/S),D=S-v;for(let H=0;H<=D;H++)H===0&&v===S?R[v][H]=w:R[v][H]=w.clone().lerp(P,H/D)}for(let v=0;v<S;v++)for(let w=0;w<2*(S-v)-1;w++){let P=Math.floor(w/2);w%2===0?(u(R[v][P+1]),u(R[v+1][P]),u(R[v][P])):(u(R[v][P+1]),u(R[v+1][P+1]),u(R[v+1][P]))}}function l(b){let _=new A;for(let x=0;x<r.length;x+=3)_.x=r[x+0],_.y=r[x+1],_.z=r[x+2],_.normalize().multiplyScalar(b),r[x+0]=_.x,r[x+1]=_.y,r[x+2]=_.z}function h(){let b=new A;for(let _=0;_<r.length;_+=3){b.x=r[_+0],b.y=r[_+1],b.z=r[_+2];let x=m(b)/2/Math.PI+.5,E=p(b)/Math.PI+.5;a.push(x,1-E)}g(),d()}function d(){for(let b=0;b<a.length;b+=6){let _=a[b+0],x=a[b+2],E=a[b+4],S=Math.max(_,x,E),R=Math.min(_,x,E);S>.9&&R<.1&&(_<.2&&(a[b+0]+=1),x<.2&&(a[b+2]+=1),E<.2&&(a[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function f(b,_){let x=b*3;_.x=e[x+0],_.y=e[x+1],_.z=e[x+2]}function g(){let b=new A,_=new A,x=new A,E=new A,S=new he,R=new he,v=new he;for(let w=0,P=0;w<r.length;w+=9,P+=6){b.set(r[w+0],r[w+1],r[w+2]),_.set(r[w+3],r[w+4],r[w+5]),x.set(r[w+6],r[w+7],r[w+8]),S.set(a[P+0],a[P+1]),R.set(a[P+2],a[P+3]),v.set(a[P+4],a[P+5]),E.copy(b).add(_).add(x).divideScalar(3);let D=m(E);y(S,P+0,b,D),y(R,P+2,_,D),y(v,P+4,x,D)}}function y(b,_,x,E){E<0&&b.x===1&&(a[_]=b.x-1),x.x===0&&x.z===0&&(a[_]=E/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var ll=new A,hl=new A,Du=new A,ul=new ji,wr=class extends Ye{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(ba*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],d=new Array(3),u={},f=[];for(let g=0;g<c;g+=3){a?(l[0]=a.getX(g),l[1]=a.getX(g+1),l[2]=a.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:y,b:m,c:p}=ul;if(y.fromBufferAttribute(o,l[0]),m.fromBufferAttribute(o,l[1]),p.fromBufferAttribute(o,l[2]),ul.getNormal(Du),d[0]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,d[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,d[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let b=0;b<3;b++){let _=(b+1)%3,x=d[b],E=d[_],S=ul[h[b]],R=ul[h[_]],v=`${x}_${E}`,w=`${E}_${x}`;w in u&&u[w]?(Du.dot(u[w].normal)<=r&&(f.push(S.x,S.y,S.z),f.push(R.x,R.y,R.z)),u[w]=null):v in u||(u[v]={index0:l[b],index1:l[_],normal:Du.clone()})}}for(let g in u)if(u[g]){let{index0:y,index1:m}=u[g];ll.fromBufferAttribute(o,y),hl.fromBufferAttribute(o,m),f.push(ll.x,ll.y,ll.z),f.push(hl.x,hl.y,hl.z)}this.setAttribute("position",new mt(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},bi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){at("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new he:new A);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new A,s=[],r=[],a=[],o=new A,c=new bt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new A)}r[0]=new A,a[0]=new A;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Ct(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Ct(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ms=class extends bi{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new he){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ll=class extends Ms{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function bd(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+d)+(c-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var xp=new A,_p=new A,Fu=new bd,Nu=new bd,Uu=new bd,es=class extends bi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new A){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(_p.subVectors(s[0],s[1]).add(s[0]),l=_p);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(xp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=xp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),Fu.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,g,y,m),Nu.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,g,y,m),Uu.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(Fu.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),Nu.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),Uu.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(Fu.calc(c),Nu.calc(c),Uu.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new A().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function yp(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function Pg(i,e){let t=1-i;return t*t*e}function Ig(i,e){return 2*(1-i)*i*e}function Lg(i,e){return i*i*e}function Ao(i,e,t,n){return Pg(i,e)+Ig(i,t)+Lg(i,n)}function Dg(i,e){let t=1-i;return t*t*t*e}function Fg(i,e){let t=1-i;return 3*t*t*i*e}function Ng(i,e){return 3*(1-i)*i*i*e}function Ug(i,e){return i*i*i*e}function Ro(i,e,t,n,s){return Dg(i,e)+Fg(i,t)+Ng(i,n)+Ug(i,s)}var zo=class extends bi{constructor(e=new he,t=new he,n=new he,s=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new he){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ro(e,s.x,r.x,a.x,o.x),Ro(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Dl=class extends bi{constructor(e=new A,t=new A,n=new A,s=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new A){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ro(e,s.x,r.x,a.x,o.x),Ro(e,s.y,r.y,a.y,o.y),Ro(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Go=class extends bi{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fl=class extends bi{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vo=class extends bi{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ao(e,s.x,r.x,a.x),Ao(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wo=class extends bi{constructor(e=new A,t=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new A){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ao(e,s.x,r.x,a.x),Ao(e,s.y,r.y,a.y),Ao(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qo=class extends bi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(yp(o,c.x,l.x,h.x,d.x),yp(o,c.y,l.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new he().fromArray(s))}return this}},Nl=Object.freeze({__proto__:null,ArcCurve:Ll,CatmullRomCurve3:es,CubicBezierCurve:zo,CubicBezierCurve3:Dl,EllipseCurve:Ms,LineCurve:Go,LineCurve3:Fl,QuadraticBezierCurve:Vo,QuadraticBezierCurve3:Wo,SplineCurve:qo}),Ul=class extends bi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Nl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Nl[s.type]().fromJSON(s))}return this}},Ar=class extends Ul{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Go(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Vo(this.currentPoint.clone(),new he(e,t),new he(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new zo(this.currentPoint.clone(),new he(e,t),new he(n,s),new he(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new qo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new Ms(e,t,n,s,r,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Hi=class extends Ar{constructor(e){super(e),this.uuid=Ai(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ar().fromJSON(s))}return this}};function Og(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=v0(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=Gg(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let h=o,d=c;for(let u=t;u<s;u+=t){let f=i[u],g=i[u+1];f<o&&(o=f),g<c&&(c=g),f>h&&(h=f),g>d&&(d=g)}l=Math.max(h-o,d-c),l=l!==0?32767/l:0}return Xo(r,a,t,o,c,l,0),a}function v0(i,e,t,n,s){let r;if(s===Qg(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=vp(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=vp(a/n|0,i[a],i[a+1],r);return r&&La(r,r.next)&&(Ko(r),r=r.next),r}function Rr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(La(t,t.next)||fn(t.prev,t,t.next)===0)){if(Ko(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Xo(i,e,t,n,s,r,a){if(!i)return;!a&&r&&jg(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Hg(i,n,s,r):Bg(i)){e.push(c.i,i.i,l.i),Ko(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=kg(Rr(i),e),Xo(i,e,t,n,s,r,2)):a===2&&zg(i,e,t,n,s,r):Xo(Rr(i),e,t,n,s,r,1);break}}}function Bg(i){let e=i.prev,t=i,n=i.next;if(fn(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(s,r,a),d=Math.min(o,c,l),u=Math.max(s,r,a),f=Math.max(o,c,l),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&To(s,o,r,c,a,l,g.x,g.y)&&fn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Hg(i,e,t,n){let s=i.prev,r=i,a=i.next;if(fn(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,c,l),g=Math.min(h,d,u),y=Math.max(o,c,l),m=Math.max(h,d,u),p=qu(f,g,e,t,n),b=qu(y,m,e,t,n),_=i.prevZ,x=i.nextZ;for(;_&&_.z>=p&&x&&x.z<=b;){if(_.x>=f&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&To(o,h,c,d,l,u,_.x,_.y)&&fn(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=f&&x.x<=y&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&To(o,h,c,d,l,u,x.x,x.y)&&fn(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&To(o,h,c,d,l,u,_.x,_.y)&&fn(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=b;){if(x.x>=f&&x.x<=y&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&To(o,h,c,d,l,u,x.x,x.y)&&fn(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function kg(i,e){let t=i;do{let n=t.prev,s=t.next.next;!La(n,s)&&E0(n,t,t.next,s)&&jo(n,s)&&jo(s,n)&&(e.push(n.i,t.i,s.i),Ko(t),Ko(t.next),t=i=s),t=t.next}while(t!==i);return Rr(t)}function zg(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Jg(a,o)){let c=S0(a,o);a=Rr(a,a.next),c=Rr(c,c.next),Xo(a,e,t,n,s,r,0),Xo(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Gg(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=v0(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Yg(l))}s.sort(Vg);for(let r=0;r<s.length;r++)t=Wg(s[r],t);return t}function Vg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Wg(i,e){let t=qg(i,e);if(!t)return e;let n=S0(t,i);return Rr(n,n.next),Rr(t,t.next)}function qg(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(La(i,t))return t;do{if(La(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&M0(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);jo(t,i)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&Xg(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function Xg(i,e){return fn(i.prev,i,e.prev)<0&&fn(e.next,i,i.next)<0}function jg(i,e,t,n){let s=i;do s.z===0&&(s.z=qu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Kg(s)}function Kg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function qu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Yg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function M0(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function To(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&M0(i,e,t,n,s,r,a,o)}function Jg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Zg(i,e)&&(jo(i,e)&&jo(e,i)&&$g(i,e)&&(fn(i.prev,i,e.prev)||fn(i,e.prev,e))||La(i,e)&&fn(i.prev,i,i.next)>0&&fn(e.prev,e,e.next)>0)}function fn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function La(i,e){return i.x===e.x&&i.y===e.y}function E0(i,e,t,n){let s=fl(fn(i,e,t)),r=fl(fn(i,e,n)),a=fl(fn(t,n,i)),o=fl(fn(t,n,e));return!!(s!==r&&a!==o||s===0&&dl(i,t,e)||r===0&&dl(i,n,e)||a===0&&dl(t,i,n)||o===0&&dl(t,e,n))}function dl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function fl(i){return i>0?1:i<0?-1:0}function Zg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&E0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function jo(i,e){return fn(i.prev,i,i.next)<0?fn(i,e,i.next)>=0&&fn(i,i.prev,e)>=0:fn(i,e,i.prev)<0||fn(i,i.next,e)<0}function $g(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function S0(i,e){let t=Xu(i.i,i.x,i.y),n=Xu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function vp(i,e,t,n){let s=Xu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ko(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Xu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Qg(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var ju=class{static triangulate(e,t,n=2){return Og(e,t,n)}},Ki=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Mp(e),Ep(n,e);let a=e.length;t.forEach(Mp);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Ep(n,t[c]);let o=ju.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Mp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Ep(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Da=class i extends Ye{constructor(e=new Hi([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new mt(s,3)),this.setAttribute("uv",new mt(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:eb,_,x=!1,E,S,R,v;if(p){_=p.getSpacedPoints(h),x=!0,u=!1;let te=p.isCatmullRomCurve3?p.closed:!1;E=p.computeFrenetFrames(h,te),S=new A,R=new A,v=new A}u||(m=0,f=0,g=0,y=0);let w=o.extractPoints(l),P=w.shape,D=w.holes;if(!Ki.isClockWise(P)){P=P.reverse();for(let te=0,fe=D.length;te<fe;te++){let _e=D[te];Ki.isClockWise(_e)&&(D[te]=_e.reverse())}}function k(te){let _e=10000000000000001e-36,Me=te[0];for(let Te=1;Te<=te.length;Te++){let Pe=Te%te.length,He=te[Pe],st=He.x-Me.x,lt=He.y-Me.y,F=st*st+lt*lt,dt=Math.max(Math.abs(He.x),Math.abs(He.y),Math.abs(Me.x),Math.abs(Me.y)),Tt=_e*dt*dt;if(F<=Tt){te.splice(Pe,1),Te--;continue}Me=He}}k(P),D.forEach(k);let U=D.length,G=P;for(let te=0;te<U;te++){let fe=D[te];P=P.concat(fe)}function Q(te,fe,_e){return fe||pt("ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(fe,_e)}let Y=P.length;function me(te,fe,_e){let Me,Te,Pe,He=te.x-fe.x,st=te.y-fe.y,lt=_e.x-te.x,F=_e.y-te.y,dt=He*He+st*st,Tt=He*F-st*lt;if(Math.abs(Tt)>Number.EPSILON){let I=Math.sqrt(dt),M=Math.sqrt(lt*lt+F*F),z=fe.x-st/I,j=fe.y+He/I,ne=_e.x-F/M,Se=_e.y+lt/M,Ce=((ne-z)*F-(Se-j)*lt)/(He*F-st*lt);Me=z+He*Ce-te.x,Te=j+st*Ce-te.y;let ee=Me*Me+Te*Te;if(ee<=2)return new he(Me,Te);Pe=Math.sqrt(ee/2)}else{let I=!1;He>Number.EPSILON?lt>Number.EPSILON&&(I=!0):He<-Number.EPSILON?lt<-Number.EPSILON&&(I=!0):Math.sign(st)===Math.sign(F)&&(I=!0),I?(Me=-st,Te=He,Pe=Math.sqrt(dt)):(Me=He,Te=st,Pe=Math.sqrt(dt/2))}return new he(Me/Pe,Te/Pe)}let J=[];for(let te=0,fe=G.length,_e=fe-1,Me=te+1;te<fe;te++,_e++,Me++)_e===fe&&(_e=0),Me===fe&&(Me=0),J[te]=me(G[te],G[_e],G[Me]);let se=[],re,je=J.concat();for(let te=0,fe=U;te<fe;te++){let _e=D[te];re=[];for(let Me=0,Te=_e.length,Pe=Te-1,He=Me+1;Me<Te;Me++,Pe++,He++)Pe===Te&&(Pe=0),He===Te&&(He=0),re[Me]=me(_e[Me],_e[Pe],_e[He]);se.push(re),je=je.concat(re)}let Ae;if(m===0)Ae=Ki.triangulateShape(G,D);else{let te=[],fe=[];for(let _e=0;_e<m;_e++){let Me=_e/m,Te=f*Math.cos(Me*Math.PI/2),Pe=g*Math.sin(Me*Math.PI/2)+y;for(let He=0,st=G.length;He<st;He++){let lt=Q(G[He],J[He],Pe);we(lt.x,lt.y,-Te),Me===0&&te.push(lt)}for(let He=0,st=U;He<st;He++){let lt=D[He];re=se[He];let F=[];for(let dt=0,Tt=lt.length;dt<Tt;dt++){let I=Q(lt[dt],re[dt],Pe);we(I.x,I.y,-Te),Me===0&&F.push(I)}Me===0&&fe.push(F)}}Ae=Ki.triangulateShape(te,fe)}let _t=Ae.length,yt=g+y;for(let te=0;te<Y;te++){let fe=u?Q(P[te],je[te],yt):P[te];x?(R.copy(E.normals[0]).multiplyScalar(fe.x),S.copy(E.binormals[0]).multiplyScalar(fe.y),v.copy(_[0]).add(R).add(S),we(v.x,v.y,v.z)):we(fe.x,fe.y,0)}for(let te=1;te<=h;te++)for(let fe=0;fe<Y;fe++){let _e=u?Q(P[fe],je[fe],yt):P[fe];x?(R.copy(E.normals[te]).multiplyScalar(_e.x),S.copy(E.binormals[te]).multiplyScalar(_e.y),v.copy(_[te]).add(R).add(S),we(v.x,v.y,v.z)):we(_e.x,_e.y,d/h*te)}for(let te=m-1;te>=0;te--){let fe=te/m,_e=f*Math.cos(fe*Math.PI/2),Me=g*Math.sin(fe*Math.PI/2)+y;for(let Te=0,Pe=G.length;Te<Pe;Te++){let He=Q(G[Te],J[Te],Me);we(He.x,He.y,d+_e)}for(let Te=0,Pe=D.length;Te<Pe;Te++){let He=D[Te];re=se[Te];for(let st=0,lt=He.length;st<lt;st++){let F=Q(He[st],re[st],Me);x?we(F.x,F.y+_[h-1].y,_[h-1].x+_e):we(F.x,F.y,d+_e)}}}vt(),q();function vt(){let te=s.length/3;if(u){let fe=0,_e=Y*fe;for(let Me=0;Me<_t;Me++){let Te=Ae[Me];ht(Te[2]+_e,Te[1]+_e,Te[0]+_e)}fe=h+m*2,_e=Y*fe;for(let Me=0;Me<_t;Me++){let Te=Ae[Me];ht(Te[0]+_e,Te[1]+_e,Te[2]+_e)}}else{for(let fe=0;fe<_t;fe++){let _e=Ae[fe];ht(_e[2],_e[1],_e[0])}for(let fe=0;fe<_t;fe++){let _e=Ae[fe];ht(_e[0]+Y*h,_e[1]+Y*h,_e[2]+Y*h)}}n.addGroup(te,s.length/3-te,0)}function q(){let te=s.length/3,fe=0;le(G,fe),fe+=G.length;for(let _e=0,Me=D.length;_e<Me;_e++){let Te=D[_e];le(Te,fe),fe+=Te.length}n.addGroup(te,s.length/3-te,1)}function le(te,fe){let _e=te.length;for(;--_e>=0;){let Me=_e,Te=_e-1;Te<0&&(Te=te.length-1);for(let Pe=0,He=h+m*2;Pe<He;Pe++){let st=Y*Pe,lt=Y*(Pe+1),F=fe+Me+st,dt=fe+Te+st,Tt=fe+Te+lt,I=fe+Me+lt;pe(F,dt,Tt,I)}}}function we(te,fe,_e){c.push(te),c.push(fe),c.push(_e)}function ht(te,fe,_e){De(te),De(fe),De(_e);let Me=s.length/3,Te=b.generateTopUV(n,s,Me-3,Me-2,Me-1);ft(Te[0]),ft(Te[1]),ft(Te[2])}function pe(te,fe,_e,Me){De(te),De(fe),De(Me),De(fe),De(_e),De(Me);let Te=s.length/3,Pe=b.generateSideWallUV(n,s,Te-6,Te-3,Te-2,Te-1);ft(Pe[0]),ft(Pe[1]),ft(Pe[3]),ft(Pe[1]),ft(Pe[2]),ft(Pe[3])}function De(te){s.push(c[te*3+0]),s.push(c[te*3+1]),s.push(c[te*3+2])}function ft(te){r.push(te.x),r.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return tb(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Nl[s.type]().fromJSON(s)),new i(n,e.options)}},eb={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new he(r,a),new he(o,c),new he(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[s*3],f=e[s*3+1],g=e[s*3+2],y=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new he(a,1-c),new he(l,1-d),new he(u,1-g),new he(y,1-p)]:[new he(o,1-c),new he(h,1-d),new he(f,1-g),new he(m,1-p)]}};function tb(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Cr=class i extends ko{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Fa=class i extends ko{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},On=class i extends Ye{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=e/o,u=t/c,f=[],g=[],y=[],m=[];for(let p=0;p<h;p++){let b=p*u-a;for(let _=0;_<l;_++){let x=_*d-r;g.push(x,-b,0),y.push(0,0,1),m.push(_/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<o;b++){let _=b+l*p,x=b+l*(p+1),E=b+1+l*(p+1),S=b+1+l*p;f.push(_,x,S),f.push(x,E,S)}this.setIndex(f),this.setAttribute("position",new mt(g,3)),this.setAttribute("normal",new mt(y,3)),this.setAttribute("uv",new mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Yo=class i extends Ye{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],d=e,u=(t-e)/s,f=new A,g=new he;for(let y=0;y<=s;y++){for(let m=0;m<=n;m++){let p=r+m/n*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}d+=u}for(let y=0;y<s;y++){let m=y*(n+1);for(let p=0;p<n;p++){let b=p+m,_=b,x=b+n+1,E=b+n+2,S=b+1;o.push(_,x,S),o.push(x,E,S)}}this.setIndex(o),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(l,3)),this.setAttribute("uv",new mt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Jo=class i extends Ye{constructor(e=new Hi([new he(0,.5),new he(-.5,-.5),new he(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new mt(s,3)),this.setAttribute("normal",new mt(r,3)),this.setAttribute("uv",new mt(a,2));function l(h){let d=s.length/3,u=h.extractPoints(t),f=u.shape,g=u.holes;Ki.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let b=g[m];Ki.isClockWise(b)===!0&&(g[m]=b.reverse())}let y=Ki.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let b=g[m];f=f.concat(b)}for(let m=0,p=f.length;m<p;m++){let b=f[m];s.push(b.x,b.y,0),r.push(0,0,1),a.push(b.x,b.y)}for(let m=0,p=y.length;m<p;m++){let b=y[m],_=b[0]+d,x=b[1]+d,E=b[2]+d;n.push(_,x,E),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return nb(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function nb(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var It=class i extends Ye{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new A,u=new A,f=[],g=[],y=[],m=[];for(let p=0;p<=n;p++){let b=[],_=p/n,x=a+_*o,E=e*Math.cos(x),S=Math.sqrt(e*e-E*E),R=0;p===0&&a===0?R=.5/t:p===n&&c===Math.PI&&(R=-.5/t);for(let v=0;v<=t;v++){let w=v/t,P=s+w*r;d.x=-S*Math.cos(P),d.y=E,d.z=S*Math.sin(P),g.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),m.push(w+R,1-_),b.push(l++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){let _=h[p][b+1],x=h[p][b],E=h[p+1][b],S=h[p+1][b+1];(p!==0||a>0)&&f.push(_,x,S),(p!==n-1||c<Math.PI)&&f.push(x,E,S)}this.setIndex(f),this.setAttribute("position",new mt(g,3)),this.setAttribute("normal",new mt(y,3)),this.setAttribute("uv",new mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Es=class i extends Ye{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],d=[],u=new A,f=new A,g=new A;for(let y=0;y<=n;y++){let m=a+y/n*o;for(let p=0;p<=s;p++){let b=p/s*r;f.x=(e+t*Math.cos(m))*Math.cos(b),f.y=(e+t*Math.cos(m))*Math.sin(b),f.z=t*Math.sin(m),l.push(f.x,f.y,f.z),u.x=e*Math.cos(b),u.y=e*Math.sin(b),g.subVectors(f,u).normalize(),h.push(g.x,g.y,g.z),d.push(p/s),d.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=s;m++){let p=(s+1)*y+m-1,b=(s+1)*(y-1)+m-1,_=(s+1)*(y-1)+m,x=(s+1)*y+m;c.push(p,b,x),c.push(b,_,x)}this.setIndex(c),this.setAttribute("position",new mt(l,3)),this.setAttribute("normal",new mt(h,3)),this.setAttribute("uv",new mt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Pr=class i extends Ye{constructor(e=new Wo(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new A,c=new A,l=new he,h=new A,d=[],u=[],f=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new mt(d,3)),this.setAttribute("normal",new mt(u,3)),this.setAttribute("uv",new mt(f,2));function y(){for(let _=0;_<t;_++)m(_);m(r===!1?t:0),b(),p()}function m(_){h=e.getPointAt(_/t,h);let x=a.normals[_],E=a.binormals[_];for(let S=0;S<=s;S++){let R=S/s*Math.PI*2,v=Math.sin(R),w=-Math.cos(R);c.x=w*x.x+v*E.x,c.y=w*x.y+v*E.y,c.z=w*x.z+v*E.z,c.normalize(),u.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,d.push(o.x,o.y,o.z)}}function p(){for(let _=1;_<=t;_++)for(let x=1;x<=s;x++){let E=(s+1)*(_-1)+(x-1),S=(s+1)*_+(x-1),R=(s+1)*_+x,v=(s+1)*(_-1)+x;g.push(E,S,v),g.push(S,R,v)}}function b(){for(let _=0;_<=t;_++)for(let x=0;x<=s;x++)l.x=_/t,l.y=x/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Nl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Ir=class extends Ye{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,s=new A,r=new A;if(e.index!==null){let a=e.attributes.position,o=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let d=c[l],u=d.start,f=d.count;for(let g=u,y=u+f;g<y;g+=3)for(let m=0;m<3;m++){let p=o.getX(g+m),b=o.getX(g+(m+1)%3);s.fromBufferAttribute(a,p),r.fromBufferAttribute(a,b),Sp(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{let a=e.attributes.position;for(let o=0,c=a.count/3;o<c;o++)for(let l=0;l<3;l++){let h=3*o+l,d=3*o+(l+1)%3;s.fromBufferAttribute(a,h),r.fromBufferAttribute(a,d),Sp(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new mt(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Sp(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)===!0||t.has(s)===!0?!1:(t.add(n),t.add(s),!0)}function Br(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Tp(s))s.isRenderTargetTexture?(at("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Tp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Kn(i){let e={};for(let t=0;t<i.length;t++){let n=Br(i[t]);for(let s in n)e[s]=n[s]}return e}function Tp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ib(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function xd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}var Ps={clone:Br,merge:Kn},sb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends qn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sb,this.fragmentShader=rb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Br(e.uniforms),this.uniformsGroups=ib(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Oe().setHex(s.value);break;case"v2":this.uniforms[n].value=new he().fromArray(s.value);break;case"v3":this.uniforms[n].value=new A().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Jt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Et().fromArray(s.value);break;case"m4":this.uniforms[n].value=new bt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Na=class extends rn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},it=class extends qn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_c,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ri=class extends it{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new he(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ct(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Zo=class extends qn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_c,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=Yl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ol=class extends qn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=a0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Bl=class extends qn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};var Ua=class extends Zt{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function zs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function xl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function ab(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function wp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function ob(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var ts=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Hl=class extends ts{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zu,endingEnd:zu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Gu:r=e,o=2*t-n;break;case Vu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Gu:a=e,c=2*n-t;break;case Vu:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),y=g*g,m=y*g,p=-u*m+2*u*y-u*g,b=(1+u)*m+(-1.5-2*u)*y+(-.5+u)*g+1,_=(-1-f)*m+(1.5+f)*y+.5*g,x=f*m-f*y;for(let E=0;E!==o;++E)r[E]=p*a[h+E]+b*a[l+E]+_*a[c+E]+x*a[d+E];return r}},kl=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*h;return r}},zl=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Gl=class extends ts{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-t)/(s-t),y=1-g;for(let m=0;m!==o;++m)r[m]=a[l+m]*y+a[c+m]*g;return r}let u=o*2,f=e-1;for(let g=0;g!==o;++g){let y=a[l+g],m=a[c+g],p=f*u+g*2,b=d[p],_=d[p+1],x=e*u+g*2,E=h[x],S=h[x+1],R=lb(n,t,b,E,s);r[g]=T0(R,y,_,S,m)}return r}};function T0(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function cb(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function lb(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=T0(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=cb(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var ai=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=zs(t,this.TimeBufferType),this.values=zs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:zs(e.times,Array),values:zs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),xl(e.settings)&&(n.settings={inTangents:zs(e.settings.inTangents,Array),outTangents:zs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Gl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case _r:t=this.InterpolantFactoryMethodDiscrete;break;case yr:t=this.InterpolantFactoryMethodLinear;break;case gl:t=this.InterpolantFactoryMethodSmooth;break;case ku:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return at("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _r;case this.InterpolantFactoryMethodLinear:return yr;case this.InterpolantFactoryMethodSmooth:return gl;case this.InterpolantFactoryMethodBezier:return ku}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;xl(this.settings)&&(Ap(this.settings.inTangents,e),Ap(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(pt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(pt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){pt("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){pt("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Xm(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){pt("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===gl,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let y=t[d+g];if(y!==t[u+g]||y!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,xl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ap(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ai.prototype.ValueTypeName="";ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=yr;var Ss=class extends ai{constructor(e,t,n){super(e,t,n)}};Ss.prototype.ValueTypeName="bool";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=_r;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var $o=class extends ai{constructor(e,t,n,s){super(e,t,n,s)}};$o.prototype.ValueTypeName="color";var Ts=class extends ai{constructor(e,t,n,s){super(e,t,n,s)}};Ts.prototype.ValueTypeName="number";var Vl=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Dn.slerpFlat(r,0,a,l-o,a,l,c);return r}},ws=class extends ai{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Vl(this.times,this.values,this.getValueSize(),e)}};ws.prototype.ValueTypeName="quaternion";ws.prototype.InterpolantFactoryMethodSmooth=void 0;var As=class extends ai{constructor(e,t,n){super(e,t,n)}};As.prototype.ValueTypeName="string";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=_r;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var qs=class extends ai{constructor(e,t,n,s){super(e,t,n,s)}};qs.prototype.ValueTypeName="vector";var Qo=class{constructor(e="",t=-1,n=[],s=r0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ai(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(ub(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(ai.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=ab(c);c=wp(c,1,h),l=wp(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Ts(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let d=h[1],u=s[d];u||(s[d]=u=[]),u.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function hb(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ts;case"vector":case"vector2":case"vector3":case"vector4":return qs;case"color":return $o;case"quaternion":return ws;case"bool":case"boolean":return Ss;case"string":return As}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function ub(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=hb(i.type);if(i.times===void 0){let n=[],s=[];ob(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),xl(i.settings)&&(t.settings={inTangents:zs(i.settings.inTangents,Float32Array),outTangents:zs(i.settings.outTangents,Float32Array)}),t}var Yi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Rp(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Rp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Rp(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Wl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},w0=new Wl,ns=class{constructor(e){this.manager=e!==void 0?e:w0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ns.DEFAULT_MATERIAL_NAME="__DEFAULT";var _s={},Ku=class extends Error{constructor(e,t){super(e),this.response=t}},Oa=class extends ns{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Yi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(_s[e]!==void 0){_s[e].push({onLoad:t,onProgress:n,onError:s});return}_s[e]=[],_s[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&at("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=_s[e],d=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=u?parseInt(u):0,g=f!==0,y=0,m=new ReadableStream({start(p){b();function b(){d.read().then(({done:_,value:x})=>{if(_)p.close();else{y+=x.byteLength;let E=new ProgressEvent("progress",{lengthComputable:g,loaded:y,total:f});for(let S=0,R=h.length;S<R;S++){let v=h[S];v.onProgress&&v.onProgress(E)}p.enqueue(x),b()}},_=>{p.error(_)})}}});return new Response(m)}else throw new Ku(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{Yi.add(`file:${e}`,l);let h=_s[e];delete _s[e];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=_s[e];if(h===void 0)throw this.manager.itemError(e),l;delete _s[e];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var pa=new WeakMap,ql=class extends ns{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Yi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=pa.get(a);d===void 0&&(d=[],pa.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=Ma("img");function c(){h(),t&&t(this);let d=pa.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}pa.delete(this),r.manager.itemEnd(e)}function l(d){h(),s&&s(d),Yi.remove(`image:${e}`);let u=pa.get(this)||[];for(let f=0;f<u.length;f++){let g=u[f];g.onError&&g.onError(d)}pa.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Yi.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var Lr=class extends ns{constructor(e){super(e)}load(e,t,n,s){let r=new An,a=new ql(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Xs=class extends Kt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Dr=class extends Xs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ou=new bt,Cp=new A,Pp=new A,Ba=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=oi,this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ia,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Cp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cp),Pp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Pp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Ou.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ou,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===va||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Ou)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},pl=new A,ml=new Dn,Xi=new A,ec=class extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=Oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(pl,ml,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pl,ml,Xi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(pl,ml,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pl,ml,Xi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ks=new A,Ip=new he,Lp=new he,jt=class extends ec{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=vr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ba*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vr*2*Math.atan(Math.tan(ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ks.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ks.x,ks.y).multiplyScalar(-e/ks.z),ks.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ks.x,ks.y).multiplyScalar(-e/ks.z)}getViewSize(e,t){return this.getViewBounds(e,Ip,Lp),t.subVectors(Lp,Ip)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ba*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Yu=class extends Ba{constructor(){super(new jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=vr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Fr=class extends Xs{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Yu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Ju=class extends Ba{constructor(){super(new jt(90,1,.5,500)),this.isPointLightShadow=!0}},jn=class extends Xs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ju}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},is=class extends ec{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Zu=class extends Ba{constructor(){super(new is(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$n=class extends Xs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new Zu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},tc=class extends Xs{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Rs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Bu=new WeakMap,nc=class extends ns{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&at("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&at("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Yi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{Bu.has(a)===!0?(s&&s(Bu.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Yi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Bu.set(c,l),Yi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Yi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ma=-90,ga=1,Xl=class extends Kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new jt(ma,ga,e,t);s.layers=this.layers,this.add(s);let r=new jt(ma,ga,e,t);r.layers=this.layers,this.add(r);let a=new jt(ma,ga,e,t);a.layers=this.layers,this.add(a);let o=new jt(ma,ga,e,t);o.layers=this.layers,this.add(o);let c=new jt(ma,ga,e,t);c.layers=this.layers,this.add(c);let l=new jt(ma,ga,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Oi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===va)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},jl=class extends jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},ic=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=db.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function db(){this._document.hidden===!1&&this.reset()}var _d="\\[\\]\\.:\\/",fb=new RegExp("["+_d+"]","g"),yd="[^"+_d+"]",pb="[^"+_d.replace("\\.","")+"]",mb=/((?:WC+[\/:])*)/.source.replace("WC",yd),gb=/(WCOD+)?/.source.replace("WCOD",pb),bb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yd),xb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yd),_b=new RegExp("^"+mb+gb+bb+xb+"$"),yb=["material","materials","bones","map"],$u=class{constructor(e,t,n){let s=n||en.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},en=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(fb,"")}static parseTrackName(e){let t=_b.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);yb.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){at("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){pt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){pt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){pt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){pt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){pt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;pt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};en.Composite=$u;en.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};en.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};en.prototype.GetterByBindingType=[en.prototype._getValue_direct,en.prototype._getValue_array,en.prototype._getValue_arrayElement,en.prototype._getValue_toArray];en.prototype.SetterByBindingTypeAndVersioning=[[en.prototype._setValue_direct,en.prototype._setValue_direct_setNeedsUpdate,en.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[en.prototype._setValue_array,en.prototype._setValue_array_setNeedsUpdate,en.prototype._setValue_array_setMatrixWorldNeedsUpdate],[en.prototype._setValue_arrayElement,en.prototype._setValue_arrayElement_setNeedsUpdate,en.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[en.prototype._setValue_fromArray,en.prototype._setValue_fromArray_setNeedsUpdate,en.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wM=new Float32Array(1);var Dp=new bt,ss=class{constructor(e,t,n=0,s=1/0){this.ray=new Vs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ta,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):pt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Dp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Dp),this}intersectObject(e,t=!0,n=[]){return Qu(e,this,n,t),n.sort(Fp),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Qu(e[s],this,n,t);return n.sort(Fp),n}};function Fp(i,e){return i.distance-e.distance}function Qu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Qu(r[a],e,t,!0)}}var wd=class wd{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};wd.prototype.isMatrix2=!0;var ed=wd;function vd(i,e,t,n){let s=vb(n);switch(t){case ud:return i*e;case nh:return i*e/s.components*s.byteLength;case ih:return i*e/s.components*s.byteLength;case Ys:return i*e*2/s.components*s.byteLength;case sh:return i*e*2/s.components*s.byteLength;case dd:return i*e*3/s.components*s.byteLength;case _i:return i*e*4/s.components*s.byteLength;case rh:return i*e*4/s.components*s.byteLength;case dc:case fc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case pc:case mc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case oh:case lh:return Math.max(i,16)*Math.max(e,8)/4;case ah:case ch:return Math.max(i,8)*Math.max(e,8)/2;case hh:case uh:case fh:case ph:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case dh:case gc:case mh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case xh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case _h:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case yh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case vh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Mh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Eh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Sh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Th:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case wh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ah:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Rh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ch:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ph:case Ih:case Lh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Dh:case Fh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case bc:case Nh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function vb(i){switch(i){case oi:case od:return{byteLength:1,components:1};case Ga:case cd:case Bn:return{byteLength:2,components:1};case eh:case th:return{byteLength:2,components:4};case Gi:case Ql:case xi:return{byteLength:4,components:1};case ld:case hd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?at("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function K0(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Eb(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,d=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],y=d[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++u,d[u]=y)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let y=d[f];i.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Sb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tb=`#ifdef USE_ALPHAHASH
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
#endif`,wb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ab=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pb=`#ifdef USE_AOMAP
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
#endif`,Ib=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lb=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Db=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ub=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ob=`#ifdef USE_IRIDESCENCE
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
#endif`,Bb=`#ifdef USE_BUMPMAP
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
#endif`,Hb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Wb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,jb=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Kb=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Yb=`vec3 transformedNormal = objectNormal;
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
#endif`,Jb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$b=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ex="gl_FragColor = linearToOutputTexel( gl_FragColor );",tx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,ix=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,sx=`#ifdef USE_ENVMAP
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
#endif`,rx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ax=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ox=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ux=`#ifdef USE_GRADIENTMAP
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
}`,dx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mx=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,gx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,bx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_x=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Mx=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
		return 0.5 / max( gv + gl, EPSILON );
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
	vec3 f0 = material.specularColorBlended;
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ex=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Sx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Tx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wx=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Ax=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Px=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ix=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fx=`#if defined( USE_POINTS_UV )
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
#endif`,Nx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ux=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ox=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kx=`#ifdef USE_MORPHTARGETS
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
#endif`,zx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Vx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Wx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jx=`#ifdef USE_NORMALMAP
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
#endif`,Kx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$x=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,e_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,t_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,n_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,i_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,s_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,r_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,a_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,o_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,c_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,l_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,h_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,u_=`#ifdef USE_SKINNING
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
#endif`,d_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,f_=`#ifdef USE_SKINNING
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
#endif`,p_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,m_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,g_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,b_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,x_=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,__=`#ifdef USE_TRANSMISSION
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
#endif`,y_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,S_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,T_=`uniform sampler2D t2D;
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
}`,w_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P_=`#include <common>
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
}`,I_=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,L_=`#define DISTANCE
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
}`,D_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,F_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,N_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U_=`uniform float scale;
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
}`,O_=`uniform vec3 diffuse;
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
}`,B_=`#include <common>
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
}`,H_=`uniform vec3 diffuse;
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
}`,k_=`#define LAMBERT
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
}`,z_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,G_=`#define MATCAP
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
}`,V_=`#define MATCAP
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
}`,W_=`#define NORMAL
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
}`,q_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,X_=`#define PHONG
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
}`,j_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,K_=`#define STANDARD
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
}`,Y_=`#define STANDARD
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
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,J_=`#define TOON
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
}`,Z_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,$_=`uniform float size;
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
}`,Q_=`uniform vec3 diffuse;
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
}`,ey=`#include <common>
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
}`,ty=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,ny=`uniform float rotation;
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
}`,iy=`uniform vec3 diffuse;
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
}`,Rt={alphahash_fragment:Sb,alphahash_pars_fragment:Tb,alphamap_fragment:wb,alphamap_pars_fragment:Ab,alphatest_fragment:Rb,alphatest_pars_fragment:Cb,aomap_fragment:Pb,aomap_pars_fragment:Ib,batching_pars_vertex:Lb,batching_vertex:Db,begin_vertex:Fb,beginnormal_vertex:Nb,bsdfs:Ub,iridescence_fragment:Ob,bumpmap_pars_fragment:Bb,clipping_planes_fragment:Hb,clipping_planes_pars_fragment:kb,clipping_planes_pars_vertex:zb,clipping_planes_vertex:Gb,color_fragment:Vb,color_pars_fragment:Wb,color_pars_vertex:qb,color_vertex:Xb,common:jb,cube_uv_reflection_fragment:Kb,defaultnormal_vertex:Yb,displacementmap_pars_vertex:Jb,displacementmap_vertex:Zb,emissivemap_fragment:$b,emissivemap_pars_fragment:Qb,colorspace_fragment:ex,colorspace_pars_fragment:tx,envmap_fragment:nx,envmap_common_pars_fragment:ix,envmap_pars_fragment:sx,envmap_pars_vertex:rx,envmap_physical_pars_fragment:gx,envmap_vertex:ax,fog_vertex:ox,fog_pars_vertex:cx,fog_fragment:lx,fog_pars_fragment:hx,gradientmap_pars_fragment:ux,lightmap_pars_fragment:dx,lights_lambert_fragment:fx,lights_lambert_pars_fragment:px,lights_pars_begin:mx,lights_toon_fragment:bx,lights_toon_pars_fragment:xx,lights_phong_fragment:_x,lights_phong_pars_fragment:yx,lights_physical_fragment:vx,lights_physical_pars_fragment:Mx,lights_fragment_begin:Ex,lights_fragment_maps:Sx,lights_fragment_end:Tx,lightprobes_pars_fragment:wx,logdepthbuf_fragment:Ax,logdepthbuf_pars_fragment:Rx,logdepthbuf_pars_vertex:Cx,logdepthbuf_vertex:Px,map_fragment:Ix,map_pars_fragment:Lx,map_particle_fragment:Dx,map_particle_pars_fragment:Fx,metalnessmap_fragment:Nx,metalnessmap_pars_fragment:Ux,morphinstance_vertex:Ox,morphcolor_vertex:Bx,morphnormal_vertex:Hx,morphtarget_pars_vertex:kx,morphtarget_vertex:zx,normal_fragment_begin:Gx,normal_fragment_maps:Vx,normal_pars_fragment:Wx,normal_pars_vertex:qx,normal_vertex:Xx,normalmap_pars_fragment:jx,clearcoat_normal_fragment_begin:Kx,clearcoat_normal_fragment_maps:Yx,clearcoat_pars_fragment:Jx,iridescence_pars_fragment:Zx,opaque_fragment:$x,packing:Qx,premultiplied_alpha_fragment:e_,project_vertex:t_,dithering_fragment:n_,dithering_pars_fragment:i_,roughnessmap_fragment:s_,roughnessmap_pars_fragment:r_,shadowmap_pars_fragment:a_,shadowmap_pars_vertex:o_,shadowmap_vertex:c_,shadowmask_pars_fragment:l_,skinbase_vertex:h_,skinning_pars_vertex:u_,skinning_vertex:d_,skinnormal_vertex:f_,specularmap_fragment:p_,specularmap_pars_fragment:m_,tonemapping_fragment:g_,tonemapping_pars_fragment:b_,transmission_fragment:x_,transmission_pars_fragment:__,uv_pars_fragment:y_,uv_pars_vertex:v_,uv_vertex:M_,worldpos_vertex:E_,background_vert:S_,background_frag:T_,backgroundCube_vert:w_,backgroundCube_frag:A_,cube_vert:R_,cube_frag:C_,depth_vert:P_,depth_frag:I_,distance_vert:L_,distance_frag:D_,equirect_vert:F_,equirect_frag:N_,linedashed_vert:U_,linedashed_frag:O_,meshbasic_vert:B_,meshbasic_frag:H_,meshlambert_vert:k_,meshlambert_frag:z_,meshmatcap_vert:G_,meshmatcap_frag:V_,meshnormal_vert:W_,meshnormal_frag:q_,meshphong_vert:X_,meshphong_frag:j_,meshphysical_vert:K_,meshphysical_frag:Y_,meshtoon_vert:J_,meshtoon_frag:Z_,points_vert:$_,points_frag:Q_,shadow_vert:ey,shadow_frag:ty,sprite_vert:ny,sprite_frag:iy},Ve={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Et}},envmap:{envMap:{value:null},envMapRotation:{value:new Et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Et},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new A},probesMax:{value:new A},probesResolution:{value:new A}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0},uvTransform:{value:new Et}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}}},os={basic:{uniforms:Kn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:Rt.meshbasic_vert,fragmentShader:Rt.meshbasic_frag},lambert:{uniforms:Kn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Oe(0)},envMapIntensity:{value:1}}]),vertexShader:Rt.meshlambert_vert,fragmentShader:Rt.meshlambert_frag},phong:{uniforms:Kn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Rt.meshphong_vert,fragmentShader:Rt.meshphong_frag},standard:{uniforms:Kn([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Rt.meshphysical_vert,fragmentShader:Rt.meshphysical_frag},toon:{uniforms:Kn([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new Oe(0)}}]),vertexShader:Rt.meshtoon_vert,fragmentShader:Rt.meshtoon_frag},matcap:{uniforms:Kn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:Rt.meshmatcap_vert,fragmentShader:Rt.meshmatcap_frag},points:{uniforms:Kn([Ve.points,Ve.fog]),vertexShader:Rt.points_vert,fragmentShader:Rt.points_frag},dashed:{uniforms:Kn([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Rt.linedashed_vert,fragmentShader:Rt.linedashed_frag},depth:{uniforms:Kn([Ve.common,Ve.displacementmap]),vertexShader:Rt.depth_vert,fragmentShader:Rt.depth_frag},normal:{uniforms:Kn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:Rt.meshnormal_vert,fragmentShader:Rt.meshnormal_frag},sprite:{uniforms:Kn([Ve.sprite,Ve.fog]),vertexShader:Rt.sprite_vert,fragmentShader:Rt.sprite_frag},background:{uniforms:{uvTransform:{value:new Et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Rt.background_vert,fragmentShader:Rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Et}},vertexShader:Rt.backgroundCube_vert,fragmentShader:Rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Rt.cube_vert,fragmentShader:Rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Rt.equirect_vert,fragmentShader:Rt.equirect_frag},distance:{uniforms:Kn([Ve.common,Ve.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Rt.distance_vert,fragmentShader:Rt.distance_frag},shadow:{uniforms:Kn([Ve.lights,Ve.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:Rt.shadow_vert,fragmentShader:Rt.shadow_frag}};os.physical={uniforms:Kn([os.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Et},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Et},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Et},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Et},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Et},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Et}}]),vertexShader:Rt.meshphysical_vert,fragmentShader:Rt.meshphysical_frag};var Bh={r:0,b:0,g:0},sy=new bt,Y0=new Et;Y0.set(-1,0,0,0,1,0,0,0,1);function ry(i,e,t,n,s,r){let a=new Oe(0),o=s===!0?0:1,c,l,h=null,d=0,u=null;function f(b){let _=b.isScene===!0?b.background:null;if(_&&_.isTexture){let x=b.backgroundBlurriness>0;_=e.get(_,x)}return _}function g(b){let _=!1,x=f(b);x===null?m(a,o):x&&x.isColor&&(m(x,1),_=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(b,_){let x=f(_);x&&(x.isCubeTexture||x.mapping===uc)?(l===void 0&&(l=new $(new Gt(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:Br(os.backgroundCube.uniforms),vertexShader:os.backgroundCube.vertexShader,fragmentShader:os.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,S,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(sy.makeRotationFromEuler(_.backgroundRotation)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Y0),l.material.toneMapped=At.getTransfer(x.colorSpace)!==zt,(h!==x||d!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,u=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new $(new On(2,2),new rn({name:"BackgroundMaterial",uniforms:Br(os.background.uniforms),vertexShader:os.background.vertexShader,fragmentShader:os.background.fragmentShader,side:rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=At.getTransfer(x.colorSpace)!==zt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,u=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,_){b.getRGB(Bh,xd(i)),t.buffers.color.setClear(Bh.r,Bh.g,Bh.b,_,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,_=1){a.set(b),o=_,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,m(a,o)},render:g,addToRenderList:y,dispose:p}}function ay(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(D,H,k,U,G){let Q=!1,Y=d(D,U,k,H);r!==Y&&(r=Y,l(r.object)),Q=f(D,U,k,G),Q&&g(D,U,k,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,x(D,H,k,U),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function c(){return i.createVertexArray()}function l(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function d(D,H,k,U){let G=U.wireframe===!0,Q=n[H.id];Q===void 0&&(Q={},n[H.id]=Q);let Y=D.isInstancedMesh===!0?D.id:0,me=Q[Y];me===void 0&&(me={},Q[Y]=me);let J=me[k.id];J===void 0&&(J={},me[k.id]=J);let se=J[G];return se===void 0&&(se=u(c()),J[G]=se),se}function u(D){let H=[],k=[],U=[];for(let G=0;G<t;G++)H[G]=0,k[G]=0,U[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:k,attributeDivisors:U,object:D,attributes:{},index:null}}function f(D,H,k,U){let G=r.attributes,Q=H.attributes,Y=0,me=k.getAttributes();for(let J in me)if(me[J].location>=0){let re=G[J],je=Q[J];if(je===void 0&&(J==="instanceMatrix"&&D.instanceMatrix&&(je=D.instanceMatrix),J==="instanceColor"&&D.instanceColor&&(je=D.instanceColor)),re===void 0||re.attribute!==je||je&&re.data!==je.data)return!0;Y++}return r.attributesNum!==Y||r.index!==U}function g(D,H,k,U){let G={},Q=H.attributes,Y=0,me=k.getAttributes();for(let J in me)if(me[J].location>=0){let re=Q[J];re===void 0&&(J==="instanceMatrix"&&D.instanceMatrix&&(re=D.instanceMatrix),J==="instanceColor"&&D.instanceColor&&(re=D.instanceColor));let je={};je.attribute=re,re&&re.data&&(je.data=re.data),G[J]=je,Y++}r.attributes=G,r.attributesNum=Y,r.index=U}function y(){let D=r.newAttributes;for(let H=0,k=D.length;H<k;H++)D[H]=0}function m(D){p(D,0)}function p(D,H){let k=r.newAttributes,U=r.enabledAttributes,G=r.attributeDivisors;k[D]=1,U[D]===0&&(i.enableVertexAttribArray(D),U[D]=1),G[D]!==H&&(i.vertexAttribDivisor(D,H),G[D]=H)}function b(){let D=r.newAttributes,H=r.enabledAttributes;for(let k=0,U=H.length;k<U;k++)H[k]!==D[k]&&(i.disableVertexAttribArray(k),H[k]=0)}function _(D,H,k,U,G,Q,Y){Y===!0?i.vertexAttribIPointer(D,H,k,G,Q):i.vertexAttribPointer(D,H,k,U,G,Q)}function x(D,H,k,U){y();let G=U.attributes,Q=k.getAttributes(),Y=H.defaultAttributeValues;for(let me in Q){let J=Q[me];if(J.location>=0){let se=G[me];if(se===void 0&&(me==="instanceMatrix"&&D.instanceMatrix&&(se=D.instanceMatrix),me==="instanceColor"&&D.instanceColor&&(se=D.instanceColor)),se!==void 0){let re=se.normalized,je=se.itemSize,Ae=e.get(se);if(Ae===void 0)continue;let _t=Ae.buffer,yt=Ae.type,vt=Ae.bytesPerElement,q=yt===i.INT||yt===i.UNSIGNED_INT||se.gpuType===Ql;if(se.isInterleavedBufferAttribute){let le=se.data,we=le.stride,ht=se.offset;if(le.isInstancedInterleavedBuffer){for(let pe=0;pe<J.locationSize;pe++)p(J.location+pe,le.meshPerAttribute);D.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let pe=0;pe<J.locationSize;pe++)m(J.location+pe);i.bindBuffer(i.ARRAY_BUFFER,_t);for(let pe=0;pe<J.locationSize;pe++)_(J.location+pe,je/J.locationSize,yt,re,we*vt,(ht+je/J.locationSize*pe)*vt,q)}else{if(se.isInstancedBufferAttribute){for(let le=0;le<J.locationSize;le++)p(J.location+le,se.meshPerAttribute);D.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let le=0;le<J.locationSize;le++)m(J.location+le);i.bindBuffer(i.ARRAY_BUFFER,_t);for(let le=0;le<J.locationSize;le++)_(J.location+le,je/J.locationSize,yt,re,je*vt,je/J.locationSize*le*vt,q)}}else if(Y!==void 0){let re=Y[me];if(re!==void 0)switch(re.length){case 2:i.vertexAttrib2fv(J.location,re);break;case 3:i.vertexAttrib3fv(J.location,re);break;case 4:i.vertexAttrib4fv(J.location,re);break;default:i.vertexAttrib1fv(J.location,re)}}}}b()}function E(){w();for(let D in n){let H=n[D];for(let k in H){let U=H[k];for(let G in U){let Q=U[G];for(let Y in Q)h(Q[Y].object),delete Q[Y];delete U[G]}}delete n[D]}}function S(D){if(n[D.id]===void 0)return;let H=n[D.id];for(let k in H){let U=H[k];for(let G in U){let Q=U[G];for(let Y in Q)h(Q[Y].object),delete Q[Y];delete U[G]}}delete n[D.id]}function R(D){for(let H in n){let k=n[H];for(let U in k){let G=k[U];if(G[D.id]===void 0)continue;let Q=G[D.id];for(let Y in Q)h(Q[Y].object),delete Q[Y];delete G[D.id]}}}function v(D){for(let H in n){let k=n[H],U=D.isInstancedMesh===!0?D.id:0,G=k[U];if(G!==void 0){for(let Q in G){let Y=G[Q];for(let me in Y)h(Y[me].object),delete Y[me];delete G[Q]}delete k[U],Object.keys(k).length===0&&delete n[H]}}}function w(){P(),a=!0,r!==s&&(r=s,l(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:P,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:v,releaseStatesOfProgram:R,initAttributes:y,enableAttribute:m,disableUnusedAttributes:b}}function oy(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function cy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==_i&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let v=R===Bn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==oi&&R!==xi&&!v&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(at("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&at("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:x,maxSamples:E,samples:S}}function ly(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Wn,o=new Et,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let b=r?0:n,_=b*4,x=p.clippingState||null;c.value=x,x=h(g,u,_,f);for(let E=0;E!==_;++E)x[E]=t[E];p.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,g){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=c.value,g!==!0||m===null){let p=f+y*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,x=f;_!==y;++_,x+=4)a.copy(d[_]).applyMatrix4(b,o),a.normal.toArray(m,x),m[x+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var Xa=4,hy=6,uy=20,dy=256,yc=new is,A0=new Oe,Ad=null,Rd=0,Cd=0,Pd=!1,fy=new A,Hr=new A,Pi=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=fy}=r;Ad=this._renderer.getRenderTarget(),Rd=this._renderer.getActiveCubeFace(),Cd=this._renderer.getActiveMipmapLevel(),Pd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=P0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=C0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Ad,Rd,Cd),this._renderer.xr.enabled=Pd,e.scissorTest=!1,qa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===js||e.mapping===Ur?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ad=this._renderer.getRenderTarget(),Rd=this._renderer.getActiveCubeFace(),Cd=this._renderer.getActiveMipmapLevel(),Pd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:Bn,format:_i,colorSpace:Zn,depthBuffer:!1},s=R0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=R0(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=py(r)),this._blurMaterial=gy(r,e,t),this._ggxMaterial=my(r,e,t)}return s}_compileMaterial(e){let t=new $(new Ye,e);this._renderer.compile(t,yc)}_sceneToCubeUV(e,t,n,s,r){let c=new jt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(A0),d.toneMapping=ki,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new $(new Gt,new Pt({name:"PMREM.Background",side:Rn,depthWrite:!1,depthTest:!1})));let y=this._backgroundBox,m=y.material,p=!1,b=e.background;b?b.isColor&&(m.color.copy(b),e.background=null,p=!0):(m.color.copy(A0),p=!0);for(let _=0;_<6;_++){let x=_%3;x===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[_],r.y,r.z)):x===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[_]));let E=this._cubeSize;qa(s,x*E,_>2?E:0,E,E),d.setRenderTarget(s),p&&d.render(y,c),d.render(e,c)}d.toneMapping=f,d.autoClear=u,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===js||e.mapping===Ur;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=P0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=C0());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;qa(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,yc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let c=a.uniforms,l=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),d=Math.sqrt(l*l-h*h),u=l*1.25,f=d*u,{_lodMax:g}=this,y=this._sizeLods[n],m=3*y*(n>g-Xa?n-g+Xa:0),p=4*(this._cubeSize-y);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=g-t,qa(r,m,p,3*y,2*y),s.setRenderTarget(r),s.render(o,yc),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=g-n,qa(e,m,p,3*y,2*y),s.setRenderTarget(e),s.render(o,yc)}_blur(e,t,n,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,n,a),this._blurPass(r,e,n,n,a)}_blurPass(e,t,n,s,r){let a=this._renderer,o=this._blurMaterial,c=this._lodMeshes[s];c.material=o;let l=o.uniforms;l.envMap.value=e.texture,l.sigma.value=r,l.mipInt.value=this._lodMax-n;let h=this._sizeLods[s],d=3*h*(s>this._lodMax-Xa?s-this._lodMax+Xa:0),u=4*(this._cubeSize-h);qa(t,d,u,3*h,2*h),a.setRenderTarget(t),a.render(c,yc)}};function py(i){let e=[],t=[],n=i,s=i-Xa+1+hy;for(let r=0;r<s;r++){let a=Math.pow(2,n);e.push(a);let o=1/(a-2),c=-o,l=1+o,h=[c,c,l,c,l,l,c,c,l,l,c,l],d=6,u=6,f=3,g=new Float32Array(f*u*d),y=new Float32Array(f*u*d);for(let p=0;p<d;p++){let b=p%3*2/3-1,_=p>2?0:-1,x=[b,_,0,b+2/3,_,0,b+2/3,_+1,0,b,_,0,b+2/3,_+1,0,b,_+1,0];g.set(x,f*u*p);for(let E=0;E<u;E++){let S=h[E*2]*2-1,R=h[E*2+1]*2-1;p===0?Hr.set(1,R,S):p===1?Hr.set(-S,1,-R):p===2?Hr.set(-S,R,1):p===3?Hr.set(-1,R,-S):p===4?Hr.set(-S,-1,R):Hr.set(S,R,-1),Hr.toArray(y,(p*u+E)*f)}}let m=new Ye;m.setAttribute("position",new St(g,f)),m.setAttribute("outputDirection",new St(y,f)),t.push(new $(m,null)),n>Xa&&n--}return{lodMeshes:t,sizeLods:e}}function R0(i,e,t){let n=new Sn(i,e,t);return n.texture.mapping=uc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qa(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function my(i,e,t){return new rn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:dy,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:zh(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function gy(i,e,t){return new rn({name:"SphericalGaussianBlur",defines:{SAMPLES:uy,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:zh(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function C0(){return new rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zh(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function P0(){return new rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function zh(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var kh=class extends Sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Bo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gt(5,5,5),r=new rn({name:"CubemapFromEquirect",uniforms:Br(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rn,blending:Ci});r.uniforms.tEquirect.value=t;let a=new $(s,r),o=t.minFilter;return t.minFilter===zi&&(t.minFilter=_n),new Xl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};function by(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Jl||f===Zl)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let y=new kh(g.height);return y.fromEquirectangularTexture(i,u),e.set(u,y),u.addEventListener("dispose",l),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){let f=u.mapping,g=f===Jl||f===Zl,y=f===js||f===Ur;if(g||y){let m=t.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new Pi(i)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let b=u.image;return g&&b&&b.height>0||y&&b&&c(b)?(n===null&&(n=new Pi(i)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===Jl?u.mapping=js:f===Zl&&(u.mapping=Ur),u}function c(u){let f=0,g=6;for(let y=0;y<g;y++)u[y]!==void 0&&f++;return f===g}function l(u){let f=u.target;f.removeEventListener("dispose",l);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function xy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&xr("WebGLRenderer: "+n+" extension not supported."),s}}}function _y(i,e,t,n){let s={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete s[u.id];let f=r.get(u);f&&(e.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function c(d){let u=d.attributes;for(let f in u)e.update(u[f],i.ARRAY_BUFFER)}function l(d){let u=[],f=d.index,g=d.attributes.position,y=0;if(g===void 0)return;if(f!==null){let b=f.array;y=f.version;for(let _=0,x=b.length;_<x;_+=3){let E=b[_+0],S=b[_+1],R=b[_+2];u.push(E,S,S,R,R,E)}}else{let b=g.array;y=g.version;for(let _=0,x=b.length/3-1;_<x;_+=3){let E=_+0,S=_+1,R=_+2;u.push(E,S,S,R,R,E)}}let m=new(g.count>=65535?Fo:Do)(u,1);m.version=y;let p=r.get(d);p&&e.remove(p),r.set(d,m)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function yy(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function l(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let y=0;for(let m=0;m<f;m++)y+=u[m];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function vy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:pt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function My(i,e,t){let n=new WeakMap,s=new Jt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let w=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],_=0;f===!0&&(_=1),g===!0&&(_=2),y===!0&&(_=3);let x=o.attributes.position.count*_,E=1;x>e.maxTextureSize&&(E=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let S=new Float32Array(x*E*4*d),R=new Io(S,x,E,d);R.type=xi,R.needsUpdate=!0;let v=_*4;for(let P=0;P<d;P++){let D=m[P],H=p[P],k=b[P],U=x*E*4*P;for(let G=0;G<D.count;G++){let Q=G*v;f===!0&&(s.fromBufferAttribute(D,G),S[U+Q+0]=s.x,S[U+Q+1]=s.y,S[U+Q+2]=s.z,S[U+Q+3]=0),g===!0&&(s.fromBufferAttribute(H,G),S[U+Q+4]=s.x,S[U+Q+5]=s.y,S[U+Q+6]=s.z,S[U+Q+7]=0),y===!0&&(s.fromBufferAttribute(k,G),S[U+Q+8]=s.x,S[U+Q+9]=s.y,S[U+Q+10]=s.z,S[U+Q+11]=k.itemSize===4?s.w:1)}}u={count:d,texture:R,size:new he(x,E)},n.set(o,u),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let y=0;y<l.length;y++)f+=l[y];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Ey(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Sy={[rc]:"LINEAR_TONE_MAPPING",[ac]:"REINHARD_TONE_MAPPING",[oc]:"CINEON_TONE_MAPPING",[Qn]:"ACES_FILMIC_TONE_MAPPING",[lc]:"AGX_TONE_MAPPING",[hc]:"NEUTRAL_TONE_MAPPING",[cc]:"CUSTOM_TONE_MAPPING"};function Ty(i,e,t,n,s,r){let a=new Sn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=new Ye;l.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new mt([0,2,0,0,2,0],2));let h=new Na({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new $(l,h),u=new is(-1,1,1,-1,0,1),f=null,g=null,y=!1,m,p=null,b=[],_=!1;this.setSize=function(x,E){a.setSize(x,E),o!==null&&o.setSize(x,E),c!==null&&c.setSize(x,E);for(let S=0;S<b.length;S++){let R=b[S];R.setSize&&R.setSize(x,E)}},this.setEffects=function(x){b=x,_=b.length>0&&b[0].isRenderPass===!0;let E=a.width,S=a.height;b.length>0&&o===null&&(o=new Sn(E,S,{type:Bn,depthBuffer:!1,stencilBuffer:!1}),c=new Sn(E,S,{type:Bn,depthBuffer:!1,stencilBuffer:!1}));for(let R=0;R<b.length;R++){let v=b[R];v.setSize&&v.setSize(E,S)}},this.begin=function(x,E){if(y||x.toneMapping===ki&&b.length===0)return!1;if(p=E,E!==null){let S=E.width,R=E.height;(a.width!==S||a.height!==R)&&this.setSize(S,R)}return _===!1&&x.setRenderTarget(a),m=x.toneMapping,x.toneMapping=ki,!0},this.hasRenderPass=function(){return _},this.end=function(x,E){x.toneMapping=m,y=!0;let S=a,R=o;for(let v=0;v<b.length;v++){let w=b[v];w.enabled!==!1&&(w.render(x,R,S,E),w.needsSwap!==!1&&(S=R,R=R===o?c:o))}if(f!==x.outputColorSpace||g!==x.toneMapping){f=x.outputColorSpace,g=x.toneMapping,h.defines={},At.getTransfer(f)===zt&&(h.defines.SRGB_TRANSFER="");let v=Sy[g];v&&(h.defines[v]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=S.texture,x.setRenderTarget(p),x.render(d,u),p=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l.dispose(),h.dispose()}}var J0=new An,Dd=new Ws(1,1),Z0=new Io,$0=new Rl,Q0=new Bo,I0=[],L0=[],D0=new Float32Array(16),F0=new Float32Array(9),N0=new Float32Array(4);function Ka(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=I0[s];if(r===void 0&&(r=new Float32Array(s),I0[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Cn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Pn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Gh(i,e){let t=L0[e];t===void 0&&(t=new Int32Array(e),L0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function wy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ay(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;i.uniform2fv(this.addr,e),Pn(t,e)}}function Ry(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Cn(t,e))return;i.uniform3fv(this.addr,e),Pn(t,e)}}function Cy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;i.uniform4fv(this.addr,e),Pn(t,e)}}function Py(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Cn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Pn(t,e)}else{if(Cn(t,n))return;N0.set(n),i.uniformMatrix2fv(this.addr,!1,N0),Pn(t,n)}}function Iy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Cn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Pn(t,e)}else{if(Cn(t,n))return;F0.set(n),i.uniformMatrix3fv(this.addr,!1,F0),Pn(t,n)}}function Ly(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Cn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Pn(t,e)}else{if(Cn(t,n))return;D0.set(n),i.uniformMatrix4fv(this.addr,!1,D0),Pn(t,n)}}function Dy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Fy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;i.uniform2iv(this.addr,e),Pn(t,e)}}function Ny(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Cn(t,e))return;i.uniform3iv(this.addr,e),Pn(t,e)}}function Uy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;i.uniform4iv(this.addr,e),Pn(t,e)}}function Oy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function By(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;i.uniform2uiv(this.addr,e),Pn(t,e)}}function Hy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Cn(t,e))return;i.uniform3uiv(this.addr,e),Pn(t,e)}}function ky(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;i.uniform4uiv(this.addr,e),Pn(t,e)}}function zy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Dd.compareFunction=t.isReversedDepthBuffer()?Oh:Uh,r=Dd):r=J0,t.setTexture2D(e||r,s)}function Gy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||$0,s)}function Vy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Q0,s)}function Wy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Z0,s)}function qy(i){switch(i){case 5126:return wy;case 35664:return Ay;case 35665:return Ry;case 35666:return Cy;case 35674:return Py;case 35675:return Iy;case 35676:return Ly;case 5124:case 35670:return Dy;case 35667:case 35671:return Fy;case 35668:case 35672:return Ny;case 35669:case 35673:return Uy;case 5125:return Oy;case 36294:return By;case 36295:return Hy;case 36296:return ky;case 35678:case 36198:case 36298:case 36306:case 35682:return zy;case 35679:case 36299:case 36307:return Gy;case 35680:case 36300:case 36308:case 36293:return Vy;case 36289:case 36303:case 36311:case 36292:return Wy}}function Xy(i,e){i.uniform1fv(this.addr,e)}function jy(i,e){let t=Ka(e,this.size,2);i.uniform2fv(this.addr,t)}function Ky(i,e){let t=Ka(e,this.size,3);i.uniform3fv(this.addr,t)}function Yy(i,e){let t=Ka(e,this.size,4);i.uniform4fv(this.addr,t)}function Jy(i,e){let t=Ka(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Zy(i,e){let t=Ka(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function $y(i,e){let t=Ka(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Qy(i,e){i.uniform1iv(this.addr,e)}function ev(i,e){i.uniform2iv(this.addr,e)}function tv(i,e){i.uniform3iv(this.addr,e)}function nv(i,e){i.uniform4iv(this.addr,e)}function iv(i,e){i.uniform1uiv(this.addr,e)}function sv(i,e){i.uniform2uiv(this.addr,e)}function rv(i,e){i.uniform3uiv(this.addr,e)}function av(i,e){i.uniform4uiv(this.addr,e)}function ov(i,e,t){let n=this.cache,s=e.length,r=Gh(t,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Pn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Dd:a=J0;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function cv(i,e,t){let n=this.cache,s=e.length,r=Gh(t,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Pn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||$0,r[a])}function lv(i,e,t){let n=this.cache,s=e.length,r=Gh(t,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Pn(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Q0,r[a])}function hv(i,e,t){let n=this.cache,s=e.length,r=Gh(t,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Pn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Z0,r[a])}function uv(i){switch(i){case 5126:return Xy;case 35664:return jy;case 35665:return Ky;case 35666:return Yy;case 35674:return Jy;case 35675:return Zy;case 35676:return $y;case 5124:case 35670:return Qy;case 35667:case 35671:return ev;case 35668:case 35672:return tv;case 35669:case 35673:return nv;case 5125:return iv;case 36294:return sv;case 36295:return rv;case 36296:return av;case 35678:case 36198:case 36298:case 36306:case 35682:return ov;case 35679:case 36299:case 36307:return cv;case 35680:case 36300:case 36308:case 36293:return lv;case 36289:case 36303:case 36311:case 36292:return hv}}var Fd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=qy(t.type)}},Nd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=uv(t.type)}},Ud=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Id=/(\w+)(\])?(\[|\.)?/g;function U0(i,e){i.seq.push(e),i.map[e.id]=e}function dv(i,e,t){let n=i.name,s=n.length;for(Id.lastIndex=0;;){let r=Id.exec(n),a=Id.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){U0(t,l===void 0?new Fd(o,i,e):new Nd(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Ud(o),U0(t,d)),t=d}}}var ja=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);dv(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function O0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var fv=37297,pv=0;function mv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var B0=new Et;function gv(i){At._getMatrix(B0,At.workingColorSpace,i);let e=`mat3( ${B0.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(i)){case Co:return[e,"LinearTransferOETF"];case zt:return[e,"sRGBTransferOETF"];default:return at("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function H0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+mv(i.getShaderSource(e),o)}else return r}function bv(i,e){let t=gv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var xv={[rc]:"Linear",[ac]:"Reinhard",[oc]:"Cineon",[Qn]:"ACESFilmic",[lc]:"AgX",[hc]:"Neutral",[cc]:"Custom"};function _v(i,e){let t=xv[e];return t===void 0?(at("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Hh=new A;function yv(){At.getLuminanceCoefficients(Hh);let i=Hh.x.toFixed(4),e=Hh.y.toFixed(4),t=Hh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mc).join(`
`)}function Mv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ev(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Mc(i){return i!==""}function k0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function z0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Sv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Od(i){return i.replace(Sv,wv)}var Tv=new Map;function wv(i,e){let t=Rt[e];if(t===void 0){let n=Tv.get(e);if(n!==void 0)t=Rt[n],at('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Od(t)}var Av=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function G0(i){return i.replace(Av,Rv)}function Rv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function V0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Cv={[sc]:"SHADOWMAP_TYPE_PCF",[Ha]:"SHADOWMAP_TYPE_VSM"};function Pv(i){return Cv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Iv={[js]:"ENVMAP_TYPE_CUBE",[Ur]:"ENVMAP_TYPE_CUBE",[uc]:"ENVMAP_TYPE_CUBE_UV"};function Lv(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Iv[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var Dv={[Ur]:"ENVMAP_MODE_REFRACTION"};function Fv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Dv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Nv={[Yl]:"ENVMAP_BLENDING_MULTIPLY",[n0]:"ENVMAP_BLENDING_MIX",[i0]:"ENVMAP_BLENDING_ADD"};function Uv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Nv[i.combine]||"ENVMAP_BLENDING_NONE"}function Ov(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Bv(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Pv(t),l=Lv(t),h=Fv(t),d=Uv(t),u=Ov(t),f=vv(t),g=Mv(r),y=s.createProgram(),m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Mc).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Mc).join(`
`),p.length>0&&(p+=`
`)):(m=[V0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mc).join(`
`),p=[V0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ki?"#define TONE_MAPPING":"",t.toneMapping!==ki?Rt.tonemapping_pars_fragment:"",t.toneMapping!==ki?_v("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Rt.colorspace_pars_fragment,bv("linearToOutputTexel",t.outputColorSpace),yv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Mc).join(`
`)),a=Od(a),a=k0(a,t),a=z0(a,t),o=Od(o),o=k0(o,t),o=z0(o,t),a=G0(a),o=G0(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===md?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===md?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=b+m+a,x=b+p+o,E=O0(s,s.VERTEX_SHADER,_),S=O0(s,s.FRAGMENT_SHADER,x);s.attachShader(y,E),s.attachShader(y,S),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function R(D){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(y)||"",k=s.getShaderInfoLog(E)||"",U=s.getShaderInfoLog(S)||"",G=H.trim(),Q=k.trim(),Y=U.trim(),me=!0,J=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(me=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,E,S);else{let se=H0(s,E,"vertex"),re=H0(s,S,"fragment");pt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+G+`
`+se+`
`+re)}else G!==""?at("WebGLProgram: Program Info Log:",G):(Q===""||Y==="")&&(J=!1);J&&(D.diagnostics={runnable:me,programLog:G,vertexShader:{log:Q,prefix:m},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(E),s.deleteShader(S),v=new ja(s,y),w=Ev(s,y)}let v;this.getUniforms=function(){return v===void 0&&R(this),v};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(y,fv)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=pv++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=E,this.fragmentShader=S,this}var Hv=0,Bd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Hd(e),t.set(e,n)),n}},Hd=class{constructor(e){this.id=Hv++,this.code=e,this.usedTimes=0}};function kv(i){return i===Ys||i===gc||i===bc}function zv(i,e,t,n,s,r){let a=new Ta,o=new Bd,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,u=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return c.add(v),v===0?"uv":`uv${v}`}function y(v,w,P,D,H,k){let U=D.fog,G=H.geometry,Q=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?D.environment:null,Y=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,me=e.get(v.envMap||Q,Y),J=me&&me.mapping===uc?me.image.height:null,se=f[v.type];v.precision!==null&&(u=n.getMaxPrecision(v.precision),u!==v.precision&&at("WebGLProgram.getParameters:",v.precision,"not supported, using",u,"instead."));let re=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,je=re!==void 0?re.length:0,Ae=0;G.morphAttributes.position!==void 0&&(Ae=1),G.morphAttributes.normal!==void 0&&(Ae=2),G.morphAttributes.color!==void 0&&(Ae=3);let _t,yt,vt,q;if(se){let Ht=os[se];_t=Ht.vertexShader,yt=Ht.fragmentShader}else{_t=v.vertexShader,yt=v.fragmentShader;let Ht=o.getVertexShaderStage(v),Nt=o.getFragmentShaderStage(v);o.update(v,Ht,Nt),vt=Ht.id,q=Nt.id}let le=i.getRenderTarget(),we=i.state.buffers.depth.getReversed(),ht=H.isInstancedMesh===!0,pe=H.isBatchedMesh===!0,De=!!v.map,ft=!!v.matcap,te=!!me,fe=!!v.aoMap,_e=!!v.lightMap,Me=!!v.bumpMap&&v.wireframe===!1,Te=!!v.normalMap,Pe=!!v.displacementMap,He=!!v.emissiveMap,st=!!v.metalnessMap,lt=!!v.roughnessMap,F=v.anisotropy>0,dt=v.clearcoat>0,Tt=v.dispersion>0,I=v.retroreflectivity>0,M=v.iridescence>0,z=v.sheen>0,j=v.transmission>0,ne=F&&!!v.anisotropyMap,Se=dt&&!!v.clearcoatMap,Ce=dt&&!!v.clearcoatNormalMap,ee=dt&&!!v.clearcoatRoughnessMap,ae=M&&!!v.iridescenceMap,Ie=M&&!!v.iridescenceThicknessMap,Qe=z&&!!v.sheenColorMap,ze=z&&!!v.sheenRoughnessMap,Ue=!!v.specularMap,rt=!!v.specularColorMap,ut=!!v.specularIntensityMap,Mt=j&&!!v.transmissionMap,B=j&&!!v.thicknessMap,Ne=!!v.gradientMap,de=!!v.alphaMap,Le=v.alphaTest>0,We=!!v.alphaHash,ye=!!v.extensions,$e=ki;v.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&($e=i.toneMapping);let Je={shaderID:se,shaderType:v.type,shaderName:v.name,vertexShader:_t,fragmentShader:yt,defines:v.defines,customVertexShaderID:vt,customFragmentShaderID:q,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:u,batching:pe,batchingColor:pe&&H._colorsTexture!==null,instancing:ht,instancingColor:ht&&H.instanceColor!==null,instancingMorph:ht&&H.morphTexture!==null,outputColorSpace:le===null?i.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:At.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:De,matcap:ft,envMap:te,envMapMode:te&&me.mapping,envMapCubeUVHeight:J,aoMap:fe,lightMap:_e,bumpMap:Me,normalMap:Te,displacementMap:Pe,emissiveMap:He,normalMapObjectSpace:Te&&v.normalMapType===o0,normalMapTangentSpace:Te&&v.normalMapType===_c,packedNormalMap:Te&&v.normalMapType===_c&&kv(v.normalMap.format),metalnessMap:st,roughnessMap:lt,anisotropy:F,anisotropyMap:ne,clearcoat:dt,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:ee,dispersion:Tt,retroreflection:I,iridescence:M,iridescenceMap:ae,iridescenceThicknessMap:Ie,sheen:z,sheenColorMap:Qe,sheenRoughnessMap:ze,specularMap:Ue,specularColorMap:rt,specularIntensityMap:ut,transmission:j,transmissionMap:Mt,thicknessMap:B,gradientMap:Ne,opaque:v.transparent===!1&&v.blending===ka&&v.alphaToCoverage===!1,alphaMap:de,alphaTest:Le,alphaHash:We,combine:v.combine,mapUv:De&&g(v.map.channel),aoMapUv:fe&&g(v.aoMap.channel),lightMapUv:_e&&g(v.lightMap.channel),bumpMapUv:Me&&g(v.bumpMap.channel),normalMapUv:Te&&g(v.normalMap.channel),displacementMapUv:Pe&&g(v.displacementMap.channel),emissiveMapUv:He&&g(v.emissiveMap.channel),metalnessMapUv:st&&g(v.metalnessMap.channel),roughnessMapUv:lt&&g(v.roughnessMap.channel),anisotropyMapUv:ne&&g(v.anisotropyMap.channel),clearcoatMapUv:Se&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&g(v.clearcoatRoughnessMap.channel),iridescenceMapUv:ae&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:Qe&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:ze&&g(v.sheenRoughnessMap.channel),specularMapUv:Ue&&g(v.specularMap.channel),specularColorMapUv:rt&&g(v.specularColorMap.channel),specularIntensityMapUv:ut&&g(v.specularIntensityMap.channel),transmissionMapUv:Mt&&g(v.transmissionMap.channel),thicknessMapUv:B&&g(v.thicknessMap.channel),alphaMapUv:de&&g(v.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Te||F),vertexNormals:!!G.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!G.attributes.uv&&(De||de),fog:!!U,useFog:v.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||G.attributes.normal===void 0&&Te===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:we,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:je,morphTextureStride:Ae,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:k.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:$e,decodeVideoTexture:De&&v.map.isVideoTexture===!0&&At.getTransfer(v.map.colorSpace)===zt,decodeVideoTextureEmissive:He&&v.emissiveMap.isVideoTexture===!0&&At.getTransfer(v.emissiveMap.colorSpace)===zt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Tn,flipSided:v.side===Rn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ye&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&v.extensions.multiDraw===!0||pe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Je.vertexUv1s=c.has(1),Je.vertexUv2s=c.has(2),Je.vertexUv3s=c.has(3),c.clear(),Je}function m(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let P in v.defines)w.push(P),w.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(p(w,v),b(w,v),w.push(i.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function p(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapCubeUVHeight),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.morphAttributeCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function b(v,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let w=f[v.type],P;if(w){let D=os[w];P=Ps.clone(D.uniforms)}else P=v.uniforms;return P}function x(v,w){let P=h.get(w);return P!==void 0?++P.usedTimes:(P=new Bv(i,w,v,s),l.push(P),h.set(w,P)),P}function E(v){if(--v.usedTimes===0){let w=l.indexOf(v);l[w]=l[l.length-1],l.pop(),h.delete(v.cacheKey),v.destroy()}}function S(v){o.remove(v)}function R(){o.dispose()}return{getParameters:y,getProgramCacheKey:m,getUniforms:_,acquireProgram:x,releaseProgram:E,releaseShaderCache:S,programs:l,dispose:R}}function Gv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Vv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function W0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function q0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,y,m,p){let b=i[e];return b===void 0?(b={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:m,group:p},i[e]=b):(b.id=u.id,b.object=u,b.geometry=f,b.material=g,b.materialVariant=a(u),b.groupOrder=y,b.renderOrder=u.renderOrder,b.z=m,b.group=p),e++,b}function c(u,f,g,y,m,p,b){b.reversedDepth===!0&&(m=-m);let _=o(u,f,g,y,m,p);g.transmission>0?n.push(_):g.transparent===!0?s.push(_):t.push(_)}function l(u,f,g,y,m,p){let b=o(u,f,g,y,m,p);g.transmission>0?n.unshift(b):g.transparent===!0?s.unshift(b):t.unshift(b)}function h(u,f){t.length>1&&t.sort(u||Vv),n.length>1&&n.sort(f||W0),s.length>1&&s.sort(f||W0)}function d(){for(let u=e,f=i.length;u<f;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function Wv(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new q0,i.set(n,[a])):s>=r.length?(a=new q0,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function qv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new A,color:new Oe};break;case"SpotLight":t={position:new A,direction:new A,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new A,halfWidth:new A,halfHeight:new A};break}return i[e.id]=t,t}}}function Xv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var jv=0;function Kv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Yv(i){let e=new qv,t=Xv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new A);let s=new A,r=new bt,a=new bt;function o(l){let h=0,d=0,u=0;for(let H=0;H<9;H++)n.probe[H].set(0,0,0);let f=0,g=0,y=0,m=0,p=0,b=0,_=0,x=0,E=0,S=0,R=0,v=0,w=0,P=0;l.sort(Kv);for(let H=0,k=l.length;H<k;H++){let U=l[H],G=U.color,Q=U.intensity,Y=U.distance,me=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Ys?me=U.shadow.map.texture:me=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=G.r*Q,d+=G.g*Q,u+=G.b*Q;else if(U.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(U.sh.coefficients[J],Q);P++}else if(U.isSunLight){let J=e.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let se=U.shadow,re=t.get(U);re.shadowIntensity=se.intensity,re.shadowBias=se.bias,re.shadowNormalBias=se.normalBias,re.shadowRadius=se.radius,re.shadowMapSize.copy(se.mapSize).multiply(se.getFrameExtents()),n.sunShadow[g]=re,n.sunShadowMap[g]=me;let je=se.getViewportCount();for(let Ae=0;Ae<je;Ae++)n.sunShadowMatrix[y+Ae]=se.getMatrix(Ae),n.sunShadowCascade[y+Ae]=se._cascadeData[Ae];y+=je,g++}n.sun[f]=J,f++}else if(U.isDirectionalLight){let J=e.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let se=U.shadow,re=t.get(U);re.shadowIntensity=se.intensity,re.shadowBias=se.bias,re.shadowNormalBias=se.normalBias,re.shadowRadius=se.radius,re.shadowMapSize=se.mapSize,n.directionalShadow[m]=re,n.directionalShadowMap[m]=me,n.directionalShadowMatrix[m]=U.shadow.matrix,E++}n.directional[m]=J,m++}else if(U.isSpotLight){let J=e.get(U);J.position.setFromMatrixPosition(U.matrixWorld),J.color.copy(G).multiplyScalar(Q),J.distance=Y,J.coneCos=Math.cos(U.angle),J.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),J.decay=U.decay,n.spot[b]=J;let se=U.shadow;if(U.map&&(n.spotLightMap[v]=U.map,v++,se.updateMatrices(U),U.castShadow&&w++),n.spotLightMatrix[b]=se.matrix,U.castShadow){let re=t.get(U);re.shadowIntensity=se.intensity,re.shadowBias=se.bias,re.shadowNormalBias=se.normalBias,re.shadowRadius=se.radius,re.shadowMapSize=se.mapSize,n.spotShadow[b]=re,n.spotShadowMap[b]=me,R++}b++}else if(U.isRectAreaLight){let J=e.get(U);J.color.copy(G).multiplyScalar(Q),J.halfWidth.set(U.width*.5,0,0),J.halfHeight.set(0,U.height*.5,0),n.rectArea[_]=J,_++}else if(U.isPointLight){let J=e.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity),J.distance=U.distance,J.decay=U.decay,U.castShadow){let se=U.shadow,re=t.get(U);re.shadowIntensity=se.intensity,re.shadowBias=se.bias,re.shadowNormalBias=se.normalBias,re.shadowRadius=se.radius,re.shadowMapSize=se.mapSize,re.shadowCameraNear=se.camera.near,re.shadowCameraFar=se.camera.far,n.pointShadow[p]=re,n.pointShadowMap[p]=me,n.pointShadowMatrix[p]=U.shadow.matrix,S++}n.point[p]=J,p++}else if(U.isHemisphereLight){let J=e.get(U);J.skyColor.copy(U.color).multiplyScalar(Q),J.groundColor.copy(U.groundColor).multiplyScalar(Q),n.hemi[x]=J,x++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ve.LTC_FLOAT_1,n.rectAreaLTC2=Ve.LTC_FLOAT_2):(n.rectAreaLTC1=Ve.LTC_HALF_1,n.rectAreaLTC2=Ve.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let D=n.hash;(D.sunLength!==f||D.directionalLength!==m||D.pointLength!==p||D.spotLength!==b||D.rectAreaLength!==_||D.hemiLength!==x||D.numSunShadows!==g||D.numDirectionalShadows!==E||D.numPointShadows!==S||D.numSpotShadows!==R||D.numSpotMaps!==v||D.numLightProbes!==P)&&(n.sun.length=f,n.directional.length=m,n.spot.length=b,n.rectArea.length=_,n.point.length=p,n.hemi.length=x,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=R,n.spotShadowMap.length=R,n.spotLightMatrix.length=R+v-w,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=P,D.sunLength=f,D.directionalLength=m,D.pointLength=p,D.spotLength=b,D.rectAreaLength=_,D.hemiLength=x,D.numSunShadows=g,D.numDirectionalShadows=E,D.numPointShadows=S,D.numSpotShadows=R,D.numSpotMaps=v,D.numLightProbes=P,n.version=jv++)}function c(l,h){let d=0,u=0,f=0,g=0,y=0,m=0,p=h.matrixWorldInverse;for(let b=0,_=l.length;b<_;b++){let x=l[b];if(x.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(p),d++}else if(x.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),u++}else if(x.isSpotLight){let E=n.spot[g];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),g++}else if(x.isRectAreaLight){let E=n.rectArea[y];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(p),a.identity(),r.copy(x.matrixWorld),r.premultiply(p),a.extractRotation(r),E.halfWidth.set(x.width*.5,0,0),E.halfHeight.set(0,x.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),y++}else if(x.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(p),f++}else if(x.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(p),m++}}}return{setup:o,setupView:c,state:n}}function X0(i){let e=new Yv(i),t=[],n=[],s=[];function r(u){d.camera=u,t.length=0,n.length=0,s.length=0}function a(u){t.push(u)}function o(u){n.push(u)}function c(u){s.push(u)}function l(){e.setup(t)}function h(u){e.setupView(t,u)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o,pushLightProbeGrid:c}}function Jv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new X0(i),e.set(s,[o])):r>=a.length?(o=new X0(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Zv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$v=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Qv=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],e1=[new A(0,-1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1),new A(0,-1,0),new A(0,-1,0)],j0=new bt,vc=new A,Ld=new A;function t1(i,e,t){let n=new Ia,s=new he,r=new he,a=new Jt,o=new Ol,c=new Bl,l={},h=t.maxTextureSize,d={[rs]:Rn,[Rn]:rs,[Tn]:Tn},u=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:Zv,fragmentShader:$v}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ye;g.setAttribute("position",new St(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new $(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sc;let p=this.type;this.render=function(S,R,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Op&&(at("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sc);let w=i.getRenderTarget(),P=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),H=i.state;H.setBlending(Ci),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let k=p!==this.type;k&&R.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(G=>G.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,G=S.length;U<G;U++){let Q=S[U],Y=Q.shadow;if(Y===void 0){at("WebGLShadowMap:",Q,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let me=Y.getFrameExtents();s.multiply(me),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/me.x),s.x=r.x*me.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/me.y),s.y=r.y*me.y,Y.mapSize.y=r.y));let J=i.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=J,Y.map===null||k===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===Ha){if(Q.isPointLight){at("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new Sn(s.x,s.y,{format:Ys,type:Bn,minFilter:_n,magFilter:_n,generateMipmaps:!1}),Y.map.texture.name=Q.name+".shadowMap",Y.map.depthTexture=new Ws(s.x,s.y,xi),Y.map.depthTexture.name=Q.name+".shadowMapDepth",Y.map.depthTexture.format=Zi,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=xn,Y.map.depthTexture.magFilter=xn}else Q.isPointLight?(Y.map=new kh(s.x),Y.map.depthTexture=new Il(s.x,Gi)):(Y.map=new Sn(s.x,s.y),Y.map.depthTexture=new Ws(s.x,s.y,Gi)),Y.map.depthTexture.name=Q.name+".shadowMap",Y.map.depthTexture.format=Zi,this.type===sc?(Y.map.depthTexture.compareFunction=J?Oh:Uh,Y.map.depthTexture.minFilter=_n,Y.map.depthTexture.magFilter=_n):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=xn,Y.map.depthTexture.magFilter=xn);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);let se=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();Q.isPointLight!==!0&&Y.updateMatrices(Q,v);for(let re=0;re<se;re++){let je=Y.getCamera(re);if(Q.isPointLight){let Ae=Y.camera,_t=Y.matrix,yt=Q.distance||Ae.far;yt!==Ae.far&&(Ae.far=yt,Ae.updateProjectionMatrix()),vc.setFromMatrixPosition(Q.matrixWorld),Ae.position.copy(vc),Ld.copy(Ae.position),Ld.add(Qv[re]),Ae.up.copy(e1[re]),Ae.lookAt(Ld),Ae.updateMatrixWorld(),_t.makeTranslation(-vc.x,-vc.y,-vc.z),j0.multiplyMatrices(Ae.projectionMatrix,Ae.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(j0,Ae.coordinateSystem,Ae.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)i.setRenderTarget(Y.map,re),i.clear();else{re===0&&(i.setRenderTarget(Y.map),i.clear());let Ae=Y.getViewport(re);a.set(r.x*Ae.x,r.y*Ae.y,r.x*Ae.z,r.y*Ae.w),H.viewport(a)}n=Y.getFrustum(re),x(R,v,je,Q,this.type)}Y.isPointLightShadow!==!0&&this.type===Ha&&b(Y,v),Y.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,P,D)};function b(S,R){let v=e.update(y);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Sn(s.x,s.y,{format:Ys,type:Bn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(R,null,v,u,y,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(R,null,v,f,y,null)}function _(S,R,v,w){let P=null,D=v.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)P=D;else if(P=v.isPointLight===!0?c:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let H=P.uuid,k=R.uuid,U=l[H];U===void 0&&(U={},l[H]=U);let G=U[k];G===void 0&&(G=P.clone(),U[k]=G,R.addEventListener("dispose",E)),P=G}if(P.visible=R.visible,P.wireframe=R.wireframe,w===Ha?P.side=R.shadowSide!==null?R.shadowSide:R.side:P.side=R.shadowSide!==null?R.shadowSide:d[R.side],P.alphaMap=R.alphaMap,P.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,P.map=R.map,P.clipShadows=R.clipShadows,P.clippingPlanes=R.clippingPlanes,P.clipIntersection=R.clipIntersection,P.displacementMap=R.displacementMap,P.displacementScale=R.displacementScale,P.displacementBias=R.displacementBias,P.wireframeLinewidth=R.wireframeLinewidth,P.linewidth=R.linewidth,v.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let H=i.properties.get(P);H.light=v}return P}function x(S,R,v,w,P){if(S.visible===!1)return;if(S.layers.test(R.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&P===Ha)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,S.matrixWorld);let k=e.update(S),U=S.material;if(Array.isArray(U)){let G=k.groups;for(let Q=0,Y=G.length;Q<Y;Q++){let me=G[Q],J=U[me.materialIndex];if(J&&J.visible){let se=_(S,J,w,P);S.onBeforeShadow(i,S,R,v,k,se,me),i.renderBufferDirect(v,null,k,se,S,me),S.onAfterShadow(i,S,R,v,k,se,me)}}}else if(U.visible){let G=_(S,U,w,P);S.onBeforeShadow(i,S,R,v,k,G,null),i.renderBufferDirect(v,null,k,G,S,null),S.onAfterShadow(i,S,R,v,k,G,null)}}let H=S.children;for(let k=0,U=H.length;k<U;k++)x(H[k],R,v,w,P)}function E(S){S.target.removeEventListener("dispose",E);for(let v in l){let w=l[v],P=S.target.uuid;P in w&&(w[P].dispose(),delete w[P])}}}function n1(i,e){function t(){let B=!1,Ne=new Jt,de=null,Le=new Jt(0,0,0,0);return{setMask:function(We){de!==We&&!B&&(i.colorMask(We,We,We,We),de=We)},setLocked:function(We){B=We},setClear:function(We,ye,$e,Je,Ht){Ht===!0&&(We*=Je,ye*=Je,$e*=Je),Ne.set(We,ye,$e,Je),Le.equals(Ne)===!1&&(i.clearColor(We,ye,$e,Je),Le.copy(Ne))},reset:function(){B=!1,de=null,Le.set(-1,0,0,0)}}}function n(){let B=!1,Ne=!1,de=null,Le=null,We=null;return{setReversed:function(ye){if(Ne!==ye){let $e=e.get("EXT_clip_control");ye?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),Ne=ye;let Je=We;We=null,this.setClear(Je)}},getReversed:function(){return Ne},setTest:function(ye){ye?le(i.DEPTH_TEST):we(i.DEPTH_TEST)},setMask:function(ye){de!==ye&&!B&&(i.depthMask(ye),de=ye)},setFunc:function(ye){if(Ne&&(ye=x0[ye]),Le!==ye){switch(ye){case _l:i.depthFunc(i.NEVER);break;case yl:i.depthFunc(i.ALWAYS);break;case vl:i.depthFunc(i.LESS);break;case _a:i.depthFunc(i.LEQUAL);break;case Ml:i.depthFunc(i.EQUAL);break;case El:i.depthFunc(i.GEQUAL);break;case Sl:i.depthFunc(i.GREATER);break;case Tl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Le=ye}},setLocked:function(ye){B=ye},setClear:function(ye){We!==ye&&(We=ye,Ne&&(ye=1-ye),i.clearDepth(ye))},reset:function(){B=!1,de=null,Le=null,We=null,Ne=!1}}}function s(){let B=!1,Ne=null,de=null,Le=null,We=null,ye=null,$e=null,Je=null,Ht=null;return{setTest:function(Nt){B||(Nt?le(i.STENCIL_TEST):we(i.STENCIL_TEST))},setMask:function(Nt){Ne!==Nt&&!B&&(i.stencilMask(Nt),Ne=Nt)},setFunc:function(Nt,ui,Ei){(de!==Nt||Le!==ui||We!==Ei)&&(i.stencilFunc(Nt,ui,Ei),de=Nt,Le=ui,We=Ei)},setOp:function(Nt,ui,Ei){(ye!==Nt||$e!==ui||Je!==Ei)&&(i.stencilOp(Nt,ui,Ei),ye=Nt,$e=ui,Je=Ei)},setLocked:function(Nt){B=Nt},setClear:function(Nt){Ht!==Nt&&(i.clearStencil(Nt),Ht=Nt)},reset:function(){B=!1,Ne=null,de=null,Le=null,We=null,ye=null,$e=null,Je=null,Ht=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],y=null,m=!1,p=null,b=null,_=null,x=null,E=null,S=null,R=null,v=new Oe(0,0,0),w=0,P=!1,D=null,H=null,k=null,U=null,G=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,me=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(me=parseFloat(/^WebGL (\d)/.exec(J)[1]),Y=me>=1):J.indexOf("OpenGL ES")!==-1&&(me=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),Y=me>=2);let se=null,re={},je=i.getParameter(i.SCISSOR_BOX),Ae=i.getParameter(i.VIEWPORT),_t=new Jt().fromArray(je),yt=new Jt().fromArray(Ae);function vt(B,Ne,de,Le){let We=new Uint8Array(4),ye=i.createTexture();i.bindTexture(B,ye),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $e=0;$e<de;$e++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(Ne,0,i.RGBA,1,1,Le,0,i.RGBA,i.UNSIGNED_BYTE,We):i.texImage2D(Ne+$e,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,We);return ye}let q={};q[i.TEXTURE_2D]=vt(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),le(i.DEPTH_TEST),a.setFunc(_a),Me(!1),Te(td),le(i.CULL_FACE),fe(Ci);function le(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function we(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function ht(B,Ne){return u[B]!==Ne?(i.bindFramebuffer(B,Ne),u[B]=Ne,B===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Ne),B===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Ne),!0):!1}function pe(B,Ne){let de=g,Le=!1;if(B){de=f.get(Ne),de===void 0&&(de=[],f.set(Ne,de));let We=B.textures;if(de.length!==We.length||de[0]!==i.COLOR_ATTACHMENT0){for(let ye=0,$e=We.length;ye<$e;ye++)de[ye]=i.COLOR_ATTACHMENT0+ye;de.length=We.length,Le=!0}}else de[0]!==i.BACK&&(de[0]=i.BACK,Le=!0);Le&&i.drawBuffers(de)}function De(B){return y!==B?(i.useProgram(B),y=B,!0):!1}let ft={[Nr]:i.FUNC_ADD,[Hp]:i.FUNC_SUBTRACT,[kp]:i.FUNC_REVERSE_SUBTRACT};ft[zp]=i.MIN,ft[Gp]=i.MAX;let te={[Vp]:i.ZERO,[Wp]:i.ONE,[qp]:i.SRC_COLOR,[sd]:i.SRC_ALPHA,[Zp]:i.SRC_ALPHA_SATURATE,[Yp]:i.DST_COLOR,[jp]:i.DST_ALPHA,[Xp]:i.ONE_MINUS_SRC_COLOR,[rd]:i.ONE_MINUS_SRC_ALPHA,[Jp]:i.ONE_MINUS_DST_COLOR,[Kp]:i.ONE_MINUS_DST_ALPHA,[$p]:i.CONSTANT_COLOR,[Qp]:i.ONE_MINUS_CONSTANT_COLOR,[e0]:i.CONSTANT_ALPHA,[t0]:i.ONE_MINUS_CONSTANT_ALPHA};function fe(B,Ne,de,Le,We,ye,$e,Je,Ht,Nt){if(B===Ci){m===!0&&(we(i.BLEND),m=!1);return}if(m===!1&&(le(i.BLEND),m=!0),B!==Bp){if(B!==p||Nt!==P){if((b!==Nr||E!==Nr)&&(i.blendEquation(i.FUNC_ADD),b=Nr,E=Nr),Nt)switch(B){case ka:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yn:i.blendFunc(i.ONE,i.ONE);break;case nd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case id:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:pt("WebGLState: Invalid blending: ",B);break}else switch(B){case ka:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case nd:pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case id:pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pt("WebGLState: Invalid blending: ",B);break}_=null,x=null,S=null,R=null,v.set(0,0,0),w=0,p=B,P=Nt}return}We=We||Ne,ye=ye||de,$e=$e||Le,(Ne!==b||We!==E)&&(i.blendEquationSeparate(ft[Ne],ft[We]),b=Ne,E=We),(de!==_||Le!==x||ye!==S||$e!==R)&&(i.blendFuncSeparate(te[de],te[Le],te[ye],te[$e]),_=de,x=Le,S=ye,R=$e),(Je.equals(v)===!1||Ht!==w)&&(i.blendColor(Je.r,Je.g,Je.b,Ht),v.copy(Je),w=Ht),p=B,P=!1}function _e(B,Ne){B.side===Tn?we(i.CULL_FACE):le(i.CULL_FACE);let de=B.side===Rn;Ne&&(de=!de),Me(de),B.blending===ka&&B.transparent===!1?fe(Ci):fe(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let Le=B.stencilWrite;o.setTest(Le),Le&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),He(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?le(i.SAMPLE_ALPHA_TO_COVERAGE):we(i.SAMPLE_ALPHA_TO_COVERAGE)}function Me(B){D!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),D=B)}function Te(B){B!==Np?(le(i.CULL_FACE),B!==H&&(B===td?i.cullFace(i.BACK):B===Up?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):we(i.CULL_FACE),H=B}function Pe(B){B!==k&&(Y&&i.lineWidth(B),k=B)}function He(B,Ne,de){B?(le(i.POLYGON_OFFSET_FILL),(U!==Ne||G!==de)&&(U=Ne,G=de,a.getReversed()&&(Ne=-Ne),i.polygonOffset(Ne,de))):we(i.POLYGON_OFFSET_FILL)}function st(B){B?le(i.SCISSOR_TEST):we(i.SCISSOR_TEST)}function lt(B){B===void 0&&(B=i.TEXTURE0+Q-1),se!==B&&(i.activeTexture(B),se=B)}function F(B,Ne,de){de===void 0&&(se===null?de=i.TEXTURE0+Q-1:de=se);let Le=re[de];Le===void 0&&(Le={type:void 0,texture:void 0},re[de]=Le),(Le.type!==B||Le.texture!==Ne)&&(se!==de&&(i.activeTexture(de),se=de),i.bindTexture(B,Ne||q[B]),Le.type=B,Le.texture=Ne)}function dt(){let B=re[se];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Tt(){try{i.compressedTexImage2D(...arguments)}catch(B){pt("WebGLState:",B)}}function I(){try{i.compressedTexImage3D(...arguments)}catch(B){pt("WebGLState:",B)}}function M(){try{i.texSubImage2D(...arguments)}catch(B){pt("WebGLState:",B)}}function z(){try{i.texSubImage3D(...arguments)}catch(B){pt("WebGLState:",B)}}function j(){try{i.compressedTexSubImage2D(...arguments)}catch(B){pt("WebGLState:",B)}}function ne(){try{i.compressedTexSubImage3D(...arguments)}catch(B){pt("WebGLState:",B)}}function Se(){try{i.texStorage2D(...arguments)}catch(B){pt("WebGLState:",B)}}function Ce(){try{i.texStorage3D(...arguments)}catch(B){pt("WebGLState:",B)}}function ee(){try{i.texImage2D(...arguments)}catch(B){pt("WebGLState:",B)}}function ae(){try{i.texImage3D(...arguments)}catch(B){pt("WebGLState:",B)}}function Ie(B){return d[B]!==void 0?d[B]:i.getParameter(B)}function Qe(B,Ne){d[B]!==Ne&&(i.pixelStorei(B,Ne),d[B]=Ne)}function ze(B){_t.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),_t.copy(B))}function Ue(B){yt.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),yt.copy(B))}function rt(B,Ne){let de=l.get(Ne);de===void 0&&(de=new WeakMap,l.set(Ne,de));let Le=de.get(B);Le===void 0&&(Le=i.getUniformBlockIndex(Ne,B.name),de.set(B,Le))}function ut(B,Ne){let Le=l.get(Ne).get(B);c.get(Ne)!==Le&&(i.uniformBlockBinding(Ne,Le,B.__bindingPointIndex),c.set(Ne,Le))}function Mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},se=null,re={},u={},f=new WeakMap,g=[],y=null,m=!1,p=null,b=null,_=null,x=null,E=null,S=null,R=null,v=new Oe(0,0,0),w=0,P=!1,D=null,H=null,k=null,U=null,G=null,_t.set(0,0,i.canvas.width,i.canvas.height),yt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:le,disable:we,bindFramebuffer:ht,drawBuffers:pe,useProgram:De,setBlending:fe,setMaterial:_e,setFlipSided:Me,setCullFace:Te,setLineWidth:Pe,setPolygonOffset:He,setScissorTest:st,activeTexture:lt,bindTexture:F,unbindTexture:dt,compressedTexImage2D:Tt,compressedTexImage3D:I,texImage2D:ee,texImage3D:ae,pixelStorei:Qe,getParameter:Ie,updateUBOMapping:rt,uniformBlockBinding:ut,texStorage2D:Se,texStorage3D:Ce,texSubImage2D:M,texSubImage3D:z,compressedTexSubImage2D:j,compressedTexSubImage3D:ne,scissor:ze,viewport:Ue,reset:Mt}}function i1(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new he,h=new WeakMap,d=new Set,u,f=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(I,M){return g?new OffscreenCanvas(I,M):Ma("canvas")}function m(I,M,z){let j=1,ne=Tt(I);if((ne.width>z||ne.height>z)&&(j=z/Math.max(ne.width,ne.height)),j<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Se=Math.floor(j*ne.width),Ce=Math.floor(j*ne.height);u===void 0&&(u=y(Se,Ce));let ee=M?y(Se,Ce):u;return ee.width=Se,ee.height=Ce,ee.getContext("2d").drawImage(I,0,0,Se,Ce),at("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+Se+"x"+Ce+")."),ee}else return"data"in I&&at("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),I;return I}function p(I){return I.generateMipmaps}function b(I){i.generateMipmap(I)}function _(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(I,M,z,j,ne,Se=!1){if(I!==null){if(i[I]!==void 0)return i[I];at("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Ce;j&&(Ce=e.get("EXT_texture_norm16"),Ce||at("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=M;if(M===i.RED&&(z===i.FLOAT&&(ee=i.R32F),z===i.HALF_FLOAT&&(ee=i.R16F),z===i.UNSIGNED_BYTE&&(ee=i.R8),z===i.UNSIGNED_SHORT&&Ce&&(ee=Ce.R16_EXT),z===i.SHORT&&Ce&&(ee=Ce.R16_SNORM_EXT)),M===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(ee=i.R8UI),z===i.UNSIGNED_SHORT&&(ee=i.R16UI),z===i.UNSIGNED_INT&&(ee=i.R32UI),z===i.BYTE&&(ee=i.R8I),z===i.SHORT&&(ee=i.R16I),z===i.INT&&(ee=i.R32I)),M===i.RG&&(z===i.FLOAT&&(ee=i.RG32F),z===i.HALF_FLOAT&&(ee=i.RG16F),z===i.UNSIGNED_BYTE&&(ee=i.RG8),z===i.UNSIGNED_SHORT&&Ce&&(ee=Ce.RG16_EXT),z===i.SHORT&&Ce&&(ee=Ce.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(ee=i.RG8UI),z===i.UNSIGNED_SHORT&&(ee=i.RG16UI),z===i.UNSIGNED_INT&&(ee=i.RG32UI),z===i.BYTE&&(ee=i.RG8I),z===i.SHORT&&(ee=i.RG16I),z===i.INT&&(ee=i.RG32I)),M===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),z===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),z===i.UNSIGNED_INT&&(ee=i.RGB32UI),z===i.BYTE&&(ee=i.RGB8I),z===i.SHORT&&(ee=i.RGB16I),z===i.INT&&(ee=i.RGB32I)),M===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),z===i.UNSIGNED_INT&&(ee=i.RGBA32UI),z===i.BYTE&&(ee=i.RGBA8I),z===i.SHORT&&(ee=i.RGBA16I),z===i.INT&&(ee=i.RGBA32I)),M===i.RGB&&(z===i.UNSIGNED_SHORT&&Ce&&(ee=Ce.RGB16_EXT),z===i.SHORT&&Ce&&(ee=Ce.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),M===i.RGBA){let ae=Se?Co:At.getTransfer(ne);z===i.FLOAT&&(ee=i.RGBA32F),z===i.HALF_FLOAT&&(ee=i.RGBA16F),z===i.UNSIGNED_BYTE&&(ee=ae===zt?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&Ce&&(ee=Ce.RGBA16_EXT),z===i.SHORT&&Ce&&(ee=Ce.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function E(I,M){let z;return I?M===null||M===Gi||M===Va?z=i.DEPTH24_STENCIL8:M===xi?z=i.DEPTH32F_STENCIL8:M===Ga&&(z=i.DEPTH24_STENCIL8,at("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Gi||M===Va?z=i.DEPTH_COMPONENT24:M===xi?z=i.DEPTH_COMPONENT32F:M===Ga&&(z=i.DEPTH_COMPONENT16),z}function S(I,M){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==xn&&I.minFilter!==_n?Math.log2(Math.max(M.width,M.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?M.mipmaps.length:1}function R(I){let M=I.target;M.removeEventListener("dispose",R),w(M),M.isVideoTexture&&h.delete(M),M.isHTMLTexture&&d.delete(M)}function v(I){let M=I.target;M.removeEventListener("dispose",v),D(M)}function w(I){let M=n.get(I);if(M.__webglInit===void 0)return;let z=I.source,j=f.get(z);if(j){let ne=j[M.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&P(I),Object.keys(j).length===0&&f.delete(z)}n.remove(I)}function P(I){let M=n.get(I);i.deleteTexture(M.__webglTexture);let z=I.source,j=f.get(z);delete j[M.__cacheKey],a.memory.textures--}function D(I){let M=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(M.__webglFramebuffer[j]))for(let ne=0;ne<M.__webglFramebuffer[j].length;ne++)i.deleteFramebuffer(M.__webglFramebuffer[j][ne]);else i.deleteFramebuffer(M.__webglFramebuffer[j]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[j])}else{if(Array.isArray(M.__webglFramebuffer))for(let j=0;j<M.__webglFramebuffer.length;j++)i.deleteFramebuffer(M.__webglFramebuffer[j]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let j=0;j<M.__webglColorRenderbuffer.length;j++)M.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[j]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let z=I.textures;for(let j=0,ne=z.length;j<ne;j++){let Se=n.get(z[j]);Se.__webglTexture&&(i.deleteTexture(Se.__webglTexture),a.memory.textures--),n.remove(z[j])}n.remove(I)}let H=0;function k(){H=0}function U(){return H}function G(I){H=I}function Q(){let I=H;return I>=s.maxTextures&&at("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,I}function Y(I){let M=[];return M.push(I.wrapS),M.push(I.wrapT),M.push(I.wrapR||0),M.push(I.magFilter),M.push(I.minFilter),M.push(I.anisotropy),M.push(I.internalFormat),M.push(I.format),M.push(I.type),M.push(I.generateMipmaps),M.push(I.premultiplyAlpha),M.push(I.flipY),M.push(I.unpackAlignment),M.push(I.colorSpace),M.join()}function me(I,M){let z=n.get(I);if(I.isVideoTexture&&F(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&z.__version!==I.version){let j=I.image;if(j===null)at("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)at("WebGLRenderer: Texture marked for update but image is incomplete");else{we(z,I,M);return}}else I.isExternalTexture&&(z.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+M)}function J(I,M){let z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&z.__version!==I.version){we(z,I,M);return}else I.isExternalTexture&&(z.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+M)}function se(I,M){let z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&z.__version!==I.version){we(z,I,M);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+M)}function re(I,M){let z=n.get(I);if(I.isCubeDepthTexture!==!0&&I.version>0&&z.__version!==I.version){ht(z,I,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+M)}let je={[Ji]:i.REPEAT,[wi]:i.CLAMP_TO_EDGE,[ya]:i.MIRRORED_REPEAT},Ae={[xn]:i.NEAREST,[$l]:i.NEAREST_MIPMAP_NEAREST,[Or]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[za]:i.LINEAR_MIPMAP_NEAREST,[zi]:i.LINEAR_MIPMAP_LINEAR},_t={[l0]:i.NEVER,[p0]:i.ALWAYS,[h0]:i.LESS,[Uh]:i.LEQUAL,[u0]:i.EQUAL,[Oh]:i.GEQUAL,[d0]:i.GREATER,[f0]:i.NOTEQUAL};function yt(I,M){if(M.type===xi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===_n||M.magFilter===za||M.magFilter===Or||M.magFilter===zi||M.minFilter===_n||M.minFilter===za||M.minFilter===Or||M.minFilter===zi)&&at("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,je[M.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,je[M.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,je[M.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Ae[M.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Ae[M.minFilter]),M.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,_t[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===xn||M.minFilter!==Or&&M.minFilter!==zi||M.type===xi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function vt(I,M){let z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,M.addEventListener("dispose",R));let j=M.source,ne=f.get(j);ne===void 0&&(ne={},f.set(j,ne));let Se=Y(M);if(Se!==I.__cacheKey){ne[Se]===void 0&&(ne[Se]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),ne[Se].usedTimes++;let Ce=ne[I.__cacheKey];Ce!==void 0&&(ne[I.__cacheKey].usedTimes--,Ce.usedTimes===0&&P(M)),I.__cacheKey=Se,I.__webglTexture=ne[Se].texture}return z}function q(I,M,z){return Math.floor(Math.floor(I/z)/M)}function le(I,M,z,j){let Se=I.updateRanges;if(Se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,z,j,M.data);else{Se.sort((Qe,ze)=>Qe.start-ze.start);let Ce=0;for(let Qe=1;Qe<Se.length;Qe++){let ze=Se[Ce],Ue=Se[Qe],rt=ze.start+ze.count,ut=q(Ue.start,M.width,4),Mt=q(ze.start,M.width,4);Ue.start<=rt+1&&ut===Mt&&q(Ue.start+Ue.count-1,M.width,4)===ut?ze.count=Math.max(ze.count,Ue.start+Ue.count-ze.start):(++Ce,Se[Ce]=Ue)}Se.length=Ce+1;let ee=t.getParameter(i.UNPACK_ROW_LENGTH),ae=t.getParameter(i.UNPACK_SKIP_PIXELS),Ie=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Qe=0,ze=Se.length;Qe<ze;Qe++){let Ue=Se[Qe],rt=Math.floor(Ue.start/4),ut=Math.ceil(Ue.count/4),Mt=rt%M.width,B=Math.floor(rt/M.width),Ne=ut,de=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),t.pixelStorei(i.UNPACK_SKIP_ROWS,B),t.texSubImage2D(i.TEXTURE_2D,0,Mt,B,Ne,de,z,j,M.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ee),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ie)}}function we(I,M,z){let j=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(j=i.TEXTURE_3D);let ne=vt(I,M),Se=M.source;t.bindTexture(j,I.__webglTexture,i.TEXTURE0+z);let Ce=n.get(Se);if(Se.version!==Ce.__version||ne===!0){if(t.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let de=At.getPrimaries(At.workingColorSpace),Le=M.colorSpace===Cs?null:At.getPrimaries(M.colorSpace),We=M.colorSpace===Cs||de===Le?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,We)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let ae=m(M.image,!1,s.maxTextureSize);ae=dt(M,ae);let Ie=r.convert(M.format,M.colorSpace),Qe=r.convert(M.type),ze=x(M.internalFormat,Ie,Qe,M.normalized,M.colorSpace,M.isVideoTexture);yt(j,M);let Ue,rt=M.mipmaps,ut=M.isVideoTexture!==!0,Mt=Ce.__version===void 0||ne===!0,B=Se.dataReady,Ne=S(M,ae);if(M.isDepthTexture)ze=E(M.format===Ks,M.type),Mt&&(ut?t.texStorage2D(i.TEXTURE_2D,1,ze,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,ze,ae.width,ae.height,0,Ie,Qe,null));else if(M.isDataTexture)if(rt.length>0){ut&&Mt&&t.texStorage2D(i.TEXTURE_2D,Ne,ze,rt[0].width,rt[0].height);for(let de=0,Le=rt.length;de<Le;de++)Ue=rt[de],ut?B&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Ue.width,Ue.height,Ie,Qe,Ue.data):t.texImage2D(i.TEXTURE_2D,de,ze,Ue.width,Ue.height,0,Ie,Qe,Ue.data);M.generateMipmaps=!1}else ut?(Mt&&t.texStorage2D(i.TEXTURE_2D,Ne,ze,ae.width,ae.height),B&&le(M,ae,Ie,Qe)):t.texImage2D(i.TEXTURE_2D,0,ze,ae.width,ae.height,0,Ie,Qe,ae.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ut&&Mt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,ze,rt[0].width,rt[0].height,ae.depth);for(let de=0,Le=rt.length;de<Le;de++)if(Ue=rt[de],M.format!==_i)if(Ie!==null)if(ut){if(B)if(M.layerUpdates.size>0){let We=vd(Ue.width,Ue.height,M.format,M.type);for(let ye of M.layerUpdates){let $e=Ue.data.subarray(ye*We/Ue.data.BYTES_PER_ELEMENT,(ye+1)*We/Ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,ye,Ue.width,Ue.height,1,Ie,$e)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,Ue.width,Ue.height,ae.depth,Ie,Ue.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,ze,Ue.width,Ue.height,ae.depth,0,Ue.data,0,0);else at("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ut?B&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,Ue.width,Ue.height,ae.depth,Ie,Qe,Ue.data):t.texImage3D(i.TEXTURE_2D_ARRAY,de,ze,Ue.width,Ue.height,ae.depth,0,Ie,Qe,Ue.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ut&&Mt&&t.texStorage2D(i.TEXTURE_2D,Ne,ze,rt[0].width,rt[0].height);for(let de=0,Le=rt.length;de<Le;de++)Ue=rt[de],M.format!==_i?Ie!==null?ut?B&&t.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,Ue.width,Ue.height,Ie,Ue.data):t.compressedTexImage2D(i.TEXTURE_2D,de,ze,Ue.width,Ue.height,0,Ue.data):at("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?B&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Ue.width,Ue.height,Ie,Qe,Ue.data):t.texImage2D(i.TEXTURE_2D,de,ze,Ue.width,Ue.height,0,Ie,Qe,Ue.data)}else if(M.isDataArrayTexture)if(ut){if(Mt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,ze,ae.width,ae.height,ae.depth),B)if(M.layerUpdates.size>0){let de=vd(ae.width,ae.height,M.format,M.type);for(let Le of M.layerUpdates){let We=ae.data.subarray(Le*de/ae.data.BYTES_PER_ELEMENT,(Le+1)*de/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Le,ae.width,ae.height,1,Ie,Qe,We)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Ie,Qe,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ze,ae.width,ae.height,ae.depth,0,Ie,Qe,ae.data);else if(M.isData3DTexture)ut?(Mt&&t.texStorage3D(i.TEXTURE_3D,Ne,ze,ae.width,ae.height,ae.depth),B&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Ie,Qe,ae.data)):t.texImage3D(i.TEXTURE_3D,0,ze,ae.width,ae.height,ae.depth,0,Ie,Qe,ae.data);else if(M.isFramebufferTexture){if(Mt)if(ut)t.texStorage2D(i.TEXTURE_2D,Ne,ze,ae.width,ae.height);else{let de=ae.width,Le=ae.height;for(let We=0;We<Ne;We++)t.texImage2D(i.TEXTURE_2D,We,ze,de,Le,0,Ie,Qe,null),de>>=1,Le>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){let de=i.canvas;if(de.hasAttribute("layoutsubtree")||de.setAttribute("layoutsubtree","true"),ae.parentNode!==de){de.appendChild(ae),d.add(M),de.onpaint=Le=>{let We=Le.changedElements;for(let ye of d)We.includes(ye.image)&&(ye.needsUpdate=!0)},de.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ae);else{let We=i.RGBA,ye=i.RGBA,$e=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,We,ye,$e,ae)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(rt.length>0){if(ut&&Mt){let de=Tt(rt[0]);t.texStorage2D(i.TEXTURE_2D,Ne,ze,de.width,de.height)}for(let de=0,Le=rt.length;de<Le;de++)Ue=rt[de],ut?B&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Ie,Qe,Ue):t.texImage2D(i.TEXTURE_2D,de,ze,Ie,Qe,Ue);M.generateMipmaps=!1}else if(ut){if(Mt){let de=Tt(ae);t.texStorage2D(i.TEXTURE_2D,Ne,ze,de.width,de.height)}B&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ie,Qe,ae)}else t.texImage2D(i.TEXTURE_2D,0,ze,Ie,Qe,ae);p(M)&&b(j),Ce.__version=Se.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function ht(I,M,z){if(M.image.length!==6)return;let j=vt(I,M),ne=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+z);let Se=n.get(ne);if(ne.version!==Se.__version||j===!0){t.activeTexture(i.TEXTURE0+z);let Ce=At.getPrimaries(At.workingColorSpace),ee=M.colorSpace===Cs?null:At.getPrimaries(M.colorSpace),ae=M.colorSpace===Cs||Ce===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let Ie=M.isCompressedTexture||M.image[0].isCompressedTexture,Qe=M.image[0]&&M.image[0].isDataTexture,ze=[];for(let ye=0;ye<6;ye++)!Ie&&!Qe?ze[ye]=m(M.image[ye],!0,s.maxCubemapSize):ze[ye]=Qe?M.image[ye].image:M.image[ye],ze[ye]=dt(M,ze[ye]);let Ue=ze[0],rt=r.convert(M.format,M.colorSpace),ut=r.convert(M.type),Mt=x(M.internalFormat,rt,ut,M.normalized,M.colorSpace),B=M.isVideoTexture!==!0,Ne=Se.__version===void 0||j===!0,de=ne.dataReady,Le=S(M,Ue);yt(i.TEXTURE_CUBE_MAP,M);let We;if(Ie){B&&Ne&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,Mt,Ue.width,Ue.height);for(let ye=0;ye<6;ye++){We=ze[ye].mipmaps;for(let $e=0;$e<We.length;$e++){let Je=We[$e];M.format!==_i?rt!==null?B?de&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e,0,0,Je.width,Je.height,rt,Je.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e,Mt,Je.width,Je.height,0,Je.data):at("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e,0,0,Je.width,Je.height,rt,ut,Je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e,Mt,Je.width,Je.height,0,rt,ut,Je.data)}}}else{if(We=M.mipmaps,B&&Ne){We.length>0&&Le++;let ye=Tt(ze[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,Mt,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(Qe){B?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,ze[ye].width,ze[ye].height,rt,ut,ze[ye].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Mt,ze[ye].width,ze[ye].height,0,rt,ut,ze[ye].data);for(let $e=0;$e<We.length;$e++){let Ht=We[$e].image[ye].image;B?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e+1,0,0,Ht.width,Ht.height,rt,ut,Ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e+1,Mt,Ht.width,Ht.height,0,rt,ut,Ht.data)}}else{B?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,rt,ut,ze[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Mt,rt,ut,ze[ye]);for(let $e=0;$e<We.length;$e++){let Je=We[$e];B?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e+1,0,0,rt,ut,Je.image[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e+1,Mt,rt,ut,Je.image[ye])}}}p(M)&&b(i.TEXTURE_CUBE_MAP),Se.__version=ne.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function pe(I,M,z,j,ne,Se){let Ce=r.convert(z.format,z.colorSpace),ee=r.convert(z.type),ae=x(z.internalFormat,Ce,ee,z.normalized,z.colorSpace),Ie=n.get(M),Qe=n.get(z);if(Qe.__renderTarget=M,!Ie.__hasExternalTextures){let ze=Math.max(1,M.width>>Se),Ue=Math.max(1,M.height>>Se);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,Se,ae,ze,Ue,M.depth,0,Ce,ee,null):t.texImage2D(ne,Se,ae,ze,Ue,0,Ce,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),lt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,ne,Qe.__webglTexture,0,st(M)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,ne,Qe.__webglTexture,Se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function De(I,M,z){if(i.bindRenderbuffer(i.RENDERBUFFER,I),M.depthBuffer){let j=M.depthTexture,ne=j&&j.isDepthTexture?j.type:null,Se=E(M.stencilBuffer,ne),Ce=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;lt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st(M),Se,M.width,M.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,st(M),Se,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Se,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,I)}else{let j=M.textures;for(let ne=0;ne<j.length;ne++){let Se=j[ne],Ce=r.convert(Se.format,Se.colorSpace),ee=r.convert(Se.type),ae=x(Se.internalFormat,Ce,ee,Se.normalized,Se.colorSpace);lt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st(M),ae,M.width,M.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,st(M),ae,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ae,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ft(I,M,z){let j=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=n.get(M.depthTexture);if(ne.__renderTarget=M,(!ne.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),j){if(ne.__webglInit===void 0&&(ne.__webglInit=!0,M.depthTexture.addEventListener("dispose",R)),ne.__webglTexture===void 0){ne.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),yt(i.TEXTURE_CUBE_MAP,M.depthTexture);let Ie=r.convert(M.depthTexture.format),Qe=r.convert(M.depthTexture.type),ze;M.depthTexture.format===Zi?ze=i.DEPTH_COMPONENT24:M.depthTexture.format===Ks&&(ze=i.DEPTH24_STENCIL8);for(let Ue=0;Ue<6;Ue++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,ze,M.width,M.height,0,Ie,Qe,null)}}else me(M.depthTexture,0);let Se=ne.__webglTexture,Ce=st(M),ee=j?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,ae=M.depthTexture.format===Ks?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===Zi)lt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,ee,Se,0,Ce):i.framebufferTexture2D(i.FRAMEBUFFER,ae,ee,Se,0);else if(M.depthTexture.format===Ks)lt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,ee,Se,0,Ce):i.framebufferTexture2D(i.FRAMEBUFFER,ae,ee,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function te(I){let M=n.get(I),z=I.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==I.depthTexture){let j=I.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),j){let ne=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,j.removeEventListener("dispose",ne)};j.addEventListener("dispose",ne),M.__depthDisposeCallback=ne}M.__boundDepthTexture=j}if(I.depthTexture&&!M.__autoAllocateDepthBuffer)if(z)for(let j=0;j<6;j++)ft(M.__webglFramebuffer[j],I,j);else{let j=I.texture.mipmaps;j&&j.length>0?ft(M.__webglFramebuffer[0],I,0):ft(M.__webglFramebuffer,I,0)}else if(z){M.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[j]),M.__webglDepthbuffer[j]===void 0)M.__webglDepthbuffer[j]=i.createRenderbuffer(),De(M.__webglDepthbuffer[j],I,!1);else{let ne=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=M.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,Se),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,Se)}}else{let j=I.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),De(M.__webglDepthbuffer,I,!1);else{let ne=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Se),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,Se)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(I,M,z){let j=n.get(I);M!==void 0&&pe(j.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&te(I)}function _e(I){let M=I.texture,z=n.get(I),j=n.get(M);I.addEventListener("dispose",v);let ne=I.textures,Se=I.isWebGLCubeRenderTarget===!0,Ce=ne.length>1;if(Ce||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=M.version,a.memory.textures++),Se){z.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(M.mipmaps&&M.mipmaps.length>0){z.__webglFramebuffer[ee]=[];for(let ae=0;ae<M.mipmaps.length;ae++)z.__webglFramebuffer[ee][ae]=i.createFramebuffer()}else z.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){z.__webglFramebuffer=[];for(let ee=0;ee<M.mipmaps.length;ee++)z.__webglFramebuffer[ee]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Ce)for(let ee=0,ae=ne.length;ee<ae;ee++){let Ie=n.get(ne[ee]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&lt(I)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ee=0;ee<ne.length;ee++){let ae=ne[ee];z.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[ee]);let Ie=r.convert(ae.format,ae.colorSpace),Qe=r.convert(ae.type),ze=x(ae.internalFormat,Ie,Qe,ae.normalized,ae.colorSpace,I.isXRRenderTarget===!0),Ue=st(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue,ze,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,z.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),De(z.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Se){t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),yt(i.TEXTURE_CUBE_MAP,M);for(let ee=0;ee<6;ee++)if(M.mipmaps&&M.mipmaps.length>0)for(let ae=0;ae<M.mipmaps.length;ae++)pe(z.__webglFramebuffer[ee][ae],I,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ae);else pe(z.__webglFramebuffer[ee],I,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);p(M)&&b(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let ee=0,ae=ne.length;ee<ae;ee++){let Ie=ne[ee],Qe=n.get(Ie),ze=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ze=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ze,Qe.__webglTexture),yt(ze,Ie),pe(z.__webglFramebuffer,I,Ie,i.COLOR_ATTACHMENT0+ee,ze,0),p(Ie)&&b(ze)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ee=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,j.__webglTexture),yt(ee,M),M.mipmaps&&M.mipmaps.length>0)for(let ae=0;ae<M.mipmaps.length;ae++)pe(z.__webglFramebuffer[ae],I,M,i.COLOR_ATTACHMENT0,ee,ae);else pe(z.__webglFramebuffer,I,M,i.COLOR_ATTACHMENT0,ee,0);p(M)&&b(ee),t.unbindTexture()}I.depthBuffer&&te(I)}function Me(I){let M=I.textures;for(let z=0,j=M.length;z<j;z++){let ne=M[z];if(p(ne)){let Se=_(I),Ce=n.get(ne).__webglTexture;t.bindTexture(Se,Ce),b(Se),t.unbindTexture()}}}let Te=[],Pe=[];function He(I){if(I.samples>0){if(lt(I)===!1){let M=I.textures,z=I.width,j=I.height,ne=i.COLOR_BUFFER_BIT,Se=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(I),ee=M.length>1;if(ee)for(let Ie=0;Ie<M.length;Ie++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer);let ae=I.texture.mipmaps;ae&&ae.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Ie=0;Ie<M.length;Ie++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ie]);let Qe=n.get(M[Ie]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Qe,0)}i.blitFramebuffer(0,0,z,j,0,0,z,j,ne,i.NEAREST),c===!0&&(Te.length=0,Pe.length=0,Te.push(i.COLOR_ATTACHMENT0+Ie),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&(Te.push(Se),Pe.push(Se),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Pe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Te))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let Ie=0;Ie<M.length;Ie++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ie]);let Qe=n.get(M[Ie]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,Qe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){let M=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function st(I){return Math.min(s.maxSamples,I.samples)}function lt(I){let M=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function F(I){let M=a.render.frame;h.get(I)!==M&&(h.set(I,M),I.update())}function dt(I,M){let z=I.colorSpace,j=I.format,ne=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||z!==Zn&&z!==Cs&&(At.getTransfer(z)===zt?(j!==_i||ne!==oi)&&at("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pt("WebGLTextures: Unsupported texture color space:",z)),M}function Tt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=Q,this.resetTextureUnits=k,this.getTextureUnits=U,this.setTextureUnits=G,this.setTexture2D=me,this.setTexture2DArray=J,this.setTexture3D=se,this.setTextureCube=re,this.rebindTextures=fe,this.setupRenderTarget=_e,this.updateRenderTargetMipmap=Me,this.updateMultisampleRenderTarget=He,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=lt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function s1(i,e){function t(n,s=Cs){let r,a=At.getTransfer(s);if(n===oi)return i.UNSIGNED_BYTE;if(n===eh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===th)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ld)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===od)return i.BYTE;if(n===cd)return i.SHORT;if(n===Ga)return i.UNSIGNED_SHORT;if(n===Ql)return i.INT;if(n===Gi)return i.UNSIGNED_INT;if(n===xi)return i.FLOAT;if(n===Bn)return i.HALF_FLOAT;if(n===ud)return i.ALPHA;if(n===dd)return i.RGB;if(n===_i)return i.RGBA;if(n===Zi)return i.DEPTH_COMPONENT;if(n===Ks)return i.DEPTH_STENCIL;if(n===nh)return i.RED;if(n===ih)return i.RED_INTEGER;if(n===Ys)return i.RG;if(n===sh)return i.RG_INTEGER;if(n===rh)return i.RGBA_INTEGER;if(n===dc||n===fc||n===pc||n===mc)if(a===zt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===dc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===pc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===dc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===pc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ah||n===oh||n===ch||n===lh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ah)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ch)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===lh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hh||n===uh||n===dh||n===fh||n===ph||n===gc||n===mh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===hh||n===uh)return a===zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===dh)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===fh)return r.COMPRESSED_R11_EAC;if(n===ph)return r.COMPRESSED_SIGNED_R11_EAC;if(n===gc)return r.COMPRESSED_RG11_EAC;if(n===mh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===gh||n===bh||n===xh||n===_h||n===yh||n===vh||n===Mh||n===Eh||n===Sh||n===Th||n===wh||n===Ah||n===Rh||n===Ch)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===gh)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bh)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xh)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_h)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yh)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vh)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Mh)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Eh)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sh)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Th)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wh)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ah)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rh)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ch)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ph||n===Ih||n===Lh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ph)return a===zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ih)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Lh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dh||n===Fh||n===bc||n===Nh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Dh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===bc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Va?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var r1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a1=`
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

}`,kd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ho(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new rn({vertexShader:r1,fragmentShader:a1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $(new On(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zd=class extends $i{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,g=null,y=typeof XRWebGLBinding<"u",m=new kd,p={},b=t.getContextAttributes(),_=null,x=null,E=[],S=[],R=new he,v=null,w=null,P=new jt;P.viewport=new Jt;let D=new jt;D.viewport=new Jt;let H=[P,D],k=new jl,U=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let le=E[q];return le===void 0&&(le=new wa,E[q]=le),le.getTargetRaySpace()},this.getControllerGrip=function(q){let le=E[q];return le===void 0&&(le=new wa,E[q]=le),le.getGripSpace()},this.getHand=function(q){let le=E[q];return le===void 0&&(le=new wa,E[q]=le),le.getHandSpace()};function Q(q){let le=S.indexOf(q.inputSource);if(le===-1)return;let we=E[le];we!==void 0&&(we.update(q.inputSource,q.frame,l||a),we.dispatchEvent({type:q.type,data:q.inputSource}))}function Y(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",me);for(let q=0;q<E.length;q++){let le=S[q];le!==null&&(S[q]=null,E[q].disconnect(le))}U=null,G=null,m.reset();for(let q in p)delete p[q];if(e.setRenderTarget(_),f=null,u=null,d=null,s=null,x=null,vt.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(R.width,R.height,!1),w!==null){let q=w.camera;q.fov=w.fov,q.zoom=w.zoom,q.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&at("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&at("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",me),b.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(R),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,ht=null,pe=null;b.depth&&(pe=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=b.stencil?Ks:Zi,ht=b.stencil?Va:Gi);let De={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(De),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new Sn(u.textureWidth,u.textureHeight,{format:_i,type:oi,depthTexture:new Ws(u.textureWidth,u.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let we={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Sn(f.framebufferWidth,f.framebufferHeight,{format:_i,type:oi,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),vt.setContext(s),vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function me(q){for(let le=0;le<q.removed.length;le++){let we=q.removed[le],ht=S.indexOf(we);ht>=0&&(S[ht]=null,E[ht].disconnect(we))}for(let le=0;le<q.added.length;le++){let we=q.added[le],ht=S.indexOf(we);if(ht===-1){for(let De=0;De<E.length;De++)if(De>=S.length){S.push(we),ht=De;break}else if(S[De]===null){S[De]=we,ht=De;break}if(ht===-1)break}let pe=E[ht];pe&&pe.connect(we)}}let J=new A,se=new A;function re(q,le,we){J.setFromMatrixPosition(le.matrixWorld),se.setFromMatrixPosition(we.matrixWorld);let ht=J.distanceTo(se),pe=le.projectionMatrix.elements,De=we.projectionMatrix.elements,ft=pe[14]/(pe[10]-1),te=pe[14]/(pe[10]+1),fe=(pe[9]+1)/pe[5],_e=(pe[9]-1)/pe[5],Me=(pe[8]-1)/pe[0],Te=(De[8]+1)/De[0],Pe=ft*Me,He=ft*Te,st=ht/(-Me+Te),lt=st*-Me;if(le.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(lt),q.translateZ(st),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),pe[10]===-1)q.projectionMatrix.copy(le.projectionMatrix),q.projectionMatrixInverse.copy(le.projectionMatrixInverse);else{let F=ft+st,dt=te+st,Tt=Pe-lt,I=He+(ht-lt),M=fe*te/dt*F,z=_e*te/dt*F;q.projectionMatrix.makePerspective(Tt,I,M,z,F,dt),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function je(q,le){le===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(le.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let le=q.near,we=q.far;m.texture!==null&&(m.depthNear>0&&(le=m.depthNear),m.depthFar>0&&(we=m.depthFar)),k.near=D.near=P.near=le,k.far=D.far=P.far=we,(U!==k.near||G!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),U=k.near,G=k.far),k.layers.mask=q.layers.mask|6,P.layers.mask=k.layers.mask&-5,D.layers.mask=k.layers.mask&-3;let ht=q.parent,pe=k.cameras;je(k,ht);for(let De=0;De<pe.length;De++)je(pe[De],ht);pe.length===2?re(k,P,D):k.projectionMatrix.copy(P.projectionMatrix),w===null&&q.isPerspectiveCamera&&(w={camera:q,fov:q.fov,zoom:q.zoom}),Ae(q,k,ht)};function Ae(q,le,we){we===null?q.matrix.copy(le.matrixWorld):(q.matrix.copy(we.matrixWorld),q.matrix.invert(),q.matrix.multiply(le.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(le.projectionMatrix),q.projectionMatrixInverse.copy(le.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=vr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(q){c=q,u!==null&&(u.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(q){return p[q]};let _t=null;function yt(q,le){if(h=le.getViewerPose(l||a),g=le,h!==null){let we=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let ht=!1;we.length!==k.cameras.length&&(k.cameras.length=0,ht=!0);for(let te=0;te<we.length;te++){let fe=we[te],_e=null;if(f!==null)_e=f.getViewport(fe);else{let Te=d.getViewSubImage(u,fe);_e=Te.viewport,te===0&&(e.setRenderTargetTextures(x,Te.colorTexture,Te.depthStencilTexture),e.setRenderTarget(x))}let Me=H[te];Me===void 0&&(Me=new jt,Me.layers.enable(te),Me.viewport=new Jt,H[te]=Me),Me.matrix.fromArray(fe.transform.matrix),Me.matrix.decompose(Me.position,Me.quaternion,Me.scale),Me.projectionMatrix.fromArray(fe.projectionMatrix),Me.projectionMatrixInverse.copy(Me.projectionMatrix).invert(),Me.viewport.set(_e.x,_e.y,_e.width,_e.height),te===0&&(k.matrix.copy(Me.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),ht===!0&&k.cameras.push(Me)}let pe=s.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let te=d.getDepthInformation(we[0]);te&&te.isValid&&te.texture&&m.init(te,s.renderState)}if(pe&&pe.includes("camera-access")&&y){e.state.unbindTexture(),d=n.getBinding();for(let te=0;te<we.length;te++){let fe=we[te].camera;if(fe){let _e=p[fe];_e||(_e=new Ho,p[fe]=_e);let Me=d.getCameraImage(fe);_e.sourceTexture=Me}}}}for(let we=0;we<E.length;we++){let ht=S[we],pe=E[we];ht!==null&&pe!==void 0&&pe.update(ht,le,l||a)}_t&&_t(q,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),g=null}let vt=new K0;vt.setAnimationLoop(yt),this.setAnimationLoop=function(q){_t=q},this.dispose=function(){}}},o1=new bt,em=new Et;em.set(-1,0,0,0,1,0,0,0,1);function c1(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,xd(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,_,x){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,b,_):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Rn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Rn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),_=b.envMap,x=b.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(o1.makeRotationFromEuler(x)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(em),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,b,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Rn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function l1(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,E){let S=E.program;n.uniformBlockBinding(x,S)}function l(x,E){let S=s[x.id];S===void 0&&(m(x),S=h(x),s[x.id]=S,x.addEventListener("dispose",b));let R=E.program;n.updateUBOMapping(x,R);let v=e.render.frame;r[x.id]!==v&&(u(x),r[x.id]=v)}function h(x){let E=d();x.__bindingPointIndex=E;let S=i.createBuffer(),R=x.__size,v=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,R,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,S),S}function d(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return pt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){let E=s[x.id],S=x.uniforms,R=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let v=0,w=S.length;v<w;v++){let P=S[v];if(Array.isArray(P))for(let D=0,H=P.length;D<H;D++)f(P[D],v,D,R);else f(P,v,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,E,S,R){if(y(x,E,S,R)===!0){let v=x.__offset,w=x.value;if(Array.isArray(w)){let P=0;for(let D=0;D<w.length;D++){let H=w[D],k=p(H);g(H,x.__data,P),typeof H!="number"&&typeof H!="boolean"&&!H.isMatrix3&&!ArrayBuffer.isView(H)&&(P+=k.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(w,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,x.__data)}}function g(x,E,S){typeof x=="number"||typeof x=="boolean"?E[0]=x:x.isMatrix3?(E[0]=x.elements[0],E[1]=x.elements[1],E[2]=x.elements[2],E[3]=0,E[4]=x.elements[3],E[5]=x.elements[4],E[6]=x.elements[5],E[7]=0,E[8]=x.elements[6],E[9]=x.elements[7],E[10]=x.elements[8],E[11]=0):ArrayBuffer.isView(x)?E.set(new x.constructor(x.buffer,x.byteOffset,E.length)):x.toArray(E,S)}function y(x,E,S,R){let v=x.value,w=E+"_"+S;if(R[w]===void 0)return typeof v=="number"||typeof v=="boolean"?R[w]=v:ArrayBuffer.isView(v)?R[w]=v.slice():R[w]=v.clone(),!0;{let P=R[w];if(typeof v=="number"||typeof v=="boolean"){if(P!==v)return R[w]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(P.equals(v)===!1)return P.copy(v),!0}}return!1}function m(x){let E=x.uniforms,S=0,R=16;for(let w=0,P=E.length;w<P;w++){let D=Array.isArray(E[w])?E[w]:[E[w]];for(let H=0,k=D.length;H<k;H++){let U=D[H],G=Array.isArray(U.value)?U.value:[U.value];for(let Q=0,Y=G.length;Q<Y;Q++){let me=G[Q],J=p(me),se=S%R,re=se%J.boundary,je=se+re;S+=re,je!==0&&R-je<J.storage&&(S+=R-je),U.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=S,S+=J.storage}}}let v=S%R;return v>0&&(S+=R-v),x.__size=S,x.__cache={},this}function p(x){let E={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(E.boundary=4,E.storage=4):x.isVector2?(E.boundary=8,E.storage=8):x.isVector3||x.isColor?(E.boundary=16,E.storage=12):x.isVector4?(E.boundary=16,E.storage=16):x.isMatrix3?(E.boundary=48,E.storage=48):x.isMatrix4?(E.boundary=64,E.storage=64):x.isTexture?at("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(E.boundary=16,E.storage=x.byteLength):at("WebGLRenderer: Unsupported uniform value type.",x),E}function b(x){let E=x.target;E.removeEventListener("dispose",b);let S=a.indexOf(E.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function _(){for(let x in s)i.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:c,update:l,dispose:_}}var h1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),as=null;function u1(){return as===null&&(as=new Pa(h1,16,16,Ys,Bn),as.name="DFG_LUT",as.minFilter=_n,as.magFilter=_n,as.wrapS=wi,as.wrapT=wi,as.generateMipmaps=!1,as.needsUpdate=!0),as}var ci=class{constructor(e={}){let{canvas:t=m0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=oi}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let y=f,m=new Set([rh,sh,ih]),p=new Set([oi,Gi,Ga,Va,eh,th]),b=new Uint32Array(4),_=new Int32Array(4),x=new A,E=null,S=null,R=[],v=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,D=!1,H=null,k=null,U=null,G=null;this._outputColorSpace=Wt;let Q=0,Y=0,me=null,J=-1,se=null,re=new Jt,je=new Jt,Ae=null,_t=new Oe(0),yt=0,vt=t.width,q=t.height,le=1,we=null,ht=null,pe=new Jt(0,0,vt,q),De=new Jt(0,0,vt,q),ft=!1,te=new Ia,fe=!1,_e=!1,Me=new bt,Te=new A,Pe=new Jt,He={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function lt(){return me===null?le:1}let F=n;function dt(T,O){return t.getContext(T,O)}let Tt,I,M,z,j,ne,Se,Ce,ee,ae,Ie,Qe,ze,Ue,rt,ut,Mt,B,Ne,de,Le,We,ye;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",Ht,!1),t.addEventListener("webglcontextrestored",Nt,!1),t.addEventListener("webglcontextcreationerror",ui,!1),F===null){let O="webgl2";if(F=dt(O,T),F===null)throw dt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(T){throw t.removeEventListener("webglcontextlost",Ht,!1),t.removeEventListener("webglcontextrestored",Nt,!1),t.removeEventListener("webglcontextcreationerror",ui,!1),pt("WebGLRenderer: "+T.message),T}function $e(){Tt=new xy(F),Tt.init(),Le=new s1(F,Tt),I=new cy(F,Tt,e,Le),M=new n1(F,Tt),I.reversedDepthBuffer&&u&&M.buffers.depth.setReversed(!0),k=F.createFramebuffer(),U=F.createFramebuffer(),G=F.createFramebuffer(),z=new vy(F),j=new Gv,ne=new i1(F,Tt,M,j,I,Le,z),Se=new by(P),Ce=new Eb(F),We=new ay(F,Ce),ee=new _y(F,Ce,z,We),ae=new Ey(F,ee,Ce,We,z),B=new My(F,I,ne),rt=new ly(j),Ie=new zv(P,Se,Tt,I,We,rt),Qe=new c1(P,j),ze=new Wv,Ue=new Jv(Tt),Mt=new ry(P,Se,M,ae,g,c),ut=new t1(P,ae,I),ye=new l1(F,z,I,M),Ne=new oy(F,Tt,z),de=new yy(F,Tt,z),z.programs=Ie.programs,P.capabilities=I,P.extensions=Tt,P.properties=j,P.renderLists=ze,P.shadowMap=ut,P.state=M,P.info=z}y!==oi&&(w=new Ty(y,t.width,t.height,o,s,r));let Je=new zd(P,F);this.xr=Je,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let T=Tt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Tt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(T){T!==void 0&&(le=T,this.setSize(vt,q,!1))},this.getSize=function(T){return T.set(vt,q)},this.setSize=function(T,O,Z=!0){if(Je.isPresenting){at("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=T,q=O,t.width=Math.floor(T*le),t.height=Math.floor(O*le),Z===!0&&(t.style.width=T+"px",t.style.height=O+"px"),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(vt*le,q*le).floor()},this.setDrawingBufferSize=function(T,O,Z){vt=T,q=O,le=Z,t.width=Math.floor(T*Z),t.height=Math.floor(O*Z),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(y===oi){pt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){at("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(re)},this.getViewport=function(T){return T.copy(pe)},this.setViewport=function(T,O,Z,W){T.isVector4?pe.set(T.x,T.y,T.z,T.w):pe.set(T,O,Z,W),M.viewport(re.copy(pe).multiplyScalar(le).round())},this.getScissor=function(T){return T.copy(De)},this.setScissor=function(T,O,Z,W){T.isVector4?De.set(T.x,T.y,T.z,T.w):De.set(T,O,Z,W),M.scissor(je.copy(De).multiplyScalar(le).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(T){M.setScissorTest(ft=T)},this.setOpaqueSort=function(T){we=T},this.setTransparentSort=function(T){ht=T},this.getClearColor=function(T){return T.copy(Mt.getClearColor())},this.setClearColor=function(){Mt.setClearColor(...arguments)},this.getClearAlpha=function(){return Mt.getClearAlpha()},this.setClearAlpha=function(){Mt.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,Z=!0){let W=0;if(T){let X=!1;if(me!==null){let Ge=me.texture.format;X=m.has(Ge)}if(X){let Ge=me.texture.type,qe=p.has(Ge),Fe=Mt.getClearColor(),Ze=Mt.getClearAlpha(),tt=Fe.r,wt=Fe.g,gt=Fe.b;qe?(b[0]=tt,b[1]=wt,b[2]=gt,b[3]=Ze,F.clearBufferuiv(F.COLOR,0,b)):(_[0]=tt,_[1]=wt,_[2]=gt,_[3]=Ze,F.clearBufferiv(F.COLOR,0,_))}else W|=F.COLOR_BUFFER_BIT}O&&(W|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(W|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&F.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),H=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Ht,!1),t.removeEventListener("webglcontextrestored",Nt,!1),t.removeEventListener("webglcontextcreationerror",ui,!1),Mt.dispose(),ze.dispose(),Ue.dispose(),j.dispose(),Se.dispose(),ae.dispose(),We.dispose(),ye.dispose(),Ie.dispose(),Je.dispose(),Je.removeEventListener("sessionstart",co),Je.removeEventListener("sessionend",lo),zn.stop()};function Ht(T){T.preventDefault(),Po("WebGLRenderer: Context Lost."),D=!0}function Nt(){Po("WebGLRenderer: Context Restored."),D=!1;let T=z.autoReset,O=ut.enabled,Z=ut.autoUpdate,W=ut.needsUpdate,X=ut.type;$e(),z.autoReset=T,ut.enabled=O,ut.autoUpdate=Z,ut.needsUpdate=W,ut.type=X}function ui(T){pt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ei(T){let O=T.target;O.removeEventListener("dispose",Ei),Pc(O)}function Pc(T){ti(T),j.remove(T)}function ti(T){let O=j.get(T).programs;O!==void 0&&(O.forEach(function(Z){Ie.releaseProgram(Z)}),T.isShaderMaterial&&Ie.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,Z,W,X,Ge){O===null&&(O=He);let qe=X.isMesh&&X.matrixWorld.determinantAffine()<0,Fe=Fc(T,O,Z,W,X);M.setMaterial(W,qe);let Ze=Z.index,tt=1;if(W.wireframe===!0){if(Ze=ee.getWireframeAttribute(Z),Ze===void 0)return;tt=2}let wt=Z.drawRange,gt=Z.attributes.position,Ke=wt.start*tt,Ut=(wt.start+wt.count)*tt;Ge!==null&&(Ke=Math.max(Ke,Ge.start*tt),Ut=Math.min(Ut,(Ge.start+Ge.count)*tt)),Ze!==null?(Ke=Math.max(Ke,0),Ut=Math.min(Ut,Ze.count)):gt!=null&&(Ke=Math.max(Ke,0),Ut=Math.min(Ut,gt.count));let Ft=Ut-Ke;if(Ft<0||Ft===1/0)return;We.setup(X,W,Fe,Z,Ze);let Qt,Ot=Ne;if(Ze!==null&&(Qt=Ce.get(Ze),Ot=de,Ot.setIndex(Qt)),X.isMesh)W.wireframe===!0?(M.setLineWidth(W.wireframeLinewidth*lt()),Ot.setMode(F.LINES)):Ot.setMode(F.TRIANGLES);else if(X.isLine){let Mn=W.linewidth;Mn===void 0&&(Mn=1),M.setLineWidth(Mn*lt()),X.isLineSegments?Ot.setMode(F.LINES):X.isLineLoop?Ot.setMode(F.LINE_LOOP):Ot.setMode(F.LINE_STRIP)}else X.isPoints?Ot.setMode(F.POINTS):X.isSprite&&Ot.setMode(F.TRIANGLES);if(X.isBatchedMesh)if(Tt.get("WEBGL_multi_draw"))Ot.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Mn=X._multiDrawStarts,Xe=X._multiDrawCounts,In=X._multiDrawCount,Dt=Ze?Ce.get(Ze).bytesPerElement:1,Fn=j.get(W).currentProgram.getUniforms();for(let Si=0;Si<In;Si++)Fn.setValue(F,"_gl_DrawID",Si),Ot.render(Mn[Si]/Dt,Xe[Si])}else if(X.isInstancedMesh)Ot.renderInstances(Ke,Ft,X.count);else if(Z.isInstancedBufferGeometry){let Mn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Xe=Math.min(Z.instanceCount,Mn);Ot.renderInstances(Ke,Ft,Xe)}else Ot.render(Ke,Ft)};function bn(T,O,Z,W){H!==null&&T.isNodeMaterial&&H.setObject(W,T),fe===!0&&rt.setState(T,Z,!1),T.transparent===!0&&T.side===Tn&&T.forceSinglePass===!1?(T.side=Rn,T.needsUpdate=!0,cr(T,O,W),T.side=rs,T.needsUpdate=!0,cr(T,O,W),T.side=Tn):cr(T,O,W)}this.compile=function(T,O,Z=null){Z===null&&(Z=T),H!==null&&H.renderStart(T,O,Z),S=Ue.get(Z),S.init(O),v.push(S),Z.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),T!==Z&&T.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),S.setupLights(),H!==null&&H.updateLights(S.state.lightsArray),_e=this.localClippingEnabled,fe=rt.init(this.clippingPlanes,_e),fe===!0&&rt.setGlobalState(this.clippingPlanes,O),H!==null&&ut.render(S.state.shadowsArray,Z,O);let W=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Ge=X.material;if(Ge)if(Array.isArray(Ge))for(let qe=0;qe<Ge.length;qe++){let Fe=Ge[qe];bn(Fe,Z,O,X),W.add(Fe)}else bn(Ge,Z,O,X),W.add(Ge)}),S=v.pop(),H!==null&&H.renderEnd(),W},this.compileAsync=function(T,O,Z=null){let W=this.compile(T,O,Z);return new Promise(X=>{function Ge(){if(W.forEach(function(qe){let Ze=j.get(qe).currentProgram;(Ze===void 0||Ze.isReady())&&W.delete(qe)}),W.size===0){X(T);return}setTimeout(Ge,10)}Tt.get("KHR_parallel_shader_compile")!==null?Ge():setTimeout(Ge,10)})};let Hn=null;function kn(T){Hn&&Hn(T)}function co(){zn.stop()}function lo(){zn.start()}let zn=new K0;zn.setAnimationLoop(kn),typeof self<"u"&&zn.setContext(self),this.setAnimationLoop=function(T){Hn=T,Je.setAnimationLoop(T),T===null?zn.stop():zn.start()},Je.addEventListener("sessionstart",co),Je.addEventListener("sessionend",lo),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;H!==null&&H.renderStart(T,O);let Z=Je.enabled===!0&&Je.isPresenting===!0,W=w!==null&&(me===null||Z)&&w.begin(P,me);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Je.enabled===!0&&Je.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(Je.cameraAutoUpdate===!0&&Je.updateCamera(O),O=Je.getCamera()),T.isScene===!0&&T.onBeforeRender(P,T,O,me),S=Ue.get(T,v.length),S.init(O),S.state.textureUnits=ne.getTextureUnits(),v.push(S),Me.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),te.setFromProjectionMatrix(Me,Oi,O.reversedDepth),_e=this.localClippingEnabled,fe=rt.init(this.clippingPlanes,_e),E=ze.get(T,R.length),E.init(),R.push(E),Je.enabled===!0&&Je.isPresenting===!0){let qe=P.xr.getDepthSensingMesh();qe!==null&&or(qe,O,-1/0,P.sortObjects)}or(T,O,0,P.sortObjects),E.finish(),H!==null&&H.updateLights(S.state.lightsArray),P.sortObjects===!0&&E.sort(we,ht),st=Je.enabled===!1||Je.isPresenting===!1||Je.hasDepthSensing()===!1,st&&Mt.addToRenderList(E,T),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),fe===!0&&rt.beginShadows();let X=S.state.shadowsArray;if(ut.render(X,T,O),fe===!0&&rt.endShadows(),(W&&w.hasRenderPass())===!1){let qe=E.opaque,Fe=E.transmissive;if(S.setupLights(),O.isArrayCamera){let Ze=O.cameras;if(Fe.length>0)for(let tt=0,wt=Ze.length;tt<wt;tt++){let gt=Ze[tt];Ic(qe,Fe,T,gt)}st&&Mt.render(T);for(let tt=0,wt=Ze.length;tt<wt;tt++){let gt=Ze[tt];ho(E,T,gt,gt.viewport)}}else Fe.length>0&&Ic(qe,Fe,T,O),st&&Mt.render(T),ho(E,T,O)}me!==null&&Y===0&&(ne.updateMultisampleRenderTarget(me),ne.updateRenderTargetMipmap(me)),W&&w.end(P),T.isScene===!0&&T.onAfterRender(P,T,O),We.resetDefaultState(),J=-1,se=null,v.pop(),v.length>0?(S=v[v.length-1],ne.setTextureUnits(S.state.textureUnits),fe===!0&&rt.setGlobalState(P.clippingPlanes,S.state.camera)):S=null,R.pop(),R.length>0?E=R[R.length-1]:E=null,H!==null&&H.renderEnd()};function or(T,O,Z,W){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)Z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLightProbeGrid)S.pushLightProbeGrid(T);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||T.intersectsFrustum(te)){W&&Pe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Me);let qe=ae.update(T),Fe=T.material;Fe.visible&&E.push(T,qe,Fe,Z,Pe.z,null,O)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||T.intersectsFrustum(te))){let qe=ae.update(T),Fe=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Pe.copy(T.boundingSphere.center)):(qe.boundingSphere===null&&qe.computeBoundingSphere(),Pe.copy(qe.boundingSphere.center)),Pe.applyMatrix4(T.matrixWorld).applyMatrix4(Me)),Array.isArray(Fe)){let Ze=qe.groups;for(let tt=0,wt=Ze.length;tt<wt;tt++){let gt=Ze[tt],Ke=Fe[gt.materialIndex];Ke&&Ke.visible&&E.push(T,qe,Ke,Z,Pe.z,gt,O)}}else Fe.visible&&E.push(T,qe,Fe,Z,Pe.z,null,O)}}let Ge=T.children;for(let qe=0,Fe=Ge.length;qe<Fe;qe++)or(Ge[qe],O,Z,W)}function ho(T,O,Z,W){let{opaque:X,transmissive:Ge,transparent:qe}=T;S.setupLightsView(Z),fe===!0&&rt.setGlobalState(P.clippingPlanes,Z),W&&M.viewport(re.copy(W)),X.length>0&&jr(X,O,Z),Ge.length>0&&jr(Ge,O,Z),qe.length>0&&jr(qe,O,Z),M.buffers.depth.setTest(!0),M.buffers.depth.setMask(!0),M.buffers.color.setMask(!0),M.setPolygonOffset(!1)}function Ic(T,O,Z,W){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[W.id]===void 0){let Ke=Tt.has("EXT_color_buffer_half_float")||Tt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[W.id]=new Sn(1,1,{generateMipmaps:!0,type:Ke?Bn:oi,minFilter:zi,samples:Math.max(4,I.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:At.workingColorSpace})}let Ge=S.state.transmissionRenderTarget[W.id],qe=W.viewport||re;Ge.setSize(qe.z*P.transmissionResolutionScale,qe.w*P.transmissionResolutionScale);let Fe=P.getRenderTarget(),Ze=P.getActiveCubeFace(),tt=P.getActiveMipmapLevel();P.setRenderTarget(Ge),P.getClearColor(_t),yt=P.getClearAlpha(),yt<1&&P.setClearColor(16777215,.5),P.clear(),st&&Mt.render(Z);let wt=P.toneMapping;P.toneMapping=ki;let gt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),S.setupLightsView(W),fe===!0&&rt.setGlobalState(P.clippingPlanes,W),jr(T,Z,W),ne.updateMultisampleRenderTarget(Ge),ne.updateRenderTargetMipmap(Ge),Tt.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let Ut=0,Ft=O.length;Ut<Ft;Ut++){let Qt=O[Ut],{object:Ot,geometry:Mn,material:Xe,group:In}=Qt;if(Xe.side===Tn&&Ot.layers.test(W.layers)){let Dt=Xe.side;Xe.side=Rn,Xe.needsUpdate=!0,Lc(Ot,Z,W,Mn,Xe,In),Xe.side=Dt,Xe.needsUpdate=!0,Ke=!0}}Ke===!0&&(ne.updateMultisampleRenderTarget(Ge),ne.updateRenderTargetMipmap(Ge))}P.setRenderTarget(Fe,Ze,tt),P.setClearColor(_t,yt),gt!==void 0&&(W.viewport=gt),P.toneMapping=wt}function jr(T,O,Z){let W=O.isScene===!0?O.overrideMaterial:null;for(let X=0,Ge=T.length;X<Ge;X++){let qe=T[X],{object:Fe,geometry:Ze,group:tt}=qe,wt=qe.material;wt.allowOverride===!0&&W!==null&&(wt=W),Fe.layers.test(Z.layers)&&Lc(Fe,O,Z,Ze,wt,tt)}}function Lc(T,O,Z,W,X,Ge){H!==null&&X.isNodeMaterial&&H.setObject(T,X),T.onBeforeRender(P,O,Z,W,X,Ge),T.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(P,O,Z,W,T,Ge),X.transparent===!0&&X.side===Tn&&X.forceSinglePass===!1?(X.side=Rn,X.needsUpdate=!0,P.renderBufferDirect(Z,O,W,X,T,Ge),X.side=rs,X.needsUpdate=!0,P.renderBufferDirect(Z,O,W,X,T,Ge),X.side=Tn):P.renderBufferDirect(Z,O,W,X,T,Ge),T.onAfterRender(P,O,Z,W,X,Ge)}function cr(T,O,Z){O.isScene!==!0&&(O=He);let W=j.get(T),X=S.state.lights,Ge=S.state.shadowsArray,qe=X.state.version,Fe=Ie.getParameters(T,X.state,Ge,O,Z,S.state.lightProbeGridArray),Ze=Ie.getProgramCacheKey(Fe),tt=W.programs;W.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,W.fog=O.fog;let wt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;W.envMap=Se.get(T.envMap||W.environment,wt),W.envMapRotation=W.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,tt===void 0&&(T.addEventListener("dispose",Ei),tt=new Map,W.programs=tt);let gt=tt.get(Ze);if(gt!==void 0){if(W.currentProgram===gt&&W.lightsStateVersion===qe)return Yr(T,Fe),gt}else Fe.uniforms=Ie.getUniforms(T),H!==null&&T.isNodeMaterial&&H.build(T,Z,Fe),T.onBeforeCompile(Fe,P),gt=Ie.acquireProgram(Fe,Ze),tt.set(Ze,gt),W.uniforms=Fe.uniforms;let Ke=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ke.clippingPlanes=rt.uniform),Yr(T,Fe),W.needsLights=Jr(T),W.lightsStateVersion=qe,W.needsLights&&(Ke.ambientLightColor.value=X.state.ambient,Ke.lightProbe.value=X.state.probe,Ke.sunLights.value=X.state.sun,Ke.sunLightShadows.value=X.state.sunShadow,Ke.directionalLights.value=X.state.directional,Ke.directionalLightShadows.value=X.state.directionalShadow,Ke.spotLights.value=X.state.spot,Ke.spotLightShadows.value=X.state.spotShadow,Ke.rectAreaLights.value=X.state.rectArea,Ke.ltc_1.value=X.state.rectAreaLTC1,Ke.ltc_2.value=X.state.rectAreaLTC2,Ke.pointLights.value=X.state.point,Ke.pointLightShadows.value=X.state.pointShadow,Ke.hemisphereLights.value=X.state.hemi,Ke.sunShadowMatrix.value=X.state.sunShadowMatrix,Ke.sunShadowCascade.value=X.state.sunShadowCascade,Ke.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ke.spotLightMatrix.value=X.state.spotLightMatrix,Ke.spotLightMap.value=X.state.spotLightMap,Ke.pointShadowMatrix.value=X.state.pointShadowMatrix),W.lightProbeGrid=S.state.lightProbeGridArray.length>0,W.currentProgram=gt,W.uniformsList=null,gt}function Kr(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=ja.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function Yr(T,O){let Z=j.get(T);Z.outputColorSpace=O.outputColorSpace,Z.batching=O.batching,Z.batchingColor=O.batchingColor,Z.instancing=O.instancing,Z.instancingColor=O.instancingColor,Z.instancingMorph=O.instancingMorph,Z.skinning=O.skinning,Z.morphTargets=O.morphTargets,Z.morphNormals=O.morphNormals,Z.morphColors=O.morphColors,Z.morphTargetsCount=O.morphTargetsCount,Z.numClippingPlanes=O.numClippingPlanes,Z.numIntersection=O.numClipIntersection,Z.vertexAlphas=O.vertexAlphas,Z.vertexTangents=O.vertexTangents,Z.toneMapping=O.toneMapping}function Dc(T,O){if(T.length===0)return null;if(T.length===1)return T[0].texture!==null?T[0]:null;x.setFromMatrixPosition(O.matrixWorld);for(let Z=0,W=T.length;Z<W;Z++){let X=T[Z];if(X.texture!==null&&X.boundingBox.containsPoint(x))return X}return null}function Fc(T,O,Z,W,X){O.isScene!==!0&&(O=He),ne.resetTextureUnits();let Ge=O.fog,qe=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?O.environment:null,Fe=me===null?P.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:At.workingColorSpace,Ze=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,tt=Se.get(W.envMap||qe,Ze),wt=W.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,gt=!!Z.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ke=!!Z.morphAttributes.position,Ut=!!Z.morphAttributes.normal,Ft=!!Z.morphAttributes.color,Qt=ki;W.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(Qt=P.toneMapping);let Ot=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Mn=Ot!==void 0?Ot.length:0,Xe=j.get(W),In=S.state.lights;if(fe===!0&&(_e===!0||T!==se)){let Vt=T===se&&W.id===J;rt.setState(W,T,Vt)}let Dt=!1;W.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==In.state.version||Xe.outputColorSpace!==Fe||X.isBatchedMesh&&Xe.batching===!1||!X.isBatchedMesh&&Xe.batching===!0||X.isBatchedMesh&&Xe.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Xe.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Xe.instancing===!1||!X.isInstancedMesh&&Xe.instancing===!0||X.isSkinnedMesh&&Xe.skinning===!1||!X.isSkinnedMesh&&Xe.skinning===!0||X.isInstancedMesh&&Xe.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Xe.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Xe.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Xe.instancingMorph===!1&&X.morphTexture!==null||Xe.envMap!==tt||W.fog===!0&&Xe.fog!==Ge||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==rt.numPlanes||Xe.numIntersection!==rt.numIntersection)||Xe.vertexAlphas!==wt||Xe.vertexTangents!==gt||Xe.morphTargets!==Ke||Xe.morphNormals!==Ut||Xe.morphColors!==Ft||Xe.toneMapping!==Qt||Xe.morphTargetsCount!==Mn||!!Xe.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(Dt=!0):(Dt=!0,Xe.__version=W.version);let Fn=Xe.currentProgram;Dt===!0&&(Fn=cr(W,O,X),H&&W.isNodeMaterial&&H.onUpdateProgram(W,Fn,Xe));let Si=!1,ni=!1,Wi=!1,kt=Fn.getUniforms(),sn=Xe.uniforms;if(M.useProgram(Fn.program)&&(Si=!0,ni=!0,Wi=!0),W.id!==J&&(J=W.id,ni=!0),Xe.needsLights){let Vt=Dc(S.state.lightProbeGridArray,X);Xe.lightProbeGrid!==Vt&&(Xe.lightProbeGrid=Vt,ni=!0)}if(Si||se!==T){M.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),kt.setValue(F,"projectionMatrix",T.projectionMatrix),kt.setValue(F,"viewMatrix",T.matrixWorldInverse);let di=kt.map.cameraPosition;di!==void 0&&di.setValue(F,Te.setFromMatrixPosition(T.matrixWorld)),I.logarithmicDepthBuffer&&kt.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&kt.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),se!==T&&(se=T,ni=!0,Wi=!0)}if(Xe.needsLights&&(In.state.sunShadowMap.length>0&&kt.setValue(F,"sunShadowMap",In.state.sunShadowMap,ne),In.state.directionalShadowMap.length>0&&kt.setValue(F,"directionalShadowMap",In.state.directionalShadowMap,ne),In.state.spotShadowMap.length>0&&kt.setValue(F,"spotShadowMap",In.state.spotShadowMap,ne),In.state.pointShadowMap.length>0&&kt.setValue(F,"pointShadowMap",In.state.pointShadowMap,ne)),X.isSkinnedMesh){kt.setOptional(F,X,"bindMatrix"),kt.setOptional(F,X,"bindMatrixInverse");let Vt=X.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),kt.setValue(F,"boneTexture",Vt.boneTexture,ne))}X.isBatchedMesh&&(kt.setOptional(F,X,"batchingTexture"),kt.setValue(F,"batchingTexture",X._matricesTexture,ne),kt.setOptional(F,X,"batchingIdTexture"),kt.setValue(F,"batchingIdTexture",X._indirectTexture,ne),kt.setOptional(F,X,"batchingColorTexture"),X._colorsTexture!==null&&kt.setValue(F,"batchingColorTexture",X._colorsTexture,ne));let ii=Z.morphAttributes;if((ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)&&B.update(X,Z,Fn),(ni||Xe.receiveShadow!==X.receiveShadow)&&(Xe.receiveShadow=X.receiveShadow,kt.setValue(F,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&O.environment!==null&&(sn.envMapIntensity.value=O.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=u1()),ni){if(kt.setValue(F,"toneMappingExposure",P.toneMappingExposure),Xe.needsLights&&lr(sn,Wi),Ge&&W.fog===!0&&Qe.refreshFogUniforms(sn,Ge),Qe.refreshMaterialUniforms(sn,W,le,q,S.state.transmissionRenderTarget[T.id]),Xe.needsLights&&Xe.lightProbeGrid){let Vt=Xe.lightProbeGrid;sn.probesSH.value=Vt.texture,sn.probesMin.value.copy(Vt.boundingBox.min),sn.probesMax.value.copy(Vt.boundingBox.max),sn.probesResolution.value.copy(Vt.resolution)}ja.upload(F,Kr(Xe),sn,ne)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(ja.upload(F,Kr(Xe),sn,ne),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&kt.setValue(F,"center",X.center),kt.setValue(F,"modelViewMatrix",X.modelViewMatrix),kt.setValue(F,"normalMatrix",X.normalMatrix),kt.setValue(F,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let Vt=W.uniformsGroups;for(let di=0,fs=Vt.length;di<fs;di++){let Fs=Vt[di];ye.update(Fs,Fn),ye.bind(Fs,Fn)}}return Fn}function lr(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.sunLights.needsUpdate=O,T.sunLightShadows.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function Jr(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return me},this.setRenderTargetTextures=function(T,O,Z){let W=j.get(T);W.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),j.get(T.texture).__webglTexture=O,j.get(T.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Z,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){let Z=j.get(T);Z.__webglFramebuffer=O,Z.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,Z=0){me=T,Q=O,Y=Z;let W=null,X=!1,Ge=!1;if(T){let Fe=j.get(T);if(Fe.__useDefaultFramebuffer!==void 0){M.bindFramebuffer(F.FRAMEBUFFER,Fe.__webglFramebuffer),re.copy(T.viewport),je.copy(T.scissor),Ae=T.scissorTest,M.viewport(re),M.scissor(je),M.setScissorTest(Ae),J=-1;return}else if(Fe.__webglFramebuffer===void 0)ne.setupRenderTarget(T);else if(Fe.__hasExternalTextures)ne.rebindTextures(T,j.get(T.texture).__webglTexture,j.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let wt=T.depthTexture;if(Fe.__boundDepthTexture!==wt){if(wt!==null&&j.has(wt)&&(T.width!==wt.image.width||T.height!==wt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(T)}}let Ze=T.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Ge=!0);let tt=j.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(tt[O])?W=tt[O][Z]:W=tt[O],X=!0):T.samples>0&&ne.useMultisampledRTT(T)===!1?W=j.get(T).__webglMultisampledFramebuffer:Array.isArray(tt)?W=tt[Z]:W=tt,re.copy(T.viewport),je.copy(T.scissor),Ae=T.scissorTest}else re.copy(pe).multiplyScalar(le).floor(),je.copy(De).multiplyScalar(le).floor(),Ae=ft;if(Z!==0&&(W=k),M.bindFramebuffer(F.FRAMEBUFFER,W)&&M.drawBuffers(T,W),M.viewport(re),M.scissor(je),M.setScissorTest(Ae),X){let Fe=j.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+O,Fe.__webglTexture,Z)}else if(Ge){let Fe=O;for(let Ze=0;Ze<T.textures.length;Ze++){let tt=j.get(T.textures[Ze]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ze,tt.__webglTexture,Z,Fe)}}else if(T!==null&&Z!==0){let Fe=j.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Fe.__webglTexture,Z)}J=-1};function hr(T){let O=j.get(T);return(O.__readFormat!==T.format||O.__readType!==T.type)&&(O.__readFormat=T.format,O.__readType=T.type,O.__formatReadable=I.textureFormatReadable(T.format),O.__typeReadable=I.textureTypeReadable(T.type)),O}this.readRenderTargetPixels=function(T,O,Z,W,X,Ge,qe,Fe=0){if(!(T&&T.isWebGLRenderTarget)){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ze=j.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&qe!==void 0&&(Ze=Ze[qe]),Ze){M.bindFramebuffer(F.FRAMEBUFFER,Ze);try{let tt=T.textures[Fe],wt=tt.format,gt=tt.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Fe);let Ke=hr(tt);if(Ke.__formatReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ke.__typeReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-W&&Z>=0&&Z<=T.height-X&&F.readPixels(O,Z,W,X,Le.convert(wt),Le.convert(gt),Ge)}finally{let tt=me!==null?j.get(me).__webglFramebuffer:null;M.bindFramebuffer(F.FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(T,O,Z,W,X,Ge,qe,Fe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ze=j.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&qe!==void 0&&(Ze=Ze[qe]),Ze)if(O>=0&&O<=T.width-W&&Z>=0&&Z<=T.height-X){M.bindFramebuffer(F.FRAMEBUFFER,Ze);let tt=T.textures[Fe],wt=tt.format,gt=tt.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Fe);let Ke=hr(tt);if(Ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ut=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ut),F.bufferData(F.PIXEL_PACK_BUFFER,Ge.byteLength,F.STREAM_READ),F.readPixels(O,Z,W,X,Le.convert(wt),Le.convert(gt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let Ft=me!==null?j.get(me).__webglFramebuffer:null;M.bindFramebuffer(F.FRAMEBUFFER,Ft);let Qt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await b0(F,Qt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ut),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Ge),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Ut),F.deleteSync(Qt),Ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,Z=0){let W=Math.pow(2,-Z),X=Math.floor(T.image.width*W),Ge=Math.floor(T.image.height*W),qe=O!==null?O.x:0,Fe=O!==null?O.y:0;ne.setTexture2D(T,0),F.copyTexSubImage2D(F.TEXTURE_2D,Z,0,0,qe,Fe,X,Ge),M.unbindTexture()},this.copyTextureToTexture=function(T,O,Z=null,W=null,X=0,Ge=0){let qe,Fe,Ze,tt,wt,gt,Ke,Ut,Ft,Qt=T.isCompressedTexture?T.mipmaps[Ge]:T.image;if(Z!==null)qe=Z.max.x-Z.min.x,Fe=Z.max.y-Z.min.y,Ze=Z.isBox3?Z.max.z-Z.min.z:1,tt=Z.min.x,wt=Z.min.y,gt=Z.isBox3?Z.min.z:0;else{let sn=Math.pow(2,-X);qe=Math.floor(Qt.width*sn),Fe=Math.floor(Qt.height*sn),T.isDataArrayTexture?Ze=Qt.depth:T.isData3DTexture?Ze=Math.floor(Qt.depth*sn):Ze=1,tt=0,wt=0,gt=0}W!==null?(Ke=W.x,Ut=W.y,Ft=W.z):(Ke=0,Ut=0,Ft=0);let Ot=Le.convert(O.format),Mn=Le.convert(O.type),Xe;O.isData3DTexture?(ne.setTexture3D(O,0),Xe=F.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(ne.setTexture2DArray(O,0),Xe=F.TEXTURE_2D_ARRAY):(ne.setTexture2D(O,0),Xe=F.TEXTURE_2D),M.activeTexture(F.TEXTURE0),M.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,O.flipY),M.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),M.pixelStorei(F.UNPACK_ALIGNMENT,O.unpackAlignment);let In=M.getParameter(F.UNPACK_ROW_LENGTH),Dt=M.getParameter(F.UNPACK_IMAGE_HEIGHT),Fn=M.getParameter(F.UNPACK_SKIP_PIXELS),Si=M.getParameter(F.UNPACK_SKIP_ROWS),ni=M.getParameter(F.UNPACK_SKIP_IMAGES);M.pixelStorei(F.UNPACK_ROW_LENGTH,Qt.width),M.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Qt.height),M.pixelStorei(F.UNPACK_SKIP_PIXELS,tt),M.pixelStorei(F.UNPACK_SKIP_ROWS,wt),M.pixelStorei(F.UNPACK_SKIP_IMAGES,gt);let Wi=T.isDataArrayTexture||T.isData3DTexture,kt=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){let sn=j.get(T),ii=j.get(O),Vt=j.get(sn.__renderTarget),di=j.get(ii.__renderTarget);M.bindFramebuffer(F.READ_FRAMEBUFFER,Vt.__webglFramebuffer),M.bindFramebuffer(F.DRAW_FRAMEBUFFER,di.__webglFramebuffer);for(let fs=0;fs<Ze;fs++)Wi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,j.get(T).__webglTexture,X,gt+fs),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,j.get(O).__webglTexture,Ge,Ft+fs)),F.blitFramebuffer(tt,wt,qe,Fe,Ke,Ut,qe,Fe,F.DEPTH_BUFFER_BIT,F.NEAREST);M.bindFramebuffer(F.READ_FRAMEBUFFER,null),M.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(X!==0||T.isRenderTargetTexture||j.has(T)){let sn=j.get(T),ii=j.get(O);M.bindFramebuffer(F.READ_FRAMEBUFFER,U),M.bindFramebuffer(F.DRAW_FRAMEBUFFER,G);for(let Vt=0;Vt<Ze;Vt++)Wi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,sn.__webglTexture,X,gt+Vt):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,sn.__webglTexture,X),kt?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ii.__webglTexture,Ge,Ft+Vt):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ii.__webglTexture,Ge),X!==0?F.blitFramebuffer(tt,wt,qe,Fe,Ke,Ut,qe,Fe,F.COLOR_BUFFER_BIT,F.NEAREST):kt?F.copyTexSubImage3D(Xe,Ge,Ke,Ut,Ft+Vt,tt,wt,qe,Fe):F.copyTexSubImage2D(Xe,Ge,Ke,Ut,tt,wt,qe,Fe);M.bindFramebuffer(F.READ_FRAMEBUFFER,null),M.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else kt?T.isDataTexture||T.isData3DTexture?F.texSubImage3D(Xe,Ge,Ke,Ut,Ft,qe,Fe,Ze,Ot,Mn,Qt.data):O.isCompressedArrayTexture?F.compressedTexSubImage3D(Xe,Ge,Ke,Ut,Ft,qe,Fe,Ze,Ot,Qt.data):F.texSubImage3D(Xe,Ge,Ke,Ut,Ft,qe,Fe,Ze,Ot,Mn,Qt):T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Ge,Ke,Ut,qe,Fe,Ot,Mn,Qt.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Ge,Ke,Ut,Qt.width,Qt.height,Ot,Qt.data):F.texSubImage2D(F.TEXTURE_2D,Ge,Ke,Ut,qe,Fe,Ot,Mn,Qt);M.pixelStorei(F.UNPACK_ROW_LENGTH,In),M.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Dt),M.pixelStorei(F.UNPACK_SKIP_PIXELS,Fn),M.pixelStorei(F.UNPACK_SKIP_ROWS,Si),M.pixelStorei(F.UNPACK_SKIP_IMAGES,ni),Ge===0&&O.generateMipmaps&&F.generateMipmap(Xe),M.unbindTexture()},this.initRenderTarget=function(T){j.get(T).__webglFramebuffer===void 0&&ne.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ne.setTextureCube(T,0):T.isData3DTexture?ne.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ne.setTexture2DArray(T,0):ne.setTexture2D(T,0),M.unbindTexture()},this.resetState=function(){Q=0,Y=0,me=null,M.reset(),We.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}};var Ja={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var yi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},d1=new is(-1,1,1,-1,0,1),Gd=class extends Ye{constructor(){super(),this.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new mt([0,2,0,0,2,0],2))}},f1=new Gd,Js=class{constructor(e){this._mesh=new $(f1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,d1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Vh=class extends yi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof rn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ps.clone(e.uniforms),this.material=new rn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Js(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ec=class extends yi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Wh=class extends yi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Zs=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new he);this._width=n.width,this._height=n.height,t=new Sn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Bn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Vh(Ja),this.copyPass.material.blending=Ci,this.timer=new ic}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ec!==void 0&&(a instanceof Ec?n=!0:a instanceof Wh&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new he);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var $s=class extends yi{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Oe}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var tm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Oe(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Vi=class i extends yi{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new he(e.x,e.y):new he(256,256),this.clearColor=new Oe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Sn(r,a,{type:Bn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new Sn(r,a,{type:Bn,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new Sn(r,a,{type:Bn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=tm;this.highPassUniforms=Ps.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new rn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new he(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ps.clone(Ja.uniforms),this.blendMaterial=new rn({uniforms:this.copyUniforms,vertexShader:Ja.vertexShader,fragmentShader:Ja.fragmentShader,premultipliedAlpha:!0,blending:yn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Oe,this._oldClearAlpha=1,this._basic=new Pt,this._fsQuad=new Js(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new he(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],c=a+1<e?t[a+1]:0,l=o+c;s.push((a*o+(a+1)*c)/l),r.push(l)}return new rn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new he(.5,.5)},direction:{value:new he(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new rn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Vi.BlurDirectionX=new he(1,0);Vi.BlurDirectionY=new he(0,1);var Sc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Za=class extends yi{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ps.clone(Sc.uniforms),this.material=new Na({name:Sc.name,uniforms:this.uniforms,vertexShader:Sc.vertexShader,fragmentShader:Sc.fragmentShader}),this._fsQuad=new Js(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},At.getTransfer(this._outputColorSpace)===zt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===rc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ac?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===oc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Qn?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===lc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===hc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===cc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var cs=class extends Nn{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Gt;e.deleteAttribute("uv");let t=new it({side:Rn}),n=new it,s=new jn(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new $(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Sr(e,n,6),o=new Kt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let c=new $(e,$a(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new $(e,$a(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new $(e,$a(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new $(e,$a(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let u=new $(e,$a(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let f=new $(e,$a(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function $a(i){return new Zo({color:0,emissive:16777215,emissiveIntensity:i})}var kr=document.getElementById("roboHandCanvas"),nm={show(){},grab(){},release(){}};if(kr&&!window.SAFE_MODE)try{nm=p1()}catch{}window.roboHand=nm;function p1(){let i=new ci({canvas:kr,alpha:!0,antialias:!0});i.setClearColor(0,0),i.toneMapping=Qn;let e=new Nn,t=new Pi(i);e.environment=t.fromScene(new cs,.04).texture;let n=new jt(35,1.6,.1,100);n.position.set(0,0,10),n.lookAt(0,0,0),e.add(new Dr(12374783,1053466,.6));let s=new $n(16777215,1.6);s.position.set(-3,5,8),e.add(s);let r=new jn(16747036,30,14);r.position.set(-2,-1,3),e.add(r);let a=new jn(3718648,18,14);a.position.set(3,2,2),e.add(a);let o=new it({color:12831186,metalness:.95,roughness:.22}),c=new it({color:9279139,metalness:.85,roughness:.38}),l=new it({color:1777446,metalness:.55,roughness:.42}),h=new it({color:2293640,emissive:2293640,emissiveIntensity:2.2}),d=new it({color:16747036,emissive:16747036,emissiveIntensity:2.4}),u=new it({color:16724016,emissive:16724016,emissiveIntensity:2.4}),f=new ot;e.add(f);let g=new ot;g.position.set(0,-.95,-.3),f.add(g);let y=new $(new Gt(1.05,1,.3),c);g.add(y);let m=new $(new Gt(.95,.85,.08),l);m.position.z=-.18,g.add(m);let p=new $(new on(.22,.22,.05,24),l);p.rotation.x=Math.PI/2,p.position.set(0,0,.16),g.add(p);let b=new $(new It(.07,16,12),u);b.position.set(0,0,.2),g.add(b);let _=[];[[-.38,.92],[-.13,1],[.13,.97],[.38,.85]].forEach(([pe,De],ft)=>{let te=new ot;te.position.set(pe,.5,.02),g.add(te);let fe=[];[.42,.3,.24].forEach((Me,Te)=>{let Pe=Me*De,He=new $(new It(.1-Te*.012,18,12),o);if(te.add(He),Te===0){let dt=new $(new It(.035,10,8),ft%2?d:h);dt.position.set(0,0,.1),te.add(dt)}let st=new $(new on(.075-Te*.01,.085-Te*.01,Pe,14),Te===1?l:c);st.position.y=Pe/2,te.add(st);let lt=new $(new Gt(.1,Pe*.7,.03),o);lt.position.set(0,Pe/2,-.08),te.add(lt),fe.push(te);let F=new ot;F.position.y=Pe,te.add(F),te=F});let _e=new $(new It(.06,12,10),o);te.add(_e),_.push(fe)});let x=new ot;x.position.set(-.55,-.15,.08),x.rotation.z=.9,g.add(x);let E=[];{let pe=x;[.4,.3].forEach((De,ft)=>{pe.add(new $(new It(.11,16,12),o));let te=new $(new on(.08,.09,De,14),ft?c:l);te.position.y=De/2,pe.add(te),E.push(pe);let fe=new ot;fe.position.y=De,pe.add(fe),pe=fe}),pe.add(new $(new It(.065,12,10),o))}let S=new $(new on(.42,.46,.5,28),o);S.position.y=-.72,g.add(S);let R=new $(new on(.5,.62,7,28),l);R.position.y=-4.4,g.add(R),[-1.4,-2.6].forEach(pe=>{let De=new $(new Es(.55,.05,10,32),o);De.rotation.x=Math.PI/2,De.position.y=pe,g.add(De);let ft=new $(new It(.06,10,8),pe>-2?h:u);ft.position.set(.3,pe,.48),g.add(ft)});let v=document.createElement("canvas");v.width=256,v.height=128;let w=v.getContext("2d"),P=new mn(v),D=new $(new On(.95,.48),new Pt({map:P,transparent:!0}));D.position.set(.05,-1.95,.6),D.rotation.x=-.15,g.add(D);let H=new $(new Gt(1.05,.58,.06),o);H.position.set(.05,-1.95,.55),H.rotation.x=-.15,g.add(H);let k=new $(new Gt(.62,.62,.62),new it({color:16751918,emissive:16742936,emissiveIntensity:1.1,transparent:!0,opacity:.78,metalness:.2,roughness:.15})),U=new Un(new wr(k.geometry),new Zt({color:16769712}));k.add(U),k.position.set(0,0,.25),f.add(k),k.visible=!1,f.scale.setScalar(.78);let G={x:-1e4,y:-1e4},Q=0,Y=0;window.addEventListener("mousemove",pe=>{G.x=pe.clientX,G.y=pe.clientY},{passive:!0});let me=!1,J=0,se=performance.now(),re=0,je=0,Ae=[],_t=new A,yt=new A,vt=!1;function q(pe,De){let ft=kr.getBoundingClientRect(),fe=new A((pe-ft.left)/ft.width*2-1,-((De-ft.top)/ft.height)*2+1,.5).unproject(n).sub(n.position).normalize(),_e=-n.position.z/fe.z;return n.position.clone().addScaledVector(fe,_e)}function le(){let pe=kr.getBoundingClientRect();return q(pe.right-pe.width*.055,pe.bottom-pe.height*.16)}function we(pe){w.clearRect(0,0,256,128),w.fillStyle="rgba(4,20,28,0.92)",w.fillRect(0,0,256,128),w.strokeStyle="#38e1ff",w.lineWidth=3,w.strokeRect(3,3,250,122);for(let De=0;De<14;De++){let ft=8+44*Math.abs(Math.sin(pe*3+De*.7));w.fillStyle=De%4?"#22d3ee":"#4ade80",w.fillRect(14+De*16,92-ft,11,ft)}w.fillStyle=vt?"#ffb35c":"#4ade80",w.beginPath(),w.arc(232,110,5,0,Math.PI*2),w.fill(),w.fillStyle="#7df3ff",w.font="bold 15px monospace",w.fillText("FAST RAY",14,114),P.needsUpdate=!0}function ht(pe){if(!me){J=0;return}let De=Math.min(.05,(pe-se)/1e3),ft=pe/1e3;se=pe;let te=kr.clientWidth,fe=kr.clientHeight,_e=Math.min(2,window.devicePixelRatio||1);i.getPixelRatio()!==_e&&i.setPixelRatio(_e);let Me=i.getSize(new he);if((Me.x!==te||Me.y!==fe)&&(i.setSize(te,fe,!1),n.aspect=te/Math.max(1,fe),n.updateProjectionMatrix()),Ae.length){let Pe=Ae[0];if(Pe.t=(Pe.t||0)+De,Pe.kind==="move"){Pe.from||(Pe.from=_t.clone());let He=Math.min(1,Pe.t/Pe.dur),st=He<.5?2*He*He:1-Math.pow(-2*He+2,2)/2;yt.lerpVectors(Pe.from,Pe.to,st)}Pe.kind==="grip"&&(je=Pe.value,Pe.value?vt=!0:vt=!1),Pe.t>=(Pe.dur||0)&&Ae.shift()}_t.lerp(yt,Math.min(1,De*14));{let Pe=_t.clone().project(n),He=kr.getBoundingClientRect(),st=He.left+(Pe.x+1)/2*He.width,lt=He.top+(1-Pe.y)/2*He.height,F=Math.hypot(G.x-st,G.y-lt)<150&&Ae.length===0;Q=F?Q+De:0,Y+=(Q>.6||Y>.05&&F?1-Y:-Y)*Math.min(1,De*5)}f.position.copy(_t).add(new A(1.6*Y,-1.1*Y+Math.sin(ft*1.6)*.03,0));let Te=Math.atan2(_t.y-le().y+6,_t.x-le().x-4);f.rotation.set(.15+Math.sin(ft*.9)*.03,-.35,Te-Math.PI/2+.2),re+=(je-re)*Math.min(1,De*9),_.forEach((Pe,He)=>Pe.forEach((st,lt)=>{st.rotation.x=re*(lt===0?.85:.75)+Math.sin(ft*2+He+lt)*.02*(1-re)})),E.forEach((Pe,He)=>{Pe.rotation.x=re*(He?.6:.35),Pe.rotation.y=-re*.4}),k.visible=vt&&re>.5,k.rotation.y+=De*.8,k.rotation.x=.4,we(ft),i.render(e,n),J=requestAnimationFrame(ht)}return _t.copy(le()),yt.copy(_t),{show(pe){me=pe,pe&&(_t.copy(le()),yt.copy(_t),Ae=[],vt=!1,je=0,J||(se=performance.now(),J=requestAnimationFrame(ht)))},grab(pe,De,ft,te,fe){let _e=q(pe,De),Me=q(ft,te);Ae=[{kind:"grip",value:0,dur:.05},{kind:"move",to:_e,dur:.45},{kind:"grip",value:1,dur:.22},{kind:"move",to:Me,dur:.55}],fe&&Ae.push({kind:"grip",value:0,dur:.3},{kind:"move",to:le(),dur:.6})},release(){Ae=[{kind:"grip",value:0,dur:.25},{kind:"move",to:le(),dur:.5}]}}}var gn=window.crateGalaxy={mounted:!1,mode:"off",stars:0},un=null,er=null,li=null,Qa=null,im=null,Ls,ls,Xh=0,wn=[],nr=new Map,Gr="",to="",wc=0,no=-1,rm=()=>{},am=()=>{},om=()=>{},Tc={i:-1,t:0},Qs=null,eo=null,tr=null,zr=null,jh=null,Is=!1,xt={yaw:.6,pitch:.35,dist:3.4,target:new A,goal:new A,tour:!1,tourT:0,tourI:0},qh=new A;function qd(i){let e=2166136261;for(let t=0;t<i.length;t++)e^=i.charCodeAt(t),e=Math.imul(e,16777619);return(e>>>0)%1e4/1e4}var m1=i=>i<0?-1:i>=12?(i%12+3)%12:i%12,g1=i=>(m1(i)*7%12+7)%12+1;function Yh(i){let e=new Oe;return i==null||i<0?e.setHSL(0,0,.55):e.setHSL((g1(i)-1)*30/360,.75,i>=12?.58:.68)}function b1(i,e){if(!i||!e||!i.tb||!e.tb)return 0;let t=0;for(let c=0;c<8;c++)t+=(i.tb[c]-e.tb[c])**2;let n=0,s=0,r=0;for(let c=0;c<12;c++)n+=(i.ch?.[c]||0)**2,s+=(e.ch?.[c]||0)**2,r+=(i.ch?.[c]||0)*(e.ch?.[c]||0);let a=n>0&&s>0?r/Math.sqrt(n*s):.5,o=i.bpm>0&&e.bpm>0?Math.abs(Math.log2(i.bpm/e.bpm)):.5;return o=Math.min(o,Math.abs(o-1)),.45*Math.exp(-t*4)+.35*a+.2*Math.exp(-o*8)}function x1(i){let e=i.map(s=>{let r=s.tb||[.3,.4,.2,.3,.4,.2,.5,1],a=(s.lufs??-14)/10+r[6]*1.2,o=r[0]*.7+r[1]*.3,c=(s.k>=12?-.6:.6)+(r[5]-r[3])*1.5;return[a,o,c]}),t=[1e9,1e9,1e9],n=[-1e9,-1e9,-1e9];return e.forEach(s=>s.forEach((r,a)=>{t[a]=Math.min(t[a],r),n[a]=Math.max(n[a],r)})),e.map((s,r)=>{let a=s.map((l,h)=>n[h]-t[h]>1e-6?((l-t[h])/(n[h]-t[h])-.5)*2:0),o=qd(i[r].p||String(r)),c=qd((i[r].p||"")+"#");return new A(a[0]+(o-.5)*.12,a[1]+(c-.5)*.12,a[2]+(o-c)*.12)})}function _1(){let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.18,"rgba(255,255,255,0.85)"),t.addColorStop(.45,"rgba(255,255,255,0.22)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64);let n=new mn(i);return n.colorSpace=Wt,n}var y1=`attribute float size; attribute vec3 color; attribute float alpha; varying vec3 vC; varying float vA;
  uniform float uScale; uniform float uTime; attribute float phase;
  void main() { vC = color; vA = alpha * (0.82 + 0.18 * sin(uTime * 1.7 + phase * 6.283)); vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = size * uScale / -mv.z; gl_Position = projectionMatrix * mv; }`,v1=`uniform sampler2D uTex; varying vec3 vC; varying float vA;
  void main() { vec4 t = texture2D(uTex, gl_PointCoord); gl_FragColor = vec4(vC * t.rgb, t.a * vA); }`;function M1(){Ls=new Nn,ls=new jt(50,1,.01,100);let i=1400,e=new Float32Array(i*3),t=new Float32Array(i*3),n=new Float32Array(i),s=new Float32Array(i),r=new Float32Array(i);for(let u=0;u<i;u++){let f=2.2+Math.random()*4,g=Math.random()*Math.PI*2,y=(Math.random()-.5)*Math.PI;e.set([f*Math.cos(g)*Math.cos(y),f*Math.sin(y)*.6,f*Math.sin(g)*Math.cos(y)],u*3);let m=new Oe().setHSL(.55+Math.random()*.35,.6,.5);t.set([m.r,m.g,m.b],u*3),n[u]=.015+Math.random()*.035,s[u]=.08+Math.random()*.22,r[u]=Math.random()}jh=new Xn(jd(e,t,n,s,r),Xd()),Ls.add(jh),tr=new $(new Yo(.09,.1,64),new Pt({color:16777215,transparent:!0,opacity:.85,side:Tn,blending:yn,depthWrite:!1})),tr.visible=!1,Ls.add(tr);let a=40,o=new Float32Array(a*3),c=new Float32Array(a*3).fill(1),l=new Float32Array(a).fill(.014),h=new Float32Array(a).fill(.9),d=new Float32Array(a);for(let u=0;u<a;u++)d[u]=u/a;zr=new Xn(jd(o,c,l,h,d),Xd()),zr.visible=!1,Ls.add(zr),eo=new Un(new Ye,new Zt({color:10406911,transparent:!0,opacity:.35,blending:yn,depthWrite:!1})),Ls.add(eo)}var Vd=null;function Xd(){return Vd=Vd||_1(),new rn({uniforms:{uTex:{value:Vd},uScale:{value:300},uTime:{value:0}},vertexShader:y1,fragmentShader:v1,transparent:!0,depthWrite:!1,blending:yn})}function jd(i,e,t,n,s){let r=new Ye;return r.setAttribute("position",new St(i,3)),r.setAttribute("color",new St(e,3)),r.setAttribute("size",new St(t,1)),r.setAttribute("alpha",new St(n,1)),r.setAttribute("phase",new St(s,1)),r}function cm(){if(!Ls)return;Qs&&(Ls.remove(Qs),Qs.geometry.dispose(),Qs.material.dispose(),Qs=null);let i=wn.length;if(gn.stars=i,!i)return;let e=new Float32Array(i*3),t=new Float32Array(i*3),n=new Float32Array(i),s=new Float32Array(i),r=new Float32Array(i);wn.forEach((a,o)=>{e.set([a.pos.x,a.pos.y,a.pos.z],o*3);let c=Yh(a.k);t.set([c.r,c.g,c.b],o*3),n[o]=.07+(a.fit??50)/100*.15+(a.st?.04:0),s[o]=a.dim?.15:.75+(a.st?.25:0),r[o]=qd(a.p||String(o))}),Qs=new Xn(jd(e,t,n,s,r),Xd()),Ls.add(Qs),Jh()}function Jh(){if(!eo)return;let i=nr.get(Gr)||nr.get(to),e=[];i&&wn.filter(t=>t!==i).map(t=>[t,b1(i,t)]).sort((t,n)=>n[1]-t[1]).slice(0,5).forEach(([t])=>e.push(i.pos.x,i.pos.y,i.pos.z,t.pos.x,t.pos.y,t.pos.z)),eo.geometry.dispose(),eo.geometry=new Ye,eo.geometry.setAttribute("position",new mt(e,3))}function E1(){let i=Math.cos(xt.pitch);return new A(Math.sin(xt.yaw)*i,Math.sin(xt.pitch),Math.cos(xt.yaw)*i).multiplyScalar(xt.dist).add(xt.target)}function Yd(i,e,t){return qh.copy(i).project(ls),{x:(qh.x*.5+.5)*e,y:(-qh.y*.5+.5)*t,z:qh.z}}function Kh(i,e,t){let n=i.clone().sub(xt.target),s=Math.cos(xt.yaw),r=Math.sin(xt.yaw),a=Math.cos(xt.pitch),o=Math.sin(xt.pitch),c=n.x*s-n.z*r,l=n.x*r+n.z*s,h=n.y*a-l*o,d=n.y*o+l*a,u=xt.dist-d,f=t*.9/Math.max(.2,u);return{x:e/2+c*f,y:t/2-h*f,z:u>.05?.5:2,s:f}}var Kd=performance.now();function lm(){if(!gn.mounted||(Xh=requestAnimationFrame(lm),!un.offsetParent))return;let i=performance.now(),e=Math.min(.05,(i-Kd)/1e3);Kd=i;let t=un.clientWidth,n=un.clientHeight;if(!t||!n)return;if(xt.tour&&wn.length){if(xt.tourT+=e,xt.tourT>3.5){xt.tourT=0;let a=wn.filter(o=>!o.dim).sort((o,c)=>(c.fit??0)-(o.fit??0)).slice(0,8);a.length&&(xt.tourI=(xt.tourI+1)%a.length,xt.goal.copy(a[xt.tourI].pos),no=wn.indexOf(a[xt.tourI]))}xt.yaw+=e*.12}else xt.yaw+=e*.02;if(xt.target.lerp(xt.goal,1-Math.pow(.02,e)),Is)return S1(t,n,i/1e3);(li.domElement.width!==Math.round(t*li.getPixelRatio())||li.domElement.height!==Math.round(n*li.getPixelRatio()))&&(li.setSize(t,n,!1),Qa.setSize(t,n),ls.aspect=t/n,ls.updateProjectionMatrix()),ls.position.copy(E1()),ls.lookAt(xt.target);let s=i/1e3;[Qs,jh,zr].forEach(a=>{a&&(a.material.uniforms.uTime.value=s,a.material.uniforms.uScale.value=n/(2*Math.tan(ei.degToRad(ls.fov/2))))}),jh.rotation.y=s*.01;let r=nr.get(to);if(tr.visible=zr.visible=!!r,r){tr.position.copy(r.pos),tr.quaternion.copy(ls.quaternion);let a=1+wc*1.6+.15*Math.sin(s*4);tr.scale.setScalar(a),tr.material.color.copy(Yh(r.k));let o=zr.geometry.attributes.position,c=zr.geometry.attributes.phase;for(let l=0;l<o.count;l++){let h=c.array[l]*Math.PI*2+s*(.8+wc*3),d=.12+.05*Math.sin(s*2+l)+wc*.08;o.setXYZ(l,r.pos.x+Math.cos(h)*d,r.pos.y+Math.sin(h*1.3)*d*.5,r.pos.z+Math.sin(h)*d)}o.needsUpdate=!0}Qa.render(),hm(t,n,a=>Yd(a,t,n))}function S1(i,e,t){let n=un.getContext("2d"),s=Math.min(2,window.devicePixelRatio||1);un.width!==Math.round(i*s)&&(un.width=Math.round(i*s),un.height=Math.round(e*s)),n.setTransform(s,0,0,s,0,0),n.clearRect(0,0,i,e),n.fillStyle="#04060b",n.fillRect(0,0,i,e),wn.map(a=>({b:a,p:Kh(a.pos,i,e)})).sort((a,o)=>o.p.s-a.p.s).forEach(({b:a,p:o})=>{let c=Math.max(1.5,(3+(a.fit??50)/100*6)*o.s/(e*.3)),l=Yh(a.k);n.globalAlpha=a.dim?.15:.9,n.fillStyle=`rgb(${l.r*255|0},${l.g*255|0},${l.b*255|0})`,n.beginPath(),n.arc(o.x,o.y,c,0,Math.PI*2),n.fill(),a.p===to&&(n.strokeStyle="#fff",n.lineWidth=1.5,n.beginPath(),n.arc(o.x,o.y,c+4+wc*8,0,Math.PI*2),n.stroke())}),n.globalAlpha=1,hm(i,e,a=>Kh(a,i,e),n)}function hm(i,e,t,n){let s=n;if(!s){let d=Math.min(2,window.devicePixelRatio||1);(er.width!==Math.round(i*d)||er.height!==Math.round(e*d))&&(er.width=Math.round(i*d),er.height=Math.round(e*d)),s=er.getContext("2d"),s.setTransform(d,0,0,d,0,0),s.clearRect(0,0,i,e)}let r=[],a=(d,u,f,g,y)=>{s.font=(y?"600 ":"")+Math.max(9,Math.min(12,i/90))+"px system-ui, sans-serif";let m=s.measureText(d).width+10,p=16;u=Math.max(4,Math.min(i-m-4,u)),f=Math.max(4,Math.min(e-p-4,f));for(let b=0;b<6&&r.some(_=>u<_.x+_.w&&_.x<u+m&&f<_.y+_.h&&_.y<f+p);b++)f+=p+2;r.some(b=>u<b.x+b.w&&b.x<u+m&&f<b.y+b.h&&b.y<f+p)||f>e-p-4||(r.push({x:u,y:f,w:m,h:p}),s.fillStyle="rgba(4,6,11,0.72)",s.fillRect(u,f,m,p),s.strokeStyle=g,s.globalAlpha=.6,s.strokeRect(u+.5,f+.5,m-1,p-1),s.globalAlpha=1,s.fillStyle="#e5e7eb",s.fillText(d,u+5,f+12))},o=wn[no],c=nr.get(to),l=nr.get(Gr),h=[];o&&h.push([o,!0]),c&&c!==o&&h.push([c,!0]),l&&l!==o&&l!==c&&h.push([l,!0]),wn.filter(d=>!d.dim&&!h.some(u=>u[0]===d)).sort((d,u)=>(u.fit??0)-(d.fit??0)).slice(0,6).forEach(d=>h.push([d,!1])),h.forEach(([d,u])=>{let f=t(d.pos);if(f.z>1||f.z<-1)return;let g="#"+Yh(d.k).getHexString();a((d===c?"\u25B6 ":"")+d.n+(u?`  \xB7  ${Math.round(d.bpm||0)} BPM \xB7 ${d.keyName||""} \xB7 fit ${d.fit??"?"}`:""),f.x+10,f.y-8,g,u)}),s.font="600 9px system-ui, sans-serif",s.fillStyle="rgba(156,163,175,0.7)",s.fillText("ENERGY \u27F6",i-70,e-8),s.save(),s.translate(10,70),s.rotate(-Math.PI/2),s.fillText("BRIGHTER \u27F6",0,0),s.restore(),s.fillText("DARK \u25C2 MOOD \u25B8 BRIGHT",10,e-8),wn.length||(s.font="13px system-ui, sans-serif",s.fillStyle="#9ca3af",s.textAlign="center",s.fillText("Add a folder of beats to see your galaxy",i/2,e/2),s.textAlign="left")}function Wd(i,e){let t=un.clientWidth,n=un.clientHeight,s=-1,r=484;return wn.forEach((a,o)=>{let c=Is?Kh(a.pos,t,n):Yd(a.pos,t,n);if(c.z>1)return;let l=(c.x-i)**2+(c.y-e)**2;a.p===Gr&&(l*=.35),l<r&&(r=l,s=o)}),s}function sm(){let i=null,e=0,t=n=>{let s=un.getBoundingClientRect();return[n.clientX-s.left,n.clientY-s.top]};un.addEventListener("pointerdown",n=>{i={x:n.clientX,y:n.clientY,shift:n.shiftKey},e=0,un.setPointerCapture(n.pointerId),xt.tour=!1}),un.addEventListener("pointermove",n=>{if(i){let o=n.clientX-i.x,c=n.clientY-i.y;if(i.x=n.clientX,i.y=n.clientY,e+=Math.abs(o)+Math.abs(c),i.shift){let l=new A(Math.cos(xt.yaw),0,-Math.sin(xt.yaw));xt.goal.addScaledVector(l,-o*.004*xt.dist).add(new A(0,c*.004*xt.dist,0))}else xt.yaw-=o*.006,xt.pitch=Math.max(-1.3,Math.min(1.3,xt.pitch+c*.005));return}let[s,r]=t(n),a=Wd(s,r);a!==no&&(no=a,un.style.cursor=a>=0?"pointer":"grab",am(a>=0?wn[a]:null))}),un.addEventListener("pointerup",n=>{let s=e>4;if(i=null,s||performance.now()-Tc.t<450)return;let[r,a]=t(n),o=Wd(r,a);o>=0&&(Tc={i:o,t:performance.now()},Gr=wn[o].p,xt.goal.copy(wn[o].pos),Jh(),rm(wn[o]))}),un.addEventListener("dblclick",n=>{let[s,r]=t(n),a=performance.now()-Tc.t<600&&Tc.i>=0?Tc.i:Wd(s,r);a>=0?om(wn[a]):gn.resetView()}),un.addEventListener("wheel",n=>{n.preventDefault(),xt.dist=Math.max(.4,Math.min(9,xt.dist*(n.deltaY>0?1.1:1/1.1)))},{passive:!1})}gn.mount=(i,e,t={})=>{if(!(gn.mounted&&un===i)){if(un=i,er=e,gn.mounted=!0,Is=!!t.flat,!Is&&!li){try{li=new ci({canvas:un,antialias:!0,alpha:!1,powerPreference:"high-performance"})}catch{li=null}!li||!li.getContext()?(li=null,Is=!0):(li.setPixelRatio(Math.min(1.5,window.devicePixelRatio||1)),li.setClearColor(263691,1),M1(),cm(),Qa=new Zs(li),Qa.addPass(new $s(Ls,ls)),im=new Vi(new he(256,256),.9,.55,.15),Qa.addPass(im),Qa.addPass(new Za),sm())}else Is&&!gn._bound2d&&(gn._bound2d=!0,sm());gn.mode=Is?"2d":"webgl",un.dataset.mode=gn.mode,er&&(er.style.display=Is?"none":""),cancelAnimationFrame(Xh),Kd=performance.now(),Xh=requestAnimationFrame(lm)}};gn.unmount=()=>{gn.mounted=!1,cancelAnimationFrame(Xh)};gn.setBeats=i=>{let e=x1(i);wn=i.map((t,n)=>Object.assign({},t,{pos:e[n]})),nr=new Map(wn.map(t=>[t.p,t])),gn.stars=wn.length,no>=wn.length&&(no=-1),cm()};gn.setNow=(i,e)=>{i!==to&&(to=i||"",Jh()),wc=Math.max(0,Math.min(1,e||0))};gn.setSelected=i=>{if(i===Gr)return;Gr=i||"";let e=nr.get(Gr);e&&xt.goal.copy(e.pos),Jh()};gn.onPick=i=>{rm=i};gn.onHover=i=>{am=i};gn.onPlay=i=>{om=i};gn.tour=i=>(xt.tour=i===void 0?!xt.tour:!!i,xt.tourT=9,xt.tour);gn.resetView=()=>{xt.yaw=.6,xt.pitch=.35,xt.dist=3.4,xt.goal.set(0,0,0),xt.tour=!1};gn.starScreen=i=>{let e=nr.get(i);if(!e||!un)return null;let t=un.clientWidth,n=un.clientHeight;return Is?Kh(e.pos,t,n):ls?Yd(e.pos,t,n):null};var Ac=new A;function Ii(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Ac.copy(e),Ac[n]=0,Ac.normalize();let l=.5*a/(a+o),h=1-Ac.angleTo(i)/c;return Math.sign(Ac[t])===1?h*l:o/(a+o)+l+l*(1-h)}var hs=class i extends Gt{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new A,l=new A,h=new A(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,g=d.length/6,y=new A,m=.5/a;for(let p=0,b=0;p<d.length;p+=3,b+=2)switch(c.fromArray(d,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),d[p+0]=h.x*Math.sign(c.x)+l.x*r,d[p+1]=h.y*Math.sign(c.y)+l.y*r,d[p+2]=h.z*Math.sign(c.z)+l.z*r,u[p+0]=l.x,u[p+1]=l.y,u[p+2]=l.z,Math.floor(p/g)){case 0:y.set(1,0,0),f[b+0]=Ii(y,l,"z","y",r,n),f[b+1]=1-Ii(y,l,"y","z",r,t);break;case 1:y.set(-1,0,0),f[b+0]=1-Ii(y,l,"z","y",r,n),f[b+1]=1-Ii(y,l,"y","z",r,t);break;case 2:y.set(0,1,0),f[b+0]=1-Ii(y,l,"x","z",r,e),f[b+1]=Ii(y,l,"z","x",r,n);break;case 3:y.set(0,-1,0),f[b+0]=1-Ii(y,l,"x","z",r,e),f[b+1]=1-Ii(y,l,"z","x",r,n);break;case 4:y.set(0,0,1),f[b+0]=1-Ii(y,l,"x","y",r,e),f[b+1]=1-Ii(y,l,"y","x",r,t);break;case 5:y.set(0,0,-1),f[b+0]=Ii(y,l,"x","y",r,e),f[b+1]=1-Ii(y,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function Jd(i,e){if(e===fd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Wa||e===xc){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Wa)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function um(i){let e=new Map,t=new Map,n=i.clone();return dm(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function dm(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)dm(i.children[n],e.children[n],t)}var sr=class extends ns{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new sf(t)}),this.register(function(t){return new rf(t)}),this.register(function(t){return new pf(t)}),this.register(function(t){return new mf(t)}),this.register(function(t){return new gf(t)}),this.register(function(t){return new of(t)}),this.register(function(t){return new cf(t)}),this.register(function(t){return new lf(t)}),this.register(function(t){return new hf(t)}),this.register(function(t){return new nf(t)}),this.register(function(t){return new uf(t)}),this.register(function(t){return new af(t)}),this.register(function(t){return new ff(t)}),this.register(function(t){return new df(t)}),this.register(function(t){return new ef(t)}),this.register(function(t){return new Zh(t,Lt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Zh(t,Lt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new bf(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Rs.extractUrlBase(e);a=Rs.resolveURL(l,this.path)}else a=Rs.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Oa(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===bm){try{a[Lt.KHR_BINARY_GLTF]=new xf(e)}catch(d){s&&s(d);return}r=JSON.parse(a[Lt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Tf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let d=this.pluginCallbacks[h](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let d=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(d){case Lt.KHR_MATERIALS_UNLIT:a[d]=new tf;break;case Lt.KHR_DRACO_MESH_COMPRESSION:a[d]=new _f(r,this.dracoLoader);break;case Lt.KHR_TEXTURE_TRANSFORM:a[d]=new yf;break;case Lt.KHR_MESH_QUANTIZATION:a[d]=new vf;break;default:u.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function T1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function vn(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Lt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ef=class{constructor(e){this.parser=e,this.name=Lt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Oe(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Zn);let d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new $n(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new jn(h),l.distance=d;break;case"spot":l=new Fr(h),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),us(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},tf=class{constructor(){this.name=Lt.KHR_MATERIALS_UNLIT}getMaterialType(){return Pt}extendParams(e,t,n){let s=[];e.color=new Oe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Zn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Wt))}return Promise.all(s)}},nf=class{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=vn(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},sf=class{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return vn(this.parser,e,this.name)!==null?ri:null}extendMaterialParams(e,t){let n=vn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new he(r,r)}return Promise.all(s)}},rf=class{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return vn(this.parser,e,this.name)!==null?ri:null}extendMaterialParams(e,t){let n=vn(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},af=class{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return vn(this.parser,e,this.name)!==null?ri:null}extendMaterialParams(e,t){let n=vn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},of=class{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_SHEEN}getMaterialType(e){return vn(this.parser,e,this.name)!==null?ri:null}extendMaterialParams(e,t){let n=vn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Oe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Zn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Wt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},cf=class{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return vn(this.parser,e,this.name)!==null?ri:null}extendMaterialParams(e,t){let n=vn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},lf=class{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_VOLUME}getMaterialType(e){return vn(this.parser,e,this.name)!==null?ri:null}extendMaterialParams(e,t){let n=vn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Oe().setRGB(r[0],r[1],r[2],Zn),Promise.all(s)}},hf=class{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_IOR}getMaterialType(e){return vn(this.parser,e,this.name)!==null?ri:null}extendMaterialParams(e,t){let n=vn(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},uf=class{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return vn(this.parser,e,this.name)!==null?ri:null}extendMaterialParams(e,t){let n=vn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Oe().setRGB(r[0],r[1],r[2],Zn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Wt)),Promise.all(s)}},df=class{constructor(e){this.parser=e,this.name=Lt.EXT_MATERIALS_BUMP}getMaterialType(e){return vn(this.parser,e,this.name)!==null?ri:null}extendMaterialParams(e,t){let n=vn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},ff=class{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return vn(this.parser,e,this.name)!==null?ri:null}extendMaterialParams(e,t){let n=vn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},pf=class{constructor(e){this.parser=e,this.name=Lt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},mf=class{constructor(e){this.parser=e,this.name=Lt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},gf=class{constructor(e){this.parser=e,this.name=Lt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Zh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,d=s.byteStride,u=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,d,u,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*d);return a.decodeGltfBuffer(new Uint8Array(f),h,d,u,s.mode,s.filter),f})})}else return null}},bf=class{constructor(e){this.name=Lt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Li.TRIANGLES&&l.mode!==Li.TRIANGLE_STRIP&&l.mode!==Li.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),d=h.isGroup?h.children:[h],u=l[0].count,f=[];for(let g of d){let y=new bt,m=new A,p=new Dn,b=new A(1,1,1),_=new Sr(g.geometry,g.material,u);for(let E=0;E<u;E++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,E),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,E),c.SCALE&&b.fromBufferAttribute(c.SCALE,E),_.setMatrixAt(E,y.compose(m,p,b));let x=null;for(let E in c)if(E==="_COLOR_0"){let S=c[E];_.instanceColor=new vs(S.array,S.itemSize,S.normalized)}else if(E!=="TRANSLATION"&&E!=="ROTATION"&&E!=="SCALE"){if(x===null){let R=_.geometry;x=new Ye,x.name=R.name;for(let v in R.attributes)x.setAttribute(v,R.attributes[v]);for(let v in R.morphAttributes)x.morphAttributes[v]=R.morphAttributes[v];R.index!==null&&x.setIndex(R.index),x.morphTargetsRelative=R.morphTargetsRelative;for(let v of R.groups)x.addGroup(v.start,v.count,v.materialIndex);R.boundingBox!==null&&(x.boundingBox=R.boundingBox.clone()),R.boundingSphere!==null&&(x.boundingSphere=R.boundingSphere.clone()),x.drawRange.start=R.drawRange.start,x.drawRange.count=R.drawRange.count,x.userData=Object.assign({},R.userData),_.geometry=x}let S=c[E];x.setAttribute(E,new vs(S.array,S.itemSize,S.normalized))}Kt.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),f.push(_)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},bm="glTF",Rc=12,fm={JSON:1313821514,BIN:5130562},xf=class{constructor(e){this.name=Lt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Rc),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==bm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Rc,r=new DataView(e,Rc),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===fm.JSON){let l=new Uint8Array(e,Rc+a,o);this.content=n.decode(l)}else if(c===fm.BIN){let l=Rc+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},_f=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Lt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let d=Ef[h]||h.toLowerCase();o[d]=a[h]}for(let h in e.attributes){let d=Ef[h]||h.toLowerCase();if(a[h]!==void 0){let u=n.accessors[e.attributes[h]],f=io[u.componentType];l[d]=f.name,c[d]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(d,u){s.decodeDracoFile(h,function(f){for(let g in f.attributes){let y=f.attributes[g],m=c[g];m!==void 0&&(y.normalized=m)}d(f)},o,l,Zn,u)})})}},yf=class{constructor(){this.name=Lt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},vf=class{constructor(){this.name=Lt.KHR_MESH_QUANTIZATION}},$h=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-t,d=(n-t)/h,u=d*d,f=u*d,g=e*l,y=g-l,m=-2*f+3*u,p=f-u,b=1-m,_=p-u+d;for(let x=0;x!==o;x++){let E=a[y+x+o],S=a[y+x+c]*h,R=a[g+x+o],v=a[g+x]*h;r[x]=b*E+_*S+m*R+p*v}return r}},w1=new Dn,Mf=class extends $h{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return w1.fromArray(r).normalize().toArray(r),r}},Li={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},io={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},pm={9728:xn,9729:_n,9984:$l,9985:za,9986:Or,9987:zi},mm={33071:wi,33648:ya,10497:Ji},Zd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ef={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ir={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},A1={CUBICSPLINE:void 0,LINEAR:yr,STEP:_r},$d={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function R1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new it({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:rs})),i.DefaultMaterial}function Vr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function us(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function C1(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let d=e[l];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let d=e[l];if(n){let u=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;a.push(u)}if(s){let u=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;o.push(u)}if(r){let u=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;c.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],d=l[1],u=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=d),r&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function P1(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function I1(i){let e,t=i.extensions&&i.extensions[Lt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Qd(t.attributes):e=i.indices+":"+Qd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Qd(i.targets[n]);return e}function Qd(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Sf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function L1(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var D1=new bt,Tf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new T1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new Lr(this.options.manager):this.textureLoader=new nc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Oa(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Vr(r,o,s),us(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Lt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Rs.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Zd[s.type],o=io[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new St(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Zd[s.type],l=io[s.componentType],h=l.BYTES_PER_ELEMENT,d=h*c,u=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,y,m;if(f&&f!==d){let p=Math.floor(u/f),b="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,_=t.cache.get(b);_||(y=new l(o,p*f,s.count*f/h),_=new Mr(y,f/h),t.cache.add(b,_)),m=new Gs(_,c,u%f/h,g)}else o===null?y=new l(s.count*c):y=new l(o,u,s.count*c),m=new St(y,c,g);if(s.sparse!==void 0){let p=Zd.SCALAR,b=io[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,E=new b(a[1],_,s.sparse.count*p),S=new l(a[2],x,s.sparse.count*c);o!==null&&(m=new St(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let R=0,v=E.length;R<v;R++){let w=E[R];if(m.setX(w,S[R*c]),c>=2&&m.setY(w,S[R*c+1]),c>=3&&m.setZ(w,S[R*c+2]),c>=4&&m.setW(w,S[R*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let u=(r.samplers||{})[a.sampler]||{};return h.magFilter=pm[u.magFilter]||_n,h.minFilter=pm[u.minFilter]||zi,h.wrapS=mm[u.wrapS]||Ji,h.wrapT=mm[u.wrapT]||Ji,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==xn&&h.minFilter!==_n,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(d){l=!0;let u=new Blob([d],{type:a.mimeType});return c=o.createObjectURL(u),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(d){return new Promise(function(u,f){let g=u;t.isImageBitmapLoader===!0&&(g=function(y){let m=new An(y);m.needsUpdate=!0,u(m)}),t.load(Rs.resolveURL(d,r.path),g,void 0,f)})}).then(function(d){return l===!0&&o.revokeObjectURL(c),us(d,a),d.userData.mimeType=a.mimeType||L1(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Lt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Lt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[Lt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new gi,qn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Zt,qn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return it}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[Lt.KHR_MATERIALS_UNLIT]){let d=s[Lt.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),l.push(d.extendParams(o,r,t))}else{let d=r.pbrMetallicRoughness||{};if(o.color=new Oe(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){let u=d.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],Zn),o.opacity=u[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",d.baseColorTexture,Wt)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Tn);let h=r.alphaMode||$d.OPAQUE;if(h===$d.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===$d.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Pt&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new he(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;o.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&a!==Pt&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Pt){let d=r.emissiveFactor;o.emissive=new Oe().setRGB(d[0],d[1],d[2],Zn)}return r.emissiveTexture!==void 0&&a!==Pt&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Wt)),Promise.all(l).then(function(){let d=new a(o);return r.name&&(d.name=r.name),us(d,r),t.associations.set(d,{materials:e}),r.extensions&&Vr(s,d,r),d})}createUniqueName(e){let t=en.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[Lt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return gm(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=I1(l),d=s[h];if(d)a.push(d.promise);else{let u;l.extensions&&l.extensions[Lt.KHR_DRACO_MESH_COMPRESSION]?u=r(l):u=gm(new Ye,l,t),l.mode===Li.TRIANGLE_STRIP?u=u.then(f=>Jd(f,xc)):l.mode===Li.TRIANGLE_FAN&&(u=u.then(f=>Jd(f,Wa))),s[h]={primitive:l,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?R1(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],d=[];for(let f=0,g=h.length;f<g;f++){let y=h[f],m=a[f],p,b=l[f];if(m.mode===Li.TRIANGLES||m.mode===Li.TRIANGLE_STRIP||m.mode===Li.TRIANGLE_FAN||m.mode===void 0){let _=r.isSkinnedMesh===!0,x=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");_&&x===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=_&&x?new No(y,b):new $(y,b),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(m.mode===Li.LINES)p=new Un(y,b);else if(m.mode===Li.LINE_STRIP)p=new tn(y,b);else if(m.mode===Li.LINE_LOOP)p=new Oo(y,b);else if(m.mode===Li.POINTS)p=new Xn(y,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&P1(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),us(p,r),m.extensions&&Vr(s,p,m),t.assignFinalMaterial(p),d.push(p)}for(let f=0,g=d.length;f<g;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return r.extensions&&Vr(s,d[0],r),d[0];let u=new ot;r.extensions&&Vr(s,u,r),t.associations.set(u,{meshes:e});for(let f=0,g=d.length;f<g;f++)u.add(d[f]);return u})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new jt(ei.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new is(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),us(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let d=a[l];if(d){o.push(d);let u=new bt;r!==null&&u.fromArray(r.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Uo(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let d=0,u=s.channels.length;d<u;d++){let f=s.channels[d],g=s.samplers[f.sampler],y=f.target,m=y.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,b=s.parameters!==void 0?s.parameters[g.output]:g.output;y.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",b)),l.push(g),h.push(y))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(d){let u=d[0],f=d[1],g=d[2],y=d[3],m=d[4],p=[];for(let _=0,x=u.length;_<x;_++){let E=u[_],S=f[_],R=g[_],v=y[_],w=m[_];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let P=n._createAnimationTracks(E,S,R,v,w);if(P)for(let D=0;D<P.length;D++)p.push(P[D])}let b=new Qo(r,void 0,p);return us(b,s),b})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],d=l[1],u=l[2];u!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(u,D1)});for(let f=0,g=d.length;f<g;f++)h.add(d[f]);if(h.userData.pivot!==void 0&&d.length>0){let f=h.userData.pivot,g=d[0];h.pivot=new A().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],g.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new Ca:l.length>1?h=new ot:l.length===1?h=l[0]:h=new Kt,h!==l[0])for(let d=0,u=l.length;d<u;d++)h.add(l[d]);if(r.name&&(h.userData.name=r.name,h.name=a),us(h,r),r.extensions&&Vr(n,h,r),r.matrix!==void 0){let d=new bt;d.fromArray(r.matrix),h.applyMatrix4(d)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let d=s.associations.get(h);s.associations.set(h,{...d})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new ot;n.name&&(r.name=s.createUniqueName(n.name)),us(r,n),n.extensions&&Vr(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,d=c.length;h<d;h++){let u=c[h];u.parent!==null?r.add(um(u)):r.add(u)}let l=h=>{let d=new Map;for(let[u,f]of s.associations)(u instanceof qn||u instanceof An)&&d.set(u,f);return h.traverse(u=>{let f=s.associations.get(u);f!=null&&d.set(u,f)}),d};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}ir[r.path]===ir.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let h;switch(ir[r.path]){case ir.weights:h=Ts;break;case ir.rotation:h=ws;break;case ir.translation:case ir.scale:h=qs;break;default:n.itemSize===1?h=Ts:h=qs;break}let d=s.interpolation!==void 0?A1[s.interpolation]:yr,u=this._getArrayFromAccessor(n);for(let f=0,g=c.length;f<g;f++){let y=new h(c[f]+"."+ir[r.path],t.array,u,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),a.push(y)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Sf(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ws?Mf:$h;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function F1(i,e,t){let n=e.attributes,s=new pn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new A(c[0],c[1],c[2]),new A(l[0],l[1],l[2])),o.normalized){let h=Sf(io[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new A,c=new A;for(let l=0,h=r.length;l<h;l++){let d=r[l];if(d.POSITION!==void 0){let u=t.json.accessors[d.POSITION],f=u.min,g=u.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),u.normalized){let y=Sf(io[u.componentType]);c.multiplyScalar(y)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new si;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function gm(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=Ef[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return At.workingColorSpace!==Zn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${At.workingColorSpace}" not supported.`),us(i,e),F1(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?C1(i,e.targets,t):i})}var so=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var b=new Uint8Array(p.length),_=0;_<p.length;++_){var x=p.charCodeAt(_);b[_]=x>96?x-97:x>64?x-39:x+4}for(var E=0,_=0;_<p.length;++_)b[E++]=b[_]<60?n[b[_]]:(b[_]-60)*64+b[++_];return b.buffer.slice(0,E)}function c(p,b,_,x,E,S,R){var v=p.exports.sbrk,w=x+3&-4,P=v(w*E),D=v(S.length),H=new Uint8Array(p.exports.memory.buffer);H.set(S,D);var k=b(P,x,E,D,S.length);if(k==0&&R&&R(P,w,E),_.set(H.subarray(P,P+x*E)),v(P-v(0)),k!=0)throw new Error("Malformed buffer data: "+k)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],u=0;function f(p){var b={object:new Worker(p),pending:0,requests:{}};return b.object.onmessage=function(_){var x=_.data;b.pending-=x.count,b.requests[x.id][x.action](x.value),delete b.requests[x.id]},b}function g(p){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),_=new Blob([b],{type:"text/javascript"}),x=URL.createObjectURL(_),E=d.length;E<p;++E)d[E]=f(x);for(var E=p;E<d.length;++E)d[E].object.postMessage({});d.length=p,URL.revokeObjectURL(x)}function y(p,b,_,x,E){for(var S=d[0],R=1;R<d.length;++R)d[R].pending<S.pending&&(S=d[R]);return new Promise(function(v,w){var P=new Uint8Array(_),D=++u;S.pending+=p,S.requests[D]={resolve:v,reject:w},S.object.postMessage({id:D,count:p,size:b,source:P,mode:x,filter:E},[P.buffer])})}function m(p){var b=p.data;self.ready.then(function(_){if(!b.id)return self.close();try{var x=new Uint8Array(b.count*b.size);c(_,_.exports[b.mode],x,b.count,b.size,b.source,_.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:x},[x.buffer])}catch(E){self.postMessage({id:b.id,count:b.count,action:"reject",value:E})}})}return{ready:a,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,b,_,x,E){c(r,r.exports.meshopt_decodeVertexBuffer,p,b,_,x,r.exports[l[E]])},decodeIndexBuffer:function(p,b,_,x){c(r,r.exports.meshopt_decodeIndexBuffer,p,b,_,x)},decodeIndexSequence:function(p,b,_,x){c(r,r.exports.meshopt_decodeIndexSequence,p,b,_,x)},decodeGltfBuffer:function(p,b,_,x,E,S){c(r,r.exports[h[E]],p,b,_,x,r.exports[l[S]])},decodeGltfBufferAsync:function(p,b,_,x,E){return d.length>0?y(p,b,_,h[x],l[E]):a.then(function(){var S=new Uint8Array(p*b);return c(r,r.exports[h[x]],S,p,b,_,r.exports[l[E]]),S})}}})();var N1="/models3d/crate_rig.glb",wf=null;function U1(){return wf||(wf=new Promise((i,e)=>{let t=new sr;t.setMeshoptDecoder(so),t.load(N1,i,void 0,e)})),wf}var tu="Fast Ray the Engineer",Qh=tu,Af=new Set;function _m(i){let e=i.trim().split(/\s+/);if(e.length<3&&i.length<14)return[i.toUpperCase(),""];let t=e.findIndex((n,s)=>s>0&&/^(the|da|tha|aka|a\.k\.a\.)$/i.test(n));return t<1&&(t=Math.ceil(e.length/2)),[e.slice(0,t).join(" ").toUpperCase(),e.slice(t).join(" ")]}function O1(i){let e=document.createElement("canvas");e.width=e.height=1024;let t=e.getContext("2d"),n=oo(31),[s,r]=_m(i);ro(t,s,512,r?440:512,Math.min(210,1500/Math.max(4,s.length)),hi[0],n,-.1),r&&ao(t,r,512-Math.min(380,r.length*26),650,110,"#ffe600",n,-.06);let a=new mn(e);return a.colorSpace=Wt,a.anisotropy=8,a.flipY=!1,a}function B1(i){let e=document.createElement("canvas");e.width=512,e.height=214;let t=e.getContext("2d");t.fillStyle="#f4f2ee",t.fillRect(0,0,512,214);let n=i.length>14?_m(i):[i,""];t.fillStyle="#16161a",t.textAlign="center",t.textBaseline="middle";let s=n[1]?70:Math.min(120,1100/Math.max(6,i.length));t.font=`italic ${s}px "Segoe Print", "Brush Script MT", "Segoe Script", cursive`,n[1]?(t.fillText(n[0].charAt(0)+n[0].slice(1).toLowerCase(),256,70),t.fillText(n[1],256,150)):t.fillText(i,256,112);let r=new mn(e);return r.colorSpace=Wt,r}function H1(i){let e=document.createElement("canvas");e.width=2048,e.height=300;let t=e.getContext("2d"),n=oo(53);ro(t,i.toUpperCase(),1024,150,Math.min(190,3e3/Math.max(6,i.length)),hi[2],n,-.02);let s=new mn(e);return s.colorSpace=Wt,s.anisotropy=8,s}var hi=[["#ff2e88","#ffd400","#00e5ff"],["#7cff00","#ff6a00","#8a2be2"],["#00f0ff","#ff00c8","#fff200"],["#ff4500","#00ff9c","#ffe066"],["#c400ff","#00d4ff","#ff9900"]];function oo(i){let e=i>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}var ym='"Impact", "Arial Black", "Haettenschweiler", sans-serif';function vm(i,e,t,n,s,r,a=120){i.fillStyle=s;for(let o=0;o<a;o++){let c=r()*Math.PI*2,l=Math.pow(r(),1.8)*n;i.globalAlpha=.15+r()*.35,i.fillRect(e+Math.cos(c)*l,t+Math.sin(c)*l,1.4,1.4)}i.globalAlpha=1}function ro(i,e,t,n,s,r,a,o=0){i.save(),i.translate(t,n),i.rotate(o),i.font=`${s}px ${ym}`,i.textBaseline="middle",i.lineJoin="round";let c=e.split(""),l=0,h=[];c.forEach((g,y)=>{let m=i.measureText(g).width;h.push([l,(a()-.5)*s*.18,(a()-.5)*.18,g]),l+=m*.86});let d=l;i.translate(-d/2,0);let u=g=>h.forEach(([y,m,p,b])=>{i.save(),i.translate(y,m),i.rotate(p),g(b),i.restore()});for(let g=Math.round(s*.12);g>0;g-=2)u(y=>{i.fillStyle="#120018",i.fillText(y,g,g)});u(g=>{i.lineWidth=s*.22,i.strokeStyle="#05000a",i.strokeText(g,0,0)}),u(g=>{i.lineWidth=s*.11,i.strokeStyle=r[2],i.strokeText(g,0,0)});let f=i.createLinearGradient(0,-s/2,0,s/2);f.addColorStop(0,r[1]),f.addColorStop(.55,r[0]),f.addColorStop(1,r[0]),u(g=>{i.fillStyle=f,i.fillText(g,0,0)}),i.globalAlpha=.55,u(g=>{i.save(),i.beginPath(),i.rect(-s,-s*.55,s*3,s*.22),i.clip(),i.fillStyle="#fff",i.fillText(g,0,0),i.restore()}),i.globalAlpha=1;for(let g=0;g<c.length*.7;g++){let y=a()*d,m=s*(.2+a()*.6),p=s*(.03+a()*.04);i.fillStyle=r[0],i.fillRect(y,s*.32,p,m),i.beginPath(),i.arc(y+p/2,s*.32+m,p*.9,0,Math.PI*2),i.fill()}for(let g=0;g<3;g++){let y=a()*d,m=-s*.55+a()*s*.2,p=s*.12;i.fillStyle="#fff",i.beginPath();for(let b=0;b<8;b++){let _=b*Math.PI/4,x=b%2?p*.25:p;i.lineTo(y+Math.cos(_)*x,m+Math.sin(_)*x)}i.fill()}i.restore()}function ao(i,e,t,n,s,r,a,o=0){i.save(),i.translate(t,n),i.rotate(o),i.font=`italic ${s}px "Brush Script MT", "Segoe Script", cursive`,i.lineWidth=s*.08,i.strokeStyle=r,i.fillStyle=r,i.fillText(e,0,0),i.beginPath(),i.moveTo(0,s*.25),i.quadraticCurveTo(i.measureText(e).width*.5,s*.55,i.measureText(e).width*1.05,s*.1),i.stroke(),i.restore()}function k1(i,e,t,n,s,r,a){i.save(),i.translate(e,t),i.rotate(a),i.fillStyle="#e8172b",i.fillRect(-n/2,-s/2,n,s),i.fillStyle="#fff",i.fillRect(-n/2+4,-s/2+s*.36,n-8,s*.56),i.fillStyle="#fff",i.font=`bold ${s*.17}px Arial`,i.textAlign="center",i.fillText("HELLO",0,-s/2+s*.17),i.font=`${s*.09}px Arial`,i.fillText("my name is",0,-s/2+s*.29),ao(i,"Fast Ray",-n*.36,s*.18,s*.3,"#111",r,-.05),i.restore()}function eu(i,e,t,n="silver",s=["BILLET","AUDIO"],r=!0){let a=document.createElement("canvas");a.width=i,a.height=e;let o=a.getContext("2d"),c=oo(t);if(n==="silver"){let d=o.createLinearGradient(0,0,i,e);d.addColorStop(0,"#9aa0a6"),d.addColorStop(.5,"#c9ced3"),d.addColorStop(1,"#8b9096"),o.fillStyle=d}else o.fillStyle=n==="black"?"#141416":n;o.fillRect(0,0,i,e);for(let d=0;d<e;d+=2)o.globalAlpha=.05+c()*.05,o.fillStyle=c()>.5?"#fff":"#000",o.fillRect(0,d,i,1);o.globalAlpha=1;for(let d=0;d<40;d++){o.strokeStyle=`rgba(0,0,0,${.1+c()*.2})`,o.lineWidth=.5+c(),o.beginPath();let u=c()*i,f=c()*e;o.moveTo(u,f),o.lineTo(u+(c()-.5)*60,f+(c()-.5)*20),o.stroke()}let l=hi[t%hi.length];for(let d=0;d<5;d++)vm(o,c()*i,c()*e,30+c()*60,hi[(t+d)%hi.length][c()>.5?0:2],c,260);s.forEach((d,u)=>ro(o,d,i*(.32+.36*u)+(c()-.5)*i*.08,e*(.42+.22*u),Math.min(i/(d.length*.62),e*.32),hi[(t+u*2)%hi.length],c,(c()-.5)*.25)),r&&(ao(o,"Fast Ray",i*.06,e*.12,e*.09,l[2],c,-.08),ao(o,"B.A. '84",i*.66,e*.9,e*.08,"#ffffff",c,.05),k1(o,i*.86,e*.18,i*.13,e*.2,c,.12));let h=new mn(a);return h.colorSpace=Wt,h.anisotropy=8,h}function xm(i,e,t){let n=document.createElement("canvas");n.width=n.height=512;let s=n.getContext("2d"),r=oo(t);s.fillStyle="#060606",s.beginPath(),s.arc(256,256,256,0,Math.PI*2),s.fill();for(let c=100;c<254;c+=1.5)s.strokeStyle=`rgba(255,255,255,${.015+r()*.035})`,s.beginPath(),s.arc(256,256,c,0,Math.PI*2),s.stroke();s.strokeStyle="rgba(255,255,255,0.12)",s.lineWidth=2,[140,190,225].forEach(c=>{s.beginPath(),s.arc(256,256,c,0,Math.PI*2),s.stroke()}),s.fillStyle=e,s.beginPath(),s.arc(256,256,92,0,Math.PI*2),s.fill(),s.fillStyle="rgba(0,0,0,0.75)",s.textAlign="center",s.font=`bold 20px ${ym}`,s.fillText("BILLET AUDIO",256,200),s.font="bold 15px Arial";let a=(i||"\u2014 no record \u2014").slice(0,22);s.fillText(a,256,306),s.font="11px Arial",s.fillText("FAST RAY RECORDS \xB7 33\u2153",256,326),s.fillStyle="#ddd",s.beginPath(),s.arc(256,256,7,0,Math.PI*2),s.fill();let o=new mn(n);return o.colorSpace=Wt,o}function z1(i){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d"),n=oo(i);t.fillStyle="#111",t.beginPath(),t.arc(256,256,256,0,Math.PI*2),t.fill(),ro(t,"FAST RAY",256,256,92,hi[(i+1)%hi.length],n,-.12);let s=new mn(e);return s.colorSpace=Wt,s}function G1(){let i=document.createElement("canvas");i.width=1024,i.height=32;let e=i.getContext("2d");e.fillStyle="#b8bcc0",e.fillRect(0,0,1024,32);for(let n=0;n<3;n++)for(let s=0;s<180;s++)e.fillStyle="#2a2d31",e.fillRect(s*1024/180,3+n*10,2.4,6);let t=new mn(i);return t.wrapS=Ji,t}function V1(i){let e=document.createElement("canvas");e.width=2048,e.height=1024;let t=e.getContext("2d"),n=oo(i);t.fillStyle="#2b2522",t.fillRect(0,0,2048,1024);for(let r=0;r<1024;r+=48)for(let a=r/48%2?-60:0;a<2048;a+=120){let o=30+n()*25;t.fillStyle=`rgb(${o+40},${o+12},${o})`,t.fillRect(a+3,r+3,114,42)}for(let r=0;r<10;r++)vm(t,n()*2048,n()*1024,80+n()*120,hi[r%hi.length][r%3],n,900);ro(t,"BILLET AUDIO",1024,560,210,hi[0],n,-.04),ro(t,"FAST RAY",1540,820,130,hi[2],n,.06),ao(t,"the engineer",230,830,66,"#ffe600",n,-.06),ao(t,"est. '84",1700,180,60,"#00e5ff",n,.04);let s=new mn(e);return s.colorSpace=Wt,s}var Rf=class{constructor(e,t,n){if(this.canvas=e,this.overlay=t,this.mode=n,this.handlers={},this.state={decks:[{},{}]},this.renderer=new ci({canvas:e,antialias:!0,alpha:!1,powerPreference:"high-performance"}),!this.renderer.getContext())throw new Error("no WebGL");this.renderer.setPixelRatio(Math.min(1.5,window.devicePixelRatio||1)),this.renderer.setClearColor(657160,1),this.renderer.toneMapping=Qn,this.renderer.toneMappingExposure=.95,this.scene=new Nn,this.scene.fog=new Lo(657160,3,9),this.camera=new jt(38,1,.01,50),this.cam=n==="mini"?{yaw:0,pitch:1.05,dist:.62,target:new A(0,.06,0)}:n==="face"?{yaw:0,pitch:.42,dist:1.38,target:new A(0,.14,-.08)}:{yaw:0,pitch:.72,dist:.8,target:new A(0,.04,.03)},this.home={...this.cam,target:this.cam.target.clone()},this.expl=0,this.explGoal=0,this.parts=[],this.decks=[],this.light(),n==="mini"?this.decks.push(this.turntable(0,new A(0,0,0),11)):(this.decks.push(this.turntable(0,new A(-.36,0,0),11)),this.decks.push(this.turntable(1,new A(.36,0,0),23)),this.mixer=this.battleMixer(new A(0,0,0)),this.table(),n==="face"&&this.wall()),this.composer=new Zs(this.renderer),this.composer.addPass(new $s(this.scene,this.camera)),this.composer.addPass(new Vi(new he(256,256),.55,.4,2.2)),this.ray=new ss,this.bindInput(),this.t0=performance.now(),this.alive=!0,this.raf=requestAnimationFrame(()=>this.frame()),Af.add(this),n!=="mini"&&U1().then(s=>{this.alive&&this.attachModel(s.scene.clone(!0))}).catch(s=>console.info("Crate 3D model not installed - using the code-built rig.",s&&s.message))}attachModel(e){this.decks.forEach(u=>this.scene.remove(u.g)),this.mixer&&this.scene.remove(this.mixer.g),this.parts=[],this.model=e,e.position.set(0,-.02,.19),this.scene.add(e),e.updateMatrixWorld(!0);let t=u=>e.getObjectByName(u),n=new A;if(!this.envTex){let u=new Pi(this.renderer);this.envTex=u.fromScene(new cs,.04).texture,u.dispose()}this.scene.environment=this.envTex,this.scene.traverse(u=>{u.isSpotLight&&(u.intensity*=.5)});let s=this.composer.passes.find(u=>u instanceof Vi);s&&(s.threshold=3.2),e.traverse(u=>{u.isMesh&&u.material&&(Array.isArray(u.material)?u.material:[u.material]).forEach(g=>{if(g.map&&(g.map.anisotropy=8),"metalness"in g){if(g.metalnessMap||g.roughnessMap)g.metalnessMap=null,g.roughnessMap=null,g.metalness=.35,g.roughness=.55;else if(/^record/.test(g.name)){g.metalness=0,g.roughness=.72,g.envMapIntensity=.04;return}else g.metalness=Math.min(g.metalness,.5),g.roughness=Math.max(g.roughness,.45);g.envMapIntensity=.35,g.needsUpdate=!0}})});let r=u=>{let f=0,g=new bt().copy(u.matrixWorld).invert();return u.traverse(y=>{if(!y.isMesh)return;let m=y.geometry.attributes.position,p=new bt().multiplyMatrices(g,y.matrixWorld);for(let b=0;b<m.count;b+=3)n.fromBufferAttribute(m,b).applyMatrix4(p),f=Math.max(f,Math.hypot(n.x,n.z))}),f},a=u=>{let f=new pn().setFromObject(u);return(f.max.x-f.min.x)/2},o=new Pt({visible:!1});this.decks=["a","b"].map((u,f)=>{let g=t("spin_"+u),y=t("arm_"+u),m=t("plinth_"+u),p=t("record_"+u),b=new pn().setFromObject(m),_=new $(new Gt(.07,.03,.05),o);_.position.set(b.min.x+.06,b.max.y-.01,b.max.z-.04),_.userData.action=["play",f],this.scene.add(_);let x=null;return t("slipmat_name_"+u)?.traverse(E=>{E.isMesh&&!x&&(x=E)}),this.addPart(g,"PLATTER \xB7 SLIPMAT \xB7 VINYL",new A(0,.22,0)),this.addPart(y,"TONEARM",new A(.06,.16,-.06)),this.addPart(m,f?"DECK B":"DECK A \xB7 BILLET AUDIO WORKS",new A(0,0,0)),{g:m,platter:new Kt,slip:new Kt,record:g,rec:p,recMat:null,arm:y,start:_,startMat:new it,pcap:t("pitch_"+u),nameMesh:x,L:r(y),R:p?a(p):.12,spinAng:0,armAng:0,name:null,key:null}});let c=[];for(let u=1;u<=12;u++){let f=t("knob_"+String(u).padStart(2,"0"));f&&c.push(f)}let l=t("crossfader");l&&(l.userData.action=["xfade"]),this.mixer={g:t("mixer"),knobs:c,caps:[t("fader_a"),t("fader_b")],xcap:l,leds:[[],[]]},this.addPart(this.mixer.g,"BATTLE MIXER",new A(0,0,0)),[...c,...this.mixer.caps,l,...this.decks.map(u=>u.pcap)].forEach(u=>u&&this.addPart(u,"",new A(0,.12,0)));let h=(u,f,g,y,m,p)=>{let b=new $(new On(u,f),new it({map:p,transparent:!0,roughness:.9,color:13619151,envMapIntensity:.1,polygonOffset:!0,polygonOffsetFactor:-2}));return b.position.set(g,y,m),e.add(b),b};this.sticker=h(.066,.032,-.0125,.0595,.0012,null);let d=new pn().setFromObject(t("plinth_b"));e.worldToLocal(d.min),e.worldToLocal(d.max),this.deckTag=h((d.max.x-d.min.x)*.85,.05,(d.min.x+d.max.x)/2,d.min.y+(d.max.y-d.min.y)*.5,d.max.z+.0015,null),this.addPart(this.sticker,"",new A(0,0,0)),this.addPart(this.deckTag,"",new A(0,0,0)),this.applyName(),(this.state.decks||[]).forEach((u,f)=>{this.decks[f]&&(this.decks[f].name=null,this.setRecord(f,u.name||"",u.keyHex))})}addPart(e,t,n){e&&(e.userData.home=e.position.clone(),e.userData.explode=n,e.userData.label=t,this.parts.push(e))}applyName(){if(!this.model)return;let e=Qh||tu,t=(n,s)=>{n&&(n.map&&n.map.dispose(),n.map=s,n.transparent=!0,n.needsUpdate=!0)};this.decks.forEach(n=>n.nameMesh&&t(n.nameMesh.material,O1(e))),t(this.sticker.material,B1(e)),this.sticker.material.transparent=!1,t(this.deckTag.material,H1(e))}armAngleFor(e,t){let n=e.arm.position,s=e.record.position,r=s.x-n.x,a=s.z-n.z,o=Math.hypot(r,a),c=Math.max(-o,Math.min(o,(e.L*e.L+o*o-t*t)/(2*e.L))),l=Math.atan2(r,a),h=Math.acos(c/o),d=l+h,u=l-h;return Math.abs(d)<Math.abs(u)?d:u}updateModel(e,t){let n=this.state;this.decks.forEach((o,c)=>{let l=(n.decks||[])[c]||{};l.playing&&!l.scratching&&(o.spinAng-=e*(33.333/60)*2*Math.PI*(l.speed||1)),o.record.rotation.y=o.spinAng;let h=Math.max(0,Math.min(1,l.progress||0)),d=l.name?l.playing||l.progress>0?this.armAngleFor(o,o.R*(.95-.58*h)):this.armAngleFor(o,o.R*1.02):0;if(o.armAng+=(d-o.armAng)*(1-Math.pow(.05,e)),o.arm.rotation.y=o.armAng,o.pcap&&o.pcap.userData.home){let u=o.pcap.userData,f=(u.travel_min+u.travel_max)/2,g=(u.travel_max-u.travel_min)/2;o.pcap.userData.home.z=-(f-Math.max(-1,Math.min(1,(l.pitch||0)/16))*g)}});let s=this.mixer,r=s.xcap;if(r&&r.userData.home){let o=r.userData;r.userData.home.x=o.travel_min+(n.xfade??.5)*(o.travel_max-o.travel_min)}(n.vol||[.8,.8]).forEach((o,c)=>{let l=s.caps[c];if(l&&l.userData.home){let h=l.userData;l.userData.home.z=-(h.travel_min+o*(h.travel_max-h.travel_min))}});let a=o=>s.knobs.filter(c=>c.userData.column===o).sort((c,l)=>c.userData.row-l.userData.row);(n.eq||[[0,0,0],[0,0,0]]).forEach((o,c)=>{let l=a(c?4:1);o.forEach((h,d)=>{l[d+1]&&(l[d+1].rotation.y=-(h/26)*2.4)})})}xfadeAt(e){if(this.model&&this.mixer.xcap){let t=this.mixer.xcap.userData,n=this.model.worldToLocal(new A(e,0,0));return Math.max(0,Math.min(1,(n.x-t.travel_min)/(t.travel_max-t.travel_min)))}return Math.max(0,Math.min(1,(e-this.mixer.g.position.x+.065)/.13))}on(e,t){return this.handlers[e]=t,this}emit(e,...t){this.handlers[e]&&this.handlers[e](...t)}light(){this.scene.add(new Dr(16769988,2363440,1.1));let e=new $n(16773600,1.2);e.position.set(-.8,1.6,1.2),this.scene.add(e);let t=new Fr(16769200,30,6,.8,.6,1.4);t.position.set(.6,2.2,1.4),t.target.position.set(0,0,0),this.scene.add(t,t.target);let n=new jn(16723592,2.2,3);n.position.set(-1.2,.5,-.6),this.scene.add(n);let s=new jn(58879,2.2,3);s.position.set(1.2,.5,-.6),this.scene.add(s)}part(e,t,n,s){return e.userData.home=e.position.clone(),e.userData.explode=n,e.userData.label=t,(s||this.scene).add(e),this.parts.push(e),e}turntable(e,t,n){let s=new ot;s.position.copy(t),this.scene.add(s);let r=.46,a=.36,o=.075,c=eu(1024,800,n,e===0?"silver":"black",e===0?["BILLET","AUDIO"]:["FAST","RAY"]),l=eu(1024,180,n+5,e===0?"silver":"black",[e===0?"B.A.":"F.R."],!1),h=new it({map:c,metalness:e===0?.55:.25,roughness:.45}),d=new it({map:l,metalness:.4,roughness:.5}),u=new $(new hs(r,o,a,4,.012),[d,d,h,d,d,d]);u.position.y=o/2,this.part(u,"PLINTH (cast, 80s silver-black)",new A(0,0,0),s),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([_t,yt])=>{let vt=new $(new on(.03,.034,.02,24),new it({color:1710618,roughness:.9}));vt.position.set(_t*(r/2-.05),-.008,yt*(a/2-.05)),u.add(vt),vt.position.y-=o/2});let f=-.05,g=0,y=new ot;y.position.set(f,o,g);let m=G1(),p=new $(new on(.152,.152,.022,96,1,!0),new it({map:m,metalness:.85,roughness:.25}));p.position.y=.011,y.add(p);let b=new $(new Bi(.152,96),new it({color:2829102,metalness:.6,roughness:.4}));b.rotation.x=-Math.PI/2,b.position.y=.022,y.add(b),this.part(y,"PLATTER (direct drive, strobe dots)",new A(0,.12,0),s);let _=new $(new on(.149,.149,.003,96),[new it({color:1118481,roughness:1}),new it({map:z1(n),roughness:.95}),new it({color:1118481})]);_.position.set(f,o+.0245,g),this.part(_,"SLIPMAT (FAST RAY)",new A(0,.24,0),s);let x=new it({map:xm("","#555",n),roughness:.28,metalness:.15}),E=new $(new on(.15,.15,.0025,128),[new it({color:328965,roughness:.3}),x,new it({color:328965})]);E.position.set(f,o+.0275,g),this.part(E,"VINYL",new A(0,.36,0),s);let S=new $(new on(.0035,.0035,.02,12),new it({color:14540253,metalness:1,roughness:.2}));S.position.y=.01,E.add(S);let R=new ot;R.position.set(.16,o+.03,-.12);let v=new it({color:14212578,metalness:1,roughness:.18}),w=new $(new on(.03,.034,.03,32),new it({color:2236964,metalness:.7,roughness:.35}));w.position.y=-.015,R.add(w);let P=new ot;R.add(P);let D=new es([new A(0,.012,.03),new A(0,.012,-.03),new A(-.03,.012,.09),new A(-.08,.012,.17),new A(-.13,.012,.215)]),H=new $(new Pr(D,40,.0045,10),v);P.add(H);let k=new $(new on(.016,.016,.03,24),v);k.rotation.x=Math.PI/2,k.position.set(0,.012,-.055),P.add(k);let U=new $(new Gt(.02,.006,.04),new it({color:1118481,metalness:.5,roughness:.4}));U.position.set(-.135,.01,.225),U.rotation.y=.35,P.add(U);let G=new $(new Gt(.014,.012,.018),new it({color:16723592,emissive:3342353,roughness:.5}));G.position.set(-.137,0,.232),G.rotation.y=.35,P.add(G);let Q=new $(new on(.004,.004,.035,8),v);Q.position.set(.02,-.005,.12),R.add(Q),this.part(R,"TONEARM (S-shape, counterweight)",new A(.12,.18,-.08),s);let Y=new it({color:2894895,metalness:.4,roughness:.45,emissive:0}),me=new $(new hs(.055,.012,.04,2,.004),Y);me.position.set(-.185,o+.006,.14),s.add(me),me.userData.action=["play",e];let J=new $(new hs(.026,.008,.016,2,.003),Y.clone());J.position.set(-.13,o+.004,.15),s.add(J);let se=J.clone();se.position.x=-.098,s.add(se);let re=new $(new Gt(.008,.002,.13),new it({color:328965}));re.position.set(.19,o+.001,.07),s.add(re);let je=new $(new hs(.024,.014,.016,2,.003),new it({color:1776411,metalness:.3,roughness:.5}));je.position.set(.19,o+.008,.07),s.add(je);let Ae=new $(new on(.012,.012,.02,16),new it({color:3346688,emissive:16726784,emissiveIntensity:.4}));return Ae.position.set(-.2,o+.01,-.15),s.add(Ae),{g:s,platter:y,slip:_,record:E,recMat:x,arm:P,start:me,startMat:Y,pcap:je,lamp:Ae,H:o,px:f,pz:g,spinAng:0,armAng:-.2,name:null,key:null}}battleMixer(e){let t=new ot;t.position.copy(e),this.scene.add(t);let n=.22,s=.34,r=.085,a=new it({map:eu(512,800,37,"black",["B.A."],!1),metalness:.35,roughness:.5}),o=new it({color:1579035,metalness:.4,roughness:.5}),c=new $(new hs(n,r,s,4,.01),[o,o,a,o,o,o]);c.position.y=r/2,this.part(c,"BATTLE MIXER (2 channels)",new A(0,0,0),t);let l=new ot;l.position.y=r,this.part(l,"FADERS, EQ & LEDs",new A(0,.2,0),t);let h=new it({color:1118481,metalness:.2,roughness:.5}),d=[];[-.05,.05].forEach((p,b)=>[-.13,-.095,-.06].forEach((_,x)=>{let E=new ot;E.position.set(p,0,_);let S=new $(new on(.011,.013,.016,24),h);S.position.y=.008,E.add(S);let R=new $(new Gt(.002,.002,.009),new it({color:16777215,emissive:6710886}));R.position.set(0,.017,-.006),E.add(R),l.add(E),d.push(E)}));let u=[],f=[];[-.05,.05].forEach(p=>{let b=new $(new Gt(.006,.002,.11),new it({color:328965}));b.position.set(p,.001,.03),l.add(b);let _=new $(new hs(.022,.016,.014,2,.003),new it({color:15921906,roughness:.35}));_.position.set(p,.008,.03),l.add(_),f.push(_)});let g=new $(new Gt(.15,.002,.006),new it({color:328965}));g.position.set(0,.001,.135),l.add(g);let y=new $(new hs(.018,.018,.026,2,.004),new it({color:16723592,roughness:.4,emissive:2228240}));y.position.set(0,.009,.135),l.add(y),y.userData.action=["xfade"];let m=[[],[]];return[-.012,.012].forEach((p,b)=>{for(let _=0;_<10;_++){let x=_>7?16718362:_>5?16765952:2752362,E=new $(new Gt(.01,.003,.006),new it({color:1118481,emissive:x,emissiveIntensity:.05}));E.position.set(p,.002,.08-_*.009),l.add(E),m[b].push(E)}}),{g:t,knobs:d,caps:f,xcap:y,leds:m}}table(){let e=new $(new Gt(1.5,.04,.6),new it({color:1709074,roughness:.85}));e.position.y=-.04,this.scene.add(e);let t=new $(new On(12,12),new it({color:854538,roughness:1}));t.rotation.x=-Math.PI/2,t.position.y=-.75,this.scene.add(t)}wall(){let e=new $(new On(3.4,1.7),new it({map:V1(7),roughness:.95}));e.position.set(0,.55,-.75),this.scene.add(e)}setRecord(e,t,n){let s=this.decks[e];if(!s||s.name===t&&s.key===n)return;if(s.name=t,s.key=n,!s.recMat){s.rec&&(s.rec.visible=!!t);return}let r=s.recMat.map;s.recMat.map=xm(t,n||"#555",11+e*7),s.recMat.needsUpdate=!0,r&&r.dispose(),s.record.visible=!!t}setState(e){this.state=Object.assign(this.state,e),(e.decks||[]).forEach((t,n)=>{this.decks[n]&&this.setRecord(n,t.name||"",t.keyHex)})}explode(e){return this.explGoal=e===void 0?this.explGoal?0:1:e?1:0,!!this.explGoal}resetView(){Object.assign(this.cam,{yaw:this.home.yaw,pitch:this.home.pitch,dist:this.home.dist}),this.cam.target.copy(this.home.target)}bindInput(){let e=this.canvas,t=null,n=o=>{let c=e.getBoundingClientRect();return new he((o.clientX-c.left)/c.width*2-1,-(o.clientY-c.top)/c.height*2+1)},s=o=>(this.ray.setFromCamera(n(o),this.camera),this.ray.intersectObjects(this.scene.children,!0)[0]),r=(o,c)=>{this.ray.setFromCamera(n(o),this.camera);let l=c.record.getWorldPosition(new A),h=new A;return this.ray.ray.intersectPlane(new Wn(new A(0,1,0),-l.y),h)?Math.atan2(h.z-l.z,h.x-l.x):null};e.addEventListener("pointerdown",o=>{e.setPointerCapture(o.pointerId);let c=s(o),l=-1;c&&this.decks.forEach((d,u)=>{let f=c.object;for(;f;)(f===d.record||f===d.slip||f===d.platter)&&(l=u),f=f.parent});let h=null;if(c){let d=c.object;for(;d&&!h;)h=d.userData.action,d=d.parent}if(h&&h[0]==="play"){this.emit("play",h[1]),t=null;return}if(h&&h[0]==="xfade"){t={kind:"xfade"};return}if(l>=0&&!this.explGoal){let d=r(o,this.decks[l]);t={kind:"scratch",deck:l,a:d},this.emit("scratch",l,!0,0);return}t={kind:"orbit",x:o.clientX,y:o.clientY}}),e.addEventListener("pointermove",o=>{if(t){if(t.kind==="orbit")this.cam.yaw-=(o.clientX-t.x)*.006,this.cam.pitch=Math.max(.12,Math.min(1.45,this.cam.pitch+(o.clientY-t.y)*.005)),t.x=o.clientX,t.y=o.clientY;else if(t.kind==="scratch"){let c=r(o,this.decks[t.deck]);if(c==null||t.a==null){t.a=c;return}let l=c-t.a;l>Math.PI&&(l-=2*Math.PI),l<-Math.PI&&(l+=2*Math.PI),t.a=c,this.decks[t.deck].spinAng-=l,this.emit("scratch",t.deck,!0,-l/(2*Math.PI)*1.8)}else if(t.kind==="xfade"&&this.mixer){this.ray.setFromCamera(n(o),this.camera);let c=new A,l=this.mixer.xcap.getWorldPosition(new A).y;this.ray.ray.intersectPlane(new Wn(new A(0,1,0),-l),c)&&this.emit("xfade",this.xfadeAt(c.x))}}});let a=()=>{t&&t.kind==="scratch"&&this.emit("scratch",t.deck,!1,0),t=null};e.addEventListener("pointerup",a),e.addEventListener("pointercancel",a),e.addEventListener("wheel",o=>{o.preventDefault(),this.cam.dist=Math.max(.35,Math.min(4,this.cam.dist*(o.deltaY>0?1.08:1/1.08)))},{passive:!1}),e.addEventListener("dblclick",o=>{s(o)||this.resetView()})}frame(){if(!this.alive||(this.raf=requestAnimationFrame(()=>this.frame()),!this.canvas.offsetParent||this.paused))return;let e=performance.now(),t=Math.min(.05,(e-(this.last||e))/1e3);this.last=e;let n=(e-this.t0)/1e3,s=this.canvas.clientWidth,r=this.canvas.clientHeight;if(!s||!r)return;let a=this.renderer.getPixelRatio();(this.canvas.width!==Math.round(s*a)||this.canvas.height!==Math.round(r*a))&&(this.renderer.setSize(s,r,!1),this.composer.setSize(s,r),this.camera.aspect=s/r,this.camera.updateProjectionMatrix()),this.mode==="face"&&!this.dragging&&(this.cam.yaw=Math.sin(n*.12)*.35);let o=this.mode==="mini"?1:Math.max(1,2.3/this.camera.aspect),c=Math.cos(this.cam.pitch),l=this.cam.dist*o*(1+.35*this.expl);this.camera.position.set(Math.sin(this.cam.yaw)*c,Math.sin(this.cam.pitch),Math.cos(this.cam.yaw)*c).multiplyScalar(l).add(this.cam.target).add(new A(0,.12*this.expl,0)),this.camera.lookAt(this.cam.target),this.expl+=(this.explGoal-this.expl)*(1-Math.pow(.004,t));let h=this.expl*this.expl*(3-2*this.expl);if(this.parts.forEach(u=>u.position.copy(u.userData.home).addScaledVector(u.userData.explode,h)),this.model){this.updateModel(t,n),this.parts.forEach(u=>u.position.copy(u.userData.home).addScaledVector(u.userData.explode,h)),this.composer.render(),this.drawLabels(s,r);return}let d=this.state;if(this.decks.forEach((u,f)=>{let g=(d.decks||[])[f]||{};g.playing&&!g.scratching&&(u.spinAng-=t*(33.333/60)*2*Math.PI*(g.speed||1)),u.record.rotation.y=u.spinAng,u.slip.rotation.y=u.spinAng,u.platter.rotation.y=u.spinAng*(g.scratching?.2:1);let y=g.name?g.playing||g.progress>0?.2+.28*Math.max(0,Math.min(1,g.progress||0)):.06:-.22;u.armAng+=(y-u.armAng)*(1-Math.pow(.05,t)),u.arm.rotation.y=u.armAng,u.startMat.emissive.setHex(g.playing?2293606:0),u.startMat.emissiveIntensity=g.playing?1.8:0,u.lamp.material.emissiveIntensity=g.playing?5+.8*Math.sin(n*30):.25,u.pcap.position.z=.07-(g.pitch||0)/16*.055}),this.mixer){let u=this.mixer;u.xcap.position.x=((d.xfade??.5)-.5)*.13,(d.vol||[.8,.8]).forEach((f,g)=>{u.caps[g].position.z=.03+.05-f*.1}),(d.eq||[[0,0,0],[0,0,0]]).forEach((f,g)=>f.forEach((y,m)=>{u.knobs[g*3+m].rotation.y=-(y/26)*2.4})),[0,1].forEach(f=>{let g=Math.min(1,((d.decks||[])[f]||{}).level*1.6||0);u.leds[f].forEach((y,m)=>{y.material.emissiveIntensity=m/10<g?6:.05})})}this.composer.render(),this.drawLabels(s,r)}drawLabels(e,t){let n=this.overlay;if(!n)return;let s=Math.min(2,window.devicePixelRatio||1);n.width!==Math.round(e*s)&&(n.width=Math.round(e*s),n.height=Math.round(t*s));let r=n.getContext("2d");if(r.setTransform(s,0,0,s,0,0),r.clearRect(0,0,e,t),this.expl<.3)return;r.globalAlpha=Math.min(1,(this.expl-.3)/.4),r.font="600 10px system-ui, sans-serif";let a=[];this.parts.forEach(o=>{if(!o.userData.label)return;let c=o.getWorldPosition(new A).project(this.camera);if(c.z>1)return;let l=(c.x*.5+.5)*e+14,h=(-c.y*.5+.5)*t-8,d=r.measureText(o.userData.label).width+10;l=Math.max(4,Math.min(e-d-4,l)),h=Math.max(4,Math.min(t-20,h));for(let u=0;u<6&&a.some(f=>l<f.x+f.w&&f.x<l+d&&h<f.y+16&&f.y<h+16);u++)h+=17;a.push({x:l,y:h,w:d}),r.fillStyle="rgba(8,5,10,0.8)",r.fillRect(l,h,d,16),r.strokeStyle="#ff2e88",r.strokeRect(l+.5,h+.5,d-1,15),r.fillStyle="#fff",r.fillText(o.userData.label,l+5,h+11.5)}),r.globalAlpha=1}dispose(){this.alive=!1,Af.delete(this),cancelAnimationFrame(this.raf),this.renderer.dispose()}};window.crateRig={create(i,e,t){try{return new Rf(i,e,t||"dj")}catch(n){return console.warn("rig unavailable",n),null}},graffitiTexture:eu,setName(i){return Qh=String(i||"").trim().slice(0,32)||tu,Af.forEach(e=>e.applyName()),Qh},getName(){return Qh},defaultName:tu};var Cf={stage:{k:[[-.08388,.13147,.13845,.21609,.66903,.71113,.01107],[-.04964,.13979,.11572,.27994,.67253,.68508,.01053],[-.01612,.14851,.09103,.24625,.84906,.46739,.00998],[-.06086,.11019,.15665,.31267,.68073,.66246,.00971],[-.02756,.11782,.13413,.22351,.69267,.68575,.00955],[.00587,.12423,.10951,.22427,.70753,.67015,.01097],[.11731,.11438,.07955,.40477,.80002,.44287,.01057],[.15133,.12186,.05472,.44726,.72123,.52895,.01045],[.18301,.12968,.0327,.39283,.80162,.45066,.01072]],t:[[-.03314,.07667,.18008,.16779,-.66822,.7248,.00801],[-.01177,.08164,.16559,-.08399,-.39337,.91553,.00813],[.00954,.08731,.14641,-.76863,-.08626,.63385,.00829],[.03361,.09262,.12984,-.24765,-.50464,.82705,.00844],[.05649,.09857,.11475,.08985,-.40104,.91165,.00859],[.07818,.10662,.09824,-.27943,.01146,.9601,.00874]]},land:{k:[[-.0793,.13705,.1462,.84794,-.52828,-.04383,.00947],[-.03699,.1402,.13434,.76164,-.34073,.55119,.00861],[-.06459,.09352,.17505,.26261,.41426,.87145,.00874],[-.02381,.09645,.15759,.20459,.46508,.86131,.0083],[.11153,.16005,.05632,.30997,.51775,.79741,.01068],[.15634,.16269,.04,.40628,.51655,.75373,.00989],[.13005,.08625,.09562,.11651,.24989,.96124,.01219],[.17305,.0907,.07601,.37819,.51402,.76991,.01017],[.23281,.12185,-.05362,.39057,.13019,.91132,.00994]],t:[[.00152,.04291,.16053,.5857,.27659,.76187,.00675],[.02529,.04455,.15751,.19612,-.78446,.58835,.00677],[.04858,.04686,.14711,-.28579,-.14341,.9475,.00688],[.07129,.04671,.13645,.22642,-.76159,.60722,.007],[.09514,.04798,.12732,.47848,-.49391,.72603,.00711],[.11656,.0482,.11643,-.20357,-.7785,.59372,.00724]]},loft:{k:[[-.06304,.12577,.17888,.29714,.53679,.78966,.00872],[-.02961,.13199,.1565,.33083,.60829,.72148,.0097],[.00352,.13937,.1324,.20472,.55507,.80622,.01344],[-.04563,.09781,.19493,.35273,.75197,.55689,.0096],[-.01319,.10524,.16914,.39967,.64429,.65204,.01358],[.02134,.11245,.1472,.39566,.67892,.61848,.00905],[.14772,.16703,.03452,-.24788,-.22647,.94195,.01264],[.16444,.14068,.04989,-.20331,.21833,.95446,.01375],[.18154,.11272,.06808,-.57025,-.10227,.81508,.01353]],t:[[-.03284,.0633,.19809,-.06555,.22881,.97126,.00744],[-.01463,.07079,.18166,-.20314,.81254,.54636,.00759],[.00285,.07404,.16847,-.1202,.90381,.41071,.00772],[.0214,.07665,.16278,.21131,-.62797,.749,.00778],[.04031,.07671,.14908,.32258,.88372,.33908,.00792],[.05745,.0803,.13688,-.13661,-.48086,.86609,.00805]]},orbit:{k:[[-.08802,.12666,.17306,.15878,-.24751,.95579,.01014],[-.07027,.10542,.18918,.30924,.55316,.77356,.01141],[-.05559,.08169,.2062,.22019,.24002,.94547,.0081],[-.05732,.13181,.15201,-.16803,-.81462,.55513,.01138],[-.04041,.1098,.1696,-.25149,-.25977,.93235,.01138],[-.02416,.08804,.178,.20984,.74317,.63534,.0078],[.11336,.08562,.11176,-.60369,-.04916,.7957,.00934],[.14709,.09127,.0876,-.52443,-.45061,.72244,.01258],[.17957,.09733,.06461,-.76875,-.22683,.59797,.01268]],t:[[-.01006,.1106,.12265,.87895,-.14259,.4551,.01012],[.00405,.11406,.11405,-.15895,-.72411,.67112,.01024],[.01915,.11793,.10671,-.05176,-.54737,.83529,.01034],[.03248,.121,.08806,.03388,.98055,.19332,.0106],[.04717,.12407,.07677,.35572,.71992,.59597,.01077],[.06187,.12722,.06602,.33939,.705,.62273,.01093]]},bridge:{k:[[-.05217,.12152,.18239,-.76083,-.32309,.56281,.00864],[-.02362,.13072,.16964,-.71543,-.6193,.32346,.00951],[.00321,.14065,.14765,-.82994,-.39217,.39673,.00904],[-.03526,.09728,.19227,-.89727,-.2405,.37021,.00781],[-.00609,.10663,.17941,-.7488,-.4849,.45186,.00938],[.02175,.11575,.15534,-.69858,-.32432,.63781,.00932],[.12841,.09412,.12294,-.75898,-.34389,.5529,.01262],[.16589,.10833,.10535,-.12663,.23876,.96279,.013],[.19797,.11759,.07961,-.81704,-.31625,.48212,.01139]],t:[[-.01637,.07247,.19717,.5801,.6303,.51595,.00741],[-.00365,.07581,.19198,.21072,.32242,.92284,.00746],[.00878,.07898,.17985,.42939,.36533,.82593,.00758],[.02104,.08202,.17202,.36534,.47775,.79893,.00767],[.03318,.08565,.1701,-.67092,-.50003,.54758,.00769],[.04462,.08921,.16402,-.07205,-.70865,.70187,.00776]]},void:{k:[[-.11471,.1338,.10704,.27481,.67362,.68609,.01066],[-.07933,.13745,.11399,.9176,-.05957,.39301,.01117],[-.05122,.14334,.09611,.04228,.69807,.71478,.01171],[-.09488,.10789,.12628,.23947,.72108,.65015,.01036],[-.06441,.11178,.11037,.21736,.721,.65796,.01049],[-.03298,.11697,.11518,.76901,.11681,.62847,.01175],[.1288,.07319,.08824,.83877,.29248,.45927,.01142],[.16322,.07915,.06742,.47372,.28966,.83168,.01175],[.19817,.08406,.04802,.51921,.30949,.79664,.01171]],t:[[-.01032,.11645,.08361,.27732,.69742,.66083,.00932],[.00805,.12282,.0696,.26081,.70332,.6613,.00946],[.02574,.12574,.05933,.26145,.70439,.65991,.00956],[.0442,.12872,.04878,.26266,.70388,.65997,.00968],[.06233,.13064,.03955,.31358,.76736,.55931,.00978],[.08231,.13299,.03029,.51957,.74135,.42478,.00989]]},anchor:{k:[[-.03911,.07099,.20956,0,0,1,.00586],[-.05895,.06169,.21024,.10833,.02763,.99373,.00543],[-.03913,.05569,.20687,-.10257,-.92054,.37694,.00588],[-.03934,.0417,.21145,.01192,.03675,.99925,.00581],[.03602,.07123,.20876,-.55935,.00233,.82893,.00528],[.05842,.06224,.2106,-.16617,.18281,.969,.0055],[.03457,.05583,.20577,-.14733,.03241,.98856,.00615],[.04685,.05289,.2057,-.26567,-.04279,.96311,.00532],[.03628,.04211,.2111,-.24216,.17159,.95494,.00523]],t:[[-.05013,.02317,.20452,.32721,.19231,.92518,.00442],[-.03719,.02314,.20474,.01806,.30097,.95346,.00442],[-.02611,.02313,.20544,.23401,.21624,.94788,.00441],[.02314,.02304,.20556,.4082,.1478,.90085,.00443],[.03497,.02302,.20525,-.18181,-.00256,.98333,.00445],[.04787,.023,.20512,.31673,.07678,.9454,.00447]]},aether:{k:[[-.07476,.14031,.16071,.33507,.53704,.77415,.01233],[-.03781,.15067,.14112,.26975,.51119,.81604,.00971],[92e-5,.15719,.11841,.27975,.46625,.83925,.00959],[-.05796,.10908,.17896,.27644,.47641,.83464,.01376],[-.02018,.11703,.15665,.28267,.64265,.71211,.01128],[.01535,.124,.13695,.24393,.52853,.81312,.01118],[.09778,.08008,.14039,.17781,.63362,.75293,.01521],[.1365,.08469,.11727,.14384,.16128,.97637,.01234],[.17478,.09055,.09859,-.6221,-.26088,.7382,.0123]],t:[[-.0489,.07497,.18174,-.46791,-.63375,.61598,.00755],[-.03336,.077,.17028,-.44886,-.22867,.86385,.00765],[-.01697,.08094,.16005,-.71133,.52745,.46454,.00773],[-54e-5,.08386,.14875,.12739,.78019,.61244,.00784],[.0173,.08653,.1455,-.93434,.0916,.34442,.00787],[.03444,.08894,.13569,-.95486,-.07698,.28692,.00796]]},mosaic:{k:[[.06147,.1414,.05447,.54648,.58484,.59943,.02142],[-.08086,.08671,.15462,.29492,.51504,.80484,.01562],[-.03948,.08871,.13572,.31785,.50295,.80375,.01521],[.00252,.08943,.11712,.32874,.51876,.78919,.01445],[.0436,.08929,.09564,.53204,.613,.58409,.0167],[.14024,.1439,.01107,.41852,.57976,.69908,.02186],[.08755,.09147,.07378,.46152,.67458,.57614,.01834],[.13085,.09246,.05576,.32786,.49848,.80251,.01373],[.17194,.0911,.03757,.35633,.4115,.83887,.01614]],t:[[-.07032,.05352,.17421,-.76618,-.33853,.54622,.01221],[-.02838,.05305,.15049,-.04492,-.84154,.53832,.01253],[.01267,.05332,.12623,-.08854,-.79686,.59764,.01291],[.09549,.05523,.09035,-.11207,-.86657,.48632,.01355],[.13815,.05807,.07236,-.60422,-.48097,.63528,.01391],[.18301,.05736,.02703,.31629,.52548,.78983,.01476]]},innerspace:{k:[[-.05579,.14017,.1458,.89842,-.35607,.25703,.01179],[-.02057,.14803,.12577,-.68112,-.11115,.72369,.01145],[.01471,.15479,.09917,.34918,-.57024,.74357,.01053],[-.03182,.11008,.16651,.96634,-.25176,-.05292,.01041],[82e-5,.11554,.14641,.33333,-.66667,.66667,.00882],[.03821,.12472,.12248,.21675,-.71376,.666,.01112],[.11046,.09624,.12019,.10139,-.44938,.88757,.01123],[.14345,.10428,.09721,-.01905,-.14652,.98902,.01446],[.17613,.11006,.07521,-.29728,-.44115,.84677,.01254]],t:[[-.01644,.07111,.1838,.32969,.71691,.61428,.00832],[.00157,.0745,.17122,.30448,.71902,.62474,.00848],[.01793,.0766,.16129,.31524,.7093,.63049,.00861],[.03484,.08087,.14874,.31005,.6976,.64593,.00878],[.05141,.08471,.13743,.36808,.68225,.63171,.00894],[.06892,.0887,.12552,.3684,.67735,.63677,.00912]]},scope:{k:[[-.06436,.0502,.19287,-.25396,.01089,.96715,.01419],[-.03217,.05602,.15037,-.53094,-.24254,.81196,.01089],[-.00683,.05916,.13841,-.47711,-.23957,.84556,.01078],[.02018,.0599,.12516,-.58132,-.22066,.78318,.01101],[.04633,.06261,.11236,-.71163,-.20752,.67121,.00996],[.16716,.06715,.08303,-.70318,-.19262,.68442,.01411],[.07401,.06614,.10062,-.70353,-.18205,.68695,.00886],[.10249,.0685,.08973,-.6382,-.18339,.74771,.00904],[.12889,.06821,.07668,-.72001,-.18,.67022,.00927]],t:[[-.00747,.04009,.15699,.13368,.90366,.40685,.00869],[.01655,.04197,.14517,.12706,.90162,.41344,.00886],[.04455,.04367,.13356,.14961,.88312,.44465,.00904],[.07136,.04513,.12187,.16781,.88487,.43456,.00924],[.09975,.04617,.11214,.19705,.86626,.45909,.00942],[.12696,.04661,.10261,.08125,.88784,.45292,.00961]]},pitwall:{k:[[.13997,.08842,.106,.44276,-.11584,.88913,.01407],[.02576,.05539,.18636,.44603,-.04999,.89362,.01288]],t:[[.14133,.05014,.11608,.43089,-.1266,.89348,.01581],[.19608,.06253,.10306,.44276,-.11584,.88913,.00901]],d:[[-.04591,.05222,.2063,.43105,-.05873,.90041,.03132]]}};var nu={az:0,el:0},qt=null;function q1(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d"),t=e.createRadialGradient(64,64,4,64,64,62);return t.addColorStop(0,"rgba(0,0,0,0.55)"),t.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),new mn(i)}function X1(i,e,t={}){Em();let n;try{n=new ci({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return Promise.resolve({ok:!1,err:"This computer's graphics can't show 3D here (no WebGL)"})}if(!n.getContext())return Promise.resolve({ok:!1,err:"This computer's graphics can't show 3D here (no WebGL)"});n.setClearColor(0,0),n.toneMapping=Qn,n.toneMappingExposure=1.05,n.setPixelRatio(Math.min(window.devicePixelRatio||1,t.lowQuality?1:2));let s=n.domElement;s.className="unit3d-canvas",s.style.cssText="position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab;",i.appendChild(s);let r=new Nn,a=new Pi(n);r.environment=a.fromScene(new cs,.04).texture;let o=new $n(16777215,1.4);o.position.set(-1.2,2,1.6),r.add(o);let c=new $n(new Oe(t.accent||"#88aaff"),.6);c.position.set(1.5,.8,-1.8),r.add(c);let l=new jt(30,1,.001,100),h={az:nu.az,el:nu.el,zoom:1,spin:t.spin!==!1,dirty:!0,raf:0,size:1,center:new A,drag:null,pinch:null,lastUser:0,model:null,disposed:!1,camMoved:0,occl:null};qt={renderer:n,scene:r,cam:l,st:h,host:i,cv:s,pmrem:a};let d=()=>{let p=h.az*Math.PI/180,b=h.el*Math.PI/180,_=h.size*1.45/h.zoom,x=h.center;l.position.set(x.x+_*Math.sin(p)*Math.cos(b),x.y+_*Math.sin(b),x.z+_*Math.cos(p)*Math.cos(b)),l.lookAt(x)},u=()=>{let p=Math.max(1,i.clientWidth),b=Math.max(1,i.clientHeight);n.setSize(p,b,!1),l.aspect=p/b,l.updateProjectionMatrix(),h.dirty=!0},f=new ResizeObserver(u);f.observe(i),qt.ro=f,u();let g=performance.now(),y=p=>{if(h.disposed)return;h.raf=requestAnimationFrame(y);let b=Math.min(.1,(p-g)/1e3);g=p,h.spin&&!h.drag&&p-h.lastUser>6e3&&h.model&&(h.az+=b*9,h.dirty=!0),h.occl&&p-h.camMoved>150&&(h.occl(),h.occl=null),!(!h.dirty||document.hidden)&&(h.dirty=!1,d(),n.render(r,l),qt&&qt.placeCtl&&(qt.placeCtl(),h.camMoved=p,h.occl=qt.occlude))};h.raf=requestAnimationFrame(y),s.addEventListener("pointerdown",p=>{if(s.setPointerCapture(p.pointerId),h.lastUser=performance.now(),h.drag&&p.pointerType==="touch"){h.pinch={d:Math.hypot(p.clientX-h.drag.x,p.clientY-h.drag.y),z:h.zoom};return}h.drag={x:p.clientX,y:p.clientY,az:h.az,el:h.el,id:p.pointerId},s.style.cursor="grabbing"}),s.addEventListener("pointermove",p=>{if(!h.drag)return;if(h.lastUser=performance.now(),h.pinch&&p.pointerId!==h.drag.id){let _=Math.hypot(p.clientX-h.drag.x,p.clientY-h.drag.y);h.zoom=ei.clamp(h.pinch.z*_/Math.max(1,h.pinch.d),.6,4),h.dirty=!0;return}if(p.pointerId!==h.drag.id)return;let b=p.shiftKey?.12:.4;h.az=h.drag.az-(p.clientX-h.drag.x)*b,h.el=ei.clamp(h.drag.el+(p.clientY-h.drag.y)*b,-12,80),h.dirty=!0});let m=p=>{h.drag&&p.pointerId===h.drag.id?(h.drag=null,h.pinch=null,s.style.cursor="grab"):h.pinch=null};return s.addEventListener("pointerup",m),s.addEventListener("pointercancel",m),s.addEventListener("wheel",p=>{p.preventDefault(),h.lastUser=performance.now(),h.zoom=ei.clamp(h.zoom*(p.deltaY<0?1.1:1/1.1),.6,4),h.dirty=!0},{passive:!1}),s.addEventListener("dblclick",()=>Mm()),new Promise(p=>{new sr().setMeshoptDecoder(so).load(e,_=>{if(h.disposed)return p({ok:!1,err:"closed"});let x=_.scene;r.add(x),h.model=x;let E=new pn().setFromObject(x);E.getCenter(h.center),h.size=E.getSize(new A).length();let S=new $(new On(1,1),new Pt({map:q1(),transparent:!0,depthWrite:!1})),R=E.getSize(new A);S.scale.set(R.x*1.5,R.z*1.7,1),S.rotation.x=-Math.PI/2,S.position.set(h.center.x,E.min.y+5e-4,h.center.z),r.add(S);let v=0;x.traverse(P=>{P.isMesh&&(v+=(P.geometry.index?P.geometry.index.count:P.geometry.attributes.position.count)/3)});let w=j1(qt,t,x);h.dirty=!0,p({ok:!0,triangles:Math.round(v),controls:w})},void 0,_=>p({ok:!1,err:String(_&&_.message||_)}))})}function j1(i,e,t){let n=Cf[e.unit],s=e.controls;if(!n||!s)return 0;let r=document.createElement("div");r.className="u3d-ctl",r.style.cssText="position:absolute;inset:0;pointer-events:none;overflow:hidden;",i.host.appendChild(r),i.layer=r;let a=[],o=[];t.traverse(m=>{m.isMesh&&o.push(m)});let c=(m,p,b)=>{if(!m)return;let _=document.createElement("div");_.className="u3d-"+p,_.dataset.i=b,_.style.cssText="position:absolute;pointer-events:auto;",r.appendChild(_),a.push({el:_,kind:p,i:b,p:new A(m[0],m[1],m[2]),n:new A(m[3],m[4],m[5]),r:m[6],hidden:!1,blocked:!1})};(n.k||[]).forEach((m,p)=>{s.knobs[p]&&c(m,"k",p)}),(n.t||[]).forEach((m,p)=>{s.toggles[p]&&c(m,"t",p)}),(n.d||[]).forEach((m,p)=>{s.meters&&s.meters[p]&&c(m,"d",p)});let l=m=>`<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="27" fill="none" stroke="rgba(0,0,0,.55)" stroke-width="7" stroke-dasharray="127 170" transform="rotate(135 32 32)"/><circle cx="32" cy="32" r="27" fill="none" stroke="var(--accent)" stroke-width="5" stroke-linecap="round" stroke-dasharray="${(m*127).toFixed(1)} 170" transform="rotate(135 32 32)"/></svg>`,h=m=>{let p=(-50+100*m)*Math.PI/180,b=32+24*Math.sin(p),_=44-24*Math.cos(p);return`<svg viewBox="0 0 64 64"><path d="M13.6 28.6 A24 24 0 0 1 50.4 28.6" fill="none" stroke="rgba(0,0,0,.5)" stroke-width="4"/><path d="M39.7 21.3 A24 24 0 0 1 50.4 28.6" fill="none" stroke="#e0402a" stroke-width="4"/><line x1="32" y1="44" x2="${b.toFixed(1)}" y2="${_.toFixed(1)}" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round"/><circle cx="32" cy="44" r="3" fill="var(--accent)"/></svg>`},d=m=>{if(m.kind==="d"){let p=s.meters[m.i],b=Math.round(Math.min(1,Math.max(0,p.get()))*200)/200;m.lastN!==b&&(m.lastN=b,m.el.innerHTML=h(b)),m.el.setAttribute("data-tip",p.label+": "+p.text());return}if(m.kind==="k"){let p=s.knobs[m.i],b=p.get();m.lastN!==b&&(m.lastN=b,m.el.innerHTML=l(b)),m.el.setAttribute("data-tip",p.label+": "+p.text()+" \xB7 drag up / down (Shift = fine), wheel, double-click = default")}else{let p=s.toggles[m.i],b=!!p.on();m.el.classList.toggle("on",b),m.el.setAttribute("data-tip",p.label+(b?": ON":": off")+" \xB7 click")}};a.forEach(m=>{if(d(m),m.kind==="d"){m.el.addEventListener("pointerdown",p=>p.stopPropagation());return}if(m.kind==="k"){let p=s.knobs[m.i];m.el.addEventListener("pointerdown",_=>{_.stopPropagation(),_.preventDefault(),m.el.setPointerCapture(_.pointerId),m.drag={y:_.clientY,n:p.get()},m.el.classList.add("turning")}),m.el.addEventListener("pointermove",_=>{m.drag&&(_.stopPropagation(),p.setNorm(Math.min(1,Math.max(0,m.drag.n-(_.clientY-m.drag.y)/160*(_.shiftKey?.2:1)))),d(m))});let b=()=>{m.drag=null,m.el.classList.remove("turning")};m.el.addEventListener("pointerup",b),m.el.addEventListener("pointercancel",b),m.el.addEventListener("wheel",_=>{_.preventDefault(),_.stopPropagation(),p.setNorm(Math.min(1,Math.max(0,p.get()+(_.deltaY<0?1:-1)*(_.shiftKey?.005:.02)))),d(m)},{passive:!1}),m.el.addEventListener("dblclick",_=>{_.stopPropagation(),p.reset(),d(m)})}else{let p=s.toggles[m.i];m.el.addEventListener("pointerdown",b=>b.stopPropagation()),m.el.addEventListener("click",b=>{b.stopPropagation(),p.click(),setTimeout(()=>d(m),60)}),m.el.addEventListener("dblclick",b=>b.stopPropagation())}}),i.ctlTimer=setInterval(()=>a.forEach(m=>{m.kind!=="d"&&d(m)}),250),a.some(m=>m.kind==="d")&&(i.meterTimer=setInterval(()=>a.forEach(m=>{m.kind==="d"&&!m.hidden&&!m.blocked&&d(m)}),50));let u=new A,f=new A,g=new A;i.placeCtl=()=>{let m=i.host.clientWidth,p=i.host.clientHeight,b=i.ctlOn!==!1;for(let _ of a){f.copy(i.cam.position).sub(_.p).normalize();let x=_.n.dot(f);u.copy(_.p).project(i.cam),g.copy(f).cross(i.cam.up).normalize().multiplyScalar(_.r).add(_.p).project(i.cam);let E=Math.max(_.kind==="t"?6:9,Math.hypot((g.x-u.x)*m/2,(g.y-u.y)*p/2)*(_.kind==="t"?.9:_.kind==="d"?1:1.25));_.hidden=!b||x<.12||u.z>1,_.el.style.display=_.hidden||_.blocked?"none":"",_.el.style.left=(u.x+1)/2*m-E+"px",_.el.style.top=(1-u.y)/2*p-E+"px",_.el.style.width=_.el.style.height=2*E+"px",_.el.style.opacity=Math.min(1,(x-.12)*4).toFixed(2)}};let y=new ss;return i.occlude=()=>{for(let m of a){if(m.hidden){m.blocked=!1;continue}let p=i.cam.position.distanceTo(m.p);y.set(i.cam.position,u.copy(m.p).sub(i.cam.position).normalize()),y.far=p;let b=y.intersectObjects(o,!1)[0];m.blocked=!!b&&b.distance<p-Math.max(m.r*1.5,.004),m.el.style.display=m.hidden||m.blocked?"none":""}},i.ctlItems=a,a.length}function K1(i){qt&&(qt.ctlOn=!!i,qt.st.dirty=!0)}function Mm(){if(!qt)return;let i=qt.st;i.az=nu.az,i.el=nu.el,i.zoom=1,i.lastUser=performance.now(),i.dirty=!0}function Y1(i){qt&&(qt.st.spin=!!i,qt.st.lastUser=0,qt.st.dirty=!0)}function J1(i){qt&&(qt.st.az+=i,qt.st.lastUser=performance.now(),qt.st.dirty=!0)}function Z1(){if(!qt)return{open:!1};let i=qt.ctlItems||[];return{open:!0,az:qt.st.az,el:qt.st.el,zoom:qt.st.zoom,loaded:!!qt.st.model,spin:qt.st.spin,controls:i.length,controlsOn:qt.ctlOn!==!1,shown:i.filter(e=>e.el.style.display!=="none").length}}function Em(){if(!qt)return;let i=qt;qt=null,i.st.disposed=!0,cancelAnimationFrame(i.st.raf),i.ro.disconnect(),clearInterval(i.ctlTimer),clearInterval(i.meterTimer),i.layer&&i.layer.remove(),i.scene.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&[].concat(e.material).forEach(t=>{for(let n in t)t[n]&&t[n].isTexture&&t[n].dispose();t.dispose()})}),i.pmrem.dispose(),i.renderer.dispose(),i.renderer.forceContextLoss(),i.cv.remove()}window.unit3d={open:X1,close:Em,reset:Mm,setSpin:Y1,turn:J1,state:Z1,showControls:K1,hasControls:i=>!!Cf[i]};var su=[["v8","TWIN-TURBO V8"],["rotary","ROTARY"],["electric","ELECTRIC"],["drag","SUPERCHARGED DRAG"]],$1=16742938;function Am(){let i=(e,t,n,s)=>new it(Object.assign({color:e,metalness:t,roughness:n},s||{}));return{orange:i($1,.55,.3),gun:i(3817286,.85,.36),dark:i(2106151,.75,.48),chrome:i(15659508,1,.1),copper:i(13136954,.95,.28),rubber:i(1250067,0,.85),carbon:i(1776928,.35,.42),blued:i(5988232,.95,.3),hv:i(16738816,.1,.45),amber:i(16757575,.2,.4,{emissive:16747034,emissiveIntensity:.9}),alu:i(12172998,.9,.3)}}var Xt=(i,e,t,n)=>new $(new Gt(i,e,t),n),nn=(i,e,t,n,s=28)=>new $(new on(i,e,t,s),n),If=(i,e,t,n=40)=>new $(new Es(i,e,14,n),t),rr=(i,e,t)=>new $(new Pr(new es(i.map(n=>new A(...n))),40,e,10,!1),t),ke=(i,e,t,n,s=0,r=0,a=0)=>(i.position.set(e,t,n),i.rotation.set(s,r,a),i),cn=(...i)=>{let e=new ot;return i.forEach(t=>e.add(t)),e};function Wr(i,e,t,n,s,r="z"){let a=new ot;for(let o=0;o<n;o++){let c=(o+.5)/n-.5;a.add(ke(Xt(r==="z"?i:i/(n*2.2),e,r==="z"?t/(n*2.2):t,s),r==="x"?c*i:0,0,r==="z"?c*t:0))}return a}function Q1(i,e){let t=cn(If(.042,.022,i.alu),ke(nn(.03,.034,.03,i.alu),0,0,0,Math.PI/2),ke(nn(.022,.022,.06,i.chrome),0,0,.045,Math.PI/2)),n=ke(cn(If(.038,.02,i.blued),ke(nn(.024,.024,.05,i.blued),0,-.04,0)),0,0,-.06),s=ke(nn(.018,.018,.05,i.dark),0,0,-.03,Math.PI/2),r=cn(t,s,n);return r.rotation.y=e*Math.PI/2,r}function eM(i,e,t=120){let n=new Hi;for(let s=0;s<=t;s++){let r=s/t*Math.PI*2,a=e*Math.cos(3*r)+i*Math.cos(r),o=e*Math.sin(3*r)+i*Math.sin(r);s?n.lineTo(a,o):n.moveTo(a,o)}return n}function tM(i){let e=new Hi,t=[0,1,2].map(s=>[i*Math.cos(Math.PI/2+s*2*Math.PI/3),i*Math.sin(Math.PI/2+s*2*Math.PI/3)]),n=i*Math.sqrt(3);e.moveTo(...t[0]);for(let s=0;s<3;s++){let r=t[s],a=t[(s+1)%3],o=t[(s+2)%3],c=Math.atan2(r[1]-o[1],r[0]-o[0]),l=Math.atan2(a[1]-o[1],a[0]-o[0]);e.absarc(o[0],o[1],n*.92,c,l+(l<c?2*Math.PI:0),!1)}return e}function Sm(i,e,t,n,s){let r=new Hi,a=.02;r.moveTo(-i/2+a,-e/2),r.lineTo(i/2-a,-e/2),r.quadraticCurveTo(i/2,-e/2,i/2,-e/2+a),r.lineTo(i/2,e/2-a),r.quadraticCurveTo(i/2,e/2,i/2-a,e/2),r.lineTo(-i/2+a,e/2),r.quadraticCurveTo(-i/2,e/2,-i/2,e/2-a),r.lineTo(-i/2,-e/2+a),r.quadraticCurveTo(-i/2,-e/2,-i/2+a,-e/2),n&&r.holes.push(n);let o=new Da(r,{depth:t,bevelEnabled:!0,bevelThickness:.003,bevelSize:.003,bevelSegments:2,curveSegments:48});return o.translate(0,0,-t/2),new $(o,s)}function Tm(i,e,t){let n=new ot;for(let s=0;s<3;s++){let r=ke(Xt(e*.55,e*2,i,t),0,0,0,0,0,s*Math.PI/3);n.add(r)}return n.add(ke(nn(.01,.01,i+.05,t),0,0,0,Math.PI/2)),n}function wm(i,e){e(ke(Xt(.34,.14,.44,i.gun),0,.1,0),"ENGINE BLOCK",[0,-.05,-.03]),[-1,1].forEach(n=>{let s=cn(Xt(.12,.055,.42,i.gun),ke(Xt(.105,.03,.4,i.orange),0,.04,0),ke(Wr(.08,.012,.38,9,i.orange),0,.06,0));e(ke(s,n*.13,.215,0,0,0,-n*.7),n<0?"CYLINDER HEAD (LEFT)":"CYLINDER HEAD (RIGHT)",[n*.24,.1,0]);let r=cn(...[0,1,2,3].map(a=>rr([[n*.2,.17,-.15+a*.1],[n*.27,.12,-.13+a*.09],[n*.3,.12,.02+a*.015]],.011,i.chrome)));e(r,n<0?"EXHAUST HEADER (LEFT)":"EXHAUST HEADER (RIGHT)",[n*.16,-.06,-.02]),e(ke(Q1(i,n),n*.33,.16,.1),n<0?"TURBO (LEFT)":"TURBO (RIGHT)",[n*.22,.1,.12])});let t=cn(Xt(.1,.05,.38,i.chrome),...[0,1,2,3,4,5,6,7].map(n=>ke(nn(.012,.012,.08,i.chrome),(n%2?1:-1)*.05,-.03,-.16+Math.floor(n/2)*.1,0,0,(n%2?-1:1)*.9)));e(ke(t,0,.285,0),"INTAKE PLENUM",[0,.26,-.02]),e(ke(nn(.035,.035,.05,i.alu),0,.285,.23,Math.PI/2),"THROTTLE BODY",[0,.22,.2]),e(ke(cn(Xt(.5,.11,.028,i.alu),ke(Wr(.48,.1,.03,24,i.dark,"x"),0,0,.012)),0,.12,.37),"INTERCOOLER",[0,-.02,.24]),e(ke(nn(.05,.05,.025,i.chrome),0,.09,.235,Math.PI/2),"CRANK PULLEY",[0,-.08,.34]),e(ke(Xt(.27,.05,.38,i.dark),0,.012,0),"OIL PAN",[0,-.16,0])}function nM(i,e){let t=()=>eM(.1,.016);[["FRONT IRON",-.105,"plate"],["ROTOR HOUSING (FRONT)",-.06,"housing"],["INTERMEDIATE PLATE",0,"plate"],["ROTOR HOUSING (REAR)",.06,"housing"],["REAR IRON",.105,"plate"]].forEach(([a,o,c],l)=>{let h=new Ar;h.absarc(0,0,.03,0,Math.PI*2,!0);let d=c==="housing"?Sm(.32,.27,.05,t(),i.gun):Sm(.32,.27,.02,h,c==="plate"&&l===2?i.alu:i.dark);c==="housing"&&d.add(ke(Wr(.3,.012,.05,1,i.orange),0,.135,0,0,0,0)),e(ke(d,o,.15,0,0,Math.PI/2,0),a,o?[o*2.6,.02*(l%2?1:-1),0]:[0,-.05,-.06])}),[-1,1].forEach((a,o)=>{let c=new Da(tM(.083),{depth:.04,bevelEnabled:!0,bevelThickness:.003,bevelSize:.003,bevelSegments:2,curveSegments:24});c.translate(0,0,-.02);let l=new $(c,i.orange);l.add(ke(nn(.026,.026,.044,i.chrome),0,0,0,Math.PI/2)),e(ke(l,a*.06,.15+(o?-.012:.012),0,0,Math.PI/2,o*Math.PI/3),o?"ROTOR (REAR)":"ROTOR (FRONT)",[a*.21,.2,.02])});let s=cn(ke(nn(.012,.012,.46,i.chrome),0,0,0,0,0,Math.PI/2),ke(nn(.028,.028,.04,i.chrome),-.06,.012,0,0,0,Math.PI/2),ke(nn(.028,.028,.04,i.chrome),.06,-.012,0,0,0,Math.PI/2),ke(nn(.05,.05,.02,i.alu),-.22,0,0,0,0,Math.PI/2));e(ke(s,0,.15,0),"ECCENTRIC SHAFT",[0,-.15,.2]);let r=cn(...[-1,1].map(a=>rr([[a*.06,.28,-.02],[a*.05,.33,-.08],[a*.02,.34,-.2]],.02,i.alu)),ke(Xt(.12,.05,.08,i.alu),0,.34,-.22));e(r,"INTAKE MANIFOLD",[0,.2,-.1]),e(rr([[0,.15,.14],[.02,.15,.24],[.15,.12,.33],[.36,.1,.34]],.022,i.chrome),"PERIPHERAL EXHAUST",[.1,-.02,.18]),e(ke(cn(Xt(.26,.09,.03,i.alu),ke(Wr(.25,.08,.03,18,i.dark,"x"),0,0,.012)),-.05,.08,.37),"OIL COOLER",[-.12,-.06,.22]),e(ke(Xt(.3,.04,.24,i.dark),0,.02,0),"SUMP",[0,-.14,0])}function iM(i,e){e(ke(Xt(.62,.03,.42,i.dark),0,.015,-.12),"BATTERY TRAY",[0,-.12,-.04]);for(let r=0;r<3;r++)for(let a=0;a<4;a++){let o=cn(Xt(.13,.065,.12,i.gun),ke(Xt(.12,.008,.11,i.orange),0,.036,0),ke(nn(.008,.008,.012,i.copper),-.04,.044,0),ke(nn(.008,.008,.012,i.copper),.04,.044,0));e(ke(o,-.225+a*.15,.065,-.26+r*.135),r===0&&a===0?"BATTERY MODULES":"",[(a-1.5)*.07,.07+r*.03,(r-1)*.08-.05])}let t=cn(ke(nn(.085,.085,.17,i.gun,36),0,0,0,0,0,Math.PI/2),...[0,1,2,3,4,5,6].map(r=>ke(If(.087,.006,i.dark),-.075+r*.025,0,0,0,Math.PI/2,0)));e(ke(t,-.05,.11,.2),"MOTOR HOUSING",[0,.12,.08]),e(ke(cn(ke(nn(.07,.07,.15,i.copper,36),0,0,0,0,0,Math.PI/2),ke(nn(.045,.045,.152,i.dark,24),0,0,0,0,0,Math.PI/2)),-.05,.11,.2),"STATOR WINDINGS",[0,.26,.16]),e(ke(cn(ke(nn(.04,.04,.16,i.chrome,24),0,0,0,0,0,Math.PI/2),ke(nn(.012,.012,.3,i.chrome),0,0,0,0,0,Math.PI/2)),-.05,.11,.2),"ROTOR + SHAFT",[-.3,.06,.2]),e(ke(nn(.09,.09,.02,i.orange,36),-.145,.11,.2,0,0,Math.PI/2),"END CAP",[-.2,-.02,.06]);let n=cn(Xt(.1,.16,.14,i.gun),ke(nn(.045,.045,.02,i.chrome,24),.055,.03,.02,0,0,Math.PI/2),ke(nn(.028,.028,.02,i.chrome,18),.055,-.04,-.03,0,0,Math.PI/2));e(ke(n,.1,.11,.2),"REDUCTION GEARS",[.22,.04,.12]);let s=cn(Xt(.22,.06,.15,i.carbon),ke(Wr(.2,.01,.13,10,i.dark),0,.035,0),...[-1,0,1].map(r=>ke(nn(.012,.012,.03,i.hv),.12,0,r*.04,0,0,Math.PI/2)));e(ke(s,.18,.21,-.05),"INVERTER",[.18,.2,-.02]),e(cn(...[-1,0,1].map(r=>rr([[.29,.21,-.05+r*.04],[.31,.16,.05+r*.02],[.18,.14,.2+r*.015]],.009,i.hv))),"HIGH-VOLTAGE CABLES",[.26,.08,.04]),e(ke(Xt(.3,.012,.2,i.alu),.12,.17,-.05),"COOLANT PLATE",[.04,.12,-.18])}function sM(i,e){e(ke(Xt(.36,.16,.46,i.gun),0,.1,0),"BIG-BLOCK",[0,-.05,-.03]),[-1,1].forEach(r=>{let a=cn(Xt(.13,.06,.44,i.gun),ke(Xt(.115,.032,.42,i.orange),0,.045,0),ke(Wr(.09,.012,.4,10,i.orange),0,.066,0));e(ke(a,r*.14,.225,0,0,0,-r*.65),r<0?"CYLINDER HEAD (LEFT)":"CYLINDER HEAD (RIGHT)",[r*.26,.08,0]);let o=cn(...[0,1,2,3].map(c=>rr([[r*.21,.16,-.16+c*.105],[r*.3,.17,-.17+c*.105],[r*.36,.25,-.24+c*.105]],.013,i.chrome)));e(o,r<0?"ZOOMIE HEADERS (LEFT)":"ZOOMIE HEADERS (RIGHT)",[r*.18,.04,-.02])}),e(ke(Xt(.18,.025,.36,i.alu),0,.27,0),"BLOWER MANIFOLD",[0,.14,0]);let t=cn(Xt(.17,.12,.36,i.orange),...[-1,1].map(r=>ke(nn(.06,.06,.36,i.orange,32),r*.045,0,0,Math.PI/2)),ke(Wr(.16,.13,.34,8,i.gun),0,0,0));e(ke(t,0,.345,0),"BLOWER CASE",[0,.2,0]),e(ke(cn(ke(Tm(.34,.045,i.alu),-.045,0,0),ke(Tm(.34,.045,i.alu),.045,0,0)),0,.345,0),"BLOWER ROTORS",[0,.1,.3]);let n=cn(Xt(.16,.08,.2,i.chrome),ke(Xt(.12,.05,.03,i.dark),0,.01,.1),...[-1,1].map(r=>ke(Xt(.05,.004,.05,i.alu),r*.035,.042,0,0,0,.3)));e(ke(n,0,.45,-.02),"INJECTOR HAT",[0,.27,-.12]);let s=cn(ke(nn(.05,.05,.04,i.chrome),0,.345,.2,Math.PI/2),ke(nn(.045,.045,.04,i.chrome),0,.1,.24,Math.PI/2),rr([[.05,.345,.21],[.05,.1,.25]],.006,i.rubber),rr([[-.05,.345,.21],[-.045,.1,.25]],.006,i.rubber));e(s,"BLOWER BELT + PULLEYS",[0,.04,.32]),e(cn(...[-1,1].map(r=>rr([[r*.06,.45,-.12],[r*.12,.38,-.2],[r*.16,.2,-.24]],.006,i.hv))),"FUEL LINES",[0,.12,-.24]),e(ke(Xt(.29,.06,.4,i.dark),0,.012,0),"OIL PAN",[0,-.16,0])}function Rm(i,e,t){let n=(a,o,c,l)=>(Object.assign(a.userData,{label:o||"",home:a.position.clone(),dir:new A(...c),homeRot:a.rotation.clone(),rot:l||null}),e.add(a),t.push(a),a),s=cn(ke(Xt(1,.02,.92,i.dark),0,-.05,0),ke(Xt(.02,.2,.92,i.gun),-.5,.05,0),ke(Xt(.02,.2,.92,i.gun),.5,.05,0),ke(Xt(1,.2,.02,i.gun),0,.05,-.46));s.userData.chassis=!0,e.add(s);let r=ke(Xt(1.02,.265,.025,i.orange),0,.075,.475);return r.name="faceplate",n(r,"FACEPLATE",[0,.27,-1.15],[-.2,0,0]),n}function Cm(i){let e=Am(),t=new ot,n=[],s=Rm(e,t,n);return({v8:wm,rotary:nM,electric:iM,drag:sM}[i]||wm)(e,s),t.userData={kind:su.some(r=>r[0]===i)?i:"v8",parts:n,materials:e,real:!1},t}var Cc={v8:[{id:"pw_v8_block",label:"ENGINE BLOCK",at:[0,-.04,-.03],fit:[.4,.34,.46],dir:[0,-.07,-.16]},{id:"pw_v8_plenum",label:"INTAKE PLENUM",optional:!0,at:[0,.2,-.03],fit:[.22,.14,.38],dir:[0,.34,.02]},{id:"pw_v8_headers",label:"EXHAUST HEADERS (LEFT)",rot:[0,0,-90],at:[-.27,-.03,-.05],fit:[.1,.3,.4],dir:[-.3,.08,-.04]},{id:"pw_v8_headers",label:"EXHAUST HEADERS (RIGHT)",copy:!0,mirror:!0,rot:[0,0,-90],at:[.27,-.03,-.05],fit:[.1,.3,.4],dir:[.3,.08,-.04]},{id:"pw_v8_turbo",label:"TURBO (LEFT)",at:[-.37,0,.25],fit:[.2,.2,.2],dir:[-.16,.22,.16]},{id:"pw_v8_turbo",label:"TURBO (RIGHT)",copy:!0,mirror:!0,at:[.37,0,.25],fit:[.2,.2,.2],dir:[.16,.22,.16]},{id:"pw_v8_intercooler",label:"INTERCOOLER",rot:[0,90,0],at:[0,-.03,.39],fit:[.5,.22,.08],dir:[0,.06,.3]}],rotary:[{id:"pw_rot_housing",label:"ROTOR HOUSINGS",at:[-.06,-.04,-.1],fit:[.36,.34,.36],dir:[-.06,-.06,-.18]},{id:"pw_rot_rotor",label:"ROTOR + ECCENTRIC SHAFT",at:[-.06,-.03,.2],fit:[.3,.24,.2],dir:[0,.16,.26]},{id:"pw_rot_intake",label:"INTAKE MANIFOLD",at:[.3,-.04,-.12],fit:[.3,.26,.42],dir:[.26,.12,-.06]},{id:"pw_rot_turbo",label:"TURBO",at:[-.37,-.03,.14],fit:[.2,.22,.22],dir:[-.2,.22,.1]},{id:"pw_rot_oilcooler",label:"OIL COOLER",rot:[0,90,0],at:[.24,-.03,.39],fit:[.4,.18,.08],dir:[.1,.06,.3]}],electric:[{id:"pw_ev_battery",label:"BATTERY PACK",rot:[0,90,0],at:[0,-.04,-.25],fit:[.62,.2,.36],dir:[0,-.08,-.2]},{id:"pw_ev_inverter",label:"INVERTER",rot:[0,90,0],at:[0,.15,-.25],fit:[.36,.1,.3],dir:[-.22,.2,.14]},{id:"pw_ev_motor",label:"DRIVE MOTOR",rot:[0,90,0],at:[-.17,-.04,.1],fit:[.42,.24,.24],dir:[-.28,.12,.06]},{id:"pw_ev_gearbox",label:"REDUCTION GEARBOX",rot:[0,90,0],at:[.22,-.04,.1],fit:[.3,.22,.2],dir:[.26,.12,.06]},{id:"pw_ev_radiator",label:"RADIATOR + FAN",rot:[0,90,0],at:[0,-.03,.34],fit:[.5,.24,.2],dir:[0,.08,.32]}],drag:[{id:"pw_drag_block",label:"BIG-BLOCK",at:[0,-.04,-.05],fit:[.4,.36,.5],dir:[0,-.08,-.16]},{id:"pw_drag_blower",label:"BLOWER + INJECTOR HAT",at:[0,.22,-.06],fit:[.24,.3,.3],dir:[.12,.22,.2]},{id:"pw_drag_headers",label:"ZOOMIE HEADERS",at:[-.33,-.02,-.06],fit:[.2,.16,.46],dir:[-.24,.06,-.04]},{id:"pw_drag_fuelpump",label:"FUEL PUMP",at:[.35,-.04,0],fit:[.18,.22,.22],dir:[.24,.12,.04]},{id:"pw_drag_pulley",label:"BLOWER BELT DRIVE",at:[0,-.02,.3],fit:[.36,.24,.12],dir:[0,.1,.3]}]},rM=i=>[...new Set((Cc[i]||[]).map(e=>e.id))];function aM(i,e){let t=new ot;t.add(i),e.rot&&t.rotation.set(...e.rot.map(c=>c*Math.PI/180)),e.mirror&&(t.scale.x=-1),t.updateMatrixWorld(!0);let n=new pn().setFromObject(t),s=n.getSize(new A),r=Math.min(e.fit[0]/Math.max(s.x,1e-6),e.fit[1]/Math.max(s.y,1e-6),e.fit[2]/Math.max(s.z,1e-6)),a=n.getCenter(new A),o=new ot;return o.name=e.id+(e.copy?"_2":""),o.scale.setScalar(r),o.add(t),t.position.set(-a.x,-n.min.y,-a.z),o.position.set(e.at[0],e.at[1],e.at[2]),o}function Pm(i,e){if(!Cc[i]||Cc[i].some(c=>!c.optional&&!e[c.id]))return null;let t=Am(),n=new ot,s=[],r=new Set,a=[],o=Rm(t,n,s);for(let c of Cc[i]){let l=e[c.id];if(!l){a.push(c.id);continue}let h=c.copy||r.has(c.id)?l.clone(!0):l;r.add(c.id),o(aM(h,c),c.label,c.dir)}return n.userData={kind:i,parts:s,materials:t,real:!0,ids:[...r],missing:a},n}function Df(i,e){i.forEach(t=>{let n=t.userData;t.position.copy(n.home).addScaledVector(n.dir,e),n.rot&&t.rotation.set(n.homeRot.x+n.rot[0]*e,n.homeRot.y+n.rot[1]*e,n.homeRot.z+n.rot[2]*e)})}var qr=null;function oM(i){let{layer:e,cam:t,engine:n}=i,s=i.host.clientWidth,r=i.host.clientHeight,a=i.e>.35;if(e.style.opacity=a?String(Math.min(1,(i.e-.35)/.4)):"0",!a){e.childElementCount&&(e.innerHTML="");return}let o=n.userData.parts.filter(p=>p.userData.label),c=new A,l=new pn;e.childElementCount!==o.length&&(e.innerHTML="",o.forEach(p=>{let b=document.createElement("span");b.textContent=p.userData.label,e.appendChild(b)}));let h=[],d=[...e.children],u=i.host.querySelector(".pe-bar"),f=i.host.querySelector(".pe-hint"),g=u?u.offsetTop+u.offsetHeight+4:34,y=f?r-f.offsetTop+3:22,m=o.map((p,b)=>(l.setFromObject(p).getCenter(c),c.project(t),{i:b,x:(c.x*.5+.5)*s,y:(-c.y*.5+.5)*r,z:c.z})).sort((p,b)=>p.y-b.y);for(let p of m){let b=d[p.i];b.offsetWidth&&(b._w=b.offsetWidth,b._h=b.offsetHeight);let _=b._w||90,x=b._h||16,E=Math.max(4,Math.min(s-_-4,p.x+10)),S=Math.max(g,Math.min(r-x-y,p.y-x/2));for(let v=0;v<40&&h.some(w=>E<w.x+w.w+3&&w.x<E+_+3&&S<w.y+w.h+2&&w.y<S+x+2);v++)S+=x+3;if(S>r-x-y){S=Math.max(g,Math.min(r-x-y,p.y-x/2));for(let v=0;v<40&&h.some(w=>E<w.x+w.w+3&&w.x<E+_+3&&S<w.y+w.h+2&&w.y<S+x+2);v++)E=Math.min(s-_-4,E+24)}let R=S<g||S>r-x-y||h.some(v=>E<v.x+v.w+3&&v.x<E+_+3&&S<v.y+v.h+2&&v.y<S+x+2);b.style.display=R||p.z>1?"none":"",R||(h.push({x:E,y:S,w:_,h:x}),b.style.transform=`translate(${E.toFixed(1)}px, ${S.toFixed(1)}px)`)}}function cM(i,e={}){Fm();let t;try{t=new ci({antialias:!e.lowQuality,alpha:!0,powerPreference:"high-performance"})}catch{return Promise.resolve({ok:!1,err:"no WebGL"})}if(!t.getContext())return Promise.resolve({ok:!1,err:"no WebGL"});t.setClearColor(0,0),t.toneMapping=Qn,t.toneMappingExposure=1.1,t.setPixelRatio(Math.min(window.devicePixelRatio||1,e.lowQuality?1:2));let n=t.domElement;n.className="pe-canvas",n.style.cssText="position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab;",i.appendChild(n);let s=document.createElement("div");s.className="pe-labels",i.appendChild(s);let r=new Nn,a=new Pi(t);r.environment=a.fromScene(new cs,.04).texture;let o=new $n(16777215,1.6);o.position.set(-1.5,2.2,1.8),r.add(o);let c=new $n(new Oe(e.accent||"#ff7a1a"),.9);c.position.set(1.6,.9,-1.6),r.add(c);let l=(()=>{let b=document.createElement("canvas");b.width=b.height=128;let _=b.getContext("2d"),x=_.createRadialGradient(64,64,6,64,64,62);return x.addColorStop(0,"rgba(0,0,0,0.6)"),x.addColorStop(1,"rgba(0,0,0,0)"),_.fillStyle=x,_.fillRect(0,0,128,128),new mn(b)})(),h=ke(new $(new On(1.9,1.6),new Pt({map:l,transparent:!0,depthWrite:!1})),0,-.065,0,-Math.PI/2);r.add(h);let d=new jt(32,1,.01,50),u=qr={host:i,renderer:t,cv:n,layer:s,scene:r,cam:d,pmrem:a,engine:null,kind:e.engine||"v8",e:0,goal:0,az:-32,el:34,zoom:1,dirty:!0,raf:0,drag:null,disposed:!1,faceTex:null,token:0,loading:!1};new Lr().load("/modules/hw_pitwall_front.webp",b=>{u.disposed||(b.colorSpace=Wt,b.repeat.set(1200/1376,310/768),b.offset.set(88/1376,1-610/768),u.faceTex=b,Lm(u),u.dirty=!0)},void 0,()=>{});let f=()=>{let b=u.az*Math.PI/180,_=u.el*Math.PI/180,x=1.8/u.zoom*(1+.4*u.e);d.position.set(x*Math.sin(b)*Math.cos(_),.12+x*Math.sin(_),x*Math.cos(b)*Math.cos(_)),d.lookAt(0,.12+.1*u.e,.08*u.e)},g=()=>{let b=Math.max(1,i.clientWidth),_=Math.max(1,i.clientHeight);t.setSize(b,_,!1),d.aspect=b/_,d.updateProjectionMatrix(),u.dirty=!0};u.ro=new ResizeObserver(g),u.ro.observe(i),g();let y=performance.now(),m=b=>{if(u.disposed)return;u.raf=requestAnimationFrame(m);let _=Math.min(.1,(b-y)/1e3);y=b,Math.abs(u.goal-u.e)>1e-4&&(u.e+=(u.goal-u.e)*(1-Math.pow(.02,_)),Math.abs(u.goal-u.e)<.001&&(u.e=u.goal),u.dirty=!0),!u.drag&&b-(u.lastUser||0)>5e3&&(u.az+=_*6,u.dirty=!0),!(!u.dirty||document.hidden)&&(u.dirty=!1,u.engine&&Df(u.engine.userData.parts,Im(u.e)),f(),t.render(r,d),oM(u))};u.raf=requestAnimationFrame(m),n.addEventListener("pointerdown",b=>{n.setPointerCapture(b.pointerId),u.drag={x:b.clientX,y:b.clientY,az:u.az,el:u.el},u.lastUser=performance.now(),n.style.cursor="grabbing"}),n.addEventListener("pointermove",b=>{u.drag&&(u.az=u.drag.az-(b.clientX-u.drag.x)*.4,u.el=ei.clamp(u.drag.el+(b.clientY-u.drag.y)*.3,4,80),u.lastUser=performance.now(),u.dirty=!0)});let p=()=>{u.drag=null,n.style.cursor="grab"};return n.addEventListener("pointerup",p),n.addEventListener("pointercancel",p),n.addEventListener("wheel",b=>{b.preventDefault(),u.zoom=ei.clamp(u.zoom*(b.deltaY<0?1.1:1/1.1),.6,3),u.lastUser=performance.now(),u.dirty=!0},{passive:!1}),n.addEventListener("dblclick",()=>{u.az=-32,u.el=34,u.zoom=1,u.dirty=!0}),Dm(u.kind).then(()=>({ok:!0}))}var Im=i=>i*i*(3-2*i);function Lm(i){if(!i.engine||!i.faceTex)return;let e=i.engine.getObjectByName("faceplate");if(!e)return;let t=new it({map:i.faceTex,metalness:.35,roughness:.45}),n=e.material;e.material=[n,n,n,n,t,n]}var iu=null;function lM(i){return iu||(iu=new sr,iu.setMeshoptDecoder(so)),new Promise(e=>iu.load("/models3d/"+i+".glb",t=>e(t.scene),void 0,()=>e(null)))}function Pf(i,e){i.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&[].concat(t.material).forEach(n=>{for(let s in n)n[s]&&n[s].isTexture&&n[s]!==e&&n[s].dispose();n.dispose()})})}function Lf(i,e){let t=i.host.querySelector(".pe-wait");if(!e){t&&t.remove();return}t||(t=document.createElement("div"),t.className="pe-wait",t.style.cssText="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);color:#ffb347;font:600 12px system-ui,sans-serif;letter-spacing:0.08em;pointer-events:none;",i.host.appendChild(t)),t.textContent=e}function Dm(i){let e=qr;if(!e)return Promise.resolve(null);e.kind=su.some(s=>s[0]===i)?i:"v8";let t=++e.token;e.engine&&(e.scene.remove(e.engine),Pf(e.engine,e.faceTex),e.engine=null),e.layer.innerHTML="",e.loading=!0,e.dirty=!0,Lf(e,"BRINGING IN THE "+su.find(s=>s[0]===e.kind)[1]+"\u2026");let n=rM(e.kind);return Promise.all(n.map(s=>lM(s))).then(s=>{if(e.disposed||t!==e.token)return s.forEach(o=>o&&Pf(o)),null;let r={};n.forEach((o,c)=>{r[o]=s[c]});let a=Pm(e.kind,r);return a||(s.forEach(o=>o&&Pf(o)),a=Cm(e.kind),a.userData.missing=n.filter((o,c)=>!s[c])),e.engine=a,e.scene.add(a),Lm(e),e.loading=!1,Lf(e,""),e.layer.innerHTML="",Df(a.userData.parts,Im(e.e)),e.dirty=!0,e.kind})}function hM(i){let e=qr;return e?(e.goal=i===void 0?e.goal>.5?0:1:i?1:0,e.dirty=!0,e.goal>.5):!1}function uM(){let i=qr;if(!i)return{open:!1};let e=i.engine?i.engine.userData.parts:[],t=i.engine?i.engine.userData:{};return{open:!0,engine:i.kind,exploded:i.goal>.5,e:i.e,parts:e.length,labels:e.filter(n=>n.userData.label).map(n=>n.userData.label),loading:!!i.loading,real:!!t.real,ids:t.ids||[],missing:t.missing||[]}}function dM(i={}){let e=qr;e&&(i.az!==void 0&&(e.az=i.az),i.el!==void 0&&(e.el=i.el),i.zoom!==void 0&&(e.zoom=i.zoom),e.lastUser=performance.now()+1e9,e.dirty=!0)}function Fm(){let i=qr;i&&(qr=null,Lf(i,""),i.disposed=!0,cancelAnimationFrame(i.raf),i.ro.disconnect(),i.scene.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&[].concat(e.material).forEach(t=>{for(let n in t)t[n]&&t[n].isTexture&&t[n].dispose();t.dispose()})}),i.pmrem.dispose(),i.renderer.dispose(),i.renderer.forceContextLoss(),i.cv.remove(),i.layer.remove())}typeof window<"u"&&(window.pitEngine={ENGINES:su,REAL:Cc,open:cM,close:Fm,setEngine:Dm,explode:hM,state:uM,view:dM,buildEngine:Cm,assembleReal:Pm,explodeAt:Df});var fM=new TextEncoder,ds=(...i)=>new Uint8Array(i),ln=i=>ds(i>>>8&255,i&255),ct=i=>ds(i>>>24&255,i>>>16&255,i>>>8&255,i&255),Ds=i=>fM.encode(i);function ar(i){let e=0;for(let s of i)e+=s.length;let t=new Uint8Array(e),n=0;for(let s of i)t.set(s,n),n+=s.length;return t}var Mi=(i,...e)=>{let t=ar(e);return ar([ct(8+t.length),Ds(i),t])},Yn=(i,e,t,...n)=>Mi(i,ds(e,t>>>16&255,t>>>8&255,t&255),...n),Um=ar([ct(65536),ct(0),ct(0),ct(0),ct(65536),ct(0),ct(0),ct(0),ct(1073741824)]),vi=i=>new Uint8Array(i);function Nm(i){let e=[];for(let t of i){let n=e[e.length-1];n&&n[1]===t?n[0]++:e.push([1,t])}return e}function pM(i,e,t,n){let s=Math.round(i.duration/i.timescale*t),r=i.kind==="video",a=Yn("tkhd",0,3,ct(0),ct(0),ct(e),ct(0),ct(s),vi(8),ln(0),ln(0),ln(r?0:256),ln(0),Um,ct(r?i.width<<16:0),ct(r?i.height<<16:0)),o=Yn("mdhd",0,0,ct(0),ct(0),ct(i.timescale),ct(i.duration),ln(21956),ln(0)),c=Yn("hdlr",0,0,ct(0),Ds(r?"vide":"soun"),vi(12),Ds(r?"VideoHandler\0":"SoundHandler\0")),l=r?Yn("vmhd",0,1,vi(8)):Yn("smhd",0,0,vi(4)),h=Mi("dinf",Yn("dref",0,0,ct(1),Yn("url ",0,1))),d;if(r)d=Mi("avc1",vi(6),ln(1),vi(16),ln(i.width),ln(i.height),ct(4718592),ct(4718592),ct(0),ln(1),vi(32),ln(24),ln(65535),Mi("avcC",i.description));else if(i.codec==="aac"){let m=i.description,p=ar([ds(5,m.length),m]),b=ar([ds(4,13+p.length,64,21,0,0,0),ct(i.bitrate),ct(i.bitrate),p]),_=ar([ds(3,3+b.length+3,0,1,0),b,ds(6,1,2)]);d=Mi("mp4a",vi(6),ln(1),vi(8),ln(i.channels),ln(16),ln(0),ln(0),ct(i.sampleRate*65536>>>0),Yn("esds",0,0,_))}else d=Mi("Opus",vi(6),ln(1),vi(8),ln(i.channels),ln(16),ln(0),ln(0),ct(48e3*65536>>>0),Mi("dOps",ds(0,i.channels),ln(i.preSkip),ct(i.sampleRate),ln(0),ds(0)));let u=Yn("stsd",0,0,ct(1),d),f=Nm(i.samples.map(m=>m.dur)),g=Yn("stts",0,0,ct(f.length),...f.map(([m,p])=>ar([ct(m),ct(p)]))),y=[u,g];if(r){let m=0,p=i.samples.map(_=>{let x=_.cts-m;return m+=_.dur,x});if(p.some(_=>_!==0)){let _=Nm(p);y.push(Yn("ctts",1,0,ct(_.length),..._.map(([x,E])=>ar([ct(x),ct(E>>>0)]))))}let b=[];i.samples.forEach((_,x)=>{_.key&&b.push(x+1)}),y.push(Yn("stss",0,0,ct(b.length),...b.map(ct)))}return y.push(Yn("stsc",0,0,ct(1),ct(1),ct(1),ct(1))),y.push(Yn("stsz",0,0,ct(0),ct(i.samples.length),...i.samples.map(m=>ct(m.data.length)))),y.push(Yn("stco",0,0,ct(n.length),...n.map(ct))),Mi("trak",a,Mi("mdia",o,c,Mi("minf",l,h,Mi("stbl",...y))))}function Om(i){let t=Mi("ftyp",Ds("isom"),ct(512),Ds("isom"),Ds("iso2"),Ds("avc1"),Ds("mp41")),n=[];i.forEach((l,h)=>{let d=0;l.samples.forEach((u,f)=>{n.push({ti:h,si:f,time:d/l.timescale}),d+=u.dur})}),n.sort((l,h)=>l.time-h.time||l.ti-h.ti);let s=l=>{let h=i.map(()=>[]),d=l;for(let g of n)h[g.ti][g.si]=d,d+=i[g.ti].samples[g.si].data.length;let u=Math.max(...i.map(g=>Math.round(g.duration/g.timescale*1e3))),f=Yn("mvhd",0,0,ct(0),ct(0),ct(1e3),ct(u),ct(65536),ln(256),vi(10),Um,vi(24),ct(i.length+1));return Mi("moov",f,...i.map((g,y)=>pM(g,y+1,1e3,h[y])))},r=8;for(let l of i)for(let h of l.samples)r+=h.data.length;let a=s(0);a=s(t.length+a.length+8);let o=new Uint8Array(t.length+a.length+r),c=0;o.set(t,c),c+=t.length,o.set(a,c),c+=a.length,o.set(ct(r),c),o.set(Ds("mdat"),c+4),c+=8;for(let l of n){let h=i[l.ti].samples[l.si].data;o.set(h,c),c+=h.length}return o}async function Bm(i=1080,e=1920){if(!window.VideoEncoder||!window.AudioEncoder||!window.VideoFrame||!window.AudioData)return{ok:!1,why:"no WebCodecs"};let t={codec:"avc1.640028",width:i,height:e,bitrate:8e6,framerate:30,avc:{format:"avc"}},n=null,s="no-preference";for(let a of["prefer-hardware","no-preference"])for(let o of["avc1.640028","avc1.4D0028","avc1.42E028"]){if(n)break;try{(await VideoEncoder.isConfigSupported({...t,codec:o,hardwareAcceleration:a})).supported&&(n=o,s=a)}catch{}}if(!n)return{ok:!1,why:"no H.264 encoder"};let r=null;for(let a of["mp4a.40.2","opus"])try{if((await AudioEncoder.isConfigSupported({codec:a,sampleRate:48e3,numberOfChannels:2,bitrate:192e3})).supported){r=a;break}}catch{}return r?{ok:!0,video:n,audio:r,hw:s}:{ok:!1,why:"no AAC / Opus encoder"}}async function mM(i){let e=await Bm(i.W,i.H);if(!e.ok)throw new Error(e.why);let t=i.fps||30,n=Math.max(1,Math.round(i.sec*t)),s=9e4,r=s/t,a={kind:"video",timescale:s,duration:n*r,width:i.W,height:i.H,samples:[],description:null},o=48e3,c=2,l={kind:"audio",timescale:o,duration:0,channels:c,sampleRate:o,bitrate:192e3,samples:[],description:null,codec:e.audio==="opus"?"opus":"aac",preSkip:312},h=null,d=new VideoEncoder({output:(_,x)=>{x&&x.decoderConfig&&x.decoderConfig.description&&!a.description&&(a.description=new Uint8Array(x.decoderConfig.description.slice?x.decoderConfig.description.slice(0):x.decoderConfig.description));let E=new Uint8Array(_.byteLength);_.copyTo(E),a.samples.push({data:E,dur:r,cts:Math.round(_.timestamp/1e6*s),key:_.type==="key"})},error:_=>{h=_}});d.configure({codec:e.video,width:i.W,height:i.H,bitrate:8e6,framerate:t,avc:{format:"avc"},latencyMode:"quality",hardwareAcceleration:e.hw});let u=new AudioEncoder({output:(_,x)=>{if(x&&x.decoderConfig&&x.decoderConfig.description&&!l.description){let S=new Uint8Array(x.decoderConfig.description.slice?x.decoderConfig.description.slice(0):x.decoderConfig.description);l.description=S,l.codec==="opus"&&S.length>=12&&String.fromCharCode(...S.slice(0,8))==="OpusHead"&&(l.preSkip=S[10]|S[11]<<8)}let E=new Uint8Array(_.byteLength);_.copyTo(E),l.samples.push({data:E,dur:Math.round((_.duration||0)/1e6*o),ts:_.timestamp})},error:_=>{h=_}});u.configure({codec:e.audio,sampleRate:o,numberOfChannels:c,bitrate:192e3});let f=i.audio,g=Math.min(f.length,Math.round(i.sec*o)),y=f.getChannelData(0),m=f.getChannelData(Math.min(1,f.numberOfChannels-1));for(let _=0;_<g;_+=1024){let x=Math.min(1024,g-_),E=new Float32Array(x*2);E.set(y.subarray(_,_+x),0),E.set(m.subarray(_,_+x),x);let S=new AudioData({format:"f32-planar",sampleRate:o,numberOfFrames:x,numberOfChannels:2,timestamp:Math.round(_/o*1e6),data:E});u.encode(S),S.close(),u.encodeQueueSize>64&&await new Promise(R=>setTimeout(R,0))}let p=u.flush();for(let _=0;_<n;_++){if(h)throw h;if(i.cancelled&&i.cancelled()){try{d.close(),u.close()}catch{}throw new Error("cancelled")}let x=await i.draw(_/t),E=new VideoFrame(x,{timestamp:Math.round(_/t*1e6),duration:Math.round(1e6/t)});for(d.encode(E,{keyFrame:_%(t*2)===0}),E.close();d.encodeQueueSize>6;)await new Promise(S=>setTimeout(S,1));i.progress&&_%5===0&&i.progress(_,n)}if(await d.flush(),await p,d.close(),u.close(),h)throw h;if(!a.description)throw new Error("the video encoder gave no H.264 header");l.codec==="aac"&&!l.description&&(l.description=ds(17,144)),l.samples.forEach(_=>{_.dur||(_.dur=l.codec==="aac"?1024:960)}),l.duration=l.samples.reduce((_,x)=>_+x.dur,0);let b=Om(l.samples.length?[a,l]:[a]);return i.progress&&i.progress(n,n),new Blob([b],{type:"video/mp4"})}window.clipEnc={supported:Bm,render:mM,muxMp4:Om};function gM(i,e,t){let n=t.length,s=[];if(!n)return s;let r=t.map(()=>0),a=(i&&i.length?i:[0]).filter(o=>o>=0&&o<e);a[0]!==0&&a.unshift(0);for(let o=0;o<a.length;o++){let c=a[o],l=o+1<a.length?a[o+1]:e,h=l-c,d=o%n,u=t[d]||0;r[d]+h>u&&(r[d]=0),s.push({t0:c,t1:l,src:d,from:Math.min(r[d],Math.max(0,u-h))}),r[d]+=h}return s}function bM(i,e){let t=0,n=i.length-1;for(;t<n;){let r=t+n+1>>1;i[r].t0<=e?t=r:n=r-1}let s=i[t];return s?{src:s.src,time:s.from+(e-s.t0),index:t}:null}function xM(i,e,t=.15){let n=0;for(let s of i||[]){let r=e-s;if(r>=0&&r<t&&(n=Math.max(n,1-r/t)),s>e)break}return n}function _M(i,e,t){if(!i||!i.length)return 0;let n=i._top??(i._top=Math.max(1e-6,...i)),s=Math.min(i.length-1,Math.max(0,Math.floor(t*e)));return i[s]/n}async function yM(i,e=.25,t=()=>!1){let a=(typeof OffscreenCanvas<"u"?new OffscreenCanvas(64,36):Object.assign(document.createElement("canvas"),{width:64,height:36})).getContext("2d",{willReadFrequently:!0}),o=i.duration||0,c=[],l=d=>new Promise(u=>{let f=()=>{i.removeEventListener("seeked",f),clearTimeout(g),u()},g=setTimeout(f,800);i.addEventListener("seeked",f),i.currentTime=d}),h=null;for(let d=0;d<o&&!t();d+=e){await l(d),a.drawImage(i,0,0,64,36);let u=a.getImageData(0,0,64,36).data,f=new Float32Array(2304);for(let g=0;g<2304;g++)f[g]=.299*u[g*4]+.587*u[g*4+1]+.114*u[g*4+2];c.push(Hm(f,h,64,36)),h=f}return km(c,e)}function Hm(i,e,t,n){let s=new Float32Array(t);if(e)for(let o=0;o<n;o++)for(let c=0;c<t;c++)s[c]+=Math.abs(i[o*t+c]-e[o*t+c]);let r=0,a=0;for(let o=0;o<t;o++)r+=s[o],a+=s[o]*(o+.5);if(r>t*n*2)return a/r/t;r=0,a=0;for(let o=0;o<n;o++)for(let c=0;c<t;c++){let l=i[o*t+c]**2;r+=l,a+=l*(c+.5)}return r>0?a/r/t:.5}function km(i,e,t=.35){if(!i.length)return{step:e,x:[]};let n=[i[0]],s=t*e;for(let r=1;r<i.length;r++){let a=n[r-1]+(i[r]-n[r-1])*.5;n.push(n[r-1]+Math.max(-s,Math.min(s,a-n[r-1])))}return{step:e,x:n}}function vM(i,e){if(!i||!i.x.length)return .5;let t=e/i.step,n=Math.max(0,Math.min(i.x.length-1,Math.floor(t))),s=Math.min(i.x.length-1,n+1),r=Math.max(0,Math.min(1,t-n));return i.x[n]*(1-r)+i.x[s]*r}function MM(i,e,t,n,s=.5){let r=Math.max(t/i,n/e),a=t/r,o=n/r,c=Math.max(0,Math.min(i-a,s*i-a/2)),l=(e-o)/2;return{x:c,y:l,w:a,h:o}}function EM(i,e=1){let t=[],n=0;for(let s=0;s<e;s++)for(let r of[0,1])t.push({t0:n,t1:n+i,beat:r,label:"BEAT "+"AB"[r]}),n+=i;return t}function SM(i){let e=y=>String(y||"").replace(/\s+/g," ").trim(),t=e(i.style),n=e(i.name)||"Untitled",s=e(i.producer),r=e(i.tags).split(/\s*,\s*/).filter(Boolean),a=r.slice(0,2).join(" "),o=i.bpm>0?Math.round(i.bpm)+" BPM":"",c=e(i.key),l=[t?t+" Type Beat":a?a.replace(/\b\w/g,y=>y.toUpperCase())+" Type Beat":"Type Beat",'"'+n+'"'].join(" - ")+(o?" | "+o:""),h=['"'+n+'"'+(s?" - prod. by "+s:""),[o,c?"Key: "+c:""].filter(Boolean).join(" | "),r.length?"Mood: "+r.join(", "):"","",i.lease?"Licence: "+e(i.lease):"Licence / purchase: (add your terms and link)"].filter((y,m,p)=>y||m>0&&p[m-1]),d=[t&&t+" type beat",t&&t+" instrumental",...r.map(y=>y+" type beat"),...r,o&&o.toLowerCase(),c&&c.toLowerCase()+" beat","type beat","instrumental",s&&s.toLowerCase()].filter(Boolean),u=[...new Set(d.map(y=>y.toLowerCase()))],f=0,g=u.filter(y=>(f+=y.length+1)<=480);return{title:l.slice(0,100),description:h.join(`
`),tags:g}}typeof window<"u"&&(window.clipTools={editPlan:gM,shotAt:bM,pulse:xM,levelAt:_M,analyseMotion:yM,centreOf:Hm,smoothPath:km,pathAt:vM,cropRect:MM,battleOrder:EM,typeBeatText:SM});var hn=window.stageApi,Xr=document.getElementById("glCanvas"),Be=window.gl3d={active:!1,flying:!1,clashHits:[],gpuInfo:null,fps:0,quality:"auto",lowQuality:!1},dn;if(window.SAFE_MODE)dn=null;else try{dn=new ci({canvas:Xr,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{dn=null}if(dn&&dn.getContext()){Be.active=!0;let i=dn.getContext(),e=i.getExtension("WEBGL_debug_renderer_info");Be.gpuInfo={renderer:e?i.getParameter(e.UNMASKED_RENDERER_WEBGL):i.getParameter(i.RENDERER),vendor:e?i.getParameter(e.UNMASKED_VENDOR_WEBGL):i.getParameter(i.VENDOR),webgl:dn.capabilities.isWebGL2?"WebGL 2":"WebGL 1",maxTexture:dn.capabilities.maxTextureSize},TM()}function TM(){dn.setClearColor(0,0),dn.toneMapping=Qn;let i=new Nn;i.fog=new Aa(329483,.045);let e=new jt(52,1.6,.05,200),t=new Zs(dn);t.addPass(new $s(i,e));let n=new Vi(new he(512,512),.6,.45,.32);t.addPass(n),t.addPass(new Za),i.add(new tc(7043737,.55));let s=new jn(16769712,40,40);s.position.set(3,6,-4),i.add(s);let r=new jn(3718648,30,40);r.position.set(-5,3,6),i.add(r);let a=7,o=new ot;i.add(o);let c=new $(new Bi(a+1,96),new Pt({color:660514,transparent:!0,opacity:.55,depthWrite:!1}));c.rotation.x=-Math.PI/2,c.position.y=-.002,o.add(c);let l=new Zt({color:3718648,transparent:!0,opacity:.22}),h=new Zt({color:13938487,transparent:!0,opacity:.6});[1,2,4,8,16,32].forEach(C=>{let L=hn.distToR(C),N=[];for(let V=0;V<=128;V++){let K=V/128*Math.PI*2;N.push(new A(L*Math.sin(K),0,L*Math.cos(K)))}o.add(new tn(new Ye().setFromPoints(N),C===2?h:l))});let d=[];for(let C=0;C<360;C+=30){let L=C*Math.PI/180;d.push(new A(0,0,0),new A(a*Math.sin(L),0,a*Math.cos(L)))}o.add(new Un(new Ye().setFromPoints(d),new Zt({color:3718648,transparent:!0,opacity:.08})));let u=new Float32Array(1800*3);for(let C=0;C<1800;C++){let L=new A().randomDirection().multiplyScalar(60+Math.random()*60);L.y=Math.abs(L.y)*.8+2,u.set([L.x,L.y,L.z],C*3)}let f=new Xn(new Ye().setAttribute("position",new St(u,3)),new gi({color:12572415,size:.18,transparent:!0,opacity:.7,fog:!1}));i.add(f);let g=new ot;i.add(g);let y=new it({color:15067115,emissive:10134706,emissiveIntensity:.35,roughness:.4}),m=new $(new It(.16,24,16),y);m.position.y=.25,g.add(m);let p=new $(new Qi(.035,.12,12),y);p.rotation.x=Math.PI/2,p.position.set(0,.25,.18),g.add(p);let b=new $(new Es(.19,.022,8,32,Math.PI),new it({color:3718648,emissive:3718648,emissiveIntensity:1.2}));b.position.y=.25,b.rotation.y=Math.PI/2,g.add(b);let _=new Un(new Ir(new It(hn.distToR(2),24,12)),new Zt({color:3718648,transparent:!0,opacity:.12}));g.add(_);let x=new Un(new Ye,new Zt({color:13938487,transparent:!0,opacity:.32}));i.add(x);let E="",S=new tn(new Ye,new Ua({color:16763213,dashSize:.25,gapSize:.15}));i.add(S);let R="",v=new Zt({color:16728128}),w=[],P=new ot,D=new it({color:15910811,emissive:7027999,emissiveIntensity:.25,roughness:.55,metalness:.05}),H=new $(new Gt(.09,.03,.1),D);P.add(H);let k=[];[-.033,-.011,.011,.033].forEach((C,L)=>{let N=new ot;N.position.set(C,0,.05);let V=new $(new Tr(.009,.045-Math.abs(L-1.5)*.006,4,8),D);V.rotation.x=Math.PI/2,V.position.z=.03,N.add(V),P.add(N),k.push(N)});let U=new ot;U.position.set(-.05,0,0);let G=new $(new Tr(.01,.035,4,8),D);G.rotation.z=Math.PI/2.6,G.position.set(-.02,0,.02),U.add(G),P.add(U);let Q=new tn(new Ye().setFromPoints([new A,new A]),new Zt({color:16765562,transparent:!0,opacity:.85}));i.add(Q),Q.visible=!1,e.add(P),i.add(e),P.position.set(.2,-.1,-.5),P.rotation.set(-.35,.25,.1),P.scale.setScalar(.72);let Y=["auto","manta","phoenix","jellyfish","serpent","fireflies","orb","whale","dragon","owl","butterfly","octopus","koi","comet","crystal"];Be.creatureNames={auto:"Auto",manta:"Manta ray",phoenix:"Phoenix",jellyfish:"Jellyfish",serpent:"Serpent",fireflies:"Firefly swarm",orb:"Orb guardian",whale:"Whale",dragon:"Dragon",owl:"Owl",butterfly:"Butterfly",octopus:"Octopus",koi:"Koi fish",comet:"Comet",crystal:"Crystal"};function me(C){if((C.width||1)>1.55)return"jellyfish";let L=C.tone||1e3;return L<220?"manta":L<650?"serpent":L<2600?"phoenix":"fireflies"}let J=(C,L=1.6)=>new it({color:C,emissive:C,emissiveIntensity:L,roughness:.35,metalness:.1});function se(C,L,N,V,K=.035){let be=new Pt({color:16777215}),ue=new Pt({color:328965});[-1,1].forEach(Ee=>{let ce=new $(new It(K,12,8),be);ce.position.set(L*Ee,N,V),C.add(ce);let ie=new $(new It(K*.5,8,6),ue);ie.position.set(L*Ee,N,V+K*.75),C.add(ie)})}function re(C,L){let N=new Hi;return N.moveTo(0,0),N.quadraticCurveTo(C*.5,L*.9,C,L*.1),N.quadraticCurveTo(C*.55,-L*.2,0,-L*.5),new Jo(N)}function je(C,L){let N=new ot,V={kind:C},K=J(L),be=J(L,.6);if(K.side=be.side=Tn,C==="manta"){let ie=new $(new It(.32,24,12),K);ie.scale.set(1,.28,1.25),N.add(ie),V.wings=[-1,1].map(oe=>{let ve=new $(re(.75,.7),be);ve.rotation.x=-Math.PI/2,ve.scale.x=oe;let ge=new ot;return ge.add(ve),ge.position.x=oe*.18,N.add(ge),ge});let xe=new $(new Qi(.03,.8,8),be);xe.rotation.x=-Math.PI/2,xe.position.z=-.75,N.add(xe),se(N,.13,.07,.33)}else if(C==="phoenix"){let ie=new $(new It(.16,20,12),K);ie.scale.set(.8,.8,1.5),N.add(ie);let xe=new $(new It(.1,16,12),K);xe.position.set(0,.07,.25),N.add(xe);let oe=new $(new Qi(.035,.12,8),J(16765562,2));oe.rotation.x=Math.PI/2,oe.position.set(0,.06,.37),N.add(oe),V.wings=[-1,1].map(ve=>{let ge=new $(re(.65,.32),be);ge.rotation.x=-Math.PI/2,ge.scale.x=ve;let Re=new ot;return Re.add(ge),Re.position.x=ve*.1,N.add(Re),Re}),V.tail=[-.12,0,.12].map(ve=>{let ge=new $(new On(.06,.45),be);return ge.position.z=-.38,ge.rotation.set(-Math.PI/2,0,ve),N.add(ge),ge}),se(N,.05,.11,.31,.025)}else if(C==="jellyfish"){let ie=J(L,1.2);ie.transparent=!0,ie.opacity=.75;let xe=new $(new It(.34,28,14,0,Math.PI*2,0,Math.PI/2),ie);N.add(xe),V.bell=xe,V.tentacles=[];for(let oe=0;oe<9;oe++){let ve=oe/9*Math.PI*2,ge=14,Re=new Float32Array(ge*3),Bt=new Ye().setAttribute("position",new St(Re,3)),nt=new tn(Bt,new Zt({color:L,transparent:!0,opacity:.8}));nt.userData={a:ve,n:ge},N.add(nt),V.tentacles.push(nt)}}else if(C==="serpent"){V.segs=[];for(let xe=0;xe<11;xe++){let oe=new $(new It(.11*(1-xe*.065),14,10),xe===0?K:be);N.add(oe),V.segs.push(oe)}let ie=new ot;se(ie,.05,.05,.07,.022),V.segs[0].add(ie)}else if(C==="fireflies"){let xe=new Float32Array(210),oe=[];for(let ge=0;ge<70;ge++)oe.push([Math.random()*6.28,Math.random()*6.28,.2+Math.random()*.35,.5+Math.random()]);let ve=new Xn(new Ye().setAttribute("position",new St(xe,3)),new gi({color:L,size:.07,transparent:!0,opacity:.95,blending:yn,depthWrite:!1}));N.add(ve),V.swarm={pts:ve,seeds:oe},N.add(new $(new It(.05,10,8),K))}else if(C==="whale"){let ie=new $(new It(.3,24,14),K);ie.scale.set(.8,.65,1.6),N.add(ie);let xe=new $(new It(.28,20,10),J(14870768,.5));xe.scale.set(.7,.4,1.4),xe.position.y=-.08,N.add(xe),V.wings=[-1,1].map(ve=>{let ge=new $(re(.28,.16),be);ge.rotation.x=-Math.PI/2,ge.scale.x=ve;let Re=new ot;return Re.add(ge),Re.position.set(ve*.2,-.08,.12),N.add(Re),Re});let oe=new ot;[-1,1].forEach(ve=>{let ge=new $(re(.26,.16),be);ge.rotation.x=-Math.PI/2,ge.scale.x=ve,oe.add(ge)}),oe.position.z=-.55,N.add(oe),V.fluke=oe,se(N,.2,.02,.32,.028)}else if(C==="dragon"){V.segs=[];for(let oe=0;oe<9;oe++){let ve=new $(new It(.12*(1-oe*.08),14,10),oe===0?K:be);N.add(ve),V.segs.push(ve)}let ie=V.segs[0];[-1,1].forEach(oe=>{let ve=new $(new Qi(.02,.12,6),J(16765562,1.8));ve.position.set(oe*.05,.1,-.02),ve.rotation.x=-.5,ie.add(ve)});let xe=new ot;se(xe,.05,.04,.08,.022),ie.add(xe),V.wings=[-1,1].map(oe=>{let ve=new $(re(.6,.45),be);ve.rotation.x=-Math.PI/2,ve.scale.x=oe;let ge=new ot;return ge.add(ve),ge.position.set(oe*.08,.05,-.15),N.add(ge),ge})}else if(C==="owl"){let ie=new $(new It(.2,20,14),K);ie.scale.set(1,1.25,.9),N.add(ie);let xe=new $(new Bi(.15,24),J(15857145,.4));xe.position.set(0,.08,.17),N.add(xe),[-1,1].forEach(oe=>{let ve=new $(new Qi(.04,.1,6),K);ve.position.set(oe*.11,.27,.02),N.add(ve)}),V.wings=[-1,1].map(oe=>{let ve=new $(re(.5,.3),be);ve.rotation.x=-Math.PI/2,ve.scale.x=oe;let ge=new ot;return ge.add(ve),ge.position.set(oe*.15,.02,0),N.add(ge),ge}),se(N,.06,.1,.18,.045)}else if(C==="butterfly"){let ie=new $(new Tr(.03,.3,4,10),K);ie.rotation.x=Math.PI/2,N.add(ie);let xe=J(L,1);xe.side=Tn,xe.transparent=!0,xe.opacity=.85,V.wings=[-1,1].map(oe=>{let ve=new ot,ge=new $(new Bi(.28,24),xe);ge.scale.set(1,.75,1),ge.rotation.x=-Math.PI/2,ge.position.set(oe*.26,0,.08),ve.add(ge);let Re=new $(new Bi(.18,20),xe);return Re.rotation.x=-Math.PI/2,Re.position.set(oe*.18,0,-.14),ve.add(Re),N.add(ve),ve}),[-1,1].forEach(oe=>{let ve=new $(new on(.004,.004,.18),K);ve.position.set(oe*.04,.06,.24),ve.rotation.set(.9,0,oe*-.3),N.add(ve)})}else if(C==="octopus"){let ie=new $(new It(.24,24,16),K);ie.scale.set(1,1.2,1),ie.position.y=.12,N.add(ie),V.bell=ie,V.tentacles=[];for(let xe=0;xe<8;xe++){let oe=xe/8*Math.PI*2,ve=16,ge=new Float32Array(ve*3),Re=new Ye().setAttribute("position",new St(ge,3)),Bt=new tn(Re,new Zt({color:L}));Bt.userData={a:oe,n:ve,curl:!0},N.add(Bt),V.tentacles.push(Bt)}se(N,.09,.12,.2,.04)}else if(C==="koi"){V.segs=[];for(let oe=0;oe<7;oe++){let ve=new $(new It(.13*(1-oe*.11),16,10),oe%2?J(16317180,.6):K);ve.scale.set(.8,.7,1.2),N.add(ve),V.segs.push(ve)}let ie=new $(re(.18,.2),be);ie.rotation.set(0,Math.PI/2,0),V.segs[6].add(ie),V.koiTail=ie;let xe=new ot;se(xe,.07,.03,.08,.02),V.segs[0].add(xe)}else if(C==="comet"){let ie=new $(new Cr(.13,1),K);N.add(ie),V.cage=ie;let xe=90,oe=new Float32Array(xe*3),ve=[];for(let Re=0;Re<xe;Re++)ve.push([Math.random(),(Math.random()-.5)*2,(Math.random()-.5)*2,.6+Math.random()]);let ge=new Xn(new Ye().setAttribute("position",new St(oe,3)),new gi({color:L,size:.06,transparent:!0,opacity:.9,blending:yn,depthWrite:!1}));N.add(ge),V.trail={pts:ge,seeds:ve}}else if(C==="crystal"){let ie=new $(new Fa(.26,0),K);ie.scale.set(.7,1.3,.7),N.add(ie),V.cage=ie,V.shards=[0,1,2,3,4].map(xe=>{let oe=new $(new Fa(.06,0),be);return oe.userData.a=xe/5*Math.PI*2,N.add(oe),oe})}else{let ie=new $(new It(.16,20,14),K);N.add(ie);let xe=new $(new Cr(.3,1),new Pt({color:L,wireframe:!0,transparent:!0,opacity:.5}));N.add(xe),V.cage=xe,se(N,.05,.04,.14,.03)}let ue=new $(new Bi(.4,32),new Pt({color:L,transparent:!0,opacity:.09,depthWrite:!1}));ue.rotation.x=-Math.PI/2,V.shadow=ue;let Ee=new tn(new Ye().setFromPoints([new A,new A]),new Ua({color:9741240,dashSize:.05,gapSize:.05,transparent:!0,opacity:.5}));V.heightLine=Ee;let ce=new $(new It(.55,8,6),new Pt({visible:!1}));return N.add(ce),V.hit=ce,V.mats=[K,be],{group:N,parts:V}}let Ae=new Map;function _t(C){if(C.self)return new Oe(16101931);let L=Math.max(0,Math.min(1,Math.log((C.tone||1e3)/60)/Math.log(8e3/60))),N=L<.1?L*180:70+(L-.1)/.9*200;return new Oe().setHSL(N/360,.85,.58)}function yt(C){let L=new Set;C.forEach(N=>{let V=N.self?"self":"s"+N.slot;L.add(V);let K=N.creature>0&&Y[N.creature]?Y[N.creature]:me(N),be=_t(N),ue=be.getHexString(),Ee=Ae.get(V);if(!Ee||Ee.kind!==K||Ee.colourKey!==ue){Ee&&(i.remove(Ee.group),i.remove(Ee.parts.shadow),i.remove(Ee.parts.heightLine));let ce=je(K,be);Ee={group:ce.group,parts:ce.parts,kind:K,colourKey:ue,pos:null},i.add(Ee.group),i.add(Ee.parts.shadow),i.add(Ee.parts.heightLine),Ae.set(V,Ee)}Ee.obj=N});for(let[N,V]of Ae)L.has(N)||(i.remove(V.group),i.remove(V.parts.shadow),i.remove(V.parts.heightLine),Ae.delete(N))}function vt(C,L,N){let V=C.obj,K=C.parts,be=new A(...hn.worldPos(V.az,V.el,V.dist));C.pos?C.pos.lerp(be,Math.min(1,N*10)):C.pos=be.clone();let ue=Math.max(0,Math.min(1,((V.lufs??-40)+50)/44)),Ee=Math.sin(L*1.3+(V.slot||0))*.05;C.group.position.copy(C.pos).add(new A(0,.15+Ee,0));let ce=new A(-C.pos.x,0,-C.pos.z);ce.lengthSq()>1e-4&&(C.group.rotation.y=Math.atan2(ce.x,ce.z));let ie=.75+.6*ue,xe=.75+.35*(V.width??1);C.group.scale.set(ie*xe,ie,ie),K.mats.forEach((ge,Re)=>ge.emissiveIntensity=(Re?.5:1.2)+1.6*ue);let oe=2+7*ue;if(K.wings&&K.wings.forEach((ge,Re)=>ge.rotation.z=(Re?-1:1)*Math.sin(L*oe)*(K.kind==="manta"?.45:.9)),K.tail&&K.tail.forEach((ge,Re)=>ge.rotation.y=Math.sin(L*3+Re)*.25),K.bell){let ge=1+.12*Math.sin(L*(2+3*ue));K.bell.scale.set(ge,1/ge,ge)}if(K.tentacles&&K.tentacles.forEach(ge=>{let{a:Re,n:Bt}=ge.userData,nt=ge.geometry.attributes.position.array;if(ge.userData.curl){for(let et=0;et<Bt;et++){let $t=et/(Bt-1),an=.18+$t*.3,fi=Math.sin(L*1.6+Re*2+$t*3)*.35*$t;nt[et*3]=Math.cos(Re+fi)*an,nt[et*3+1]=-$t*.55+Math.sin(L*2+et*.6+Re)*.04+$t*$t*.2,nt[et*3+2]=Math.sin(Re+fi)*an}ge.geometry.attributes.position.needsUpdate=!0;return}for(let et=0;et<Bt;et++){let $t=et/(Bt-1);nt[et*3]=Math.cos(Re)*.24*(1-$t*.4)+Math.sin(L*2+et*.5+Re)*.05*$t,nt[et*3+1]=-$t*.85,nt[et*3+2]=Math.sin(Re)*.24*(1-$t*.4)+Math.cos(L*1.7+et*.4)*.05*$t}ge.geometry.attributes.position.needsUpdate=!0}),K.segs&&K.segs.forEach((ge,Re)=>ge.position.set(Math.sin(L*3-Re*.6)*.12*(Re/10+.2),Math.sin(L*2-Re*.4)*.03,-Re*.11)),K.swarm){let ge=K.swarm.pts.geometry.attributes.position.array;K.swarm.seeds.forEach(([Re,Bt,nt,et],$t)=>{let an=L*et*(1+ue);ge[$t*3]=Math.cos(Re+an)*nt*Math.cos(Bt+an*.7),ge[$t*3+1]=Math.sin(Bt+an*.9)*nt*.7,ge[$t*3+2]=Math.sin(Re+an)*nt*Math.cos(Bt+an*.5)}),K.swarm.pts.geometry.attributes.position.needsUpdate=!0}if(K.fluke&&(K.fluke.rotation.x=Math.sin(L*oe*.5)*.35),K.koiTail&&(K.koiTail.rotation.y=Math.PI/2+Math.sin(L*oe)*.5),K.trail){let ge=K.trail.pts.geometry.attributes.position.array;K.trail.seeds.forEach(([Re,Bt,nt,et],$t)=>{let an=(Re+L*.35*et*(1+ue))%1;ge[$t*3]=Bt*an*.12,ge[$t*3+1]=nt*an*.12,ge[$t*3+2]=-an*(.6+.8*ue)}),K.trail.pts.geometry.attributes.position.needsUpdate=!0}K.shards&&K.shards.forEach(ge=>{let Re=ge.userData.a+L*(.6+ue);ge.position.set(Math.cos(Re)*.38,Math.sin(L*1.5+ge.userData.a)*.12,Math.sin(Re)*.38),ge.rotation.y+=N*2}),K.cage&&(K.cage.rotation.y+=N*(.5+ue*2),K.cage.rotation.x+=N*.3),K.shadow.position.set(C.pos.x,.003,C.pos.z),K.shadow.scale.setScalar(.6+.5*(V.width??1)),K.heightLine.geometry.attributes.position.array.set([C.pos.x,0,C.pos.z,C.group.position.x,C.group.position.y,C.group.position.z]),K.heightLine.geometry.attributes.position.needsUpdate=!0,K.heightLine.computeLineDistances()}let q={pos:new A,yaw:0,pitch:0,keys:{},speed:2.6};Be.enterFly=()=>{Be.flying||(Be.flying=!0,q.pos.copy(e.position),q.yaw=hn.cam.yaw,q.pitch=-.35,hn.flash("\u2708 FLY: WASD move \xB7 Q/E down/up \xB7 Shift fast \xB7 drag to look \xB7 click a creature to grab \xB7 wheel pull/push \xB7 Esc exit"))},Be.exitFly=()=>{Be.flying&&(Be.flying=!1,q.keys={},hn.flash("Orbit view"))},window.addEventListener("keydown",C=>{if(!Be.flying)return;let L=C.key.toLowerCase();"wasdqe".includes(L)&&L.length===1&&(q.keys[L]=!0,C.stopImmediatePropagation(),C.preventDefault()),C.key==="Shift"&&(q.keys.shift=!0)},!0),window.addEventListener("keyup",C=>{let L=C.key.toLowerCase();L.length===1&&(q.keys[L]=!1),C.key==="Shift"&&(q.keys.shift=!1)},!0),Be.look=(C,L)=>{q.yaw+=C*.006,q.pitch=Math.max(-1.45,Math.min(1.45,q.pitch-L*.005))};function le(C){let L=Xr.clientWidth||560,N=Xr.clientHeight||360;if(e.aspect=L/N,Be.flying){let V=new A(Math.sin(q.yaw)*Math.cos(q.pitch),Math.sin(q.pitch),Math.cos(q.yaw)*Math.cos(q.pitch)),K=new A(Math.cos(q.yaw),0,-Math.sin(q.yaw)),be=new A,ue=q.keys;ue.w&&be.add(V),ue.s&&be.sub(V),ue.d&&be.add(K),ue.a&&be.sub(K),ue.e&&(be.y+=1),ue.q&&(be.y-=1),we.move&&be.add(V.clone().multiplyScalar(-we.move[1])).add(K.clone().multiplyScalar(we.move[0])),we.updown&&(be.y+=we.updown),be.lengthSq()>0&&q.pos.addScaledVector(be.normalize(),C*q.speed*(ue.shift||we.fast?3:1)),q.pos.y=Math.max(.15,Math.min(12,q.pos.y)),e.position.copy(q.pos),e.lookAt(q.pos.clone().add(V))}else if(Be.globe){let V=hn.cam,K=.3,be=2.4/Math.max(.6,Math.min(1.6,V.zoom)),ue=Math.cos(K);e.position.set(0,be*Math.sin(K),-be*ue),e.lookAt(0,0,0)}else{let V=hn.vizMode()===1,K=hn.cam,be=V?1.48:K.pitch,ue=V?0:K.yaw,Ee=(V?12.5:8.6)/K.zoom,ce=Math.cos(be),ie=new A(0,V?0:.5,V?.4:1.8);e.position.set(ie.x-Ee*Math.sin(ue)*ce,ie.y+Ee*Math.sin(be),ie.z-Ee*Math.cos(ue)*ce),e.lookAt(ie)}e.updateProjectionMatrix(),e.updateMatrixWorld()}let we={move:null,updown:0,fast:!1,prev:{}};function ht(C){let L=navigator.getGamepads?Array.from(navigator.getGamepads()).filter(Boolean):[];if(we.move=null,we.updown=0,we.fast=!1,!L.length)return;let N=L[0],V=oe=>Math.abs(oe)<.15?0:oe,K=V(N.axes[0]||0),be=V(N.axes[1]||0),ue=V(N.axes[2]||0),Ee=V(N.axes[3]||0),ce=oe=>N.buttons[oe]&&N.buttons[oe].pressed,ie=oe=>N.buttons[oe]?N.buttons[oe].value:0,xe=oe=>ce(oe)&&!we.prev[oe];!Be.flying&&(K||be||ue||Ee)&&Be.enterFly(),xe(9)&&(Be.flying?Be.exitFly():Be.enterFly()),Be.flying&&(we.move=[K,be],q.yaw+=ue*C*2.2,q.pitch=Math.max(-1.45,Math.min(1.45,q.pitch-Ee*C*1.8)),we.updown=ie(7)-ie(6),we.fast=ce(10),xe(0)&&(pe?fe():te()),xe(1)&&(pe&&fe(),Be.exitFly()),pe&&(ce(4)&&(De=Math.max(.6,De-C*2.5)),ce(5)&&(De=Math.min(a,De+C*2.5)),ce(12)&&hn.nudgeWidth(pe,.6*C),ce(13)&&hn.nudgeWidth(pe,-.6*C))),N.buttons.forEach((oe,ve)=>we.prev[ve]=oe.pressed)}let pe=null,De=2,ft=0;function te(){let C=new ss;C.setFromCamera(new he(0,0),e);let L=Pe(C);L&&(pe=L,De=e.position.distanceTo(_e(L).group.position),hn.beginHold(L))}function fe(){pe&&hn.endHold(pe),pe=null}function _e(C){return Ae.get(C.self?"self":"s"+C.slot)}let Me=new ss;function Te(C,L){return new he(C/(Xr.clientWidth||1)*2-1,-(L/(Xr.clientHeight||1))*2+1)}function Pe(C){let L=null,N=1/0;for(let V of Ae.values()){let K=C.intersectObject(V.parts.hit,!1)[0];K&&K.distance<N&&(N=K.distance,L=V.obj)}return L}Be.pick=(C,L)=>Be.globe?null:(Me.setFromCamera(Te(C,L),e),Pe(Me)),Be.floorHit=(C,L)=>{Me.setFromCamera(Te(C,L),e);let N=new A;return Me.ray.intersectPlane(new Wn(new A(0,1,0),0),N)?[N.x,0,N.z]:null};let He=null;Be.beginMouseHold=C=>{let L=_e(C);He=L?e.position.distanceTo(L.group.position):3},Be.endMouseHold=()=>{He=null},Be.pull=C=>{He!==null&&(He=Math.max(.6,Math.min(14,He*(C>0?1.08:1/1.08))))};function st(C){let L=Math.max(.05,C.length());return{az:Math.atan2(C.x,C.z)*180/Math.PI,el:Math.max(-90,Math.min(90,Math.asin(Math.max(-1,Math.min(1,C.y/L)))*180/Math.PI)),dist:hn.rToDist(Math.min(a,L))}}Be.dragTarget=(C,L)=>{if(!Be.flying||He===null)return null;Me.setFromCamera(Te(C,L),e);let N=Me.ray.origin.clone().addScaledVector(Me.ray.direction,He);return N.y-=.15,st(N)};function lt(C,L,N){let V=C.clone().project(e);return V.z>1?null:{x:(V.x+1)/2*L,y:(1-V.y)/2*N}}Be.drawOverlay=(C,L,N)=>{let V=[],K=(ue,Ee,ce,ie,xe,oe)=>{C.font=(oe?"bold ":"")+"10px monospace";let ve=C.measureText(ue).width+12,ge=15,Re=ce;for(let Bt=0;Bt<6;Bt++){let nt=V.find(et=>Ee-ve/2<et.x+et.w&&Ee+ve/2>et.x&&Re-ge<et.y+et.h&&Re>et.y);if(!nt)break;Re=nt.y+nt.h+ge+1}return V.push({x:Ee-ve/2,y:Re-ge,w:ve,h:ge}),C.fillStyle=ie,C.beginPath(),C.roundRect?C.roundRect(Ee-ve/2,Re-ge,ve,ge,7):C.rect(Ee-ve/2,Re-ge,ve,ge),C.fill(),C.fillStyle=xe,C.textAlign="center",C.fillText(ue,Ee,Re-4),C.textAlign="left",{x:Ee-ve/2,y:Re-ge,w:ve,h:ge}};if(Be.globe){let ue=Math.min(L,N)/2,Ee=Math.max(8,Math.min(12,ue/14));C.font=`600 ${Ee}px PlateFont, 'Arial Narrow', sans-serif`,C.textAlign="center";let ce=[];[...Fe.values()].map(ie=>({n:ie,p:lt(ie.pos.clone().applyMatrix4(bn.matrixWorld),L,N)})).filter(ie=>ie.p).sort((ie,xe)=>ie.p.y-xe.p.y).forEach(({n:ie,p:xe})=>{let oe=ie.obj,ve=(oe.name||oe.module||"").toUpperCase().slice(0,18),ge=C.measureText(ve).width+6,Re=xe.y-Ee-1;xe.x=Math.max(L/2-ue*.86+ge/2,Math.min(L/2+ue*.86-ge/2,xe.x));for(let Bt=0;Bt<8;Bt++){let nt=ce.find(et=>Math.abs(et.x-xe.x)<(et.w+ge)/2&&Math.abs(et.y-Re)<12);if(!nt)break;Re=nt.y-13}ce.push({x:xe.x,y:Re,w:ge}),Math.abs(Re-(xe.y-12))>2&&(C.strokeStyle="rgba(255,210,150,0.35)",C.lineWidth=1,C.beginPath(),C.moveTo(xe.x,xe.y-4),C.lineTo(xe.x,Re+2),C.stroke()),C.fillStyle="rgba(0,0,0,0.6)",C.fillText(ve,xe.x+1,Re+1),C.fillStyle=oe.self?"#FFE2A8":"rgba(190,230,255,0.95)",C.fillText(ve,xe.x,Re)}),C.textAlign="left",Be.clashHits=[];return}[...Ae.values()].map(ue=>({c:ue,p:lt(ue.group.position.clone().add(new A(0,-.55,0)),L,N),d:e.position.distanceTo(ue.group.position)})).filter(ue=>ue.p).sort((ue,Ee)=>ue.d-Ee.d).forEach(({c:ue,p:Ee})=>{let ce=ue.obj;K(((ce.name||ce.module||"")+(ce.self?" (you)":"")).slice(0,26),Ee.x,Ee.y+16,"rgba(5,7,10,0.72)",ce.self?"#F5D27A":"rgba(229,231,235,0.92)",ce.self)}),Be.clashHits=[],cu.forEach(ue=>{let Ee=_e(ue.a),ce=_e(ue.b);if(!Ee||!ce)return;let ie=Ee.group.position.clone().add(ce.group.position).multiplyScalar(.5).add(new A(0,.75,0)),xe=lt(ie,L,N);if(!xe)return;let oe=K(`\u26A0 CLASH ${ue.band} \xB7 CLICK TO UNMASK`,xe.x,xe.y,"rgba(127,29,29,0.95)","#fff",!0);Be.clashHits.push(Object.assign(oe,{clash:ue}))}),Be.flying&&(C.strokeStyle="rgba(245,210,122,0.85)",C.lineWidth=1.5,C.beginPath(),C.arc(L/2,N/2,7,0,Math.PI*2),C.moveTo(L/2-13,N/2),C.lineTo(L/2-9,N/2),C.moveTo(L/2+9,N/2),C.lineTo(L/2+13,N/2),C.stroke(),C.fillStyle="rgba(56,189,248,0.85)",C.font="bold 10px monospace",C.fillText("\u2708 FLYING \xB7 WASD \xB7 Q/E \xB7 drag to look \xB7 click to grab \xB7 Esc",12,N-92))};let F=(new URLSearchParams(location.search).get("module")||"").toLowerCase(),dt=new ot;i.add(dt);let Tt=new Zt({color:16747036,transparent:!0,opacity:.85,blending:yn,depthWrite:!1}),I=new Zt({color:3718648,transparent:!0,opacity:.6,blending:yn,depthWrite:!1}),M=F.includes("bunker")?"cube":F.includes("orbit")?"dome":F.includes("aether")?"spectral":"ring",z=null,j=[],ne=null,Se=[],Ce=0;if(M==="cube"){dt.position.set(0,2.5,7.2),dt.scale.setScalar(1.35),dt.add(new Un(new wr(new Gt(2.4,1.4,1.4)),Tt)),z=new tn(new Ye().setAttribute("position",new St(new Float32Array(384),3)),I),dt.add(z);for(let C=0;C<12;C++){let L=new $(new Gt(.14,1,.14),new Pt({color:16747036,transparent:!0,opacity:.4,blending:yn,depthWrite:!1}));L.position.set(-1.05+C*.19,-.7,.55),dt.add(L),j.push(L)}}else if(M==="dome"){ne=new $(new It(a+.6,48,24,0,Math.PI*2,0,Math.PI/2),new Pt({color:2282478,transparent:!0,opacity:.05,side:Tn,depthWrite:!1,blending:yn})),i.add(ne);let C=new Un(new Ir(new It(a+.6,24,8,0,Math.PI*2,0,Math.PI/2)),I);C.material=I.clone(),C.material.opacity=.12,i.add(C);for(let L=0;L<3;L++){let N=new tn(new Ye().setFromPoints(new Ms(0,0,1.2+L*.5,1.2+L*.5).getPoints(96).map(V=>new A(V.x,0,V.y))),Tt);N.rotation.set(.4*(L+1),L,0),dt.add(N)}dt.position.set(0,3.2,6.5),dt.scale.setScalar(.8)}else if(M==="spectral"){dt.position.set(0,.6,7.4);for(let C=0;C<18;C++){let L=new tn(new Ye().setAttribute("position",new St(new Float32Array(108),3)),C?I:Tt);dt.add(L),Se.push(L)}}else{dt.position.set(0,3.1,6.8);for(let C=0;C<2;C++){let L=new tn(new Ye().setFromPoints(new Ms(0,0,.9+C*.35,.9+C*.35).getPoints(96).map(N=>new A(N.x,N.y,0))),C?I:Tt);dt.add(L)}}let ee={cube:{w:2.2,h:.09,y:-1.25,z:.75},ring:{w:1.4,h:.05,y:0,z:.05},dome:{w:2.6,h:.1,y:-1.4,z:0},spectral:{w:8,h:.12,y:0,z:-.4}}[M],ae=64,Ie=new ot;Ie.position.set(0,ee.y,ee.z),dt.add(Ie);let Qe=(C,L)=>{let N=new tn(new Ye().setAttribute("position",new St(new Float32Array(C*3),3)),L);return Ie.add(N),N},ze=new Zt({color:16765562,transparent:!0,opacity:1,blending:yn,depthWrite:!1}),Ue=new Zt({color:8246268,transparent:!0,opacity:.7,blending:yn,depthWrite:!1}),rt=new Zt({color:9741240,transparent:!0,opacity:.25,depthWrite:!1}),ut=new Zt({color:3718648,transparent:!0,opacity:.35,blending:yn,depthWrite:!1}),Mt=Qe(ae,ze),B=Qe(ae,Ue),Ne=Qe(ae,ut);Qe(2,rt).geometry.attributes.position.array.set([-ee.w/2,0,0,ee.w/2,0,0]);let Le=new Ye;Le.setAttribute("position",new St(new Float32Array(ae*2*3),3));let We=[];for(let C=0;C<ae-1;C++){let L=C*2;We.push(L,L+1,L+2,L+1,L+3,L+2)}Le.setIndex(We);let ye=new Pt({color:16747036,transparent:!0,opacity:.18,side:Tn,blending:yn,depthWrite:!1});Ie.add(new $(Le,ye));let $e=new Float32Array(ae),Je=new Float32Array(ae),Ht=C=>ee.w/2-ee.w*C/(ae-1),Nt=C=>Math.max(-14,Math.min(14,C))*ee.h;function ui(C){let L=window._respCurve,N=1-Math.exp(-C/.12),V=Mt.geometry.attributes.position.array,K=B.geometry.attributes.position.array,be=Le.attributes.position.array,ue=0;for(let ce=0;ce<ae;ce++){let ie=L&&L.l&&L.l[Math.round(ce*(L.l.length-1)/(ae-1))]||0,xe=L&&L.r&&L.r[Math.round(ce*(L.r.length-1)/(ae-1))]||0;$e[ce]+=(ie-$e[ce])*N,Je[ce]+=(xe-Je[ce])*N,ue=Math.max(ue,Math.abs($e[ce]-Je[ce])),V.set([Ht(ce),Nt($e[ce]),.01],ce*3),K.set([Ht(ce),Nt(Je[ce]),-.01],ce*3),be.set([Ht(ce),0,0,Ht(ce),Nt($e[ce]),0],ce*6)}B.visible=ue>.3,Mt.geometry.attributes.position.needsUpdate=!0,B.geometry.attributes.position.needsUpdate=!0,Le.attributes.position.needsUpdate=!0;let Ee=(window._scope||{}).spec;if(Ee&&Ee.length){let ce=Ne.geometry.attributes.position.array;for(let ie=0;ie<ae;ie++){let xe=Ee[Math.floor(ie*(Ee.length-1)/(ae-1))]??-90;ce.set([Ht(ie),Math.max(-14,(xe+60)/4)*ee.h,-.02],ie*3)}Ne.geometry.attributes.position.needsUpdate=!0}}Be.ribbon=()=>({l:Array.from($e),visibleR:B.visible});function Ei(C,L){ui(L),Ie.rotation.y=-dt.rotation.y;let N=window._scope||{};if(dt.rotation.y=M==="cube"?Math.sin(C*.3)*.35:M==="ring"?C*.4:dt.rotation.y,M==="dome"&&dt.children.forEach((V,K)=>{V.rotation.z+=L*(.2+K*.15)}),z&&N.lr&&N.lr.length){let V=z.geometry.attributes.position.array,K=128,be=Math.max(1,Math.floor(N.lr.length/2/K));for(let ue=0;ue<K;ue++){let Ee=N.lr[ue*be*2]||0;V[ue*3]=-1.15+2.3*ue/(K-1),V[ue*3+1]=Math.max(-.65,Math.min(.65,Ee*1.6)),V[ue*3+2]=Math.sin(ue*.2+C)*.15}z.geometry.attributes.position.needsUpdate=!0}if(j.length&&N.spec&&j.forEach((V,K)=>{let be=N.spec[Math.min(N.spec.length-1,K)]??-90,ue=Math.max(.05,(be+70)/60);V.scale.y=ue,V.position.y=-.7+ue/2}),Se.length&&N.spec&&(Ce+=L)>.08){Ce=0;for(let K=Se.length-1;K>0;K--)Se[K].geometry.attributes.position.array.set(Se[K-1].geometry.attributes.position.array);let V=Se[0].geometry.attributes.position.array;for(let K=0;K<36;K++){let be=N.spec[Math.floor(K*N.spec.length/36)]??-90;V[K*3]=-4+8*K/35,V[K*3+1]=Math.max(0,(be+72)/22),V[K*3+2]=0}Se.forEach((K,be)=>{let ue=K.geometry.attributes.position.array;for(let Ee=0;Ee<36;Ee++)ue[Ee*3+2]=be*.35;K.geometry.attributes.position.needsUpdate=!0})}}let Pc={"":[13938487,3718648],hypercar:[16747036,16761446],deco:[15317321,6213887],dome:[2282478,15235577],abyssal:[3003583,6333946],brass:[15904843,16245424],holo:[16498468,2282478],sunset:[16738842,3910143]};Be.setTheme=C=>{let[L,N]=Pc[C]||Pc[""];Tt.color.setHex(L),I.color.setHex(N),ye.color.setHex(L),ut.color.setHex(N),h.color.setHex(L),l.color.setHex(N),j.forEach(V=>V.material.color.setHex(L)),ne&&ne.material.color.setHex(N)},Be.setTheme(document.documentElement.getAttribute("data-theme")||""),Be.setHead=(C,L)=>{g.rotation.y=-C*Math.PI/180,m.rotation.x=-L*Math.PI/180*.6};let ti=yn,bn=new ot;bn.visible=!1,i.add(bn);let Hn=new Oe(16751150),kn=new Oe(16767392),co=[],lo=[],zn=(C,L=Hn)=>{let N=new Zt({color:L,transparent:!0,opacity:C,blending:ti,depthWrite:!1,fog:!1});return(L===Hn?co:L===kn?lo:[]).push(N),N},or=zn(.3),ho=zn(.34),Ic=zn(.5),jr=zn(.035),Lc=zn(.85,kn),cr=zn(.7,kn),Kr=(C,L)=>{let N=[];for(let V=0;V<=C;V++)N.push(L(V/C*Math.PI*2));return new Ye().setFromPoints(N)};for(let C=0;C<8;C++){let L=new tn(Kr(96,N=>new A(Math.sin(N),Math.cos(N),0)),or);L.rotation.y=C/8*Math.PI,bn.add(L)}let Yr=[];for(let C=-3;C<=3;C++){let L=C*22.5*Math.PI/180,N=new tn(new Ye().setAttribute("position",new St(new Float32Array(291),3)),ho);N.userData.lat=L,bn.add(N),Yr.push(N)}let Dc=new Un(new Ir(new Cr(1.002,2)),jr);bn.add(Dc);let Fc=new $(new It(1,48,32),new rn({uniforms:{c:{value:Hn},k:{value:1}},transparent:!0,depthWrite:!1,blending:ti,vertexShader:"varying vec3 n; varying vec3 v; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); n = normalize(normalMatrix * normal); v = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:"uniform vec3 c; uniform float k; varying vec3 n; varying vec3 v; void main(){ float f = pow(1.0 - abs(dot(n, v)), 2.6); gl_FragColor = vec4(c * f * 0.9 * k, f * 0.55 * k); }"}));bn.add(Fc);let lr=192,Jr=new tn(new Ye().setAttribute("position",new St(new Float32Array((lr+1)*3),3)),Lc);bn.add(Jr);let hr=new tn(Kr(96,C=>new A(Math.cos(C),0,Math.sin(C))),cr);bn.add(hr);let T=[[1.22,.5,.3],[1.12,-.8,1.2],[1.3,1.2,2.1]].map(([C,L,N],V)=>{let K=new ot;K.rotation.set(L,N,.2*V),K.add(new tn(Kr(128,ue=>new A(Math.cos(ue)*C,0,Math.sin(ue)*C*.92)),Ic));let be=[0,1,2].map(ue=>{let Ee=new $(new It(.022,10,8),new Pt({color:kn,transparent:!0,blending:ti,depthWrite:!1}));return Ee.userData={r:C,ph:ue*2.1+V},K.add(Ee),Ee});return bn.add(K),{g:K,sparks:be,speed:.35+V*.17}}),O=C=>{let L=new Float32Array(C*3);for(let N=0;N<C;N++){let V=new A().randomDirection();L.set([V.x,V.y,V.z],N*3)}return new Xn(new Ye().setAttribute("position",new St(L,3)),new gi({color:kn,size:.018,transparent:!0,opacity:.6,blending:ti,depthWrite:!1,fog:!1}))},Z=O(220),W=O(220);bn.add(Z,W);let X=new $(new It(.045,16,12),new Pt({color:16773584}));bn.add(X);let Ge=new $(new It(.07,16,12),new Pt({color:Hn,transparent:!0,opacity:.28,blending:ti,depthWrite:!1}));bn.add(Ge);let qe=(()=>{let C=document.createElement("canvas");C.width=C.height=64;let L=C.getContext("2d"),N=L.createRadialGradient(32,32,0,32,32,32);return N.addColorStop(0,"rgba(255,255,255,1)"),N.addColorStop(.25,"rgba(255,255,255,0.45)"),N.addColorStop(1,"rgba(255,255,255,0)"),L.fillStyle=N,L.fillRect(0,0,64,64),new mn(C)})(),Fe=new Map,Ze=C=>{let L=(C.az||0)*Math.PI/180,N=(C.el||0)*Math.PI/180,V=Math.max(.5,C.dist||2),K=.3+.62*Math.min(1,Math.log(V/.5)/Math.log(64));return new A(K*Math.cos(N)*Math.sin(L),K*Math.sin(N),K*Math.cos(N)*Math.cos(L))};function tt(C,L){let N=new Set;C.forEach(V=>{let K=V.self?"self":"s"+V.slot;N.add(K);let be=Fe.get(K);if(!be){let ce=V.self?kn:new Oe(8246268);be={dot:new $(new It(V.self?.026:.02,12,8),new Pt({color:ce})),halo:new Ra(new Er({map:qe,color:ce,transparent:!0,opacity:.7,blending:ti,depthWrite:!1})),tether:new tn(new Ye().setAttribute("position",new St(new Float32Array(6),3)),zn(.45,ce))},bn.add(be.dot,be.halo,be.tether),Fe.set(K,be)}let ue=Ze(V);be.obj=V,be.pos=ue,be.dot.position.copy(ue),be.halo.position.copy(ue);let Ee=Math.max(0,Math.min(1,((V.lufs??-40)+50)/44));be.halo.scale.setScalar((V.self?.16:.12)*(1+.7*Ee+.1*Math.sin(L*3+(V.slot||0)))),be.tether.geometry.attributes.position.array.set([0,0,0,ue.x,ue.y,ue.z]),be.tether.geometry.attributes.position.needsUpdate=!0});for(let[V,K]of Fe)N.has(V)||(bn.remove(K.dot,K.halo,K.tether),Fe.delete(V))}function wt(C,L,N){let V=window._scope||{},K=V.spec||[],be=0;if(K.length){for(let oe of K)be+=Math.max(0,(oe+70)/60);be/=K.length}au||(dr.multiplyScalar(Math.pow(.04,L)),dr.lengthSq()>1e-8&&Uf(dr.x*L,dr.y*L));let ue=new Dn().setFromAxisAngle(new A(0,1,0),ou?0:Math.sin(C*.12)*.35);bn.quaternion.copy(ru).multiply(ue),Yr.forEach((oe,ve)=>{let ge=oe.geometry.attributes.position.array,Re=oe.userData.lat,Bt=K.length?K[Math.min(K.length-1,Math.round(ve/(Yr.length-1)*(K.length-1)))]??-90:-90,nt=1+.07*Math.max(0,Math.min(1,(Bt+60)/50)),et=Math.cos(Re)*nt,$t=Math.sin(Re);for(let an=0;an<=96;an++){let fi=an/96*Math.PI*2;ge.set([Math.cos(fi)*et,$t,Math.sin(fi)*et],an*3)}oe.geometry.attributes.position.needsUpdate=!0});let Ee=Jr.geometry.attributes.position.array,ce=V.lr||[],ie=Math.max(1,Math.floor(ce.length/2/lr));for(let oe=0;oe<=lr;oe++){let ve=oe/lr*Math.PI*2,ge=oe%lr*ie,Re=0;if(ce.length){for(let et=0;et<ie;et++)Re+=ce[(ge+et)*2]||0;Re/=ie}else Re=Math.sin(ve*9+C*2)*.02;let Bt=.55+.45*Math.cos(ve*2),nt=1.04+Math.max(-.1,Math.min(.1,Re*.3))*Bt;Ee.set([Math.cos(ve)*nt,Math.max(-.12,Math.min(.12,Re*.35))*Bt,Math.sin(ve)*nt],oe*3)}Jr.geometry.attributes.position.needsUpdate=!0;let xe=Math.sin(C*.7);hr.position.y=xe,hr.scale.setScalar(Math.sqrt(Math.max(0,1-xe*xe))*1.004),cr.opacity=.25+.4*(1-Math.abs(xe)),T.forEach(oe=>{oe.g.rotation.y+=L*.05,oe.sparks.forEach(ve=>{let ge=C*oe.speed+ve.userData.ph;ve.position.set(Math.cos(ge)*ve.userData.r,0,Math.sin(ge)*ve.userData.r*.92)})}),Z.material.opacity=.25+.35*(.5+.5*Math.sin(C*2.3)),W.material.opacity=.25+.35*(.5+.5*Math.sin(C*2.3+Math.PI)),Fc.material.uniforms.k.value=.8+.6*be,Be.globeStyle!=="glass"&&(or.opacity=.26+.25*be),Ge.scale.setScalar(1+.6*be+.08*Math.sin(C*4)),tt(N,C),Be.globeStyle!=="wire"&&(Si(C,L,N),Gm(C,L,Be.globeStyle)),Nf()}let gt=new ot;bn.add(gt);let Ke=new $(new It(.985,48,32),new rn({uniforms:{c:{value:Hn},t:{value:0}},transparent:!0,depthWrite:!1,side:Rn,vertexShader:"varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform vec3 c; uniform float t; varying vec3 p; void main(){ float h = clamp(p.y * 0.5 + 0.5, 0.0, 1.0); float caust = 0.5 + 0.5 * sin(p.x * 11.0 + t * 1.3) * sin(p.z * 9.0 - t * 1.1); vec3 col = mix(c * 0.02, c * 0.2, pow(h, 2.2)) + c * 0.08 * caust * h * h; gl_FragColor = vec4(col, 0.4); }"}));gt.add(Ke);let Ut=[-.35,0,.3].map((C,L)=>{let N=new Qi(.22+L*.05,1.7,24,1,!0);N.translate(0,-.85,0);let V=new $(N,new Pt({color:kn,transparent:!0,opacity:.05,blending:ti,depthWrite:!1,side:Tn}));return V.position.set(C,.98,.1*L),V.rotation.z=C*.6,gt.add(V),V}),Ft=96,Qt=[0,1,2,3,4].map(C=>{let L=new tn(new Ye().setAttribute("position",new St(new Float32Array((Ft+1)*3),3)),zn(C?.45-C*.07:1,C?Hn:kn));return gt.add(L),L}),Ot=[],Mn=70,Xe=new Float32Array(Mn*3),In=[];for(let C=0;C<Mn;C++){let L=Math.random()*6.28,N=Math.sqrt(Math.random())*.75;In.push([Math.cos(L)*N,Math.sin(L)*N,Math.random()*2-1,.08+Math.random()*.12])}let Dt=new Xn(new Ye().setAttribute("position",new St(Xe,3)),new gi({color:kn,size:.02,transparent:!0,opacity:.55,blending:ti,depthWrite:!1,fog:!1}));gt.add(Dt);let Fn=new Map;function Si(C,L,N){Ke.material.uniforms.t.value=C,Ut.forEach((ce,ie)=>ce.material.opacity=.016+.012*Math.sin(C*.6+ie*2));let V=(window._scope||{}).lr||[],K=new Float32Array(Ft+1),be=Math.max(1,Math.floor(V.length/2/Ft));for(let ce=0;ce<=Ft;ce++){let ie=0;if(V.length){let xe=ce%Ft*be;for(let oe=0;oe<be;oe++){let ve=V[(xe+oe)*2]||0;Math.abs(ve)>Math.abs(ie)&&(ie=ve)}}else ie=.04*Math.sin(ce/Ft*6.28*5+C*2);K[ce]=ie}let ue=new Float32Array(Ft+1);for(let ce=0;ce<1;ce++){for(let ie=0;ie<=Ft;ie++){let xe=0;for(let oe=-2;oe<=2;oe++)xe+=K[(ie+oe+Ft)%Ft];ue[ie]=xe/5}K.set(ue)}for(let ce=0;ce<=Ft;ce++)K[ce]=Math.tanh(K[ce]*3)*.26;K[Ft]=K[0],Ot.unshift(K),Ot.length>24&&Ot.pop(),Qt.forEach((ce,ie)=>{let xe=Ot[Math.min(Ot.length-1,ie*4)],oe=ce.geometry.attributes.position.array,ve=ie*.035*(ie%2?1:-1);for(let ge=0;ge<=Ft;ge++){let Re=ge/Ft*Math.PI*2+C*.15+ie*.08,Bt=xe[ge]*(1-ie*.12),nt=.97-Math.abs(Bt)*.25+ie*.012;oe.set([Math.cos(Re)*nt,Bt+ve,Math.sin(Re)*nt],ge*3)}ce.geometry.attributes.position.needsUpdate=!0});for(let ce=0;ce<Mn;ce++){let ie=In[ce];ie[2]+=L*ie[3],ie[2]>.95&&(ie[2]=-.95);let xe=Math.sqrt(Math.max(0,.9-ie[2]*ie[2]));Xe.set([ie[0]*xe+Math.sin(C+ce)*.01,ie[2],ie[1]*xe],ce*3)}Dt.geometry.attributes.position.needsUpdate=!0;let Ee=new Set;N.forEach(ce=>{let ie=ce.self?"self":"s"+ce.slot;Ee.add(ie);let xe=ce.creature>0&&Y[ce.creature]?Y[ce.creature]:me(ce),oe=_t(ce),ve=Fn.get(ie);if(!ve||ve.kind!==xe){ve&&gt.remove(ve.group);let Re=je(xe,oe);ve={group:Re.group,parts:Re.parts,kind:xe,pos:null},gt.add(ve.group),Fn.set(ie,ve)}ve.obj=ce,vt(ve,C,L);let ge=Ze(ce).multiplyScalar(.92);ge.y+=Math.sin(C*1.1+(ce.slot||0))*.03,ve.group.position.copy(ge),ve.group.scale.setScalar((ce.self?.3:.24)*(.85+.3*Math.max(0,Math.min(1,((ce.lufs??-40)+50)/44)))),ve.group.rotation.y=C*.4+(ce.slot||0)});for(let[ce,ie]of Fn)Ee.has(ce)||(gt.remove(ie.group),Fn.delete(ce))}let ni=420,Wi=new Float32Array(ni*3),kt=new Float32Array(ni*3),sn=[];for(let C=0;C<ni;C++)sn.push([Math.random(),Math.random(),Math.random(),Math.random()]);let ii=new Ye;ii.setAttribute("position",new St(Wi,3)),ii.setAttribute("color",new St(kt,3));let Vt=new Xn(ii,new gi({size:.03,map:qe,vertexColors:!0,transparent:!0,opacity:.9,blending:ti,depthWrite:!1,fog:!1})),di=new Ye;di.setAttribute("position",new St(new Float32Array(960),3));let fs=new Un(di,new Zt({color:12575999,transparent:!0,opacity:.55,blending:ti,depthWrite:!1,fog:!1})),Fs=[0,1,2,3,4,5].map(C=>{let L=new $(new It(1,28,20),new Pt({color:16734751,transparent:!0,opacity:.85,blending:ti,depthWrite:!1}));return L.userData={ph:C*1.7,sp:.18+C*.03,x:(Math.random()-.5)*.7,z:(Math.random()-.5)*.5,r:.12+Math.random()*.13},L}),uo=Fs.map(C=>new Ra(new Er({map:qe,color:16742954,transparent:!0,opacity:.6,blending:ti,depthWrite:!1}))),Zr=new ot;Zr.add(Vt,fs,...Fs,...uo),gt.add(Zr);let zm=(C,L,N,V)=>{let K=C*6.283,be=Math.acos(2*L-1),ue=Math.cbrt(N)*V;return[ue*Math.sin(be)*Math.cos(K),ue*Math.cos(be),ue*Math.sin(be)*Math.sin(K)]},ur=0;function Gm(C,L,N){let V=(window._scope||{}).spec||[],K=0;if(V.length){for(let be of V)K+=Math.max(0,(be+70)/60);K/=V.length}if(ur+=(K-ur)*.15,Vt.visible=N==="stars"||N==="fire",fs.visible=N==="rain",Fs.forEach((be,ue)=>be.visible=uo[ue].visible=N==="lava"),N==="stars"){Vt.material.size=.045;for(let be=0;be<ni;be++){let[ue,Ee,ce,ie]=sn[be],xe=zm(ue,Ee,ce,.93);Wi.set(xe,be*3);let oe=.45+.55*Math.max(0,Math.sin(C*(1.5+ie*3)+ie*40))*(.6+ur);kt.set([oe*(.75+ie*.25),oe*.85,oe],be*3)}Zr.rotation.y+=L*(.03+ur*.2)}else if(N==="fire"){Vt.material.size=.11,Zr.rotation.y=0;for(let be=0;be<ni;be++){let ue=sn[be];ue[1]+=L*(.25+ue[3]*.35)*(.6+ur*2.2),ue[1]>1&&(ue[1]=0,ue[0]=Math.random(),ue[2]=Math.random());let Ee=ue[1],ce=-.85+Ee*1.6,ie=.42*(1-Ee*.75)*Math.sqrt(ue[2]),xe=ue[0]*6.283+C*.6+Ee*3;Wi.set([Math.cos(xe)*ie+Math.sin(C*3+be)*.02,ce,Math.sin(xe)*ie],be*3);let oe=1-Ee;kt.set([1*oe+.3,.75*oe*oe+.05,.25*oe*oe*oe],be*3)}}else if(N==="rain"){Zr.rotation.y=0;let be=di.attributes.position.array;for(let ue=0;ue<160;ue++){let Ee=sn[ue];Ee[1]-=L*(1.1+Ee[3]*.8)*(.8+ur*1.5),Ee[1]<0&&(Ee[1]=1,Ee[0]=Math.random(),Ee[2]=Math.random());let ce=(Ee[0]-.5)*1.5,ie=(Ee[2]-.5)*1.5,xe=Math.sqrt(Math.max(0,.85-ce*ce-ie*ie)),oe=-xe+Ee[1]*2*xe;if(xe<=0){be.set([0,0,0,0,0,0],ue*6);continue}be.set([ce,oe,ie,ce-.01,oe+.09,ie],ue*6)}di.attributes.position.needsUpdate=!0}else N==="lava"&&(Zr.rotation.y=0,Fs.forEach((be,ue)=>{let Ee=be.userData,ce=Math.sin(C*Ee.sp+Ee.ph)*.55,ie=1+.12*Math.sin(C*1.3+Ee.ph)+ur*.35;be.position.set(Ee.x*Math.cos(ce),ce,Ee.z),be.scale.set(Ee.r*ie,Ee.r*(1.15+.2*Math.sin(C*.9+ue)),Ee.r*ie),uo[ue].position.copy(be.position),uo[ue].scale.setScalar(Ee.r*4.5)}));(N==="stars"||N==="fire")&&(ii.attributes.position.needsUpdate=!0,ii.attributes.color.needsUpdate=!0)}let Ff={glass:null,stars:725040,fire:2755586,lava:1705488,rain:792612};Be.globeStyle="glass";function Nf(){let C=Be.globeStyle!=="wire";Ke.material.uniforms.c.value=Ff[Be.globeStyle]?new Oe(Ff[Be.globeStyle]).multiplyScalar(3):Hn,Ut.forEach(L=>L.visible=Be.globeStyle==="glass"||Be.globeStyle==="rain"),Fs.forEach(L=>L.material.color.copy(Hn).lerp(new Oe(16726544),.5)),uo.forEach(L=>L.material.color.copy(Hn)),gt.visible=C,Dc.visible=hr.visible=Jr.visible=!C,T.forEach(L=>L.g.visible=!C),or.opacity=C?.07:.3,ho.opacity=C?.06:.34,Z.visible=W.visible=!C;for(let L of Fe.values())L.dot.visible=L.tether.visible=!C}Be.setGlobeStyle=C=>{Be.globeStyle=["glass","wire","stars","fire","lava","rain"].includes(C)?C:"glass",Nf()};let ru=new Dn,dr=new he,au=!1,ou=!1;function Uf(C,L){let N=new A(0,1,0).applyQuaternion(e.quaternion),V=new A(1,0,0).applyQuaternion(e.quaternion),K=new Dn().setFromAxisAngle(N,C).multiply(new Dn().setFromAxisAngle(V,L));ru.premultiply(K).normalize()}Be.globeRotate=(C,L,N)=>{if(N==="start"){au=!0,dr.set(0,0),ou=!0;return}if(N==="end"){au=!1;return}let V=.009;Uf(C*V,L*V),dr.set(C*V*30,L*V*30)},Be.globeReset=()=>{ru.identity(),dr.set(0,0),ou=!1};let Vm=[n.strength,n.radius,n.threshold];Be.globe=!1,Be.setGlobe=C=>{Be.globe=!!C,bn.visible=Be.globe,[o,f,g,dt,x,S].forEach(L=>L.visible=!Be.globe),Be.globe?(n.strength=1.15,n.radius=.55,n.threshold=.05,i.fog=null):([n.strength,n.radius,n.threshold]=Vm,i.fog=new Aa(329483,.045))},Be.setGlobeColour=(C,L)=>{Hn.setHex(C),kn.set(L!==void 0?L:new Oe(C).lerp(new Oe(16777215),.55)),co.forEach(N=>N.color.copy(Hn)),lo.forEach(N=>N.color.copy(kn)),[Dt,Z,W].forEach(N=>N.material.color.copy(kn)),Ut.forEach(N=>N.material.color.copy(kn)),Ge.material.color.copy(Hn),T.forEach(N=>N.sparks.forEach(V=>V.material.color.copy(kn)))},document.documentElement.classList.contains("plate-on")&&(Be.setGlobe(!0),window.applyGlobeLook&&window.applyGlobeLook());let cu=[],Of=performance.now(),lu=0,Nc=0,fo=0,Bf=0;Be.render=()=>{let C=performance.now(),L=Math.min(.1,(C-Of)/1e3),N=C/1e3;Of=C,lu++,Nc+=L,Nc>=1&&(Be.fps=Math.round(lu/Nc),lu=0,Nc=0);let V=Be.quality;V==="auto"?(fo=L>1/35?fo+L:Math.max(0,fo-L*.5),fo>2&&(Be.lowQuality=!0),fo===0&&Be.fps>55&&(Be.lowQuality=!1)):Be.lowQuality=V==="low";let K=Xr.clientWidth||560,be=Xr.clientHeight||360,ue=Be.lowQuality?1:Math.min(2,window.devicePixelRatio||1);dn.getPixelRatio()!==ue&&dn.setPixelRatio(ue);let Ee=dn.getSize(new he);(Ee.x!==K||Ee.y!==be)&&(dn.setSize(K,be,!1),t.setSize(K,be)),t.setPixelRatio(ue),ht(L),le(L);let ce=hn.objects();yt(ce);for(let nt of Ae.values())vt(nt,N,L),nt.group.visible=nt.parts.shadow.visible=nt.parts.heightLine.visible=!Be.globe;Be.globe&&wt(N,L,ce),cu=Be.globe?[]:hn.findClashes(ce);let ie=hn.state(),xe=hn.rack()||{};b.visible=_.visible=ie.binaural_mode>.5;let oe=xe.roomDims?xe.roomDims.join(","):"";if(oe!==E){E=oe;let nt=[];if(xe.roomDims){let[et,$t,an]=xe.roomDims,fi=-et/2,qi=et/2,fr=-.4*$t,Uc=.6*$t,kf=[[fi,0,fr],[qi,0,fr],[qi,0,Uc],[fi,0,Uc],[fi,an,fr],[qi,an,fr],[qi,an,Uc],[fi,an,Uc]].map(Ns=>new A(...hn.mapRoomPoint(Ns[0],Ns[1]-1.2,Ns[2])).setY(hn.mapRoomPoint(Ns[0],Ns[1]-1.2,Ns[2])[1]+1.2*.35));[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]].forEach(([Ns,Wm])=>nt.push(kf[Ns],kf[Wm]))}x.geometry.dispose(),x.geometry=new Ye().setFromPoints(nt)}let ve=hn.pathPoints(),ge=JSON.stringify(ve);if(ge!==R){R=ge;let nt=ve.map(et=>new A(...hn.worldPos(et[0],et[1],et[2])).add(new A(0,.15,0)));if(S.geometry.dispose(),nt.length>1){let et=new es(nt,!hn.isDrawingPath());S.geometry=new Ye().setFromPoints(et.getPoints(nt.length*12)),S.computeLineDistances()}else S.geometry=new Ye}S.material.dashOffset=-N*.6,w.forEach(nt=>i.remove(nt)),w.length=0,cu.forEach(nt=>{let et=_e(nt.a),$t=_e(nt.b);if(!et||!$t)return;let an=[];for(let qi=0;qi<=12;qi++){let fr=et.group.position.clone().lerp($t.group.position,qi/12);qi>0&&qi<12&&fr.add(new A((Math.random()-.5)*.18,(Math.random()-.5)*.18,(Math.random()-.5)*.18)),an.push(fr)}let fi=new tn(new Ye().setFromPoints(an),v);i.add(fi),w.push(fi)});let Re=pe||hn.heldObject();P.visible=Be.flying||!!Re;let Bt=Re?1:0;if(k.forEach((nt,et)=>nt.rotation.x=ei.lerp(nt.rotation.x,Bt*1.2+Math.sin(N*2+et)*.03,.25)),U.rotation.y=ei.lerp(U.rotation.y,Bt*.8,.25),Q.visible=!!Re,Re){let nt=_e(Re);if(nt){let et=P.getWorldPosition(new A);Q.geometry.attributes.position.array.set([et.x,et.y,et.z,nt.group.position.x,nt.group.position.y,nt.group.position.z]),Q.geometry.attributes.position.needsUpdate=!0}}if(pe&&C-Bf>33){Bf=C;let nt=new A;e.getWorldDirection(nt);let et=e.position.clone().addScaledVector(nt,De);et.y-=.15,hn.move(pe,st(et))}if(Ei(N,L),n.enabled=!Be.lowQuality,f.rotation.y+=L*.004,dn.xr.isPresenting){dn.render(i,e);let nt=dn.xr.getCamera(),et=new Ri().setFromQuaternion(nt.quaternion,"YXZ");C-Hf>33&&(Hf=C,Be.onXrPose&&Be.onXrPose(-et.y*180/Math.PI,et.x*180/Math.PI))}else t.render(L)};let Hf=0,$r=null;Be.xrSupported=async()=>{try{return!!(navigator.xr&&await navigator.xr.isSessionSupported("immersive-vr"))}catch{return!1}},Be.enterVr=async()=>$r?(await $r.end(),!1):($r=await navigator.xr.requestSession("immersive-vr",{optionalFeatures:["local-floor","bounded-floor"]}),dn.xr.enabled=!0,dn.xr.setReferenceSpaceType("local-floor"),await dn.xr.setSession($r),e.position.set(0,1.6,4.5),dn.setAnimationLoop(()=>Be.render()),$r.addEventListener("end",()=>{$r=null,dn.setAnimationLoop(null),dn.xr.enabled=!1,Be.onXrEnd&&Be.onXrEnd()}),!0)}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
