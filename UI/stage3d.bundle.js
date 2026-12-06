(()=>{var h0=0,Td=1,u0=2;var dc=1,d0=2,Wa=3,cs=0,wn=1,An=2,Ci=0,qa=1,vn=2,wd=3,Ad=4,f0=5;var Wr=100,p0=101,m0=102,g0=103,b0=104,x0=200,_0=201,y0=202,v0=203,Rd=204,Cd=205,M0=206,E0=207,S0=208,T0=209,w0=210,A0=211,R0=212,C0=213,P0=214,Il=0,Ll=1,Dl=2,wa=3,Fl=4,Nl=5,Ul=6,Ol=7,oh=0,I0=1,L0=2,zi=0,fc=1,pc=2,mc=3,Qn=4,gc=5,bc=6,xc=7,ld="attached",D0="detached",Pd=300,nr=301,qr=302,ch=303,lh=304,_c=306,Qi=1e3,wi=1001,Ys=1002,yn=1003,hh=1004;var Xr=1005;var mn=1006,Xa=1007;var Gi=1008;var ai=1009,Id=1010,Ld=1011,ja=1012,uh=1013,Vi=1014,bi=1015,Hn=1016,dh=1017,fh=1018,Ka=1020,Dd=35902,Fd=35899,Nd=1021,Ud=1022,xi=1023,es=1026,ir=1027,ph=1028,mh=1029,sr=1030,gh=1031;var bh=1033,yc=33776,vc=33777,Mc=33778,Ec=33779,xh=35840,_h=35841,yh=35842,vh=35843,Mh=36196,Eh=37492,Sh=37496,Th=37488,wh=37489,Sc=37490,Ah=37491,Rh=37808,Ch=37809,Ph=37810,Ih=37811,Lh=37812,Dh=37813,Fh=37814,Nh=37815,Uh=37816,Oh=37817,Bh=37818,Hh=37819,kh=37820,zh=37821,Gh=36492,Vh=36494,Wh=36495,qh=36283,Xh=36284,Tc=36285,jh=36286;var Cr=2300,Pr=2301,Rl=2302,hd=2303,ud=2400,dd=2401,fd=2402,F0=2500;var Od=0,wc=1,Ya=2,N0=3200;var Ac=0,U0=1,Fs="",zt="srgb",Zn="srgb-linear",Uo="linear",Vt="srgb";var Cl=7680;var O0=519,B0=512,H0=513,k0=514,Kh=515,z0=516,G0=517,Yh=518,V0=519,Bd=35044;var Hd="300 es",Hi=2e3,Aa=2001;function Tg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function wg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ra(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function W0(){let i=Ra("canvas");return i.style.display="block",i}var gp={},Ca=null;function Oo(...i){let e="THREE."+i.shift();Ca?Ca("log",e,...i):console.log(e,...i)}function q0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ot(...i){i=q0(i);let e="THREE."+i.shift();if(Ca)Ca("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function pt(...i){i=q0(i);let e="THREE."+i.shift();if(Ca)Ca("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Rr(...i){let e=i.join(" ");e in gp||(gp[e]=!0,ot(...i))}function X0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var j0={[Il]:Ll,[Dl]:Ul,[Fl]:Ol,[wa]:Nl,[Ll]:Il,[Ul]:Dl,[Ol]:Fl,[Nl]:wa},ts=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bp=1234567,Sa=Math.PI/180,Ir=180/Math.PI;function Ai(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kn[i&255]+kn[i>>8&255]+kn[i>>16&255]+kn[i>>24&255]+"-"+kn[e&255]+kn[e>>8&255]+"-"+kn[e>>16&15|64]+kn[e>>24&255]+"-"+kn[t&63|128]+kn[t>>8&255]+"-"+kn[t>>16&255]+kn[t>>24&255]+kn[n&255]+kn[n>>8&255]+kn[n>>16&255]+kn[n>>24&255]).toLowerCase()}function Lt(i,e,t){return Math.max(e,Math.min(t,i))}function kd(i,e){return(i%e+e)%e}function Ag(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Rg(i,e,t){return i!==e?(t-i)/(e-i):0}function Do(i,e,t){return(1-t)*i+t*e}function Cg(i,e,t,n){return Do(i,e,1-Math.exp(-t*n))}function Pg(i,e=1){return e-Math.abs(kd(i,e*2)-e)}function Ig(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Lg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Dg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Fg(i,e){return i+Math.random()*(e-i)}function Ng(i){return i*(.5-Math.random())}function Ug(i){i!==void 0&&(bp=i);let e=bp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Og(i){return i*Sa}function Bg(i){return i*Ir}function Hg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function kg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function zg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Gg(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),d=r((e-n)/2),u=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*d,c*u,o*l);break;case"YZY":i.set(c*u,o*h,c*d,o*l);break;case"ZXZ":i.set(c*d,c*u,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*f,o*h,o*l);break;default:ot("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Bi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Zt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var ei={DEG2RAD:Sa,RAD2DEG:Ir,generateUUID:Ai,clamp:Lt,euclideanModulo:kd,mapLinear:Ag,inverseLerp:Rg,lerp:Do,damp:Cg,pingpong:Pg,smoothstep:Ig,smootherstep:Lg,randInt:Dg,randFloat:Fg,randFloatSpread:Ng,seededRandom:Ug,degToRad:Og,radToDeg:Bg,isPowerOfTwo:Hg,ceilPowerOfTwo:kg,floorPowerOfTwo:zg,setQuaternionFromProperEuler:Gg,normalize:Zt,denormalize:Bi},Xd=class Xd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Xd.prototype.isVector2=!0;var he=Xd,Nn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],g=r[a+2],y=r[a+3];if(d!==y||c!==u||l!==f||h!==g){let m=c*u+l*f+h*g+d*y;m<0&&(u=-u,f=-f,g=-g,y=-y,m=-m);let p=1-o;if(m<.9995){let b=Math.acos(m),_=Math.sin(b);p=Math.sin(p*b)/_,o=Math.sin(o*b)/_,c=c*p+u*o,l=l*p+f*o,h=h*p+g*o,d=d*p+y*o}else{c=c*p+u*o,l=l*p+f*o,h=h*p+g*o,d=d*p+y*o;let b=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=b,l*=b,h*=b,d*=b}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*d+c*f-l*u,e[t+1]=c*g+h*u+l*d-o*f,e[t+2]=l*g+h*f+o*u-c*d,e[t+3]=h*g-o*d-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),u=c(n/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"YZX":this._x=u*h*d+l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d-u*f*g;break;case"XZY":this._x=u*h*d-l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d+u*f*g;break;default:ot("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},jd=class jd{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this.z=Lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this.z=Lt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Fu.copy(this).projectOnVector(e),this.sub(Fu)}reflect(e){return this.sub(Fu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};jd.prototype.isVector3=!0;var R=jd,Fu=new R,xp=new Nn,Kd=class Kd{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],y=s[0],m=s[3],p=s[6],b=s[1],_=s[4],x=s[7],E=s[2],S=s[5],C=s[8];return r[0]=a*y+o*b+c*E,r[3]=a*m+o*_+c*S,r[6]=a*p+o*x+c*C,r[1]=l*y+h*b+d*E,r[4]=l*m+h*_+d*S,r[7]=l*p+h*x+d*C,r[2]=u*y+f*b+g*E,r[5]=u*m+f*_+g*S,r[8]=u*p+f*x+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*a-o*l,u=o*c-h*r,f=l*r-a*c,g=t*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=d*y,e[1]=(s*l-h*n)*y,e[2]=(o*n-s*a)*y,e[3]=u*y,e[4]=(h*t-s*c)*y,e[5]=(s*r-o*t)*y,e[6]=f*y,e[7]=(n*c-l*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Rr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nu.makeScale(e,t)),this}rotate(e){return Rr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nu.makeRotation(-e)),this}translate(e,t){return Rr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Kd.prototype.isMatrix3=!0;var vt=Kd,Nu=new vt,_p=new vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yp=new vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vg(){let i={enabled:!0,workingColorSpace:Zn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Vt&&(s.r=Ss(s.r),s.g=Ss(s.g),s.b=Ss(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Vt&&(s.r=Ta(s.r),s.g=Ta(s.g),s.b=Ta(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fs?Uo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Rr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Rr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Zn]:{primaries:e,whitePoint:n,transfer:Uo,toXYZ:_p,fromXYZ:yp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:e,whitePoint:n,transfer:Vt,toXYZ:_p,fromXYZ:yp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}}),i}var Rt=Vg();function Ss(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ta(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var aa,Bl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{aa===void 0&&(aa=Ra("canvas")),aa.width=e.width,aa.height=e.height;let s=aa.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=aa}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ra("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ss(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ss(t[n]/255)*255):t[n]=Ss(t[n]);return{data:t,width:e.width,height:e.height}}else return ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Wg=0,Pa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=Ai(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Uu(s[a].image)):r.push(Uu(s[a]))}else r=Uu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Uu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Bl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ot("Texture: Unable to serialize Texture."),{})}var qg=0,Ou=new R,Sn=class i extends ts{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=wi,s=wi,r=mn,a=Gi,o=xi,c=ai,l=i.DEFAULT_ANISOTROPY,h=Fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=Ai(),this.name="",this.source=new Pa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Ou).x}get height(){return this.source.getSize(Ou).y}get depth(){return this.source.getSize(Ou).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ot(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ot(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qi:e.x=e.x-Math.floor(e.x);break;case wi:e.x=e.x<0?0:1;break;case Ys:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qi:e.y=e.y-Math.floor(e.y);break;case wi:e.y=e.y<0?0:1;break;case Ys:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=Pd;Sn.DEFAULT_ANISOTROPY=1;var Yd=class Yd{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],g=c[9],y=c[2],m=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,x=(f+1)/2,E=(p+1)/2,S=(h+u)/4,C=(d+y)/4,v=(g+m)/4;return _>x&&_>E?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=S/n,r=C/n):x>E?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=S/s,r=v/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=C/r,s=v/r),this.set(n,s,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(d-y)/b,this.z=(u-h)/b,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this.z=Lt(this.z,e.z,t.z),this.w=Lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this.z=Lt(this.z,e,t),this.w=Lt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Yd.prototype.isVector4=!0;var $t=Yd,Hl=class extends ts{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new $t(0,0,e,t),this.scissorTest=!1,this.viewport=new $t(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new Sn(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Pa(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends Hl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Bo=class extends Sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var kl=class extends Sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ah=class ah{constructor(e,t,n,s,r,a,o,c,l,h,d,u,f,g,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,d,u,f,g,y,m)}set(e,t,n,s,r,a,o,c,l,h,d,u,f,g,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ah().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/oa.setFromMatrixColumn(e,0).length(),r=1/oa.setFromMatrixColumn(e,1).length(),a=1/oa.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,g=o*h,y=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=f+g*l,t[5]=u-y*l,t[9]=-o*c,t[2]=y-u*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,f=c*d,g=l*h,y=l*d;t[0]=u+y*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=y+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,f=c*d,g=l*h,y=l*d;t[0]=u-y*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=y-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,f=a*d,g=o*h,y=o*d;t[0]=c*h,t[4]=g*l-f,t[8]=u*l+y,t[1]=c*d,t[5]=y*l+u,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,f=a*l,g=o*c,y=o*l;t[0]=c*h,t[4]=y-u*d,t[8]=g*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*d+g,t[10]=u-y*d}else if(e.order==="XZY"){let u=a*c,f=a*l,g=o*c,y=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+y,t[5]=a*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*h,t[10]=y*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xg,e,jg)}lookAt(e,t,n){let s=this.elements;return di.subVectors(e,t),di.lengthSq()===0&&(di.z=1),di.normalize(),Vs.crossVectors(n,di),Vs.lengthSq()===0&&(Math.abs(n.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),Vs.crossVectors(n,di)),Vs.normalize(),Yc.crossVectors(di,Vs),s[0]=Vs.x,s[4]=Yc.x,s[8]=di.x,s[1]=Vs.y,s[5]=Yc.y,s[9]=di.y,s[2]=Vs.z,s[6]=Yc.z,s[10]=di.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],y=n[6],m=n[10],p=n[14],b=n[3],_=n[7],x=n[11],E=n[15],S=s[0],C=s[4],v=s[8],w=s[12],I=s[1],F=s[5],H=s[9],z=s[13],U=s[2],V=s[6],K=s[10],Y=s[14],de=s[3],Z=s[7],le=s[11],ce=s[15];return r[0]=a*S+o*I+c*U+l*de,r[4]=a*C+o*F+c*V+l*Z,r[8]=a*v+o*H+c*K+l*le,r[12]=a*w+o*z+c*Y+l*ce,r[1]=h*S+d*I+u*U+f*de,r[5]=h*C+d*F+u*V+f*Z,r[9]=h*v+d*H+u*K+f*le,r[13]=h*w+d*z+u*Y+f*ce,r[2]=g*S+y*I+m*U+p*de,r[6]=g*C+y*F+m*V+p*Z,r[10]=g*v+y*H+m*K+p*le,r[14]=g*w+y*z+m*Y+p*ce,r[3]=b*S+_*I+x*U+E*de,r[7]=b*C+_*F+x*V+E*Z,r[11]=b*v+_*H+x*K+E*le,r[15]=b*w+_*z+x*Y+E*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],y=e[7],m=e[11],p=e[15],b=c*f-l*u,_=o*f-l*d,x=o*u-c*d,E=a*f-l*h,S=a*u-c*h,C=a*d-o*h;return t*(y*b-m*_+p*x)-n*(g*b-m*E+p*S)+s*(g*_-y*E+p*C)-r*(g*x-y*S+m*C)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],y=e[13],m=e[14],p=e[15],b=t*o-n*a,_=t*c-s*a,x=t*l-r*a,E=n*c-s*o,S=n*l-r*o,C=s*l-r*c,v=h*y-d*g,w=h*m-u*g,I=h*p-f*g,F=d*m-u*y,H=d*p-f*y,z=u*p-f*m,U=b*z-_*H+x*F+E*I-S*w+C*v;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/U;return e[0]=(o*z-c*H+l*F)*V,e[1]=(s*H-n*z-r*F)*V,e[2]=(y*C-m*S+p*E)*V,e[3]=(u*S-d*C-f*E)*V,e[4]=(c*I-a*z-l*w)*V,e[5]=(t*z-s*I+r*w)*V,e[6]=(m*x-g*C-p*_)*V,e[7]=(h*C-u*x+f*_)*V,e[8]=(a*H-o*I+l*v)*V,e[9]=(n*I-t*H-r*v)*V,e[10]=(g*S-y*x+p*b)*V,e[11]=(d*x-h*S-f*b)*V,e[12]=(o*w-a*F-c*v)*V,e[13]=(t*F-n*w+s*v)*V,e[14]=(y*_-g*E-m*b)*V,e[15]=(h*E-d*_+u*b)*V,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,d=o+o,u=r*l,f=r*h,g=r*d,y=a*h,m=a*d,p=o*d,b=c*l,_=c*h,x=c*d,E=n.x,S=n.y,C=n.z;return s[0]=(1-(y+p))*E,s[1]=(f+x)*E,s[2]=(g-_)*E,s[3]=0,s[4]=(f-x)*S,s[5]=(1-(u+p))*S,s[6]=(m+b)*S,s[7]=0,s[8]=(g+_)*C,s[9]=(m-b)*C,s[10]=(1-(u+y))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=oa.set(s[0],s[1],s[2]).length(),o=oa.set(s[4],s[5],s[6]).length(),c=oa.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ni.copy(this);let l=1/a,h=1/o,d=1/c;return Ni.elements[0]*=l,Ni.elements[1]*=l,Ni.elements[2]*=l,Ni.elements[4]*=h,Ni.elements[5]*=h,Ni.elements[6]*=h,Ni.elements[8]*=d,Ni.elements[9]*=d,Ni.elements[10]*=d,t.setFromRotationMatrix(Ni),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=Hi,c=!1){let l=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),g,y;if(c)g=r/(a-r),y=a*r/(a-r);else if(o===Hi)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Aa)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Hi,c=!1){let l=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),g,y;if(c)g=1/(a-r),y=a/(a-r);else if(o===Hi)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===Aa)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ah.prototype.isMatrix4=!0;var gt=ah,oa=new R,Ni=new gt,Xg=new R(0,0,0),jg=new R(1,1,1),Vs=new R,Yc=new R,di=new R,vp=new gt,Mp=new Nn,Ri=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Lt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Lt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mp.setFromEuler(this),this.setFromQuaternion(Mp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ri.DEFAULT_ORDER="XYZ";var Ia=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Kg=0,Ep=new R,ca=new Nn,xs=new gt,Jc=new R,vo=new R,Yg=new R,Jg=new Nn,Sp=new R(1,0,0),Tp=new R(0,1,0),wp=new R(0,0,1),Ap={type:"added"},Zg={type:"removed"},la={type:"childadded",child:null},Bu={type:"childremoved",child:null},Yt=class i extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=Ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new R,t=new Ri,n=new Nn,s=new R(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new gt},normalMatrix:{value:new vt}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ca.setFromAxisAngle(e,t),this.quaternion.multiply(ca),this}rotateOnWorldAxis(e,t){return ca.setFromAxisAngle(e,t),this.quaternion.premultiply(ca),this}rotateX(e){return this.rotateOnAxis(Sp,e)}rotateY(e){return this.rotateOnAxis(Tp,e)}rotateZ(e){return this.rotateOnAxis(wp,e)}translateOnAxis(e,t){return Ep.copy(e).applyQuaternion(this.quaternion),this.position.add(Ep.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sp,e)}translateY(e){return this.translateOnAxis(Tp,e)}translateZ(e){return this.translateOnAxis(wp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Jc.copy(e):Jc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xs.lookAt(vo,Jc,this.up):xs.lookAt(Jc,vo,this.up),this.quaternion.setFromRotationMatrix(xs),s&&(xs.extractRotation(s.matrixWorld),ca.setFromRotationMatrix(xs),this.quaternion.premultiply(ca.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(pt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ap),la.child=e,this.dispatchEvent(la),la.child=null):pt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zg),Bu.child=e,this.dispatchEvent(Bu),Bu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xs.multiply(e.parent.matrixWorld)),e.applyMatrix4(xs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ap),la.child=e,this.dispatchEvent(la),la.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,e,Yg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,Jg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Yt.DEFAULT_UP=new R(0,1,0);Yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ct=class extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},$g={type:"move"},La=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),p=this._getHandJoint(l,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($g)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ct;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},K0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ws={h:0,s:0,l:0},Zc={h:0,s:0,l:0};function Hu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var De=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Rt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Rt.workingColorSpace){if(e=kd(e,1),t=Lt(t,0,1),n=Lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Hu(a,r,e+1/3),this.g=Hu(a,r,e),this.b=Hu(a,r,e-1/3)}return Rt.colorSpaceToWorking(this,s),this}setStyle(e,t=zt){function n(r){r!==void 0&&parseFloat(r)<1&&ot("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ot("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ot("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){let n=K0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ot("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ss(e.r),this.g=Ss(e.g),this.b=Ss(e.b),this}copyLinearToSRGB(e){return this.r=Ta(e.r),this.g=Ta(e.g),this.b=Ta(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return Rt.workingToColorSpace(zn.copy(this),e),Math.round(Lt(zn.r*255,0,255))*65536+Math.round(Lt(zn.g*255,0,255))*256+Math.round(Lt(zn.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Rt.workingColorSpace){Rt.workingToColorSpace(zn.copy(this),t);let n=zn.r,s=zn.g,r=zn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Rt.workingColorSpace){return Rt.workingToColorSpace(zn.copy(this),t),e.r=zn.r,e.g=zn.g,e.b=zn.b,e}getStyle(e=zt){Rt.workingToColorSpace(zn.copy(this),e);let t=zn.r,n=zn.g,s=zn.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ws),this.setHSL(Ws.h+e,Ws.s+t,Ws.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ws),e.getHSL(Zc);let n=Do(Ws.h,Zc.h,t),s=Do(Ws.s,Zc.s,t),r=Do(Ws.l,Zc.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zn=new De;De.NAMES=K0;var Js=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new De(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Ho=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new De(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Un=class extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ri,this.environmentIntensity=1,this.environmentRotation=new Ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ui=new R,_s=new R,ku=new R,ys=new R,ha=new R,ua=new R,Rp=new R,zu=new R,Gu=new R,Vu=new R,Wu=new $t,qu=new $t,Xu=new $t,Ji=class i{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ui.subVectors(e,t),s.cross(Ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ui.subVectors(s,t),_s.subVectors(n,t),ku.subVectors(e,t);let a=Ui.dot(Ui),o=Ui.dot(_s),c=Ui.dot(ku),l=_s.dot(_s),h=_s.dot(ku),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(l*c-o*h)*u,g=(a*h-o*c)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ys)===null?!1:ys.x>=0&&ys.y>=0&&ys.x+ys.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,ys)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ys.x),c.addScaledVector(a,ys.y),c.addScaledVector(o,ys.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Wu.setScalar(0),qu.setScalar(0),Xu.setScalar(0),Wu.fromBufferAttribute(e,t),qu.fromBufferAttribute(e,n),Xu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Wu,r.x),a.addScaledVector(qu,r.y),a.addScaledVector(Xu,r.z),a}static isFrontFacing(e,t,n,s){return Ui.subVectors(n,t),_s.subVectors(e,t),Ui.cross(_s).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ui.subVectors(this.c,this.b),_s.subVectors(this.a,this.b),Ui.cross(_s).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ha.subVectors(s,n),ua.subVectors(r,n),zu.subVectors(e,n);let c=ha.dot(zu),l=ua.dot(zu);if(c<=0&&l<=0)return t.copy(n);Gu.subVectors(e,s);let h=ha.dot(Gu),d=ua.dot(Gu);if(h>=0&&d<=h)return t.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(ha,a);Vu.subVectors(e,r);let f=ha.dot(Vu),g=ua.dot(Vu);if(g>=0&&f<=g)return t.copy(r);let y=f*l-c*g;if(y<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(ua,o);let m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return Rp.subVectors(r,s),o=(d-h)/(d-h+(f-g)),t.copy(s).addScaledVector(Rp,o);let p=1/(m+y+u);return a=y*p,o=u*p,t.copy(n).addScaledVector(ha,a).addScaledVector(ua,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xn=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Oi):Oi.fromBufferAttribute(r,a),Oi.applyMatrix4(e.matrixWorld),this.expandByPoint(Oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$c.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$c.copy(n.boundingBox)),$c.applyMatrix4(e.matrixWorld),this.union($c)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Oi),Oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Mo),Qc.subVectors(this.max,Mo),da.subVectors(e.a,Mo),fa.subVectors(e.b,Mo),pa.subVectors(e.c,Mo),qs.subVectors(fa,da),Xs.subVectors(pa,fa),Sr.subVectors(da,pa);let t=[0,-qs.z,qs.y,0,-Xs.z,Xs.y,0,-Sr.z,Sr.y,qs.z,0,-qs.x,Xs.z,0,-Xs.x,Sr.z,0,-Sr.x,-qs.y,qs.x,0,-Xs.y,Xs.x,0,-Sr.y,Sr.x,0];return!ju(t,da,fa,pa,Qc)||(t=[1,0,0,0,1,0,0,0,1],!ju(t,da,fa,pa,Qc))?!1:(el.crossVectors(qs,Xs),t=[el.x,el.y,el.z],ju(t,da,fa,pa,Qc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},vs=[new R,new R,new R,new R,new R,new R,new R,new R],Oi=new R,$c=new xn,da=new R,fa=new R,pa=new R,qs=new R,Xs=new R,Sr=new R,Mo=new R,Qc=new R,el=new R,Tr=new R;function ju(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Tr.fromArray(i,r);let o=s.x*Math.abs(Tr.x)+s.y*Math.abs(Tr.y)+s.z*Math.abs(Tr.z),c=e.dot(Tr),l=t.dot(Tr),h=n.dot(Tr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var En=new R,tl=new he,Qg=0,Et=class extends ts{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Bd,this.updateRanges=[],this.gpuType=bi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)tl.fromBufferAttribute(this,t),tl.applyMatrix3(e),this.setXY(t,tl.x,tl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyMatrix3(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyMatrix4(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyNormalMatrix(e),this.setXYZ(t,En.x,En.y,En.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.transformDirection(e),this.setXYZ(t,En.x,En.y,En.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Bi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Zt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Bi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Bi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Bi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Bi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array),s=Zt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array),s=Zt(s,this.array),r=Zt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var ko=class extends Et{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var zo=class extends Et{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var mt=class extends Et{constructor(e,t,n){super(new Float32Array(e),t,n)}},eb=new xn,Eo=new R,Ku=new R,ii=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):eb.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Eo.subVectors(e,this.center);let t=Eo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Eo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ku.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Eo.copy(e.center).add(Ku)),this.expandByPoint(Eo.copy(e.center).sub(Ku))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},tb=0,Ti=new gt,Yu=new Yt,ma=new R,fi=new xn,So=new xn,Fn=new R,Ze=class i extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tb++}),this.uuid=Ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Tg(e)?zo:ko)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new vt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ti.makeRotationFromQuaternion(e),this.applyMatrix4(Ti),this}rotateX(e){return Ti.makeRotationX(e),this.applyMatrix4(Ti),this}rotateY(e){return Ti.makeRotationY(e),this.applyMatrix4(Ti),this}rotateZ(e){return Ti.makeRotationZ(e),this.applyMatrix4(Ti),this}translate(e,t,n){return Ti.makeTranslation(e,t,n),this.applyMatrix4(Ti),this}scale(e,t,n){return Ti.makeScale(e,t,n),this.applyMatrix4(Ti),this}lookAt(e){return Yu.lookAt(e),Yu.updateMatrix(),this.applyMatrix4(Yu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ma).negate(),this.translate(ma.x,ma.y,ma.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new mt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];fi.setFromBufferAttribute(r),this.morphTargetsRelative?(Fn.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(Fn),Fn.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(Fn)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){let n=this.boundingSphere.center;if(fi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];So.setFromBufferAttribute(o),this.morphTargetsRelative?(Fn.addVectors(fi.min,So.min),fi.expandByPoint(Fn),Fn.addVectors(fi.max,So.max),fi.expandByPoint(Fn)):(fi.expandByPoint(So.min),fi.expandByPoint(So.max))}fi.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Fn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Fn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Fn.fromBufferAttribute(o,l),c&&(ma.fromBufferAttribute(e,l),Fn.add(ma)),s=Math.max(s,n.distanceToSquared(Fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Et(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[];for(let v=0;v<n.count;v++)o[v]=new R,c[v]=new R;let l=new R,h=new R,d=new R,u=new he,f=new he,g=new he,y=new R,m=new R;function p(v,w,I){l.fromBufferAttribute(n,v),h.fromBufferAttribute(n,w),d.fromBufferAttribute(n,I),u.fromBufferAttribute(r,v),f.fromBufferAttribute(r,w),g.fromBufferAttribute(r,I),h.sub(l),d.sub(l),f.sub(u),g.sub(u);let F=1/(f.x*g.y-g.x*f.y);isFinite(F)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(F),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(F),o[v].add(y),o[w].add(y),o[I].add(y),c[v].add(m),c[w].add(m),c[I].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let v=0,w=b.length;v<w;++v){let I=b[v],F=I.start,H=I.count;for(let z=F,U=F+H;z<U;z+=3)p(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let _=new R,x=new R,E=new R,S=new R;function C(v){E.fromBufferAttribute(s,v),S.copy(E);let w=o[v];_.copy(w),_.sub(E.multiplyScalar(E.dot(w))).normalize(),x.crossVectors(S,w);let F=x.dot(c[v])<0?-1:1;a.setXYZW(v,_.x,_.y,_.z,F)}for(let v=0,w=b.length;v<w;++v){let I=b[v],F=I.start,H=I.count;for(let z=F,U=F+H;z<U;z+=3)C(e.getX(z+0)),C(e.getX(z+1)),C(e.getX(z+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Et(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new R,r=new R,a=new R,o=new R,c=new R,l=new R,h=new R,d=new R;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),y=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Fn.fromBufferAttribute(e,t),Fn.normalize(),e.setXYZ(t,Fn.x,Fn.y,Fn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),f=0,g=0;for(let y=0,m=c.length;y<m;y++){o.isInterleavedBufferAttribute?f=c[y]*o.data.stride+o.offset:f=c[y]*h;for(let p=0;p<h;p++)u[g++]=l[f++]}return new Et(u,h,d)}if(this.index===null)return ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=e(u,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Bd,this.updateRanges=[],this.version=0,this.uuid=Ai()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}},Jn=new R,Zs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Jn.fromBufferAttribute(this,t),Jn.applyMatrix4(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jn.fromBufferAttribute(this,t),Jn.applyNormalMatrix(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jn.fromBufferAttribute(this,t),Jn.transformDirection(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Bi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Zt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Zt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Bi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Bi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Bi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Bi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array),s=Zt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array),s=Zt(s,this.array),r=Zt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Oo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Et(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Oo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ju=new R,nb=new R,ib=new vt,Gn=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ju.subVectors(n,t).cross(nb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ju),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ib.getNormalMatrix(e),s=this.coplanarPoint(Ju).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},sb=0,Vn=class extends ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sb++}),this.uuid=Ai(),this.name="",this.type="Material",this.blending=qa,this.side=cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rd,this.blendDst=Cd,this.blendEquation=Wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=wa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=O0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cl,this.stencilZFail=Cl,this.stencilZPass=Cl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ot(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ot(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new De().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Gn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new he().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new he().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Dr=class extends Vn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ga,To=new R,ba=new R,xa=new R,_a=new he,wo=new he,Y0=new gt,nl=new R,Ao=new R,il=new R,Cp=new he,Zu=new he,Pp=new he,Da=class extends Yt{constructor(e=new Dr){if(super(),this.isSprite=!0,this.type="Sprite",ga===void 0){ga=new Ze;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Lr(t,5);ga.setIndex([0,1,2,0,2,3]),ga.setAttribute("position",new Zs(n,3,0,!1)),ga.setAttribute("uv",new Zs(n,2,3,!1))}this.geometry=ga,this.material=e,this.center=new he(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&pt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ba.setFromMatrixScale(this.matrixWorld),Y0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),xa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ba.multiplyScalar(-xa.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;sl(nl.set(-.5,-.5,0),xa,a,ba,s,r),sl(Ao.set(.5,-.5,0),xa,a,ba,s,r),sl(il.set(.5,.5,0),xa,a,ba,s,r),Cp.set(0,0),Zu.set(1,0),Pp.set(1,1);let o=e.ray.intersectTriangle(nl,Ao,il,!1,To);if(o===null&&(sl(Ao.set(-.5,.5,0),xa,a,ba,s,r),Zu.set(0,1),o=e.ray.intersectTriangle(nl,il,Ao,!1,To),o===null))return;let c=e.ray.origin.distanceTo(To);c<e.near||c>e.far||t.push({distance:c,point:To.clone(),uv:Ji.getInterpolation(To,nl,Ao,il,Cp,Zu,Pp,new he),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function sl(i,e,t,n,s,r){_a.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(wo.x=r*_a.x-s*_a.y,wo.y=s*_a.x+r*_a.y):wo.copy(_a),i.copy(e),i.x+=wo.x,i.y+=wo.y,i.applyMatrix4(Y0)}var Ms=new R,$u=new R,rl=new R,al=new R,$s=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ms)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ms.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ms.copy(this.origin).addScaledVector(this.direction,t),Ms.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){$u.copy(e).add(t).multiplyScalar(.5),rl.copy(t).sub(e).normalize(),al.copy(this.origin).sub($u);let r=e.distanceTo(t)*.5,a=-this.direction.dot(rl),o=al.dot(this.direction),c=-al.dot(rl),l=al.lengthSq(),h=Math.abs(1-a*a),d,u,f,g;if(h>0)if(d=a*c-o,u=a*o-c,g=r*h,d>=0)if(u>=-g)if(u<=g){let y=1/h;d*=y,u*=y,f=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy($u).addScaledVector(rl,u),f}intersectSphere(e,t){if(e.radius<0)return null;Ms.subVectors(e.center,this.origin);let n=Ms.dot(this.direction),s=Ms.dot(Ms)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ms)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,g=t.x-a.x,y=t.y-a.y,m=t.z-a.z,p=n.x-a.x,b=n.y-a.y,_=n.z-a.z,x=Math.abs(c),E=Math.abs(l),S=Math.abs(h),C,v,w,I,F,H,z,U,V,K,Y,de;if(x>=E&&x>=S?(w=c,H=d,V=g,de=p,c>=0?(C=l,v=h,I=u,F=f,z=y,U=m,K=b,Y=_):(C=h,v=l,I=f,F=u,z=m,U=y,K=_,Y=b)):E>=S?(w=l,H=u,V=y,de=b,l>=0?(C=h,v=c,I=f,F=d,z=m,U=g,K=_,Y=p):(C=c,v=h,I=d,F=f,z=g,U=m,K=p,Y=_)):(w=h,H=f,V=m,de=_,h>=0?(C=c,v=l,I=d,F=u,z=g,U=y,K=p,Y=b):(C=l,v=c,I=u,F=d,z=y,U=g,K=b,Y=p)),w===0)return null;let Z=C/w,le=v/w,ce=1/w,Xe=I-Z*H,Le=F-le*H,ft=z-Z*V,xt=U-le*V,_t=K-Z*de,te=Y-le*de,re=_t*xt-te*ft,Ne=Xe*te-Le*_t,ht=ft*Le-xt*Xe;if(s){if(re<0||Ne<0||ht<0)return null}else if((re<0||Ne<0||ht<0)&&(re>0||Ne>0||ht>0))return null;let Me=re+Ne+ht;if(Me===0)return null;let Ce=ce*(re*H+Ne*V+ht*de);return(Me>0?Ce<0:Ce>0)?null:this.at(Ce/Me,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},At=class extends Vn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=oh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ip=new gt,wr=new $s,ol=new ii,Lp=new R,cl=new R,ll=new R,hl=new R,Qu=new R,ul=new R,Dp=new R,dl=new R,J=class extends Yt{constructor(e=new Ze,t=new At){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ul.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],d=r[c];h!==0&&(Qu.fromBufferAttribute(d,e),a?ul.addScaledVector(Qu,h):ul.addScaledVector(Qu.sub(t),h))}t.add(ul)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ol.copy(n.boundingSphere),ol.applyMatrix4(r),wr.copy(e.ray).recast(e.near),!(ol.containsPoint(wr.origin)===!1&&(wr.intersectSphere(ol,Lp)===null||wr.origin.distanceToSquared(Lp)>(e.far-e.near)**2))&&(Ip.copy(r).invert(),wr.copy(e.ray).applyMatrix4(Ip),!(n.boundingBox!==null&&wr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,wr)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let m=u[g],p=a[m.materialIndex],b=Math.max(m.start,f.start),_=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=b,E=_;x<E;x+=3){let S=o.getX(x),C=o.getX(x+1),v=o.getX(x+2);s=fl(this,p,e,n,l,h,d,S,C,v),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let b=o.getX(m),_=o.getX(m+1),x=o.getX(m+2);s=fl(this,a,e,n,l,h,d,b,_,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let m=u[g],p=a[m.materialIndex],b=Math.max(m.start,f.start),_=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let x=b,E=_;x<E;x+=3){let S=x,C=x+1,v=x+2;s=fl(this,p,e,n,l,h,d,S,C,v),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let b=m,_=m+1,x=m+2;s=fl(this,a,e,n,l,h,d,b,_,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function rb(i,e,t,n,s,r,a,o){let c;if(e.side===wn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===cs,o),c===null)return null;dl.copy(o),dl.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(dl);return l<t.near||l>t.far?null:{distance:l,point:dl.clone(),object:i}}function fl(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,cl),i.getVertexPosition(c,ll),i.getVertexPosition(l,hl);let h=rb(i,e,t,n,cl,ll,hl,Dp);if(h){let d=new R;Ji.getBarycoord(Dp,cl,ll,hl,d),s&&(h.uv=Ji.getInterpolatedAttribute(s,o,c,l,d,new he)),r&&(h.uv1=Ji.getInterpolatedAttribute(r,o,c,l,d,new he)),a&&(h.normal=Ji.getInterpolatedAttribute(a,o,c,l,d,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new R,materialIndex:0};Ji.getNormal(cl,ll,hl,u.normal),h.face=u,h.barycoord=d}return h}var Ro=new $t,Fp=new $t,Np=new $t,ab=new $t,Up=new gt,pl=new R,ed=new ii,Op=new gt,td=new $s,Go=class extends J{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ld,this.bindMatrix=new gt,this.bindMatrixInverse=new gt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new xn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,pl),this.boundingBox.expandByPoint(pl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ii),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,pl),this.boundingSphere.expandByPoint(pl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ed.copy(this.boundingSphere),ed.applyMatrix4(s),e.ray.intersectsSphere(ed)!==!1&&(Op.copy(s).invert(),td.copy(e.ray).applyMatrix4(Op),!(this.boundingBox!==null&&td.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,td)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new $t,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ld?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===D0?this.bindMatrixInverse.copy(this.bindMatrix).invert():ot("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Fp.fromBufferAttribute(s.attributes.skinIndex,e),Np.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Ro.copy(t),t.set(0,0,0,0)):(Ro.set(...t,1),t.set(0,0,0)),Ro.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Np.getComponent(r);if(a!==0){let o=Fp.getComponent(r);Up.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(ab.copy(Ro).applyMatrix4(Up),a)}}return t.isVector4&&(t.w=Ro.w),t.applyMatrix4(this.bindMatrixInverse)}},Fa=class extends Yt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Na=class extends Sn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=yn,h=yn,d,u){super(null,a,o,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Bp=new gt,ob=new gt,Vo=class i{constructor(e=[],t=[]){this.uuid=Ai(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ot("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new gt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new gt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:ob;Bp.multiplyMatrices(o,t[r]),Bp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Na(t,e,e,xi,bi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(ot("Skeleton: No bone found with UUID:",r),a=new Fa),this.bones.push(a),this.boneInverses.push(new gt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Ts=class extends Et{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ya=new gt,Hp=new gt,ml=[],kp=new xn,cb=new gt,Co=new J,Po=new ii,Fr=class extends J{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ts(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,cb)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ya),kp.copy(e.boundingBox).applyMatrix4(ya),this.boundingBox.union(kp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ii),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ya),Po.copy(e.boundingSphere).applyMatrix4(ya),this.boundingSphere.union(Po)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Co.geometry=this.geometry,Co.material=this.material,Co.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Po.copy(this.boundingSphere),Po.applyMatrix4(n),e.ray.intersectsSphere(Po)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ya),Hp.multiplyMatrices(n,ya),Co.matrixWorld=Hp,Co.raycast(e,ml);for(let a=0,o=ml.length;a<o;a++){let c=ml[a];c.instanceId=r,c.object=this,t.push(c)}ml.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ts(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Na(new Float32Array(s*this.count),s,this.count,ph,bi));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ar=new ii,lb=new he(.5,.5),gl=new R,Ua=class{constructor(e=new Gn,t=new Gn,n=new Gn,s=new Gn,r=new Gn,a=new Gn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Hi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],y=r[9],m=r[10],p=r[11],b=r[12],_=r[13],x=r[14],E=r[15];if(s[0].setComponents(l-a,f-h,p-g,E-b).normalize(),s[1].setComponents(l+a,f+h,p+g,E+b).normalize(),s[2].setComponents(l+o,f+d,p+y,E+_).normalize(),s[3].setComponents(l-o,f-d,p-y,E-_).normalize(),n)s[4].setComponents(c,u,m,x).normalize(),s[5].setComponents(l-c,f-u,p-m,E-x).normalize();else if(s[4].setComponents(l-c,f-u,p-m,E-x).normalize(),t===Hi)s[5].setComponents(l+c,f+u,p+m,E+x).normalize();else if(t===Aa)s[5].setComponents(c,u,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ar.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ar.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ar)}intersectsSprite(e){Ar.center.set(0,0,0);let t=lb.distanceTo(e.center);return Ar.radius=.7071067811865476+t,Ar.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ar)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(gl.x=s.normal.x>0?e.max.x:e.min.x,gl.y=s.normal.y>0?e.max.y:e.min.y,gl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(gl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Qt=class extends Vn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},zl=new R,Gl=new R,zp=new gt,Io=new $s,bl=new ii,nd=new R,Gp=new R,tn=class extends Yt{constructor(e=new Ze,t=new Qt){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)zl.fromBufferAttribute(t,s-1),Gl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=zl.distanceTo(Gl);e.setAttribute("lineDistance",new mt(n,1))}else ot("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bl.copy(n.boundingSphere),bl.applyMatrix4(s),bl.radius+=r,e.ray.intersectsSphere(bl)===!1)return;zp.copy(s).invert(),Io.copy(e.ray).applyMatrix4(zp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let y=f,m=g-1;y<m;y+=l){let p=h.getX(y),b=h.getX(y+1),_=xl(this,e,Io,c,p,b,y);_&&t.push(_)}if(this.isLineLoop){let y=h.getX(g-1),m=h.getX(f),p=xl(this,e,Io,c,y,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let y=f,m=g-1;y<m;y+=l){let p=xl(this,e,Io,c,y,y+1,y);p&&t.push(p)}if(this.isLineLoop){let y=xl(this,e,Io,c,g-1,f,g-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function xl(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(zl.fromBufferAttribute(o,s),Gl.fromBufferAttribute(o,r),t.distanceSqToSegment(zl,Gl,nd,Gp)>n)return;nd.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(nd);if(!(l<e.near||l>e.far))return{distance:l,point:Gp.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Vp=new R,Wp=new R,On=class extends tn{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Vp.fromBufferAttribute(t,s),Wp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Vp.distanceTo(Wp);e.setAttribute("lineDistance",new mt(n,1))}else ot("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Wo=class extends tn{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},pi=class extends Vn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qp=new gt,pd=new $s,_l=new ii,yl=new R,Wn=class extends Yt{constructor(e=new Ze,t=new pi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_l.copy(n.boundingSphere),_l.applyMatrix4(s),_l.radius+=r,e.ray.intersectsSphere(_l)===!1)return;qp.copy(s).invert(),pd.copy(e.ray).applyMatrix4(qp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){let u=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=u,y=f;g<y;g++){let m=l.getX(g);yl.fromBufferAttribute(d,m),Xp(yl,m,c,s,e,t,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=u,y=f;g<y;g++)yl.fromBufferAttribute(d,g),Xp(yl,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Xp(i,e,t,n,s,r,a){let o=pd.distanceSqToPoint(i);if(o<t){let c=new R;pd.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var qo=class extends Sn{constructor(e,t,n,s,r=mn,a=mn,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function d(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=e.requestVideoFrameCallback(d)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(d))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}};var Xo=class extends Sn{constructor(e=[],t=nr,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},gn=class extends Sn{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qs=class extends Sn{constructor(e,t,n=Vi,s,r,a,o=yn,c=yn,l,h=es,d=1){if(h!==es&&h!==ir)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Pa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Vl=class extends Qs{constructor(e,t=Vi,n=nr,s,r,a=yn,o=yn,c,l=es){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},jo=class extends Sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Wt=class i extends Ze{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new mt(l,3)),this.setAttribute("normal",new mt(h,3)),this.setAttribute("uv",new mt(d,2));function g(y,m,p,b,_,x,E,S,C,v,w){let I=x/C,F=E/v,H=x/2,z=E/2,U=S/2,V=C+1,K=v+1,Y=0,de=0,Z=new R;for(let le=0;le<K;le++){let ce=le*F-z;for(let Xe=0;Xe<V;Xe++){let Le=Xe*I-H;Z[y]=Le*b,Z[m]=ce*_,Z[p]=U,l.push(Z.x,Z.y,Z.z),Z[y]=0,Z[m]=0,Z[p]=S>0?1:-1,h.push(Z.x,Z.y,Z.z),d.push(Xe/C),d.push(1-le/v),Y+=1}}for(let le=0;le<v;le++)for(let ce=0;ce<C;ce++){let Xe=u+ce+V*le,Le=u+ce+V*(le+1),ft=u+(ce+1)+V*(le+1),xt=u+(ce+1)+V*le;c.push(Xe,Le,xt),c.push(Le,ft,xt),de+=6}o.addGroup(f,de,w),f+=de,u+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Nr=class i extends Ze{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],h=t/2,d=Math.PI/2*e,u=t,f=2*d+u,g=n*2+r,y=s+1,m=new R,p=new R;for(let b=0;b<=g;b++){let _=0,x=0,E=0,S=0;if(b<=n){let w=b/n,I=w*Math.PI/2;x=-h-e*Math.cos(I),E=e*Math.sin(I),S=-e*Math.cos(I),_=w*d}else if(b<=n+r){let w=(b-n)/r;x=-h+w*t,E=e,S=0,_=d+w*u}else{let w=(b-n-r)/n,I=w*Math.PI/2;x=h+e*Math.sin(I),E=e*Math.cos(I),S=e*Math.sin(I),_=d+u+w*d}let C=Math.max(0,Math.min(1,_/f)),v=0;b===0?v=.5/s:b===g&&(v=-.5/s);for(let w=0;w<=s;w++){let I=w/s,F=I*Math.PI*2,H=Math.sin(F),z=Math.cos(F);p.x=-E*z,p.y=x,p.z=E*H,o.push(p.x,p.y,p.z),m.set(-E*z,S,E*H),m.normalize(),c.push(m.x,m.y,m.z),l.push(I+v,C)}if(b>0){let w=(b-1)*y;for(let I=0;I<s;I++){let F=w+I,H=w+I+1,z=b*y+I,U=b*y+I+1;a.push(F,H,z),a.push(H,U,z)}}}this.setIndex(a),this.setAttribute("position",new mt(o,3)),this.setAttribute("normal",new mt(c,3)),this.setAttribute("uv",new mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},mi=class i extends Ze{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new R,h=new he;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let f=n+d/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,c.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new mt(a,3)),this.setAttribute("normal",new mt(o,3)),this.setAttribute("uv",new mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},sn=class i extends Ze{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,y=[],m=n/2,p=0;b(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new mt(d,3)),this.setAttribute("normal",new mt(u,3)),this.setAttribute("uv",new mt(f,2));function b(){let x=new R,E=new R,S=0,C=(t-e)/n;for(let v=0;v<=r;v++){let w=[],I=v/r,F=I*(t-e)+e;for(let H=0;H<=s;H++){let z=H/s,U=z*c+o,V=Math.sin(U),K=Math.cos(U);E.x=F*V,E.y=-I*n+m,E.z=F*K,d.push(E.x,E.y,E.z),x.set(V,C,K).normalize(),u.push(x.x,x.y,x.z),f.push(z,1-I),w.push(g++)}y.push(w)}for(let v=0;v<s;v++)for(let w=0;w<r;w++){let I=y[w][v],F=y[w+1][v],H=y[w+1][v+1],z=y[w][v+1];(e>0||w!==0)&&(h.push(I,F,z),S+=3),(t>0||w!==r-1)&&(h.push(F,H,z),S+=3)}l.addGroup(p,S,0),p+=S}function _(x){let E=g,S=new he,C=new R,v=0,w=x===!0?e:t,I=x===!0?1:-1;for(let H=1;H<=s;H++)d.push(0,m*I,0),u.push(0,I,0),f.push(.5,.5),g++;let F=g;for(let H=0;H<=s;H++){let U=H/s*c+o,V=Math.cos(U),K=Math.sin(U);C.x=w*K,C.y=m*I,C.z=w*V,d.push(C.x,C.y,C.z),u.push(0,I,0),S.x=V*.5+.5,S.y=K*.5*I+.5,f.push(S.x,S.y),g++}for(let H=0;H<s;H++){let z=E+H,U=F+H;x===!0?h.push(U,U+1,z):h.push(U+1,U,z),v+=3}l.addGroup(p,v,x===!0?1:2),p+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ns=class i extends sn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ko=class i extends Ze{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new mt(r,3)),this.setAttribute("normal",new mt(r.slice(),3)),this.setAttribute("uv",new mt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let _=new R,x=new R,E=new R;for(let S=0;S<t.length;S+=3)f(t[S+0],_),f(t[S+1],x),f(t[S+2],E),c(_,x,E,b)}function c(b,_,x,E){let S=E+1,C=[];for(let v=0;v<=S;v++){C[v]=[];let w=b.clone().lerp(x,v/S),I=_.clone().lerp(x,v/S),F=S-v;for(let H=0;H<=F;H++)H===0&&v===S?C[v][H]=w:C[v][H]=w.clone().lerp(I,H/F)}for(let v=0;v<S;v++)for(let w=0;w<2*(S-v)-1;w++){let I=Math.floor(w/2);w%2===0?(u(C[v][I+1]),u(C[v+1][I]),u(C[v][I])):(u(C[v][I+1]),u(C[v+1][I+1]),u(C[v+1][I]))}}function l(b){let _=new R;for(let x=0;x<r.length;x+=3)_.x=r[x+0],_.y=r[x+1],_.z=r[x+2],_.normalize().multiplyScalar(b),r[x+0]=_.x,r[x+1]=_.y,r[x+2]=_.z}function h(){let b=new R;for(let _=0;_<r.length;_+=3){b.x=r[_+0],b.y=r[_+1],b.z=r[_+2];let x=m(b)/2/Math.PI+.5,E=p(b)/Math.PI+.5;a.push(x,1-E)}g(),d()}function d(){for(let b=0;b<a.length;b+=6){let _=a[b+0],x=a[b+2],E=a[b+4],S=Math.max(_,x,E),C=Math.min(_,x,E);S>.9&&C<.1&&(_<.2&&(a[b+0]+=1),x<.2&&(a[b+2]+=1),E<.2&&(a[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function f(b,_){let x=b*3;_.x=e[x+0],_.y=e[x+1],_.z=e[x+2]}function g(){let b=new R,_=new R,x=new R,E=new R,S=new he,C=new he,v=new he;for(let w=0,I=0;w<r.length;w+=9,I+=6){b.set(r[w+0],r[w+1],r[w+2]),_.set(r[w+3],r[w+4],r[w+5]),x.set(r[w+6],r[w+7],r[w+8]),S.set(a[I+0],a[I+1]),C.set(a[I+2],a[I+3]),v.set(a[I+4],a[I+5]),E.copy(b).add(_).add(x).divideScalar(3);let F=m(E);y(S,I+0,b,F),y(C,I+2,_,F),y(v,I+4,x,F)}}function y(b,_,x,E){E<0&&b.x===1&&(a[_]=b.x-1),x.x===0&&x.z===0&&(a[_]=E/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var vl=new R,Ml=new R,id=new R,El=new Ji,Ur=class extends Ze{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Sa*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],d=new Array(3),u={},f=[];for(let g=0;g<c;g+=3){a?(l[0]=a.getX(g),l[1]=a.getX(g+1),l[2]=a.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:y,b:m,c:p}=El;if(y.fromBufferAttribute(o,l[0]),m.fromBufferAttribute(o,l[1]),p.fromBufferAttribute(o,l[2]),El.getNormal(id),d[0]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,d[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,d[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let b=0;b<3;b++){let _=(b+1)%3,x=d[b],E=d[_],S=El[h[b]],C=El[h[_]],v=`${x}_${E}`,w=`${E}_${x}`;w in u&&u[w]?(id.dot(u[w].normal)<=r&&(f.push(S.x,S.y,S.z),f.push(C.x,C.y,C.z)),u[w]=null):v in u||(u[v]={index0:l[b],index1:l[_],normal:id.clone()})}}for(let g in u)if(u[g]){let{index0:y,index1:m}=u[g];vl.fromBufferAttribute(o,y),Ml.fromBufferAttribute(o,m),f.push(vl.x,vl.y,vl.z),f.push(Ml.x,Ml.y,Ml.z)}this.setAttribute("position",new mt(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},gi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ot("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new he:new R);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new R,s=[],r=[],a=[],o=new R,c=new gt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new R)}r[0]=new R,a[0]=new R;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Lt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Lt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ws=class extends gi{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new he){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Wl=class extends ws{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function zd(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+d)+(c-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var jp=new R,Kp=new R,sd=new zd,rd=new zd,ad=new zd,is=class extends gi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new R){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Kp.subVectors(s[0],s[1]).add(s[0]),l=Kp);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(jp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=jp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),sd.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,g,y,m),rd.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,g,y,m),ad.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(sd.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),rd.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),ad.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(sd.calc(c),rd.calc(c),ad.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new R().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Yp(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function hb(i,e){let t=1-i;return t*t*e}function ub(i,e){return 2*(1-i)*i*e}function db(i,e){return i*i*e}function Fo(i,e,t,n){return hb(i,e)+ub(i,t)+db(i,n)}function fb(i,e){let t=1-i;return t*t*t*e}function pb(i,e){let t=1-i;return 3*t*t*i*e}function mb(i,e){return 3*(1-i)*i*i*e}function gb(i,e){return i*i*i*e}function No(i,e,t,n,s){return fb(i,e)+pb(i,t)+mb(i,n)+gb(i,s)}var Yo=class extends gi{constructor(e=new he,t=new he,n=new he,s=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new he){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(No(e,s.x,r.x,a.x,o.x),No(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ql=class extends gi{constructor(e=new R,t=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new R){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(No(e,s.x,r.x,a.x,o.x),No(e,s.y,r.y,a.y,o.y),No(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Jo=class extends gi{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xl=class extends gi{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zo=class extends gi{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Fo(e,s.x,r.x,a.x),Fo(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$o=class extends gi{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Fo(e,s.x,r.x,a.x),Fo(e,s.y,r.y,a.y),Fo(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qo=class extends gi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Yp(o,c.x,l.x,h.x,d.x),Yp(o,c.y,l.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new he().fromArray(s))}return this}},jl=Object.freeze({__proto__:null,ArcCurve:Wl,CatmullRomCurve3:is,CubicBezierCurve:Yo,CubicBezierCurve3:ql,EllipseCurve:ws,LineCurve:Jo,LineCurve3:Xl,QuadraticBezierCurve:Zo,QuadraticBezierCurve3:$o,SplineCurve:Qo}),Kl=class extends gi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new jl[s.type]().fromJSON(s))}return this}},Or=class extends Kl{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Jo(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Zo(this.currentPoint.clone(),new he(e,t),new he(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Yo(this.currentPoint.clone(),new he(e,t),new he(n,s),new he(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Qo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new ws(e,t,n,s,r,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ki=class extends Or{constructor(e){super(e),this.uuid=Ai(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Or().fromJSON(s))}return this}};function bb(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=J0(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=Mb(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let h=o,d=c;for(let u=t;u<s;u+=t){let f=i[u],g=i[u+1];f<o&&(o=f),g<c&&(c=g),f>h&&(h=f),g>d&&(d=g)}l=Math.max(h-o,d-c),l=l!==0?32767/l:0}return ec(r,a,t,o,c,l,0),a}function J0(i,e,t,n,s){let r;if(s===Db(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Jp(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Jp(a/n|0,i[a],i[a+1],r);return r&&Oa(r,r.next)&&(nc(r),r=r.next),r}function Br(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Oa(t,t.next)||pn(t.prev,t,t.next)===0)){if(nc(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ec(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Ab(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?_b(i,n,s,r):xb(i)){e.push(c.i,i.i,l.i),nc(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=yb(Br(i),e),ec(i,e,t,n,s,r,2)):a===2&&vb(i,e,t,n,s,r):ec(Br(i),e,t,n,s,r,1);break}}}function xb(i){let e=i.prev,t=i,n=i.next;if(pn(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(s,r,a),d=Math.min(o,c,l),u=Math.max(s,r,a),f=Math.max(o,c,l),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&Lo(s,o,r,c,a,l,g.x,g.y)&&pn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function _b(i,e,t,n){let s=i.prev,r=i,a=i.next;if(pn(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,c,l),g=Math.min(h,d,u),y=Math.max(o,c,l),m=Math.max(h,d,u),p=md(f,g,e,t,n),b=md(y,m,e,t,n),_=i.prevZ,x=i.nextZ;for(;_&&_.z>=p&&x&&x.z<=b;){if(_.x>=f&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Lo(o,h,c,d,l,u,_.x,_.y)&&pn(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=f&&x.x<=y&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&Lo(o,h,c,d,l,u,x.x,x.y)&&pn(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Lo(o,h,c,d,l,u,_.x,_.y)&&pn(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=b;){if(x.x>=f&&x.x<=y&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&Lo(o,h,c,d,l,u,x.x,x.y)&&pn(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function yb(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Oa(n,s)&&$0(n,t,t.next,s)&&tc(n,s)&&tc(s,n)&&(e.push(n.i,t.i,s.i),nc(t),nc(t.next),t=i=s),t=t.next}while(t!==i);return Br(t)}function vb(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Pb(a,o)){let c=Q0(a,o);a=Br(a,a.next),c=Br(c,c.next),ec(a,e,t,n,s,r,0),ec(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Mb(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=J0(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Cb(l))}s.sort(Eb);for(let r=0;r<s.length;r++)t=Sb(s[r],t);return t}function Eb(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Sb(i,e){let t=Tb(i,e);if(!t)return e;let n=Q0(t,i);return Br(n,n.next),Br(t,t.next)}function Tb(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Oa(i,t))return t;do{if(Oa(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Z0(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);tc(t,i)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&wb(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function wb(i,e){return pn(i.prev,i,e.prev)<0&&pn(e.next,i,i.next)<0}function Ab(i,e,t,n){let s=i;do s.z===0&&(s.z=md(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Rb(s)}function Rb(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function md(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Cb(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Z0(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Lo(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Z0(i,e,t,n,s,r,a,o)}function Pb(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Ib(i,e)&&(tc(i,e)&&tc(e,i)&&Lb(i,e)&&(pn(i.prev,i,e.prev)||pn(i,e.prev,e))||Oa(i,e)&&pn(i.prev,i,i.next)>0&&pn(e.prev,e,e.next)>0)}function pn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Oa(i,e){return i.x===e.x&&i.y===e.y}function $0(i,e,t,n){let s=Tl(pn(i,e,t)),r=Tl(pn(i,e,n)),a=Tl(pn(t,n,i)),o=Tl(pn(t,n,e));return!!(s!==r&&a!==o||s===0&&Sl(i,t,e)||r===0&&Sl(i,n,e)||a===0&&Sl(t,i,n)||o===0&&Sl(t,e,n))}function Sl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Tl(i){return i>0?1:i<0?-1:0}function Ib(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&$0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function tc(i,e){return pn(i.prev,i,i.next)<0?pn(i,e,i.next)>=0&&pn(i,i.prev,e)>=0:pn(i,e,i.prev)<0||pn(i,i.next,e)<0}function Lb(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Q0(i,e){let t=gd(i.i,i.x,i.y),n=gd(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Jp(i,e,t,n){let s=gd(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function nc(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function gd(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Db(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var bd=class{static triangulate(e,t,n=2){return bb(e,t,n)}},Zi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Zp(e),$p(n,e);let a=e.length;t.forEach(Zp);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,$p(n,t[c]);let o=bd.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Zp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function $p(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ba=class i extends Ze{constructor(e=new ki([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new mt(s,3)),this.setAttribute("uv",new mt(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Fb,_,x=!1,E,S,C,v;if(p){_=p.getSpacedPoints(h),x=!0,u=!1;let ee=p.isCatmullRomCurve3?p.closed:!1;E=p.computeFrenetFrames(h,ee),S=new R,C=new R,v=new R}u||(m=0,f=0,g=0,y=0);let w=o.extractPoints(l),I=w.shape,F=w.holes;if(!Zi.isClockWise(I)){I=I.reverse();for(let ee=0,fe=F.length;ee<fe;ee++){let _e=F[ee];Zi.isClockWise(_e)&&(F[ee]=_e.reverse())}}function z(ee){let _e=10000000000000001e-36,Ee=ee[0];for(let we=1;we<=ee.length;we++){let Pe=we%ee.length,Ge=ee[Pe],et=Ge.x-Ee.x,lt=Ge.y-Ee.y,N=et*et+lt*lt,Bt=Math.max(Math.abs(Ge.x),Math.abs(Ge.y),Math.abs(Ee.x),Math.abs(Ee.y)),yt=_e*Bt*Bt;if(N<=yt){ee.splice(Pe,1),we--;continue}Ee=Ge}}z(I),F.forEach(z);let U=F.length,V=I;for(let ee=0;ee<U;ee++){let fe=F[ee];I=I.concat(fe)}function K(ee,fe,_e){return fe||pt("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(fe,_e)}let Y=I.length;function de(ee,fe,_e){let Ee,we,Pe,Ge=ee.x-fe.x,et=ee.y-fe.y,lt=_e.x-ee.x,N=_e.y-ee.y,Bt=Ge*Ge+et*et,yt=Ge*N-et*lt;if(Math.abs(yt)>Number.EPSILON){let P=Math.sqrt(Bt),M=Math.sqrt(lt*lt+N*N),G=fe.x-et/P,X=fe.y+Ge/P,ne=_e.x-N/M,Te=_e.y+lt/M,Ae=((ne-G)*N-(Te-X)*lt)/(Ge*N-et*lt);Ee=G+Ge*Ae-ee.x,we=X+et*Ae-ee.y;let ie=Ee*Ee+we*we;if(ie<=2)return new he(Ee,we);Pe=Math.sqrt(ie/2)}else{let P=!1;Ge>Number.EPSILON?lt>Number.EPSILON&&(P=!0):Ge<-Number.EPSILON?lt<-Number.EPSILON&&(P=!0):Math.sign(et)===Math.sign(N)&&(P=!0),P?(Ee=-et,we=Ge,Pe=Math.sqrt(Bt)):(Ee=Ge,we=et,Pe=Math.sqrt(Bt/2))}return new he(Ee/Pe,we/Pe)}let Z=[];for(let ee=0,fe=V.length,_e=fe-1,Ee=ee+1;ee<fe;ee++,_e++,Ee++)_e===fe&&(_e=0),Ee===fe&&(Ee=0),Z[ee]=de(V[ee],V[_e],V[Ee]);let le=[],ce,Xe=Z.concat();for(let ee=0,fe=U;ee<fe;ee++){let _e=F[ee];ce=[];for(let Ee=0,we=_e.length,Pe=we-1,Ge=Ee+1;Ee<we;Ee++,Pe++,Ge++)Pe===we&&(Pe=0),Ge===we&&(Ge=0),ce[Ee]=de(_e[Ee],_e[Pe],_e[Ge]);le.push(ce),Xe=Xe.concat(ce)}let Le;if(m===0)Le=Zi.triangulateShape(V,F);else{let ee=[],fe=[];for(let _e=0;_e<m;_e++){let Ee=_e/m,we=f*Math.cos(Ee*Math.PI/2),Pe=g*Math.sin(Ee*Math.PI/2)+y;for(let Ge=0,et=V.length;Ge<et;Ge++){let lt=K(V[Ge],Z[Ge],Pe);Ne(lt.x,lt.y,-we),Ee===0&&ee.push(lt)}for(let Ge=0,et=U;Ge<et;Ge++){let lt=F[Ge];ce=le[Ge];let N=[];for(let Bt=0,yt=lt.length;Bt<yt;Bt++){let P=K(lt[Bt],ce[Bt],Pe);Ne(P.x,P.y,-we),Ee===0&&N.push(P)}Ee===0&&fe.push(N)}}Le=Zi.triangulateShape(ee,fe)}let ft=Le.length,xt=g+y;for(let ee=0;ee<Y;ee++){let fe=u?K(I[ee],Xe[ee],xt):I[ee];x?(C.copy(E.normals[0]).multiplyScalar(fe.x),S.copy(E.binormals[0]).multiplyScalar(fe.y),v.copy(_[0]).add(C).add(S),Ne(v.x,v.y,v.z)):Ne(fe.x,fe.y,0)}for(let ee=1;ee<=h;ee++)for(let fe=0;fe<Y;fe++){let _e=u?K(I[fe],Xe[fe],xt):I[fe];x?(C.copy(E.normals[ee]).multiplyScalar(_e.x),S.copy(E.binormals[ee]).multiplyScalar(_e.y),v.copy(_[ee]).add(C).add(S),Ne(v.x,v.y,v.z)):Ne(_e.x,_e.y,d/h*ee)}for(let ee=m-1;ee>=0;ee--){let fe=ee/m,_e=f*Math.cos(fe*Math.PI/2),Ee=g*Math.sin(fe*Math.PI/2)+y;for(let we=0,Pe=V.length;we<Pe;we++){let Ge=K(V[we],Z[we],Ee);Ne(Ge.x,Ge.y,d+_e)}for(let we=0,Pe=F.length;we<Pe;we++){let Ge=F[we];ce=le[we];for(let et=0,lt=Ge.length;et<lt;et++){let N=K(Ge[et],ce[et],Ee);x?Ne(N.x,N.y+_[h-1].y,_[h-1].x+_e):Ne(N.x,N.y,d+_e)}}}_t(),te();function _t(){let ee=s.length/3;if(u){let fe=0,_e=Y*fe;for(let Ee=0;Ee<ft;Ee++){let we=Le[Ee];ht(we[2]+_e,we[1]+_e,we[0]+_e)}fe=h+m*2,_e=Y*fe;for(let Ee=0;Ee<ft;Ee++){let we=Le[Ee];ht(we[0]+_e,we[1]+_e,we[2]+_e)}}else{for(let fe=0;fe<ft;fe++){let _e=Le[fe];ht(_e[2],_e[1],_e[0])}for(let fe=0;fe<ft;fe++){let _e=Le[fe];ht(_e[0]+Y*h,_e[1]+Y*h,_e[2]+Y*h)}}n.addGroup(ee,s.length/3-ee,0)}function te(){let ee=s.length/3,fe=0;re(V,fe),fe+=V.length;for(let _e=0,Ee=F.length;_e<Ee;_e++){let we=F[_e];re(we,fe),fe+=we.length}n.addGroup(ee,s.length/3-ee,1)}function re(ee,fe){let _e=ee.length;for(;--_e>=0;){let Ee=_e,we=_e-1;we<0&&(we=ee.length-1);for(let Pe=0,Ge=h+m*2;Pe<Ge;Pe++){let et=Y*Pe,lt=Y*(Pe+1),N=fe+Ee+et,Bt=fe+we+et,yt=fe+we+lt,P=fe+Ee+lt;Me(N,Bt,yt,P)}}}function Ne(ee,fe,_e){c.push(ee),c.push(fe),c.push(_e)}function ht(ee,fe,_e){Ce(ee),Ce(fe),Ce(_e);let Ee=s.length/3,we=b.generateTopUV(n,s,Ee-3,Ee-2,Ee-1);dt(we[0]),dt(we[1]),dt(we[2])}function Me(ee,fe,_e,Ee){Ce(ee),Ce(fe),Ce(Ee),Ce(fe),Ce(_e),Ce(Ee);let we=s.length/3,Pe=b.generateSideWallUV(n,s,we-6,we-3,we-2,we-1);dt(Pe[0]),dt(Pe[1]),dt(Pe[3]),dt(Pe[1]),dt(Pe[2]),dt(Pe[3])}function Ce(ee){s.push(c[ee*3+0]),s.push(c[ee*3+1]),s.push(c[ee*3+2])}function dt(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Nb(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new jl[s.type]().fromJSON(s)),new i(n,e.options)}},Fb={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new he(r,a),new he(o,c),new he(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[s*3],f=e[s*3+1],g=e[s*3+2],y=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new he(a,1-c),new he(l,1-d),new he(u,1-g),new he(y,1-p)]:[new he(o,1-c),new he(h,1-d),new he(f,1-g),new he(m,1-p)]}};function Nb(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Hr=class i extends Ko{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Ha=class i extends Ko{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Bn=class i extends Ze{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=e/o,u=t/c,f=[],g=[],y=[],m=[];for(let p=0;p<h;p++){let b=p*u-a;for(let _=0;_<l;_++){let x=_*d-r;g.push(x,-b,0),y.push(0,0,1),m.push(_/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<o;b++){let _=b+l*p,x=b+l*(p+1),E=b+1+l*(p+1),S=b+1+l*p;f.push(_,x,S),f.push(x,E,S)}this.setIndex(f),this.setAttribute("position",new mt(g,3)),this.setAttribute("normal",new mt(y,3)),this.setAttribute("uv",new mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ic=class i extends Ze{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],d=e,u=(t-e)/s,f=new R,g=new he;for(let y=0;y<=s;y++){for(let m=0;m<=n;m++){let p=r+m/n*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}d+=u}for(let y=0;y<s;y++){let m=y*(n+1);for(let p=0;p<n;p++){let b=p+m,_=b,x=b+n+1,E=b+n+2,S=b+1;o.push(_,x,S),o.push(x,E,S)}}this.setIndex(o),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(l,3)),this.setAttribute("uv",new mt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},sc=class i extends Ze{constructor(e=new ki([new he(0,.5),new he(-.5,-.5),new he(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new mt(s,3)),this.setAttribute("normal",new mt(r,3)),this.setAttribute("uv",new mt(a,2));function l(h){let d=s.length/3,u=h.extractPoints(t),f=u.shape,g=u.holes;Zi.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let b=g[m];Zi.isClockWise(b)===!0&&(g[m]=b.reverse())}let y=Zi.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let b=g[m];f=f.concat(b)}for(let m=0,p=f.length;m<p;m++){let b=f[m];s.push(b.x,b.y,0),r.push(0,0,1),a.push(b.x,b.y)}for(let m=0,p=y.length;m<p;m++){let b=y[m],_=b[0]+d,x=b[1]+d,E=b[2]+d;n.push(_,x,E),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Ub(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function Ub(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Dt=class i extends Ze{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new R,u=new R,f=[],g=[],y=[],m=[];for(let p=0;p<=n;p++){let b=[],_=p/n,x=a+_*o,E=e*Math.cos(x),S=Math.sqrt(e*e-E*E),C=0;p===0&&a===0?C=.5/t:p===n&&c===Math.PI&&(C=-.5/t);for(let v=0;v<=t;v++){let w=v/t,I=s+w*r;d.x=-S*Math.cos(I),d.y=E,d.z=S*Math.sin(I),g.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),m.push(w+C,1-_),b.push(l++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){let _=h[p][b+1],x=h[p][b],E=h[p+1][b],S=h[p+1][b+1];(p!==0||a>0)&&f.push(_,x,S),(p!==n-1||c<Math.PI)&&f.push(x,E,S)}this.setIndex(f),this.setAttribute("position",new mt(g,3)),this.setAttribute("normal",new mt(y,3)),this.setAttribute("uv",new mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var As=class i extends Ze{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],d=[],u=new R,f=new R,g=new R;for(let y=0;y<=n;y++){let m=a+y/n*o;for(let p=0;p<=s;p++){let b=p/s*r;f.x=(e+t*Math.cos(m))*Math.cos(b),f.y=(e+t*Math.cos(m))*Math.sin(b),f.z=t*Math.sin(m),l.push(f.x,f.y,f.z),u.x=e*Math.cos(b),u.y=e*Math.sin(b),g.subVectors(f,u).normalize(),h.push(g.x,g.y,g.z),d.push(p/s),d.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=s;m++){let p=(s+1)*y+m-1,b=(s+1)*(y-1)+m-1,_=(s+1)*(y-1)+m,x=(s+1)*y+m;c.push(p,b,x),c.push(b,_,x)}this.setIndex(c),this.setAttribute("position",new mt(l,3)),this.setAttribute("normal",new mt(h,3)),this.setAttribute("uv",new mt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var kr=class i extends Ze{constructor(e=new $o(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new R,c=new R,l=new he,h=new R,d=[],u=[],f=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new mt(d,3)),this.setAttribute("normal",new mt(u,3)),this.setAttribute("uv",new mt(f,2));function y(){for(let _=0;_<t;_++)m(_);m(r===!1?t:0),b(),p()}function m(_){h=e.getPointAt(_/t,h);let x=a.normals[_],E=a.binormals[_];for(let S=0;S<=s;S++){let C=S/s*Math.PI*2,v=Math.sin(C),w=-Math.cos(C);c.x=w*x.x+v*E.x,c.y=w*x.y+v*E.y,c.z=w*x.z+v*E.z,c.normalize(),u.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,d.push(o.x,o.y,o.z)}}function p(){for(let _=1;_<=t;_++)for(let x=1;x<=s;x++){let E=(s+1)*(_-1)+(x-1),S=(s+1)*_+(x-1),C=(s+1)*_+x,v=(s+1)*(_-1)+x;g.push(E,S,v),g.push(S,C,v)}}function b(){for(let _=0;_<=t;_++)for(let x=0;x<=s;x++)l.x=_/t,l.y=x/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new jl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},zr=class extends Ze{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,s=new R,r=new R;if(e.index!==null){let a=e.attributes.position,o=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let d=c[l],u=d.start,f=d.count;for(let g=u,y=u+f;g<y;g+=3)for(let m=0;m<3;m++){let p=o.getX(g+m),b=o.getX(g+(m+1)%3);s.fromBufferAttribute(a,p),r.fromBufferAttribute(a,b),Qp(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{let a=e.attributes.position;for(let o=0,c=a.count/3;o<c;o++)for(let l=0;l<3;l++){let h=3*o+l,d=3*o+(l+1)%3;s.fromBufferAttribute(a,h),r.fromBufferAttribute(a,d),Qp(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new mt(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Qp(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)===!0||t.has(s)===!0?!1:(t.add(n),t.add(s),!0)}function jr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(e0(s))s.isRenderTargetTexture?(ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(e0(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Xn(i){let e={};for(let t=0;t<i.length;t++){let n=jr(i[t]);for(let s in n)e[s]=n[s]}return e}function e0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ob(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Gd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Rt.workingColorSpace}var Ns={clone:jr,merge:Xn},Bb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends Vn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bb,this.fragmentShader=Hb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=jr(e.uniforms),this.uniformsGroups=Ob(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new De().setHex(s.value);break;case"v2":this.uniforms[n].value=new he().fromArray(s.value);break;case"v3":this.uniforms[n].value=new R().fromArray(s.value);break;case"v4":this.uniforms[n].value=new $t().fromArray(s.value);break;case"m3":this.uniforms[n].value=new vt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new gt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ka=class extends rn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},nt=class extends Vn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ac,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},si=class extends nt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new he(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new De(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new De(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new De(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var rc=class extends Vn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ac,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=oh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Yl=class extends Vn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=N0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Jl=class extends Vn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};var za=class extends Qt{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function Ks(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Pl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function kb(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function t0(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function zb(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var ss=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Zl=class extends ss{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ud,endingEnd:ud}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case dd:r=e,o=2*t-n;break;case fd:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case dd:a=e,c=2*n-t;break;case fd:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),y=g*g,m=y*g,p=-u*m+2*u*y-u*g,b=(1+u)*m+(-1.5-2*u)*y+(-.5+u)*g+1,_=(-1-f)*m+(1.5+f)*y+.5*g,x=f*m-f*y;for(let E=0;E!==o;++E)r[E]=p*a[h+E]+b*a[l+E]+_*a[c+E]+x*a[d+E];return r}},$l=class extends ss{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*h;return r}},Ql=class extends ss{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},eh=class extends ss{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-t)/(s-t),y=1-g;for(let m=0;m!==o;++m)r[m]=a[l+m]*y+a[c+m]*g;return r}let u=o*2,f=e-1;for(let g=0;g!==o;++g){let y=a[l+g],m=a[c+g],p=f*u+g*2,b=d[p],_=d[p+1],x=e*u+g*2,E=h[x],S=h[x+1],C=Vb(n,t,b,E,s);r[g]=em(C,y,_,S,m)}return r}};function em(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Gb(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Vb(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=em(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Gb(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var ri=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ks(t,this.TimeBufferType),this.values=Ks(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ks(e.times,Array),values:Ks(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Pl(e.settings)&&(n.settings={inTangents:Ks(e.settings.inTangents,Array),outTangents:Ks(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ql(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new eh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Cr:t=this.InterpolantFactoryMethodDiscrete;break;case Pr:t=this.InterpolantFactoryMethodLinear;break;case Rl:t=this.InterpolantFactoryMethodSmooth;break;case hd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ot("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cr;case this.InterpolantFactoryMethodLinear:return Pr;case this.InterpolantFactoryMethodSmooth:return Rl;case this.InterpolantFactoryMethodBezier:return hd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Pl(this.settings)&&(n0(this.settings.inTangents,e),n0(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(pt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(pt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){pt("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){pt("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&wg(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){pt("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Rl,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let y=t[d+g];if(y!==t[u+g]||y!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Pl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function n0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ri.prototype.ValueTypeName="";ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=Pr;var Rs=class extends ri{constructor(e,t,n){super(e,t,n)}};Rs.prototype.ValueTypeName="bool";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=Cr;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var ac=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}};ac.prototype.ValueTypeName="color";var Cs=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}};Cs.prototype.ValueTypeName="number";var th=class extends ss{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Nn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ps=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new th(this.times,this.values,this.getValueSize(),e)}};Ps.prototype.ValueTypeName="quaternion";Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Is=class extends ri{constructor(e,t,n){super(e,t,n)}};Is.prototype.ValueTypeName="string";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=Cr;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var er=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}};er.prototype.ValueTypeName="vector";var oc=class{constructor(e="",t=-1,n=[],s=F0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ai(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(qb(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(ri.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=kb(c);c=t0(c,1,h),l=t0(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Cs(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let d=h[1],u=s[d];u||(s[d]=u=[]),u.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Wb(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Cs;case"vector":case"vector2":case"vector3":case"vector4":return er;case"color":return ac;case"quaternion":return Ps;case"bool":case"boolean":return Rs;case"string":return Is}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function qb(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Wb(i.type);if(i.times===void 0){let n=[],s=[];zb(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Pl(i.settings)&&(t.settings={inTangents:Ks(i.settings.inTangents,Float32Array),outTangents:Ks(i.settings.outTangents,Float32Array)}),t}var $i={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(i0(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!i0(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function i0(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var nh=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},tm=new nh,rs=class{constructor(e){this.manager=e!==void 0?e:tm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};rs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Es={},xd=class extends Error{constructor(e,t){super(e),this.response=t}},Ga=class extends rs{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=$i.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Es[e]!==void 0){Es[e].push({onLoad:t,onProgress:n,onError:s});return}Es[e]=[],Es[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&ot("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Es[e],d=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=u?parseInt(u):0,g=f!==0,y=0,m=new ReadableStream({start(p){b();function b(){d.read().then(({done:_,value:x})=>{if(_)p.close();else{y+=x.byteLength;let E=new ProgressEvent("progress",{lengthComputable:g,loaded:y,total:f});for(let S=0,C=h.length;S<C;S++){let v=h[S];v.onProgress&&v.onProgress(E)}p.enqueue(x),b()}},_=>{p.error(_)})}}});return new Response(m)}else throw new xd(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{$i.add(`file:${e}`,l);let h=Es[e];delete Es[e];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=Es[e];if(h===void 0)throw this.manager.itemError(e),l;delete Es[e];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var va=new WeakMap,ih=class extends rs{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=$i.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=va.get(a);d===void 0&&(d=[],va.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=Ra("img");function c(){h(),t&&t(this);let d=va.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}va.delete(this),r.manager.itemEnd(e)}function l(d){h(),s&&s(d),$i.remove(`image:${e}`);let u=va.get(this)||[];for(let f=0;f<u.length;f++){let g=u[f];g.onError&&g.onError(d)}va.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),$i.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var Ls=class extends rs{constructor(e){super(e)}load(e,t,n,s){let r=new Sn,a=new ih(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},tr=class extends Yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Gr=class extends tr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},od=new gt,s0=new R,r0=new R,Va=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=ai,this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ua,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;s0.setFromMatrixPosition(e.matrixWorld),t.position.copy(s0),r0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(r0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){od.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(od,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Aa||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(od)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},wl=new R,Al=new Nn,Yi=new R,cc=class extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=Hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(wl,Al,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wl,Al,Yi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(wl,Al,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wl,Al,Yi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},js=new R,a0=new he,o0=new he,Kt=class extends cc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ir*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Sa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ir*2*Math.atan(Math.tan(Sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){js.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(js.x,js.y).multiplyScalar(-e/js.z),js.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(js.x,js.y).multiplyScalar(-e/js.z)}getViewSize(e,t){return this.getViewBounds(e,a0,o0),t.subVectors(o0,a0)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Sa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_d=class extends Va{constructor(){super(new Kt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ir*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Vr=class extends tr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new _d}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},yd=class extends Va{constructor(){super(new Kt(90,1,.5,500)),this.isPointLightShadow=!0}},qn=class extends tr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new yd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},as=class extends cc{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vd=class extends Va{constructor(){super(new as(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$n=class extends tr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.shadow=new vd}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},lc=class extends tr{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Ds=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var cd=new WeakMap,hc=class extends rs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ot("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ot("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=$i.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{cd.has(a)===!0?(s&&s(cd.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return $i.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),cd.set(c,l),$i.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});$i.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ma=-90,Ea=1,sh=class extends Yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kt(Ma,Ea,e,t);s.layers=this.layers,this.add(s);let r=new Kt(Ma,Ea,e,t);r.layers=this.layers,this.add(r);let a=new Kt(Ma,Ea,e,t);a.layers=this.layers,this.add(a);let o=new Kt(Ma,Ea,e,t);o.layers=this.layers,this.add(o);let c=new Kt(Ma,Ea,e,t);c.layers=this.layers,this.add(c);let l=new Kt(Ma,Ea,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Aa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},rh=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},uc=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Xb.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Xb(){this._document.hidden===!1&&this.reset()}var Vd="\\[\\]\\.:\\/",jb=new RegExp("["+Vd+"]","g"),Wd="[^"+Vd+"]",Kb="[^"+Vd.replace("\\.","")+"]",Yb=/((?:WC+[\/:])*)/.source.replace("WC",Wd),Jb=/(WCOD+)?/.source.replace("WCOD",Kb),Zb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wd),$b=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wd),Qb=new RegExp("^"+Yb+Jb+Zb+$b+"$"),ex=["material","materials","bones","map"],Md=class{constructor(e,t,n){let s=n||en.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},en=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(jb,"")}static parseTrackName(e){let t=Qb.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ex.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){pt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){pt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){pt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){pt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){pt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;pt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};en.Composite=Md;en.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};en.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};en.prototype.GetterByBindingType=[en.prototype._getValue_direct,en.prototype._getValue_array,en.prototype._getValue_arrayElement,en.prototype._getValue_toArray];en.prototype.SetterByBindingTypeAndVersioning=[[en.prototype._setValue_direct,en.prototype._setValue_direct_setNeedsUpdate,en.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[en.prototype._setValue_array,en.prototype._setValue_array_setNeedsUpdate,en.prototype._setValue_array_setMatrixWorldNeedsUpdate],[en.prototype._setValue_arrayElement,en.prototype._setValue_arrayElement_setNeedsUpdate,en.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[en.prototype._setValue_fromArray,en.prototype._setValue_fromArray_setNeedsUpdate,en.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var aE=new Float32Array(1);var c0=new gt,os=class{constructor(e,t,n=0,s=1/0){this.ray=new $s(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ia,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):pt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return c0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(c0),this}intersectObject(e,t=!0,n=[]){return Ed(e,this,n,t),n.sort(l0),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ed(e[s],this,n,t);return n.sort(l0),n}};function l0(i,e){return i.distance-e.distance}function Ed(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Ed(r[a],e,t,!0)}}var Jd=class Jd{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Jd.prototype.isMatrix2=!0;var Sd=Jd;function qd(i,e,t,n){let s=tx(n);switch(t){case Nd:return i*e;case ph:return i*e/s.components*s.byteLength;case mh:return i*e/s.components*s.byteLength;case sr:return i*e*2/s.components*s.byteLength;case gh:return i*e*2/s.components*s.byteLength;case Ud:return i*e*3/s.components*s.byteLength;case xi:return i*e*4/s.components*s.byteLength;case bh:return i*e*4/s.components*s.byteLength;case yc:case vc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Mc:case Ec:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _h:case vh:return Math.max(i,16)*Math.max(e,8)/4;case xh:case yh:return Math.max(i,8)*Math.max(e,8)/2;case Mh:case Eh:case Th:case wh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sh:case Sc:case Ah:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Rh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ch:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ph:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ih:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Lh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Dh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Fh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Nh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Uh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Oh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Bh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Hh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case kh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case zh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Gh:case Vh:case Wh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case qh:case Xh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Tc:case jh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function tx(i){switch(i){case ai:case Id:return{byteLength:1,components:1};case ja:case Ld:case Hn:return{byteLength:2,components:1};case dh:case fh:return{byteLength:2,components:4};case Vi:case uh:case bi:return{byteLength:4,components:1};case Dd:case Fd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function Em(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function ix(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,d=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],y=d[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++u,d[u]=y)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let y=d[f];i.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var sx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rx=`#ifdef USE_ALPHAHASH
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
#endif`,ax=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ox=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hx=`#ifdef USE_AOMAP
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
#endif`,ux=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dx=`#ifdef USE_BATCHING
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
#endif`,fx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,px=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bx=`#ifdef USE_IRIDESCENCE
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
#endif`,xx=`#ifdef USE_BUMPMAP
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
#endif`,_x=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ex=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Sx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Tx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,wx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ax=`#define PI 3.141592653589793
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
} // validated`,Rx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cx=`vec3 transformedNormal = objectNormal;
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
#endif`,Px=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ix=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ux=`#ifdef USE_ENVMAP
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
#endif`,Ox=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Bx=`#ifdef USE_ENVMAP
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
#endif`,Hx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kx=`#ifdef USE_ENVMAP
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
#endif`,zx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qx=`#ifdef USE_GRADIENTMAP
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
}`,Xx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Jx=`#ifdef USE_ENVMAP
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
#endif`,Zx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,e_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,t_=`PhysicalMaterial material;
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
#endif`,n_=`uniform sampler2D dfgLUT;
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
}`,i_=`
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
#endif`,s_=`#if defined( RE_IndirectDiffuse )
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
#endif`,r_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,a_=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,o_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,c_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,u_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,d_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,f_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,p_=`#if defined( USE_POINTS_UV )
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
#endif`,m_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,g_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,b_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,x_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,__=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y_=`#ifdef USE_MORPHTARGETS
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
#endif`,v_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,E_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,S_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,A_=`#ifdef USE_NORMALMAP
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
#endif`,R_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,C_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,P_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,I_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,L_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,D_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,F_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,N_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,U_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,O_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,B_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,H_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,k_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,V_=`float getShadowMask() {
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
}`,W_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,q_=`#ifdef USE_SKINNING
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
#endif`,X_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,j_=`#ifdef USE_SKINNING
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
#endif`,K_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Y_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,J_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Z_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$_=`#ifdef USE_TRANSMISSION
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
#endif`,Q_=`#ifdef USE_TRANSMISSION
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
#endif`,ey=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ty=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ry=`uniform sampler2D t2D;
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
}`,ay=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,cy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ly=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hy=`#include <common>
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
}`,uy=`#if DEPTH_PACKING == 3200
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
}`,dy=`#define DISTANCE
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
}`,fy=`#define DISTANCE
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
}`,py=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,my=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gy=`uniform float scale;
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
}`,by=`uniform vec3 diffuse;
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
}`,xy=`#include <common>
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
}`,_y=`uniform vec3 diffuse;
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
}`,yy=`#define LAMBERT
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
}`,vy=`#define LAMBERT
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
}`,My=`#define MATCAP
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
}`,Ey=`#define MATCAP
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
}`,Sy=`#define NORMAL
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
}`,Ty=`#define NORMAL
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
}`,wy=`#define PHONG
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
}`,Ay=`#define PHONG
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
}`,Ry=`#define STANDARD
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
}`,Cy=`#define STANDARD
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
}`,Py=`#define TOON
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
}`,Iy=`#define TOON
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
}`,Ly=`uniform float size;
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
}`,Dy=`uniform vec3 diffuse;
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
}`,Fy=`#include <common>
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
}`,Ny=`uniform vec3 color;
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
}`,Uy=`uniform float rotation;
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
}`,Oy=`uniform vec3 diffuse;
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
}`,Ct={alphahash_fragment:sx,alphahash_pars_fragment:rx,alphamap_fragment:ax,alphamap_pars_fragment:ox,alphatest_fragment:cx,alphatest_pars_fragment:lx,aomap_fragment:hx,aomap_pars_fragment:ux,batching_pars_vertex:dx,batching_vertex:fx,begin_vertex:px,beginnormal_vertex:mx,bsdfs:gx,iridescence_fragment:bx,bumpmap_pars_fragment:xx,clipping_planes_fragment:_x,clipping_planes_pars_fragment:yx,clipping_planes_pars_vertex:vx,clipping_planes_vertex:Mx,color_fragment:Ex,color_pars_fragment:Sx,color_pars_vertex:Tx,color_vertex:wx,common:Ax,cube_uv_reflection_fragment:Rx,defaultnormal_vertex:Cx,displacementmap_pars_vertex:Px,displacementmap_vertex:Ix,emissivemap_fragment:Lx,emissivemap_pars_fragment:Dx,colorspace_fragment:Fx,colorspace_pars_fragment:Nx,envmap_fragment:Ux,envmap_common_pars_fragment:Ox,envmap_pars_fragment:Bx,envmap_pars_vertex:Hx,envmap_physical_pars_fragment:Jx,envmap_vertex:kx,fog_vertex:zx,fog_pars_vertex:Gx,fog_fragment:Vx,fog_pars_fragment:Wx,gradientmap_pars_fragment:qx,lightmap_pars_fragment:Xx,lights_lambert_fragment:jx,lights_lambert_pars_fragment:Kx,lights_pars_begin:Yx,lights_toon_fragment:Zx,lights_toon_pars_fragment:$x,lights_phong_fragment:Qx,lights_phong_pars_fragment:e_,lights_physical_fragment:t_,lights_physical_pars_fragment:n_,lights_fragment_begin:i_,lights_fragment_maps:s_,lights_fragment_end:r_,lightprobes_pars_fragment:a_,logdepthbuf_fragment:o_,logdepthbuf_pars_fragment:c_,logdepthbuf_pars_vertex:l_,logdepthbuf_vertex:h_,map_fragment:u_,map_pars_fragment:d_,map_particle_fragment:f_,map_particle_pars_fragment:p_,metalnessmap_fragment:m_,metalnessmap_pars_fragment:g_,morphinstance_vertex:b_,morphcolor_vertex:x_,morphnormal_vertex:__,morphtarget_pars_vertex:y_,morphtarget_vertex:v_,normal_fragment_begin:M_,normal_fragment_maps:E_,normal_pars_fragment:S_,normal_pars_vertex:T_,normal_vertex:w_,normalmap_pars_fragment:A_,clearcoat_normal_fragment_begin:R_,clearcoat_normal_fragment_maps:C_,clearcoat_pars_fragment:P_,iridescence_pars_fragment:I_,opaque_fragment:L_,packing:D_,premultiplied_alpha_fragment:F_,project_vertex:N_,dithering_fragment:U_,dithering_pars_fragment:O_,roughnessmap_fragment:B_,roughnessmap_pars_fragment:H_,shadowmap_pars_fragment:k_,shadowmap_pars_vertex:z_,shadowmap_vertex:G_,shadowmask_pars_fragment:V_,skinbase_vertex:W_,skinning_pars_vertex:q_,skinning_vertex:X_,skinnormal_vertex:j_,specularmap_fragment:K_,specularmap_pars_fragment:Y_,tonemapping_fragment:J_,tonemapping_pars_fragment:Z_,transmission_fragment:$_,transmission_pars_fragment:Q_,uv_pars_fragment:ey,uv_pars_vertex:ty,uv_vertex:ny,worldpos_vertex:iy,background_vert:sy,background_frag:ry,backgroundCube_vert:ay,backgroundCube_frag:oy,cube_vert:cy,cube_frag:ly,depth_vert:hy,depth_frag:uy,distance_vert:dy,distance_frag:fy,equirect_vert:py,equirect_frag:my,linedashed_vert:gy,linedashed_frag:by,meshbasic_vert:xy,meshbasic_frag:_y,meshlambert_vert:yy,meshlambert_frag:vy,meshmatcap_vert:My,meshmatcap_frag:Ey,meshnormal_vert:Sy,meshnormal_frag:Ty,meshphong_vert:wy,meshphong_frag:Ay,meshphysical_vert:Ry,meshphysical_frag:Cy,meshtoon_vert:Py,meshtoon_frag:Iy,points_vert:Ly,points_frag:Dy,shadow_vert:Fy,shadow_frag:Ny,sprite_vert:Uy,sprite_frag:Oy},We={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new R},probesMax:{value:new R},probesResolution:{value:new R}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},hs={basic:{uniforms:Xn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:Ct.meshbasic_vert,fragmentShader:Ct.meshbasic_frag},lambert:{uniforms:Xn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new De(0)},envMapIntensity:{value:1}}]),vertexShader:Ct.meshlambert_vert,fragmentShader:Ct.meshlambert_frag},phong:{uniforms:Xn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ct.meshphong_vert,fragmentShader:Ct.meshphong_frag},standard:{uniforms:Xn([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag},toon:{uniforms:Xn([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new De(0)}}]),vertexShader:Ct.meshtoon_vert,fragmentShader:Ct.meshtoon_frag},matcap:{uniforms:Xn([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:Ct.meshmatcap_vert,fragmentShader:Ct.meshmatcap_frag},points:{uniforms:Xn([We.points,We.fog]),vertexShader:Ct.points_vert,fragmentShader:Ct.points_frag},dashed:{uniforms:Xn([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ct.linedashed_vert,fragmentShader:Ct.linedashed_frag},depth:{uniforms:Xn([We.common,We.displacementmap]),vertexShader:Ct.depth_vert,fragmentShader:Ct.depth_frag},normal:{uniforms:Xn([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:Ct.meshnormal_vert,fragmentShader:Ct.meshnormal_frag},sprite:{uniforms:Xn([We.sprite,We.fog]),vertexShader:Ct.sprite_vert,fragmentShader:Ct.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ct.background_vert,fragmentShader:Ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:Ct.backgroundCube_vert,fragmentShader:Ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ct.cube_vert,fragmentShader:Ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ct.equirect_vert,fragmentShader:Ct.equirect_frag},distance:{uniforms:Xn([We.common,We.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ct.distance_vert,fragmentShader:Ct.distance_frag},shadow:{uniforms:Xn([We.lights,We.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:Ct.shadow_vert,fragmentShader:Ct.shadow_frag}};hs.physical={uniforms:Xn([hs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag};var Jh={r:0,b:0,g:0},By=new gt,Sm=new vt;Sm.set(-1,0,0,0,1,0,0,0,1);function Hy(i,e,t,n,s,r){let a=new De(0),o=s===!0?0:1,c,l,h=null,d=0,u=null;function f(b){let _=b.isScene===!0?b.background:null;if(_&&_.isTexture){let x=b.backgroundBlurriness>0;_=e.get(_,x)}return _}function g(b){let _=!1,x=f(b);x===null?m(a,o):x&&x.isColor&&(m(x,1),_=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(b,_){let x=f(_);x&&(x.isCubeTexture||x.mapping===_c)?(l===void 0&&(l=new J(new Wt(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:jr(hs.backgroundCube.uniforms),vertexShader:hs.backgroundCube.vertexShader,fragmentShader:hs.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,S,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(By.makeRotationFromEuler(_.backgroundRotation)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Sm),l.material.toneMapped=Rt.getTransfer(x.colorSpace)!==Vt,(h!==x||d!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,u=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new J(new Bn(2,2),new rn({name:"BackgroundMaterial",uniforms:jr(hs.background.uniforms),vertexShader:hs.background.vertexShader,fragmentShader:hs.background.fragmentShader,side:cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Rt.getTransfer(x.colorSpace)!==Vt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,u=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,_){b.getRGB(Jh,Gd(i)),t.buffers.color.setClear(Jh.r,Jh.g,Jh.b,_,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,_=1){a.set(b),o=_,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,m(a,o)},render:g,addToRenderList:y,dispose:p}}function ky(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(F,H,z,U,V){let K=!1,Y=d(F,U,z,H);r!==Y&&(r=Y,l(r.object)),K=f(F,U,z,V),K&&g(F,U,z,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,x(F,H,z,U),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return i.createVertexArray()}function l(F){return i.bindVertexArray(F)}function h(F){return i.deleteVertexArray(F)}function d(F,H,z,U){let V=U.wireframe===!0,K=n[H.id];K===void 0&&(K={},n[H.id]=K);let Y=F.isInstancedMesh===!0?F.id:0,de=K[Y];de===void 0&&(de={},K[Y]=de);let Z=de[z.id];Z===void 0&&(Z={},de[z.id]=Z);let le=Z[V];return le===void 0&&(le=u(c()),Z[V]=le),le}function u(F){let H=[],z=[],U=[];for(let V=0;V<t;V++)H[V]=0,z[V]=0,U[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:z,attributeDivisors:U,object:F,attributes:{},index:null}}function f(F,H,z,U){let V=r.attributes,K=H.attributes,Y=0,de=z.getAttributes();for(let Z in de)if(de[Z].location>=0){let ce=V[Z],Xe=K[Z];if(Xe===void 0&&(Z==="instanceMatrix"&&F.instanceMatrix&&(Xe=F.instanceMatrix),Z==="instanceColor"&&F.instanceColor&&(Xe=F.instanceColor)),ce===void 0||ce.attribute!==Xe||Xe&&ce.data!==Xe.data)return!0;Y++}return r.attributesNum!==Y||r.index!==U}function g(F,H,z,U){let V={},K=H.attributes,Y=0,de=z.getAttributes();for(let Z in de)if(de[Z].location>=0){let ce=K[Z];ce===void 0&&(Z==="instanceMatrix"&&F.instanceMatrix&&(ce=F.instanceMatrix),Z==="instanceColor"&&F.instanceColor&&(ce=F.instanceColor));let Xe={};Xe.attribute=ce,ce&&ce.data&&(Xe.data=ce.data),V[Z]=Xe,Y++}r.attributes=V,r.attributesNum=Y,r.index=U}function y(){let F=r.newAttributes;for(let H=0,z=F.length;H<z;H++)F[H]=0}function m(F){p(F,0)}function p(F,H){let z=r.newAttributes,U=r.enabledAttributes,V=r.attributeDivisors;z[F]=1,U[F]===0&&(i.enableVertexAttribArray(F),U[F]=1),V[F]!==H&&(i.vertexAttribDivisor(F,H),V[F]=H)}function b(){let F=r.newAttributes,H=r.enabledAttributes;for(let z=0,U=H.length;z<U;z++)H[z]!==F[z]&&(i.disableVertexAttribArray(z),H[z]=0)}function _(F,H,z,U,V,K,Y){Y===!0?i.vertexAttribIPointer(F,H,z,V,K):i.vertexAttribPointer(F,H,z,U,V,K)}function x(F,H,z,U){y();let V=U.attributes,K=z.getAttributes(),Y=H.defaultAttributeValues;for(let de in K){let Z=K[de];if(Z.location>=0){let le=V[de];if(le===void 0&&(de==="instanceMatrix"&&F.instanceMatrix&&(le=F.instanceMatrix),de==="instanceColor"&&F.instanceColor&&(le=F.instanceColor)),le!==void 0){let ce=le.normalized,Xe=le.itemSize,Le=e.get(le);if(Le===void 0)continue;let ft=Le.buffer,xt=Le.type,_t=Le.bytesPerElement,te=xt===i.INT||xt===i.UNSIGNED_INT||le.gpuType===uh;if(le.isInterleavedBufferAttribute){let re=le.data,Ne=re.stride,ht=le.offset;if(re.isInstancedInterleavedBuffer){for(let Me=0;Me<Z.locationSize;Me++)p(Z.location+Me,re.meshPerAttribute);F.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Me=0;Me<Z.locationSize;Me++)m(Z.location+Me);i.bindBuffer(i.ARRAY_BUFFER,ft);for(let Me=0;Me<Z.locationSize;Me++)_(Z.location+Me,Xe/Z.locationSize,xt,ce,Ne*_t,(ht+Xe/Z.locationSize*Me)*_t,te)}else{if(le.isInstancedBufferAttribute){for(let re=0;re<Z.locationSize;re++)p(Z.location+re,le.meshPerAttribute);F.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let re=0;re<Z.locationSize;re++)m(Z.location+re);i.bindBuffer(i.ARRAY_BUFFER,ft);for(let re=0;re<Z.locationSize;re++)_(Z.location+re,Xe/Z.locationSize,xt,ce,Xe*_t,Xe/Z.locationSize*re*_t,te)}}else if(Y!==void 0){let ce=Y[de];if(ce!==void 0)switch(ce.length){case 2:i.vertexAttrib2fv(Z.location,ce);break;case 3:i.vertexAttrib3fv(Z.location,ce);break;case 4:i.vertexAttrib4fv(Z.location,ce);break;default:i.vertexAttrib1fv(Z.location,ce)}}}}b()}function E(){w();for(let F in n){let H=n[F];for(let z in H){let U=H[z];for(let V in U){let K=U[V];for(let Y in K)h(K[Y].object),delete K[Y];delete U[V]}}delete n[F]}}function S(F){if(n[F.id]===void 0)return;let H=n[F.id];for(let z in H){let U=H[z];for(let V in U){let K=U[V];for(let Y in K)h(K[Y].object),delete K[Y];delete U[V]}}delete n[F.id]}function C(F){for(let H in n){let z=n[H];for(let U in z){let V=z[U];if(V[F.id]===void 0)continue;let K=V[F.id];for(let Y in K)h(K[Y].object),delete K[Y];delete V[F.id]}}}function v(F){for(let H in n){let z=n[H],U=F.isInstancedMesh===!0?F.id:0,V=z[U];if(V!==void 0){for(let K in V){let Y=V[K];for(let de in Y)h(Y[de].object),delete Y[de];delete V[K]}delete z[U],Object.keys(z).length===0&&delete n[H]}}}function w(){I(),a=!0,r!==s&&(r=s,l(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:I,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:v,releaseStatesOfProgram:C,initAttributes:y,enableAttribute:m,disableUnusedAttributes:b}}function zy(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Gy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==xi&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let v=C===Hn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==ai&&C!==bi&&!v&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(ot("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:x,maxSamples:E,samples:S}}function Vy(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Gn,o=new vt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let b=r?0:n,_=b*4,x=p.clippingState||null;c.value=x,x=h(g,u,_,f);for(let E=0;E!==_;++E)x[E]=t[E];p.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,g){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=c.value,g!==!0||m===null){let p=f+y*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,x=f;_!==y;++_,x+=4)a.copy(d[_]).applyMatrix4(b,o),a.normal.toArray(m,x),m[x+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var Za=4,Wy=6,qy=20,Xy=256,Rc=new as,nm=new De,Zd=null,$d=0,Qd=0,ef=!1,jy=new R,Kr=new R,Pi=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=jy}=r;Zd=this._renderer.getRenderTarget(),$d=this._renderer.getActiveCubeFace(),Qd=this._renderer.getActiveMipmapLevel(),ef=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Zd,$d,Qd),this._renderer.xr.enabled=ef,e.scissorTest=!1,Ja(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===nr||e.mapping===qr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Zd=this._renderer.getRenderTarget(),$d=this._renderer.getActiveCubeFace(),Qd=this._renderer.getActiveMipmapLevel(),ef=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:Hn,format:xi,colorSpace:Zn,depthBuffer:!1},s=im(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=im(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Ky(r)),this._blurMaterial=Jy(r,e,t),this._ggxMaterial=Yy(r,e,t)}return s}_compileMaterial(e){let t=new J(new Ze,e);this._renderer.compile(t,Rc)}_sceneToCubeUV(e,t,n,s,r){let c=new Kt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(nm),d.toneMapping=zi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new J(new Wt,new At({name:"PMREM.Background",side:wn,depthWrite:!1,depthTest:!1})));let y=this._backgroundBox,m=y.material,p=!1,b=e.background;b?b.isColor&&(m.color.copy(b),e.background=null,p=!0):(m.color.copy(nm),p=!0);for(let _=0;_<6;_++){let x=_%3;x===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[_],r.y,r.z)):x===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[_]));let E=this._cubeSize;Ja(s,x*E,_>2?E:0,E,E),d.setRenderTarget(s),p&&d.render(y,c),d.render(e,c)}d.toneMapping=f,d.autoClear=u,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===nr||e.mapping===qr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=rm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sm());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Ja(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Rc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let c=a.uniforms,l=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),d=Math.sqrt(l*l-h*h),u=l*1.25,f=d*u,{_lodMax:g}=this,y=this._sizeLods[n],m=3*y*(n>g-Za?n-g+Za:0),p=4*(this._cubeSize-y);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=g-t,Ja(r,m,p,3*y,2*y),s.setRenderTarget(r),s.render(o,Rc),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=g-n,Ja(e,m,p,3*y,2*y),s.setRenderTarget(e),s.render(o,Rc)}_blur(e,t,n,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,n,a),this._blurPass(r,e,n,n,a)}_blurPass(e,t,n,s,r){let a=this._renderer,o=this._blurMaterial,c=this._lodMeshes[s];c.material=o;let l=o.uniforms;l.envMap.value=e.texture,l.sigma.value=r,l.mipInt.value=this._lodMax-n;let h=this._sizeLods[s],d=3*h*(s>this._lodMax-Za?s-this._lodMax+Za:0),u=4*(this._cubeSize-h);Ja(t,d,u,3*h,2*h),a.setRenderTarget(t),a.render(c,Rc)}};function Ky(i){let e=[],t=[],n=i,s=i-Za+1+Wy;for(let r=0;r<s;r++){let a=Math.pow(2,n);e.push(a);let o=1/(a-2),c=-o,l=1+o,h=[c,c,l,c,l,l,c,c,l,l,c,l],d=6,u=6,f=3,g=new Float32Array(f*u*d),y=new Float32Array(f*u*d);for(let p=0;p<d;p++){let b=p%3*2/3-1,_=p>2?0:-1,x=[b,_,0,b+2/3,_,0,b+2/3,_+1,0,b,_,0,b+2/3,_+1,0,b,_+1,0];g.set(x,f*u*p);for(let E=0;E<u;E++){let S=h[E*2]*2-1,C=h[E*2+1]*2-1;p===0?Kr.set(1,C,S):p===1?Kr.set(-S,1,-C):p===2?Kr.set(-S,C,1):p===3?Kr.set(-1,C,-S):p===4?Kr.set(-S,-1,C):Kr.set(S,C,-1),Kr.toArray(y,(p*u+E)*f)}}let m=new Ze;m.setAttribute("position",new Et(g,f)),m.setAttribute("outputDirection",new Et(y,f)),t.push(new J(m,null)),n>Za&&n--}return{lodMeshes:t,sizeLods:e}}function im(i,e,t){let n=new Tn(i,e,t);return n.texture.mapping=_c,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ja(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Yy(i,e,t){return new rn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Xy,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Qh(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Jy(i,e,t){return new rn({name:"SphericalGaussianBlur",defines:{SAMPLES:qy,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Qh(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function sm(){return new rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qh(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function rm(){return new rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Qh(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var $h=class extends Tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Xo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Wt(5,5,5),r=new rn({name:"CubemapFromEquirect",uniforms:jr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wn,blending:Ci});r.uniforms.tEquirect.value=t;let a=new J(s,r),o=t.minFilter;return t.minFilter===Gi&&(t.minFilter=mn),new sh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};function Zy(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===ch||f===lh)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let y=new $h(g.height);return y.fromEquirectangularTexture(i,u),e.set(u,y),u.addEventListener("dispose",l),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){let f=u.mapping,g=f===ch||f===lh,y=f===nr||f===qr;if(g||y){let m=t.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new Pi(i)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let b=u.image;return g&&b&&b.height>0||y&&b&&c(b)?(n===null&&(n=new Pi(i)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===ch?u.mapping=nr:f===lh&&(u.mapping=qr),u}function c(u){let f=0,g=6;for(let y=0;y<g;y++)u[y]!==void 0&&f++;return f===g}function l(u){let f=u.target;f.removeEventListener("dispose",l);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function $y(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Rr("WebGLRenderer: "+n+" extension not supported."),s}}}function Qy(i,e,t,n){let s={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete s[u.id];let f=r.get(u);f&&(e.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function c(d){let u=d.attributes;for(let f in u)e.update(u[f],i.ARRAY_BUFFER)}function l(d){let u=[],f=d.index,g=d.attributes.position,y=0;if(g===void 0)return;if(f!==null){let b=f.array;y=f.version;for(let _=0,x=b.length;_<x;_+=3){let E=b[_+0],S=b[_+1],C=b[_+2];u.push(E,S,S,C,C,E)}}else{let b=g.array;y=g.version;for(let _=0,x=b.length/3-1;_<x;_+=3){let E=_+0,S=_+1,C=_+2;u.push(E,S,S,C,C,E)}}let m=new(g.count>=65535?zo:ko)(u,1);m.version=y;let p=r.get(d);p&&e.remove(p),r.set(d,m)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function ev(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function l(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let y=0;for(let m=0;m<f;m++)y+=u[m];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function tv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:pt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function nv(i,e,t){let n=new WeakMap,s=new $t;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let w=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],_=0;f===!0&&(_=1),g===!0&&(_=2),y===!0&&(_=3);let x=o.attributes.position.count*_,E=1;x>e.maxTextureSize&&(E=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let S=new Float32Array(x*E*4*d),C=new Bo(S,x,E,d);C.type=bi,C.needsUpdate=!0;let v=_*4;for(let I=0;I<d;I++){let F=m[I],H=p[I],z=b[I],U=x*E*4*I;for(let V=0;V<F.count;V++){let K=V*v;f===!0&&(s.fromBufferAttribute(F,V),S[U+K+0]=s.x,S[U+K+1]=s.y,S[U+K+2]=s.z,S[U+K+3]=0),g===!0&&(s.fromBufferAttribute(H,V),S[U+K+4]=s.x,S[U+K+5]=s.y,S[U+K+6]=s.z,S[U+K+7]=0),y===!0&&(s.fromBufferAttribute(z,V),S[U+K+8]=s.x,S[U+K+9]=s.y,S[U+K+10]=s.z,S[U+K+11]=z.itemSize===4?s.w:1)}}u={count:d,texture:C,size:new he(x,E)},n.set(o,u),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let y=0;y<l.length;y++)f+=l[y];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function iv(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var sv={[fc]:"LINEAR_TONE_MAPPING",[pc]:"REINHARD_TONE_MAPPING",[mc]:"CINEON_TONE_MAPPING",[Qn]:"ACES_FILMIC_TONE_MAPPING",[bc]:"AGX_TONE_MAPPING",[xc]:"NEUTRAL_TONE_MAPPING",[gc]:"CUSTOM_TONE_MAPPING"};function rv(i,e,t,n,s,r){let a=new Tn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=new Ze;l.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new mt([0,2,0,0,2,0],2));let h=new ka({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new J(l,h),u=new as(-1,1,1,-1,0,1),f=null,g=null,y=!1,m,p=null,b=[],_=!1;this.setSize=function(x,E){a.setSize(x,E),o!==null&&o.setSize(x,E),c!==null&&c.setSize(x,E);for(let S=0;S<b.length;S++){let C=b[S];C.setSize&&C.setSize(x,E)}},this.setEffects=function(x){b=x,_=b.length>0&&b[0].isRenderPass===!0;let E=a.width,S=a.height;b.length>0&&o===null&&(o=new Tn(E,S,{type:Hn,depthBuffer:!1,stencilBuffer:!1}),c=new Tn(E,S,{type:Hn,depthBuffer:!1,stencilBuffer:!1}));for(let C=0;C<b.length;C++){let v=b[C];v.setSize&&v.setSize(E,S)}},this.begin=function(x,E){if(y||x.toneMapping===zi&&b.length===0)return!1;if(p=E,E!==null){let S=E.width,C=E.height;(a.width!==S||a.height!==C)&&this.setSize(S,C)}return _===!1&&x.setRenderTarget(a),m=x.toneMapping,x.toneMapping=zi,!0},this.hasRenderPass=function(){return _},this.end=function(x,E){x.toneMapping=m,y=!0;let S=a,C=o;for(let v=0;v<b.length;v++){let w=b[v];w.enabled!==!1&&(w.render(x,C,S,E),w.needsSwap!==!1&&(S=C,C=C===o?c:o))}if(f!==x.outputColorSpace||g!==x.toneMapping){f=x.outputColorSpace,g=x.toneMapping,h.defines={},Rt.getTransfer(f)===Vt&&(h.defines.SRGB_TRANSFER="");let v=sv[g];v&&(h.defines[v]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=S.texture,x.setRenderTarget(p),x.render(d,u),p=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l.dispose(),h.dispose()}}var Tm=new Sn,sf=new Qs(1,1),wm=new Bo,Am=new kl,Rm=new Xo,am=[],om=[],cm=new Float32Array(16),lm=new Float32Array(9),hm=new Float32Array(4);function Qa(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=am[s];if(r===void 0&&(r=new Float32Array(s),am[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Pn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function In(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function eu(i,e){let t=om[e];t===void 0&&(t=new Int32Array(e),om[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function av(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pn(t,e))return;i.uniform2fv(this.addr,e),In(t,e)}}function cv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pn(t,e))return;i.uniform3fv(this.addr,e),In(t,e)}}function lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pn(t,e))return;i.uniform4fv(this.addr,e),In(t,e)}}function hv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),In(t,e)}else{if(Pn(t,n))return;hm.set(n),i.uniformMatrix2fv(this.addr,!1,hm),In(t,n)}}function uv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),In(t,e)}else{if(Pn(t,n))return;lm.set(n),i.uniformMatrix3fv(this.addr,!1,lm),In(t,n)}}function dv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),In(t,e)}else{if(Pn(t,n))return;cm.set(n),i.uniformMatrix4fv(this.addr,!1,cm),In(t,n)}}function fv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pn(t,e))return;i.uniform2iv(this.addr,e),In(t,e)}}function mv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pn(t,e))return;i.uniform3iv(this.addr,e),In(t,e)}}function gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pn(t,e))return;i.uniform4iv(this.addr,e),In(t,e)}}function bv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function xv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pn(t,e))return;i.uniform2uiv(this.addr,e),In(t,e)}}function _v(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pn(t,e))return;i.uniform3uiv(this.addr,e),In(t,e)}}function yv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pn(t,e))return;i.uniform4uiv(this.addr,e),In(t,e)}}function vv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(sf.compareFunction=t.isReversedDepthBuffer()?Yh:Kh,r=sf):r=Tm,t.setTexture2D(e||r,s)}function Mv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Am,s)}function Ev(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Rm,s)}function Sv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||wm,s)}function Tv(i){switch(i){case 5126:return av;case 35664:return ov;case 35665:return cv;case 35666:return lv;case 35674:return hv;case 35675:return uv;case 35676:return dv;case 5124:case 35670:return fv;case 35667:case 35671:return pv;case 35668:case 35672:return mv;case 35669:case 35673:return gv;case 5125:return bv;case 36294:return xv;case 36295:return _v;case 36296:return yv;case 35678:case 36198:case 36298:case 36306:case 35682:return vv;case 35679:case 36299:case 36307:return Mv;case 35680:case 36300:case 36308:case 36293:return Ev;case 36289:case 36303:case 36311:case 36292:return Sv}}function wv(i,e){i.uniform1fv(this.addr,e)}function Av(i,e){let t=Qa(e,this.size,2);i.uniform2fv(this.addr,t)}function Rv(i,e){let t=Qa(e,this.size,3);i.uniform3fv(this.addr,t)}function Cv(i,e){let t=Qa(e,this.size,4);i.uniform4fv(this.addr,t)}function Pv(i,e){let t=Qa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Iv(i,e){let t=Qa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Lv(i,e){let t=Qa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Dv(i,e){i.uniform1iv(this.addr,e)}function Fv(i,e){i.uniform2iv(this.addr,e)}function Nv(i,e){i.uniform3iv(this.addr,e)}function Uv(i,e){i.uniform4iv(this.addr,e)}function Ov(i,e){i.uniform1uiv(this.addr,e)}function Bv(i,e){i.uniform2uiv(this.addr,e)}function Hv(i,e){i.uniform3uiv(this.addr,e)}function kv(i,e){i.uniform4uiv(this.addr,e)}function zv(i,e,t){let n=this.cache,s=e.length,r=eu(t,s);Pn(n,r)||(i.uniform1iv(this.addr,r),In(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=sf:a=Tm;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Gv(i,e,t){let n=this.cache,s=e.length,r=eu(t,s);Pn(n,r)||(i.uniform1iv(this.addr,r),In(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Am,r[a])}function Vv(i,e,t){let n=this.cache,s=e.length,r=eu(t,s);Pn(n,r)||(i.uniform1iv(this.addr,r),In(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Rm,r[a])}function Wv(i,e,t){let n=this.cache,s=e.length,r=eu(t,s);Pn(n,r)||(i.uniform1iv(this.addr,r),In(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||wm,r[a])}function qv(i){switch(i){case 5126:return wv;case 35664:return Av;case 35665:return Rv;case 35666:return Cv;case 35674:return Pv;case 35675:return Iv;case 35676:return Lv;case 5124:case 35670:return Dv;case 35667:case 35671:return Fv;case 35668:case 35672:return Nv;case 35669:case 35673:return Uv;case 5125:return Ov;case 36294:return Bv;case 36295:return Hv;case 36296:return kv;case 35678:case 36198:case 36298:case 36306:case 35682:return zv;case 35679:case 36299:case 36307:return Gv;case 35680:case 36300:case 36308:case 36293:return Vv;case 36289:case 36303:case 36311:case 36292:return Wv}}var rf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Tv(t.type)}},af=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qv(t.type)}},of=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},tf=/(\w+)(\])?(\[|\.)?/g;function um(i,e){i.seq.push(e),i.map[e.id]=e}function Xv(i,e,t){let n=i.name,s=n.length;for(tf.lastIndex=0;;){let r=tf.exec(n),a=tf.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){um(t,l===void 0?new rf(o,i,e):new af(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new of(o),um(t,d)),t=d}}}var $a=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Xv(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function dm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var jv=37297,Kv=0;function Yv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var fm=new vt;function Jv(i){Rt._getMatrix(fm,Rt.workingColorSpace,i);let e=`mat3( ${fm.elements.map(t=>t.toFixed(4))} )`;switch(Rt.getTransfer(i)){case Uo:return[e,"LinearTransferOETF"];case Vt:return[e,"sRGBTransferOETF"];default:return ot("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function pm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Yv(i.getShaderSource(e),o)}else return r}function Zv(i,e){let t=Jv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var $v={[fc]:"Linear",[pc]:"Reinhard",[mc]:"Cineon",[Qn]:"ACESFilmic",[bc]:"AgX",[xc]:"Neutral",[gc]:"Custom"};function Qv(i,e){let t=$v[e];return t===void 0?(ot("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Zh=new R;function e1(){Rt.getLuminanceCoefficients(Zh);let i=Zh.x.toFixed(4),e=Zh.y.toFixed(4),t=Zh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function t1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pc).join(`
`)}function n1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function i1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Pc(i){return i!==""}function mm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function gm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var s1=/^[ \t]*#include +<([\w\d./]+)>/gm;function cf(i){return i.replace(s1,a1)}var r1=new Map;function a1(i,e){let t=Ct[e];if(t===void 0){let n=r1.get(e);if(n!==void 0)t=Ct[n],ot('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return cf(t)}var o1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bm(i){return i.replace(o1,c1)}function c1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var l1={[dc]:"SHADOWMAP_TYPE_PCF",[Wa]:"SHADOWMAP_TYPE_VSM"};function h1(i){return l1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var u1={[nr]:"ENVMAP_TYPE_CUBE",[qr]:"ENVMAP_TYPE_CUBE",[_c]:"ENVMAP_TYPE_CUBE_UV"};function d1(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":u1[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var f1={[qr]:"ENVMAP_MODE_REFRACTION"};function p1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":f1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var m1={[oh]:"ENVMAP_BLENDING_MULTIPLY",[I0]:"ENVMAP_BLENDING_MIX",[L0]:"ENVMAP_BLENDING_ADD"};function g1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":m1[i.combine]||"ENVMAP_BLENDING_NONE"}function b1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function x1(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=h1(t),l=d1(t),h=p1(t),d=g1(t),u=b1(t),f=t1(t),g=n1(r),y=s.createProgram(),m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Pc).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Pc).join(`
`),p.length>0&&(p+=`
`)):(m=[xm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pc).join(`
`),p=[xm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zi?"#define TONE_MAPPING":"",t.toneMapping!==zi?Ct.tonemapping_pars_fragment:"",t.toneMapping!==zi?Qv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ct.colorspace_pars_fragment,Zv("linearToOutputTexel",t.outputColorSpace),e1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pc).join(`
`)),a=cf(a),a=mm(a,t),a=gm(a,t),o=cf(o),o=mm(o,t),o=gm(o,t),a=bm(a),o=bm(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Hd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=b+m+a,x=b+p+o,E=dm(s,s.VERTEX_SHADER,_),S=dm(s,s.FRAGMENT_SHADER,x);s.attachShader(y,E),s.attachShader(y,S),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function C(F){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(y)||"",z=s.getShaderInfoLog(E)||"",U=s.getShaderInfoLog(S)||"",V=H.trim(),K=z.trim(),Y=U.trim(),de=!0,Z=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(de=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,E,S);else{let le=pm(s,E,"vertex"),ce=pm(s,S,"fragment");pt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+V+`
`+le+`
`+ce)}else V!==""?ot("WebGLProgram: Program Info Log:",V):(K===""||Y==="")&&(Z=!1);Z&&(F.diagnostics={runnable:de,programLog:V,vertexShader:{log:K,prefix:m},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(E),s.deleteShader(S),v=new $a(s,y),w=i1(s,y)}let v;this.getUniforms=function(){return v===void 0&&C(this),v};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(y,jv)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Kv++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=E,this.fragmentShader=S,this}var _1=0,lf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new hf(e),t.set(e,n)),n}},hf=class{constructor(e){this.id=_1++,this.code=e,this.usedTimes=0}};function y1(i){return i===sr||i===Sc||i===Tc}function v1(i,e,t,n,s,r){let a=new Ia,o=new lf,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,u=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return c.add(v),v===0?"uv":`uv${v}`}function y(v,w,I,F,H,z){let U=F.fog,V=H.geometry,K=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?F.environment:null,Y=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,de=e.get(v.envMap||K,Y),Z=de&&de.mapping===_c?de.image.height:null,le=f[v.type];v.precision!==null&&(u=n.getMaxPrecision(v.precision),u!==v.precision&&ot("WebGLProgram.getParameters:",v.precision,"not supported, using",u,"instead."));let ce=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Xe=ce!==void 0?ce.length:0,Le=0;V.morphAttributes.position!==void 0&&(Le=1),V.morphAttributes.normal!==void 0&&(Le=2),V.morphAttributes.color!==void 0&&(Le=3);let ft,xt,_t,te;if(le){let Ht=hs[le];ft=Ht.vertexShader,xt=Ht.fragmentShader}else{ft=v.vertexShader,xt=v.fragmentShader;let Ht=o.getVertexShaderStage(v),kt=o.getFragmentShaderStage(v);o.update(v,Ht,kt),_t=Ht.id,te=kt.id}let re=i.getRenderTarget(),Ne=i.state.buffers.depth.getReversed(),ht=H.isInstancedMesh===!0,Me=H.isBatchedMesh===!0,Ce=!!v.map,dt=!!v.matcap,ee=!!de,fe=!!v.aoMap,_e=!!v.lightMap,Ee=!!v.bumpMap&&v.wireframe===!1,we=!!v.normalMap,Pe=!!v.displacementMap,Ge=!!v.emissiveMap,et=!!v.metalnessMap,lt=!!v.roughnessMap,N=v.anisotropy>0,Bt=v.clearcoat>0,yt=v.dispersion>0,P=v.retroreflectivity>0,M=v.iridescence>0,G=v.sheen>0,X=v.transmission>0,ne=N&&!!v.anisotropyMap,Te=Bt&&!!v.clearcoatMap,Ae=Bt&&!!v.clearcoatNormalMap,ie=Bt&&!!v.clearcoatRoughnessMap,ue=M&&!!v.iridescenceMap,Ue=M&&!!v.iridescenceThicknessMap,rt=G&&!!v.sheenColorMap,ke=G&&!!v.sheenRoughnessMap,Oe=!!v.specularMap,it=!!v.specularColorMap,Fe=!!v.specularIntensityMap,Mt=X&&!!v.transmissionMap,O=X&&!!v.thicknessMap,Be=!!v.gradientMap,se=!!v.alphaMap,Re=v.alphaTest>0,je=!!v.alphaHash,ve=!!v.extensions,at=zi;v.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(at=i.toneMapping);let Ye={shaderID:le,shaderType:v.type,shaderName:v.name,vertexShader:ft,fragmentShader:xt,defines:v.defines,customVertexShaderID:_t,customFragmentShaderID:te,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:u,batching:Me,batchingColor:Me&&H._colorsTexture!==null,instancing:ht,instancingColor:ht&&H.instanceColor!==null,instancingMorph:ht&&H.morphTexture!==null,outputColorSpace:re===null?i.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Rt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ce,matcap:dt,envMap:ee,envMapMode:ee&&de.mapping,envMapCubeUVHeight:Z,aoMap:fe,lightMap:_e,bumpMap:Ee,normalMap:we,displacementMap:Pe,emissiveMap:Ge,normalMapObjectSpace:we&&v.normalMapType===U0,normalMapTangentSpace:we&&v.normalMapType===Ac,packedNormalMap:we&&v.normalMapType===Ac&&y1(v.normalMap.format),metalnessMap:et,roughnessMap:lt,anisotropy:N,anisotropyMap:ne,clearcoat:Bt,clearcoatMap:Te,clearcoatNormalMap:Ae,clearcoatRoughnessMap:ie,dispersion:yt,retroreflection:P,iridescence:M,iridescenceMap:ue,iridescenceThicknessMap:Ue,sheen:G,sheenColorMap:rt,sheenRoughnessMap:ke,specularMap:Oe,specularColorMap:it,specularIntensityMap:Fe,transmission:X,transmissionMap:Mt,thicknessMap:O,gradientMap:Be,opaque:v.transparent===!1&&v.blending===qa&&v.alphaToCoverage===!1,alphaMap:se,alphaTest:Re,alphaHash:je,combine:v.combine,mapUv:Ce&&g(v.map.channel),aoMapUv:fe&&g(v.aoMap.channel),lightMapUv:_e&&g(v.lightMap.channel),bumpMapUv:Ee&&g(v.bumpMap.channel),normalMapUv:we&&g(v.normalMap.channel),displacementMapUv:Pe&&g(v.displacementMap.channel),emissiveMapUv:Ge&&g(v.emissiveMap.channel),metalnessMapUv:et&&g(v.metalnessMap.channel),roughnessMapUv:lt&&g(v.roughnessMap.channel),anisotropyMapUv:ne&&g(v.anisotropyMap.channel),clearcoatMapUv:Te&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:Ae&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&g(v.clearcoatRoughnessMap.channel),iridescenceMapUv:ue&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:Ue&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:rt&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:ke&&g(v.sheenRoughnessMap.channel),specularMapUv:Oe&&g(v.specularMap.channel),specularColorMapUv:it&&g(v.specularColorMap.channel),specularIntensityMapUv:Fe&&g(v.specularIntensityMap.channel),transmissionMapUv:Mt&&g(v.transmissionMap.channel),thicknessMapUv:O&&g(v.thicknessMap.channel),alphaMapUv:se&&g(v.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(we||N),vertexNormals:!!V.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!V.attributes.uv&&(Ce||se),fog:!!U,useFog:v.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||V.attributes.normal===void 0&&we===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Ne,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Xe,morphTextureStride:Le,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:z.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:at,decodeVideoTexture:Ce&&v.map.isVideoTexture===!0&&Rt.getTransfer(v.map.colorSpace)===Vt,decodeVideoTextureEmissive:Ge&&v.emissiveMap.isVideoTexture===!0&&Rt.getTransfer(v.emissiveMap.colorSpace)===Vt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===An,flipSided:v.side===wn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ve&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ve&&v.extensions.multiDraw===!0||Me)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ye.vertexUv1s=c.has(1),Ye.vertexUv2s=c.has(2),Ye.vertexUv3s=c.has(3),c.clear(),Ye}function m(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)w.push(I),w.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(p(w,v),b(w,v),w.push(i.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function p(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapCubeUVHeight),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.morphAttributeCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function b(v,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let w=f[v.type],I;if(w){let F=hs[w];I=Ns.clone(F.uniforms)}else I=v.uniforms;return I}function x(v,w){let I=h.get(w);return I!==void 0?++I.usedTimes:(I=new x1(i,w,v,s),l.push(I),h.set(w,I)),I}function E(v){if(--v.usedTimes===0){let w=l.indexOf(v);l[w]=l[l.length-1],l.pop(),h.delete(v.cacheKey),v.destroy()}}function S(v){o.remove(v)}function C(){o.dispose()}return{getParameters:y,getProgramCacheKey:m,getUniforms:_,acquireProgram:x,releaseProgram:E,releaseShaderCache:S,programs:l,dispose:C}}function M1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function E1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function _m(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ym(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,y,m,p){let b=i[e];return b===void 0?(b={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:m,group:p},i[e]=b):(b.id=u.id,b.object=u,b.geometry=f,b.material=g,b.materialVariant=a(u),b.groupOrder=y,b.renderOrder=u.renderOrder,b.z=m,b.group=p),e++,b}function c(u,f,g,y,m,p,b){b.reversedDepth===!0&&(m=-m);let _=o(u,f,g,y,m,p);g.transmission>0?n.push(_):g.transparent===!0?s.push(_):t.push(_)}function l(u,f,g,y,m,p){let b=o(u,f,g,y,m,p);g.transmission>0?n.unshift(b):g.transparent===!0?s.unshift(b):t.unshift(b)}function h(u,f){t.length>1&&t.sort(u||E1),n.length>1&&n.sort(f||_m),s.length>1&&s.sort(f||_m)}function d(){for(let u=e,f=i.length;u<f;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function S1(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new ym,i.set(n,[a])):s>=r.length?(a=new ym,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function T1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new R,color:new De};break;case"SpotLight":t={position:new R,direction:new R,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new R,halfWidth:new R,halfHeight:new R};break}return i[e.id]=t,t}}}function w1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var A1=0;function R1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function C1(i){let e=new T1,t=w1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new R);let s=new R,r=new gt,a=new gt;function o(l){let h=0,d=0,u=0;for(let H=0;H<9;H++)n.probe[H].set(0,0,0);let f=0,g=0,y=0,m=0,p=0,b=0,_=0,x=0,E=0,S=0,C=0,v=0,w=0,I=0;l.sort(R1);for(let H=0,z=l.length;H<z;H++){let U=l[H],V=U.color,K=U.intensity,Y=U.distance,de=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===sr?de=U.shadow.map.texture:de=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=V.r*K,d+=V.g*K,u+=V.b*K;else if(U.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(U.sh.coefficients[Z],K);I++}else if(U.isSunLight){let Z=e.get(U);if(Z.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let le=U.shadow,ce=t.get(U);ce.shadowIntensity=le.intensity,ce.shadowBias=le.bias,ce.shadowNormalBias=le.normalBias,ce.shadowRadius=le.radius,ce.shadowMapSize.copy(le.mapSize).multiply(le.getFrameExtents()),n.sunShadow[g]=ce,n.sunShadowMap[g]=de;let Xe=le.getViewportCount();for(let Le=0;Le<Xe;Le++)n.sunShadowMatrix[y+Le]=le.getMatrix(Le),n.sunShadowCascade[y+Le]=le._cascadeData[Le];y+=Xe,g++}n.sun[f]=Z,f++}else if(U.isDirectionalLight){let Z=e.get(U);if(Z.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let le=U.shadow,ce=t.get(U);ce.shadowIntensity=le.intensity,ce.shadowBias=le.bias,ce.shadowNormalBias=le.normalBias,ce.shadowRadius=le.radius,ce.shadowMapSize=le.mapSize,n.directionalShadow[m]=ce,n.directionalShadowMap[m]=de,n.directionalShadowMatrix[m]=U.shadow.matrix,E++}n.directional[m]=Z,m++}else if(U.isSpotLight){let Z=e.get(U);Z.position.setFromMatrixPosition(U.matrixWorld),Z.color.copy(V).multiplyScalar(K),Z.distance=Y,Z.coneCos=Math.cos(U.angle),Z.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Z.decay=U.decay,n.spot[b]=Z;let le=U.shadow;if(U.map&&(n.spotLightMap[v]=U.map,v++,le.updateMatrices(U),U.castShadow&&w++),n.spotLightMatrix[b]=le.matrix,U.castShadow){let ce=t.get(U);ce.shadowIntensity=le.intensity,ce.shadowBias=le.bias,ce.shadowNormalBias=le.normalBias,ce.shadowRadius=le.radius,ce.shadowMapSize=le.mapSize,n.spotShadow[b]=ce,n.spotShadowMap[b]=de,C++}b++}else if(U.isRectAreaLight){let Z=e.get(U);Z.color.copy(V).multiplyScalar(K),Z.halfWidth.set(U.width*.5,0,0),Z.halfHeight.set(0,U.height*.5,0),n.rectArea[_]=Z,_++}else if(U.isPointLight){let Z=e.get(U);if(Z.color.copy(U.color).multiplyScalar(U.intensity),Z.distance=U.distance,Z.decay=U.decay,U.castShadow){let le=U.shadow,ce=t.get(U);ce.shadowIntensity=le.intensity,ce.shadowBias=le.bias,ce.shadowNormalBias=le.normalBias,ce.shadowRadius=le.radius,ce.shadowMapSize=le.mapSize,ce.shadowCameraNear=le.camera.near,ce.shadowCameraFar=le.camera.far,n.pointShadow[p]=ce,n.pointShadowMap[p]=de,n.pointShadowMatrix[p]=U.shadow.matrix,S++}n.point[p]=Z,p++}else if(U.isHemisphereLight){let Z=e.get(U);Z.skyColor.copy(U.color).multiplyScalar(K),Z.groundColor.copy(U.groundColor).multiplyScalar(K),n.hemi[x]=Z,x++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=We.LTC_FLOAT_1,n.rectAreaLTC2=We.LTC_FLOAT_2):(n.rectAreaLTC1=We.LTC_HALF_1,n.rectAreaLTC2=We.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let F=n.hash;(F.sunLength!==f||F.directionalLength!==m||F.pointLength!==p||F.spotLength!==b||F.rectAreaLength!==_||F.hemiLength!==x||F.numSunShadows!==g||F.numDirectionalShadows!==E||F.numPointShadows!==S||F.numSpotShadows!==C||F.numSpotMaps!==v||F.numLightProbes!==I)&&(n.sun.length=f,n.directional.length=m,n.spot.length=b,n.rectArea.length=_,n.point.length=p,n.hemi.length=x,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=C,n.spotShadowMap.length=C,n.spotLightMatrix.length=C+v-w,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=I,F.sunLength=f,F.directionalLength=m,F.pointLength=p,F.spotLength=b,F.rectAreaLength=_,F.hemiLength=x,F.numSunShadows=g,F.numDirectionalShadows=E,F.numPointShadows=S,F.numSpotShadows=C,F.numSpotMaps=v,F.numLightProbes=I,n.version=A1++)}function c(l,h){let d=0,u=0,f=0,g=0,y=0,m=0,p=h.matrixWorldInverse;for(let b=0,_=l.length;b<_;b++){let x=l[b];if(x.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(p),d++}else if(x.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),u++}else if(x.isSpotLight){let E=n.spot[g];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),g++}else if(x.isRectAreaLight){let E=n.rectArea[y];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(p),a.identity(),r.copy(x.matrixWorld),r.premultiply(p),a.extractRotation(r),E.halfWidth.set(x.width*.5,0,0),E.halfHeight.set(0,x.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),y++}else if(x.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(p),f++}else if(x.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(p),m++}}}return{setup:o,setupView:c,state:n}}function vm(i){let e=new C1(i),t=[],n=[],s=[];function r(u){d.camera=u,t.length=0,n.length=0,s.length=0}function a(u){t.push(u)}function o(u){n.push(u)}function c(u){s.push(u)}function l(){e.setup(t)}function h(u){e.setupView(t,u)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o,pushLightProbeGrid:c}}function P1(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new vm(i),e.set(s,[o])):r>=a.length?(o=new vm(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var I1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,L1=`uniform sampler2D shadow_pass;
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
}`,D1=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],F1=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],Mm=new gt,Cc=new R,nf=new R;function N1(i,e,t){let n=new Ua,s=new he,r=new he,a=new $t,o=new Yl,c=new Jl,l={},h=t.maxTextureSize,d={[cs]:wn,[wn]:cs,[An]:An},u=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:I1,fragmentShader:L1}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ze;g.setAttribute("position",new Et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new J(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dc;let p=this.type;this.render=function(S,C,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===d0&&(ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=dc);let w=i.getRenderTarget(),I=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),H=i.state;H.setBlending(Ci),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let z=p!==this.type;z&&C.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(V=>V.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,V=S.length;U<V;U++){let K=S[U],Y=K.shadow;if(Y===void 0){ot("WebGLShadowMap:",K,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let de=Y.getFrameExtents();s.multiply(de),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/de.x),s.x=r.x*de.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/de.y),s.y=r.y*de.y,Y.mapSize.y=r.y));let Z=i.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=Z,Y.map===null||z===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===Wa){if(K.isPointLight){ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new Tn(s.x,s.y,{format:sr,type:Hn,minFilter:mn,magFilter:mn,generateMipmaps:!1}),Y.map.texture.name=K.name+".shadowMap",Y.map.depthTexture=new Qs(s.x,s.y,bi),Y.map.depthTexture.name=K.name+".shadowMapDepth",Y.map.depthTexture.format=es,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=yn,Y.map.depthTexture.magFilter=yn}else K.isPointLight?(Y.map=new $h(s.x),Y.map.depthTexture=new Vl(s.x,Vi)):(Y.map=new Tn(s.x,s.y),Y.map.depthTexture=new Qs(s.x,s.y,Vi)),Y.map.depthTexture.name=K.name+".shadowMap",Y.map.depthTexture.format=es,this.type===dc?(Y.map.depthTexture.compareFunction=Z?Yh:Kh,Y.map.depthTexture.minFilter=mn,Y.map.depthTexture.magFilter=mn):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=yn,Y.map.depthTexture.magFilter=yn);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);let le=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();K.isPointLight!==!0&&Y.updateMatrices(K,v);for(let ce=0;ce<le;ce++){let Xe=Y.getCamera(ce);if(K.isPointLight){let Le=Y.camera,ft=Y.matrix,xt=K.distance||Le.far;xt!==Le.far&&(Le.far=xt,Le.updateProjectionMatrix()),Cc.setFromMatrixPosition(K.matrixWorld),Le.position.copy(Cc),nf.copy(Le.position),nf.add(D1[ce]),Le.up.copy(F1[ce]),Le.lookAt(nf),Le.updateMatrixWorld(),ft.makeTranslation(-Cc.x,-Cc.y,-Cc.z),Mm.multiplyMatrices(Le.projectionMatrix,Le.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(Mm,Le.coordinateSystem,Le.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)i.setRenderTarget(Y.map,ce),i.clear();else{ce===0&&(i.setRenderTarget(Y.map),i.clear());let Le=Y.getViewport(ce);a.set(r.x*Le.x,r.y*Le.y,r.x*Le.z,r.y*Le.w),H.viewport(a)}n=Y.getFrustum(ce),x(C,v,Xe,K,this.type)}Y.isPointLightShadow!==!0&&this.type===Wa&&b(Y,v),Y.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,I,F)};function b(S,C){let v=e.update(y);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Tn(s.x,s.y,{format:sr,type:Hn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(C,null,v,u,y,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(C,null,v,f,y,null)}function _(S,C,v,w){let I=null,F=v.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(F!==void 0)I=F;else if(I=v.isPointLight===!0?c:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let H=I.uuid,z=C.uuid,U=l[H];U===void 0&&(U={},l[H]=U);let V=U[z];V===void 0&&(V=I.clone(),U[z]=V,C.addEventListener("dispose",E)),I=V}if(I.visible=C.visible,I.wireframe=C.wireframe,w===Wa?I.side=C.shadowSide!==null?C.shadowSide:C.side:I.side=C.shadowSide!==null?C.shadowSide:d[C.side],I.alphaMap=C.alphaMap,I.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,I.map=C.map,I.clipShadows=C.clipShadows,I.clippingPlanes=C.clippingPlanes,I.clipIntersection=C.clipIntersection,I.displacementMap=C.displacementMap,I.displacementScale=C.displacementScale,I.displacementBias=C.displacementBias,I.wireframeLinewidth=C.wireframeLinewidth,I.linewidth=C.linewidth,v.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let H=i.properties.get(I);H.light=v}return I}function x(S,C,v,w,I){if(S.visible===!1)return;if(S.layers.test(C.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&I===Wa)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,S.matrixWorld);let z=e.update(S),U=S.material;if(Array.isArray(U)){let V=z.groups;for(let K=0,Y=V.length;K<Y;K++){let de=V[K],Z=U[de.materialIndex];if(Z&&Z.visible){let le=_(S,Z,w,I);S.onBeforeShadow(i,S,C,v,z,le,de),i.renderBufferDirect(v,null,z,le,S,de),S.onAfterShadow(i,S,C,v,z,le,de)}}}else if(U.visible){let V=_(S,U,w,I);S.onBeforeShadow(i,S,C,v,z,V,null),i.renderBufferDirect(v,null,z,V,S,null),S.onAfterShadow(i,S,C,v,z,V,null)}}let H=S.children;for(let z=0,U=H.length;z<U;z++)x(H[z],C,v,w,I)}function E(S){S.target.removeEventListener("dispose",E);for(let v in l){let w=l[v],I=S.target.uuid;I in w&&(w[I].dispose(),delete w[I])}}}function U1(i,e){function t(){let O=!1,Be=new $t,se=null,Re=new $t(0,0,0,0);return{setMask:function(je){se!==je&&!O&&(i.colorMask(je,je,je,je),se=je)},setLocked:function(je){O=je},setClear:function(je,ve,at,Ye,Ht){Ht===!0&&(je*=Ye,ve*=Ye,at*=Ye),Be.set(je,ve,at,Ye),Re.equals(Be)===!1&&(i.clearColor(je,ve,at,Ye),Re.copy(Be))},reset:function(){O=!1,se=null,Re.set(-1,0,0,0)}}}function n(){let O=!1,Be=!1,se=null,Re=null,je=null;return{setReversed:function(ve){if(Be!==ve){let at=e.get("EXT_clip_control");ve?at.clipControlEXT(at.LOWER_LEFT_EXT,at.ZERO_TO_ONE_EXT):at.clipControlEXT(at.LOWER_LEFT_EXT,at.NEGATIVE_ONE_TO_ONE_EXT),Be=ve;let Ye=je;je=null,this.setClear(Ye)}},getReversed:function(){return Be},setTest:function(ve){ve?re(i.DEPTH_TEST):Ne(i.DEPTH_TEST)},setMask:function(ve){se!==ve&&!O&&(i.depthMask(ve),se=ve)},setFunc:function(ve){if(Be&&(ve=j0[ve]),Re!==ve){switch(ve){case Il:i.depthFunc(i.NEVER);break;case Ll:i.depthFunc(i.ALWAYS);break;case Dl:i.depthFunc(i.LESS);break;case wa:i.depthFunc(i.LEQUAL);break;case Fl:i.depthFunc(i.EQUAL);break;case Nl:i.depthFunc(i.GEQUAL);break;case Ul:i.depthFunc(i.GREATER);break;case Ol:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Re=ve}},setLocked:function(ve){O=ve},setClear:function(ve){je!==ve&&(je=ve,Be&&(ve=1-ve),i.clearDepth(ve))},reset:function(){O=!1,se=null,Re=null,je=null,Be=!1}}}function s(){let O=!1,Be=null,se=null,Re=null,je=null,ve=null,at=null,Ye=null,Ht=null;return{setTest:function(kt){O||(kt?re(i.STENCIL_TEST):Ne(i.STENCIL_TEST))},setMask:function(kt){Be!==kt&&!O&&(i.stencilMask(kt),Be=kt)},setFunc:function(kt,ti,Ln){(se!==kt||Re!==ti||je!==Ln)&&(i.stencilFunc(kt,ti,Ln),se=kt,Re=ti,je=Ln)},setOp:function(kt,ti,Ln){(ve!==kt||at!==ti||Ye!==Ln)&&(i.stencilOp(kt,ti,Ln),ve=kt,at=ti,Ye=Ln)},setLocked:function(kt){O=kt},setClear:function(kt){Ht!==kt&&(i.clearStencil(kt),Ht=kt)},reset:function(){O=!1,Be=null,se=null,Re=null,je=null,ve=null,at=null,Ye=null,Ht=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],y=null,m=!1,p=null,b=null,_=null,x=null,E=null,S=null,C=null,v=new De(0,0,0),w=0,I=!1,F=null,H=null,z=null,U=null,V=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,de=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(de=parseFloat(/^WebGL (\d)/.exec(Z)[1]),Y=de>=1):Z.indexOf("OpenGL ES")!==-1&&(de=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),Y=de>=2);let le=null,ce={},Xe=i.getParameter(i.SCISSOR_BOX),Le=i.getParameter(i.VIEWPORT),ft=new $t().fromArray(Xe),xt=new $t().fromArray(Le);function _t(O,Be,se,Re){let je=new Uint8Array(4),ve=i.createTexture();i.bindTexture(O,ve),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let at=0;at<se;at++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(Be,0,i.RGBA,1,1,Re,0,i.RGBA,i.UNSIGNED_BYTE,je):i.texImage2D(Be+at,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,je);return ve}let te={};te[i.TEXTURE_2D]=_t(i.TEXTURE_2D,i.TEXTURE_2D,1),te[i.TEXTURE_CUBE_MAP]=_t(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[i.TEXTURE_2D_ARRAY]=_t(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),te[i.TEXTURE_3D]=_t(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),re(i.DEPTH_TEST),a.setFunc(wa),Ee(!1),we(Td),re(i.CULL_FACE),fe(Ci);function re(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function Ne(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function ht(O,Be){return u[O]!==Be?(i.bindFramebuffer(O,Be),u[O]=Be,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Be),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Be),!0):!1}function Me(O,Be){let se=g,Re=!1;if(O){se=f.get(Be),se===void 0&&(se=[],f.set(Be,se));let je=O.textures;if(se.length!==je.length||se[0]!==i.COLOR_ATTACHMENT0){for(let ve=0,at=je.length;ve<at;ve++)se[ve]=i.COLOR_ATTACHMENT0+ve;se.length=je.length,Re=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,Re=!0);Re&&i.drawBuffers(se)}function Ce(O){return y!==O?(i.useProgram(O),y=O,!0):!1}let dt={[Wr]:i.FUNC_ADD,[p0]:i.FUNC_SUBTRACT,[m0]:i.FUNC_REVERSE_SUBTRACT};dt[g0]=i.MIN,dt[b0]=i.MAX;let ee={[x0]:i.ZERO,[_0]:i.ONE,[y0]:i.SRC_COLOR,[Rd]:i.SRC_ALPHA,[w0]:i.SRC_ALPHA_SATURATE,[S0]:i.DST_COLOR,[M0]:i.DST_ALPHA,[v0]:i.ONE_MINUS_SRC_COLOR,[Cd]:i.ONE_MINUS_SRC_ALPHA,[T0]:i.ONE_MINUS_DST_COLOR,[E0]:i.ONE_MINUS_DST_ALPHA,[A0]:i.CONSTANT_COLOR,[R0]:i.ONE_MINUS_CONSTANT_COLOR,[C0]:i.CONSTANT_ALPHA,[P0]:i.ONE_MINUS_CONSTANT_ALPHA};function fe(O,Be,se,Re,je,ve,at,Ye,Ht,kt){if(O===Ci){m===!0&&(Ne(i.BLEND),m=!1);return}if(m===!1&&(re(i.BLEND),m=!0),O!==f0){if(O!==p||kt!==I){if((b!==Wr||E!==Wr)&&(i.blendEquation(i.FUNC_ADD),b=Wr,E=Wr),kt)switch(O){case qa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vn:i.blendFunc(i.ONE,i.ONE);break;case wd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ad:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:pt("WebGLState: Invalid blending: ",O);break}else switch(O){case qa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case wd:pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ad:pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pt("WebGLState: Invalid blending: ",O);break}_=null,x=null,S=null,C=null,v.set(0,0,0),w=0,p=O,I=kt}return}je=je||Be,ve=ve||se,at=at||Re,(Be!==b||je!==E)&&(i.blendEquationSeparate(dt[Be],dt[je]),b=Be,E=je),(se!==_||Re!==x||ve!==S||at!==C)&&(i.blendFuncSeparate(ee[se],ee[Re],ee[ve],ee[at]),_=se,x=Re,S=ve,C=at),(Ye.equals(v)===!1||Ht!==w)&&(i.blendColor(Ye.r,Ye.g,Ye.b,Ht),v.copy(Ye),w=Ht),p=O,I=!1}function _e(O,Be){O.side===An?Ne(i.CULL_FACE):re(i.CULL_FACE);let se=O.side===wn;Be&&(se=!se),Ee(se),O.blending===qa&&O.transparent===!1?fe(Ci):fe(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let Re=O.stencilWrite;o.setTest(Re),Re&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ge(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):Ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(O){F!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),F=O)}function we(O){O!==h0?(re(i.CULL_FACE),O!==H&&(O===Td?i.cullFace(i.BACK):O===u0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ne(i.CULL_FACE),H=O}function Pe(O){O!==z&&(Y&&i.lineWidth(O),z=O)}function Ge(O,Be,se){O?(re(i.POLYGON_OFFSET_FILL),(U!==Be||V!==se)&&(U=Be,V=se,a.getReversed()&&(Be=-Be),i.polygonOffset(Be,se))):Ne(i.POLYGON_OFFSET_FILL)}function et(O){O?re(i.SCISSOR_TEST):Ne(i.SCISSOR_TEST)}function lt(O){O===void 0&&(O=i.TEXTURE0+K-1),le!==O&&(i.activeTexture(O),le=O)}function N(O,Be,se){se===void 0&&(le===null?se=i.TEXTURE0+K-1:se=le);let Re=ce[se];Re===void 0&&(Re={type:void 0,texture:void 0},ce[se]=Re),(Re.type!==O||Re.texture!==Be)&&(le!==se&&(i.activeTexture(se),le=se),i.bindTexture(O,Be||te[O]),Re.type=O,Re.texture=Be)}function Bt(){let O=ce[le];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function yt(){try{i.compressedTexImage2D(...arguments)}catch(O){pt("WebGLState:",O)}}function P(){try{i.compressedTexImage3D(...arguments)}catch(O){pt("WebGLState:",O)}}function M(){try{i.texSubImage2D(...arguments)}catch(O){pt("WebGLState:",O)}}function G(){try{i.texSubImage3D(...arguments)}catch(O){pt("WebGLState:",O)}}function X(){try{i.compressedTexSubImage2D(...arguments)}catch(O){pt("WebGLState:",O)}}function ne(){try{i.compressedTexSubImage3D(...arguments)}catch(O){pt("WebGLState:",O)}}function Te(){try{i.texStorage2D(...arguments)}catch(O){pt("WebGLState:",O)}}function Ae(){try{i.texStorage3D(...arguments)}catch(O){pt("WebGLState:",O)}}function ie(){try{i.texImage2D(...arguments)}catch(O){pt("WebGLState:",O)}}function ue(){try{i.texImage3D(...arguments)}catch(O){pt("WebGLState:",O)}}function Ue(O){return d[O]!==void 0?d[O]:i.getParameter(O)}function rt(O,Be){d[O]!==Be&&(i.pixelStorei(O,Be),d[O]=Be)}function ke(O){ft.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),ft.copy(O))}function Oe(O){xt.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),xt.copy(O))}function it(O,Be){let se=l.get(Be);se===void 0&&(se=new WeakMap,l.set(Be,se));let Re=se.get(O);Re===void 0&&(Re=i.getUniformBlockIndex(Be,O.name),se.set(O,Re))}function Fe(O,Be){let Re=l.get(Be).get(O);c.get(Be)!==Re&&(i.uniformBlockBinding(Be,Re,O.__bindingPointIndex),c.set(Be,Re))}function Mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},le=null,ce={},u={},f=new WeakMap,g=[],y=null,m=!1,p=null,b=null,_=null,x=null,E=null,S=null,C=null,v=new De(0,0,0),w=0,I=!1,F=null,H=null,z=null,U=null,V=null,ft.set(0,0,i.canvas.width,i.canvas.height),xt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:re,disable:Ne,bindFramebuffer:ht,drawBuffers:Me,useProgram:Ce,setBlending:fe,setMaterial:_e,setFlipSided:Ee,setCullFace:we,setLineWidth:Pe,setPolygonOffset:Ge,setScissorTest:et,activeTexture:lt,bindTexture:N,unbindTexture:Bt,compressedTexImage2D:yt,compressedTexImage3D:P,texImage2D:ie,texImage3D:ue,pixelStorei:rt,getParameter:Ue,updateUBOMapping:it,uniformBlockBinding:Fe,texStorage2D:Te,texStorage3D:Ae,texSubImage2D:M,texSubImage3D:G,compressedTexSubImage2D:X,compressedTexSubImage3D:ne,scissor:ke,viewport:Oe,reset:Mt}}function O1(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new he,h=new WeakMap,d=new Set,u,f=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(P,M){return g?new OffscreenCanvas(P,M):Ra("canvas")}function m(P,M,G){let X=1,ne=yt(P);if((ne.width>G||ne.height>G)&&(X=G/Math.max(ne.width,ne.height)),X<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Te=Math.floor(X*ne.width),Ae=Math.floor(X*ne.height);u===void 0&&(u=y(Te,Ae));let ie=M?y(Te,Ae):u;return ie.width=Te,ie.height=Ae,ie.getContext("2d").drawImage(P,0,0,Te,Ae),ot("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+Te+"x"+Ae+")."),ie}else return"data"in P&&ot("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),P;return P}function p(P){return P.generateMipmaps}function b(P){i.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(P,M,G,X,ne,Te=!1){if(P!==null){if(i[P]!==void 0)return i[P];ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Ae;X&&(Ae=e.get("EXT_texture_norm16"),Ae||ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=M;if(M===i.RED&&(G===i.FLOAT&&(ie=i.R32F),G===i.HALF_FLOAT&&(ie=i.R16F),G===i.UNSIGNED_BYTE&&(ie=i.R8),G===i.UNSIGNED_SHORT&&Ae&&(ie=Ae.R16_EXT),G===i.SHORT&&Ae&&(ie=Ae.R16_SNORM_EXT)),M===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(ie=i.R8UI),G===i.UNSIGNED_SHORT&&(ie=i.R16UI),G===i.UNSIGNED_INT&&(ie=i.R32UI),G===i.BYTE&&(ie=i.R8I),G===i.SHORT&&(ie=i.R16I),G===i.INT&&(ie=i.R32I)),M===i.RG&&(G===i.FLOAT&&(ie=i.RG32F),G===i.HALF_FLOAT&&(ie=i.RG16F),G===i.UNSIGNED_BYTE&&(ie=i.RG8),G===i.UNSIGNED_SHORT&&Ae&&(ie=Ae.RG16_EXT),G===i.SHORT&&Ae&&(ie=Ae.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(ie=i.RG8UI),G===i.UNSIGNED_SHORT&&(ie=i.RG16UI),G===i.UNSIGNED_INT&&(ie=i.RG32UI),G===i.BYTE&&(ie=i.RG8I),G===i.SHORT&&(ie=i.RG16I),G===i.INT&&(ie=i.RG32I)),M===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),G===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),G===i.UNSIGNED_INT&&(ie=i.RGB32UI),G===i.BYTE&&(ie=i.RGB8I),G===i.SHORT&&(ie=i.RGB16I),G===i.INT&&(ie=i.RGB32I)),M===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),G===i.UNSIGNED_INT&&(ie=i.RGBA32UI),G===i.BYTE&&(ie=i.RGBA8I),G===i.SHORT&&(ie=i.RGBA16I),G===i.INT&&(ie=i.RGBA32I)),M===i.RGB&&(G===i.UNSIGNED_SHORT&&Ae&&(ie=Ae.RGB16_EXT),G===i.SHORT&&Ae&&(ie=Ae.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),M===i.RGBA){let ue=Te?Uo:Rt.getTransfer(ne);G===i.FLOAT&&(ie=i.RGBA32F),G===i.HALF_FLOAT&&(ie=i.RGBA16F),G===i.UNSIGNED_BYTE&&(ie=ue===Vt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&Ae&&(ie=Ae.RGBA16_EXT),G===i.SHORT&&Ae&&(ie=Ae.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function E(P,M){let G;return P?M===null||M===Vi||M===Ka?G=i.DEPTH24_STENCIL8:M===bi?G=i.DEPTH32F_STENCIL8:M===ja&&(G=i.DEPTH24_STENCIL8,ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Vi||M===Ka?G=i.DEPTH_COMPONENT24:M===bi?G=i.DEPTH_COMPONENT32F:M===ja&&(G=i.DEPTH_COMPONENT16),G}function S(P,M){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==yn&&P.minFilter!==mn?Math.log2(Math.max(M.width,M.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?M.mipmaps.length:1}function C(P){let M=P.target;M.removeEventListener("dispose",C),w(M),M.isVideoTexture&&h.delete(M),M.isHTMLTexture&&d.delete(M)}function v(P){let M=P.target;M.removeEventListener("dispose",v),F(M)}function w(P){let M=n.get(P);if(M.__webglInit===void 0)return;let G=P.source,X=f.get(G);if(X){let ne=X[M.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&I(P),Object.keys(X).length===0&&f.delete(G)}n.remove(P)}function I(P){let M=n.get(P);i.deleteTexture(M.__webglTexture);let G=P.source,X=f.get(G);delete X[M.__cacheKey],a.memory.textures--}function F(P){let M=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(M.__webglFramebuffer[X]))for(let ne=0;ne<M.__webglFramebuffer[X].length;ne++)i.deleteFramebuffer(M.__webglFramebuffer[X][ne]);else i.deleteFramebuffer(M.__webglFramebuffer[X]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[X])}else{if(Array.isArray(M.__webglFramebuffer))for(let X=0;X<M.__webglFramebuffer.length;X++)i.deleteFramebuffer(M.__webglFramebuffer[X]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let X=0;X<M.__webglColorRenderbuffer.length;X++)M.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[X]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let G=P.textures;for(let X=0,ne=G.length;X<ne;X++){let Te=n.get(G[X]);Te.__webglTexture&&(i.deleteTexture(Te.__webglTexture),a.memory.textures--),n.remove(G[X])}n.remove(P)}let H=0;function z(){H=0}function U(){return H}function V(P){H=P}function K(){let P=H;return P>=s.maxTextures&&ot("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,P}function Y(P){let M=[];return M.push(P.wrapS),M.push(P.wrapT),M.push(P.wrapR||0),M.push(P.magFilter),M.push(P.minFilter),M.push(P.anisotropy),M.push(P.internalFormat),M.push(P.format),M.push(P.type),M.push(P.generateMipmaps),M.push(P.premultiplyAlpha),M.push(P.flipY),M.push(P.unpackAlignment),M.push(P.colorSpace),M.join()}function de(P,M){let G=n.get(P);if(P.isVideoTexture&&N(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){let X=P.image;if(X===null)ot("WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)ot("WebGLRenderer: Texture marked for update but image is incomplete");else{Ne(G,P,M);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+M)}function Z(P,M){let G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){Ne(G,P,M);return}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+M)}function le(P,M){let G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){Ne(G,P,M);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+M)}function ce(P,M){let G=n.get(P);if(P.isCubeDepthTexture!==!0&&P.version>0&&G.__version!==P.version){ht(G,P,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+M)}let Xe={[Qi]:i.REPEAT,[wi]:i.CLAMP_TO_EDGE,[Ys]:i.MIRRORED_REPEAT},Le={[yn]:i.NEAREST,[hh]:i.NEAREST_MIPMAP_NEAREST,[Xr]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[Xa]:i.LINEAR_MIPMAP_NEAREST,[Gi]:i.LINEAR_MIPMAP_LINEAR},ft={[B0]:i.NEVER,[V0]:i.ALWAYS,[H0]:i.LESS,[Kh]:i.LEQUAL,[k0]:i.EQUAL,[Yh]:i.GEQUAL,[z0]:i.GREATER,[G0]:i.NOTEQUAL};function xt(P,M){if(M.type===bi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===mn||M.magFilter===Xa||M.magFilter===Xr||M.magFilter===Gi||M.minFilter===mn||M.minFilter===Xa||M.minFilter===Xr||M.minFilter===Gi)&&ot("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Xe[M.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Xe[M.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Xe[M.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Le[M.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Le[M.minFilter]),M.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,ft[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===yn||M.minFilter!==Xr&&M.minFilter!==Gi||M.type===bi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function _t(P,M){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,M.addEventListener("dispose",C));let X=M.source,ne=f.get(X);ne===void 0&&(ne={},f.set(X,ne));let Te=Y(M);if(Te!==P.__cacheKey){ne[Te]===void 0&&(ne[Te]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ne[Te].usedTimes++;let Ae=ne[P.__cacheKey];Ae!==void 0&&(ne[P.__cacheKey].usedTimes--,Ae.usedTimes===0&&I(M)),P.__cacheKey=Te,P.__webglTexture=ne[Te].texture}return G}function te(P,M,G){return Math.floor(Math.floor(P/G)/M)}function re(P,M,G,X){let Te=P.updateRanges;if(Te.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,G,X,M.data);else{Te.sort((rt,ke)=>rt.start-ke.start);let Ae=0;for(let rt=1;rt<Te.length;rt++){let ke=Te[Ae],Oe=Te[rt],it=ke.start+ke.count,Fe=te(Oe.start,M.width,4),Mt=te(ke.start,M.width,4);Oe.start<=it+1&&Fe===Mt&&te(Oe.start+Oe.count-1,M.width,4)===Fe?ke.count=Math.max(ke.count,Oe.start+Oe.count-ke.start):(++Ae,Te[Ae]=Oe)}Te.length=Ae+1;let ie=t.getParameter(i.UNPACK_ROW_LENGTH),ue=t.getParameter(i.UNPACK_SKIP_PIXELS),Ue=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let rt=0,ke=Te.length;rt<ke;rt++){let Oe=Te[rt],it=Math.floor(Oe.start/4),Fe=Math.ceil(Oe.count/4),Mt=it%M.width,O=Math.floor(it/M.width),Be=Fe,se=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),t.pixelStorei(i.UNPACK_SKIP_ROWS,O),t.texSubImage2D(i.TEXTURE_2D,0,Mt,O,Be,se,G,X,M.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ie),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ue)}}function Ne(P,M,G){let X=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(X=i.TEXTURE_3D);let ne=_t(P,M),Te=M.source;t.bindTexture(X,P.__webglTexture,i.TEXTURE0+G);let Ae=n.get(Te);if(Te.version!==Ae.__version||ne===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let se=Rt.getPrimaries(Rt.workingColorSpace),Re=M.colorSpace===Fs?null:Rt.getPrimaries(M.colorSpace),je=M.colorSpace===Fs||se===Re?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,je)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let ue=m(M.image,!1,s.maxTextureSize);ue=Bt(M,ue);let Ue=r.convert(M.format,M.colorSpace),rt=r.convert(M.type),ke=x(M.internalFormat,Ue,rt,M.normalized,M.colorSpace,M.isVideoTexture);xt(X,M);let Oe,it=M.mipmaps,Fe=M.isVideoTexture!==!0,Mt=Ae.__version===void 0||ne===!0,O=Te.dataReady,Be=S(M,ue);if(M.isDepthTexture)ke=E(M.format===ir,M.type),Mt&&(Fe?t.texStorage2D(i.TEXTURE_2D,1,ke,ue.width,ue.height):t.texImage2D(i.TEXTURE_2D,0,ke,ue.width,ue.height,0,Ue,rt,null));else if(M.isDataTexture)if(it.length>0){Fe&&Mt&&t.texStorage2D(i.TEXTURE_2D,Be,ke,it[0].width,it[0].height);for(let se=0,Re=it.length;se<Re;se++)Oe=it[se],Fe?O&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,Oe.width,Oe.height,Ue,rt,Oe.data):t.texImage2D(i.TEXTURE_2D,se,ke,Oe.width,Oe.height,0,Ue,rt,Oe.data);M.generateMipmaps=!1}else Fe?(Mt&&t.texStorage2D(i.TEXTURE_2D,Be,ke,ue.width,ue.height),O&&re(M,ue,Ue,rt)):t.texImage2D(i.TEXTURE_2D,0,ke,ue.width,ue.height,0,Ue,rt,ue.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Fe&&Mt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,ke,it[0].width,it[0].height,ue.depth);for(let se=0,Re=it.length;se<Re;se++)if(Oe=it[se],M.format!==xi)if(Ue!==null)if(Fe){if(O)if(M.layerUpdates.size>0){let je=qd(Oe.width,Oe.height,M.format,M.type);for(let ve of M.layerUpdates){let at=Oe.data.subarray(ve*je/Oe.data.BYTES_PER_ELEMENT,(ve+1)*je/Oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,ve,Oe.width,Oe.height,1,Ue,at)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,Oe.width,Oe.height,ue.depth,Ue,Oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,ke,Oe.width,Oe.height,ue.depth,0,Oe.data,0,0);else ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?O&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,Oe.width,Oe.height,ue.depth,Ue,rt,Oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,ke,Oe.width,Oe.height,ue.depth,0,Ue,rt,Oe.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{Fe&&Mt&&t.texStorage2D(i.TEXTURE_2D,Be,ke,it[0].width,it[0].height);for(let se=0,Re=it.length;se<Re;se++)Oe=it[se],M.format!==xi?Ue!==null?Fe?O&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,Oe.width,Oe.height,Ue,Oe.data):t.compressedTexImage2D(i.TEXTURE_2D,se,ke,Oe.width,Oe.height,0,Oe.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?O&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,Oe.width,Oe.height,Ue,rt,Oe.data):t.texImage2D(i.TEXTURE_2D,se,ke,Oe.width,Oe.height,0,Ue,rt,Oe.data)}else if(M.isDataArrayTexture)if(Fe){if(Mt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,ke,ue.width,ue.height,ue.depth),O)if(M.layerUpdates.size>0){let se=qd(ue.width,ue.height,M.format,M.type);for(let Re of M.layerUpdates){let je=ue.data.subarray(Re*se/ue.data.BYTES_PER_ELEMENT,(Re+1)*se/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Re,ue.width,ue.height,1,Ue,rt,je)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,Ue,rt,ue.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ke,ue.width,ue.height,ue.depth,0,Ue,rt,ue.data);else if(M.isData3DTexture)Fe?(Mt&&t.texStorage3D(i.TEXTURE_3D,Be,ke,ue.width,ue.height,ue.depth),O&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,Ue,rt,ue.data)):t.texImage3D(i.TEXTURE_3D,0,ke,ue.width,ue.height,ue.depth,0,Ue,rt,ue.data);else if(M.isFramebufferTexture){if(Mt)if(Fe)t.texStorage2D(i.TEXTURE_2D,Be,ke,ue.width,ue.height);else{let se=ue.width,Re=ue.height;for(let je=0;je<Be;je++)t.texImage2D(i.TEXTURE_2D,je,ke,se,Re,0,Ue,rt,null),se>>=1,Re>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){let se=i.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),ue.parentNode!==se){se.appendChild(ue),d.add(M),se.onpaint=Re=>{let je=Re.changedElements;for(let ve of d)je.includes(ve.image)&&(ve.needsUpdate=!0)},se.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ue);else{let je=i.RGBA,ve=i.RGBA,at=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,je,ve,at,ue)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(it.length>0){if(Fe&&Mt){let se=yt(it[0]);t.texStorage2D(i.TEXTURE_2D,Be,ke,se.width,se.height)}for(let se=0,Re=it.length;se<Re;se++)Oe=it[se],Fe?O&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,Ue,rt,Oe):t.texImage2D(i.TEXTURE_2D,se,ke,Ue,rt,Oe);M.generateMipmaps=!1}else if(Fe){if(Mt){let se=yt(ue);t.texStorage2D(i.TEXTURE_2D,Be,ke,se.width,se.height)}O&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ue,rt,ue)}else t.texImage2D(i.TEXTURE_2D,0,ke,Ue,rt,ue);p(M)&&b(X),Ae.__version=Te.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function ht(P,M,G){if(M.image.length!==6)return;let X=_t(P,M),ne=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+G);let Te=n.get(ne);if(ne.version!==Te.__version||X===!0){t.activeTexture(i.TEXTURE0+G);let Ae=Rt.getPrimaries(Rt.workingColorSpace),ie=M.colorSpace===Fs?null:Rt.getPrimaries(M.colorSpace),ue=M.colorSpace===Fs||Ae===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let Ue=M.isCompressedTexture||M.image[0].isCompressedTexture,rt=M.image[0]&&M.image[0].isDataTexture,ke=[];for(let ve=0;ve<6;ve++)!Ue&&!rt?ke[ve]=m(M.image[ve],!0,s.maxCubemapSize):ke[ve]=rt?M.image[ve].image:M.image[ve],ke[ve]=Bt(M,ke[ve]);let Oe=ke[0],it=r.convert(M.format,M.colorSpace),Fe=r.convert(M.type),Mt=x(M.internalFormat,it,Fe,M.normalized,M.colorSpace),O=M.isVideoTexture!==!0,Be=Te.__version===void 0||X===!0,se=ne.dataReady,Re=S(M,Oe);xt(i.TEXTURE_CUBE_MAP,M);let je;if(Ue){O&&Be&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,Mt,Oe.width,Oe.height);for(let ve=0;ve<6;ve++){je=ke[ve].mipmaps;for(let at=0;at<je.length;at++){let Ye=je[at];M.format!==xi?it!==null?O?se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,at,0,0,Ye.width,Ye.height,it,Ye.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,at,Mt,Ye.width,Ye.height,0,Ye.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,at,0,0,Ye.width,Ye.height,it,Fe,Ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,at,Mt,Ye.width,Ye.height,0,it,Fe,Ye.data)}}}else{if(je=M.mipmaps,O&&Be){je.length>0&&Re++;let ve=yt(ke[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,Mt,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(rt){O?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,ke[ve].width,ke[ve].height,it,Fe,ke[ve].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Mt,ke[ve].width,ke[ve].height,0,it,Fe,ke[ve].data);for(let at=0;at<je.length;at++){let Ht=je[at].image[ve].image;O?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,at+1,0,0,Ht.width,Ht.height,it,Fe,Ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,at+1,Mt,Ht.width,Ht.height,0,it,Fe,Ht.data)}}else{O?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,it,Fe,ke[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Mt,it,Fe,ke[ve]);for(let at=0;at<je.length;at++){let Ye=je[at];O?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,at+1,0,0,it,Fe,Ye.image[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,at+1,Mt,it,Fe,Ye.image[ve])}}}p(M)&&b(i.TEXTURE_CUBE_MAP),Te.__version=ne.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function Me(P,M,G,X,ne,Te){let Ae=r.convert(G.format,G.colorSpace),ie=r.convert(G.type),ue=x(G.internalFormat,Ae,ie,G.normalized,G.colorSpace),Ue=n.get(M),rt=n.get(G);if(rt.__renderTarget=M,!Ue.__hasExternalTextures){let ke=Math.max(1,M.width>>Te),Oe=Math.max(1,M.height>>Te);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,Te,ue,ke,Oe,M.depth,0,Ae,ie,null):t.texImage2D(ne,Te,ue,ke,Oe,0,Ae,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),lt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,ne,rt.__webglTexture,0,et(M)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,ne,rt.__webglTexture,Te),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(P,M,G){if(i.bindRenderbuffer(i.RENDERBUFFER,P),M.depthBuffer){let X=M.depthTexture,ne=X&&X.isDepthTexture?X.type:null,Te=E(M.stencilBuffer,ne),Ae=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;lt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et(M),Te,M.width,M.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,et(M),Te,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Te,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ae,i.RENDERBUFFER,P)}else{let X=M.textures;for(let ne=0;ne<X.length;ne++){let Te=X[ne],Ae=r.convert(Te.format,Te.colorSpace),ie=r.convert(Te.type),ue=x(Te.internalFormat,Ae,ie,Te.normalized,Te.colorSpace);lt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et(M),ue,M.width,M.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,et(M),ue,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ue,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function dt(P,M,G){let X=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=n.get(M.depthTexture);if(ne.__renderTarget=M,(!ne.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),X){if(ne.__webglInit===void 0&&(ne.__webglInit=!0,M.depthTexture.addEventListener("dispose",C)),ne.__webglTexture===void 0){ne.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),xt(i.TEXTURE_CUBE_MAP,M.depthTexture);let Ue=r.convert(M.depthTexture.format),rt=r.convert(M.depthTexture.type),ke;M.depthTexture.format===es?ke=i.DEPTH_COMPONENT24:M.depthTexture.format===ir&&(ke=i.DEPTH24_STENCIL8);for(let Oe=0;Oe<6;Oe++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,ke,M.width,M.height,0,Ue,rt,null)}}else de(M.depthTexture,0);let Te=ne.__webglTexture,Ae=et(M),ie=X?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,ue=M.depthTexture.format===ir?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===es)lt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,ie,Te,0,Ae):i.framebufferTexture2D(i.FRAMEBUFFER,ue,ie,Te,0);else if(M.depthTexture.format===ir)lt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,ie,Te,0,Ae):i.framebufferTexture2D(i.FRAMEBUFFER,ue,ie,Te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ee(P){let M=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==P.depthTexture){let X=P.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),X){let ne=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,X.removeEventListener("dispose",ne)};X.addEventListener("dispose",ne),M.__depthDisposeCallback=ne}M.__boundDepthTexture=X}if(P.depthTexture&&!M.__autoAllocateDepthBuffer)if(G)for(let X=0;X<6;X++)dt(M.__webglFramebuffer[X],P,X);else{let X=P.texture.mipmaps;X&&X.length>0?dt(M.__webglFramebuffer[0],P,0):dt(M.__webglFramebuffer,P,0)}else if(G){M.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[X]),M.__webglDepthbuffer[X]===void 0)M.__webglDepthbuffer[X]=i.createRenderbuffer(),Ce(M.__webglDepthbuffer[X],P,!1);else{let ne=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=M.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,Te),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,Te)}}else{let X=P.texture.mipmaps;if(X&&X.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Ce(M.__webglDepthbuffer,P,!1);else{let ne=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Te),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,Te)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(P,M,G){let X=n.get(P);M!==void 0&&Me(X.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&ee(P)}function _e(P){let M=P.texture,G=n.get(P),X=n.get(M);P.addEventListener("dispose",v);let ne=P.textures,Te=P.isWebGLCubeRenderTarget===!0,Ae=ne.length>1;if(Ae||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=M.version,a.memory.textures++),Te){G.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(M.mipmaps&&M.mipmaps.length>0){G.__webglFramebuffer[ie]=[];for(let ue=0;ue<M.mipmaps.length;ue++)G.__webglFramebuffer[ie][ue]=i.createFramebuffer()}else G.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){G.__webglFramebuffer=[];for(let ie=0;ie<M.mipmaps.length;ie++)G.__webglFramebuffer[ie]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Ae)for(let ie=0,ue=ne.length;ie<ue;ie++){let Ue=n.get(ne[ie]);Ue.__webglTexture===void 0&&(Ue.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&lt(P)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ie=0;ie<ne.length;ie++){let ue=ne[ie];G.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[ie]);let Ue=r.convert(ue.format,ue.colorSpace),rt=r.convert(ue.type),ke=x(ue.internalFormat,Ue,rt,ue.normalized,ue.colorSpace,P.isXRRenderTarget===!0),Oe=et(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,ke,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,G.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Ce(G.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Te){t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),xt(i.TEXTURE_CUBE_MAP,M);for(let ie=0;ie<6;ie++)if(M.mipmaps&&M.mipmaps.length>0)for(let ue=0;ue<M.mipmaps.length;ue++)Me(G.__webglFramebuffer[ie][ue],P,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ue);else Me(G.__webglFramebuffer[ie],P,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);p(M)&&b(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let ie=0,ue=ne.length;ie<ue;ie++){let Ue=ne[ie],rt=n.get(Ue),ke=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ke=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ke,rt.__webglTexture),xt(ke,Ue),Me(G.__webglFramebuffer,P,Ue,i.COLOR_ATTACHMENT0+ie,ke,0),p(Ue)&&b(ke)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ie=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,X.__webglTexture),xt(ie,M),M.mipmaps&&M.mipmaps.length>0)for(let ue=0;ue<M.mipmaps.length;ue++)Me(G.__webglFramebuffer[ue],P,M,i.COLOR_ATTACHMENT0,ie,ue);else Me(G.__webglFramebuffer,P,M,i.COLOR_ATTACHMENT0,ie,0);p(M)&&b(ie),t.unbindTexture()}P.depthBuffer&&ee(P)}function Ee(P){let M=P.textures;for(let G=0,X=M.length;G<X;G++){let ne=M[G];if(p(ne)){let Te=_(P),Ae=n.get(ne).__webglTexture;t.bindTexture(Te,Ae),b(Te),t.unbindTexture()}}}let we=[],Pe=[];function Ge(P){if(P.samples>0){if(lt(P)===!1){let M=P.textures,G=P.width,X=P.height,ne=i.COLOR_BUFFER_BIT,Te=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=n.get(P),ie=M.length>1;if(ie)for(let Ue=0;Ue<M.length;Ue++)t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer);let ue=P.texture.mipmaps;ue&&ue.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Ue=0;Ue<M.length;Ue++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Ue]);let rt=n.get(M[Ue]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,rt,0)}i.blitFramebuffer(0,0,G,X,0,0,G,X,ne,i.NEAREST),c===!0&&(we.length=0,Pe.length=0,we.push(i.COLOR_ATTACHMENT0+Ue),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&(we.push(Te),Pe.push(Te),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Pe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,we))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let Ue=0;Ue<M.length;Ue++){t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Ue]);let rt=n.get(M[Ue]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.TEXTURE_2D,rt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){let M=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function et(P){return Math.min(s.maxSamples,P.samples)}function lt(P){let M=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function N(P){let M=a.render.frame;h.get(P)!==M&&(h.set(P,M),P.update())}function Bt(P,M){let G=P.colorSpace,X=P.format,ne=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==Zn&&G!==Fs&&(Rt.getTransfer(G)===Vt?(X!==xi||ne!==ai)&&ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pt("WebGLTextures: Unsupported texture color space:",G)),M}function yt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=K,this.resetTextureUnits=z,this.getTextureUnits=U,this.setTextureUnits=V,this.setTexture2D=de,this.setTexture2DArray=Z,this.setTexture3D=le,this.setTextureCube=ce,this.rebindTextures=fe,this.setupRenderTarget=_e,this.updateRenderTargetMipmap=Ee,this.updateMultisampleRenderTarget=Ge,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=lt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function B1(i,e){function t(n,s=Fs){let r,a=Rt.getTransfer(s);if(n===ai)return i.UNSIGNED_BYTE;if(n===dh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Dd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Fd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Id)return i.BYTE;if(n===Ld)return i.SHORT;if(n===ja)return i.UNSIGNED_SHORT;if(n===uh)return i.INT;if(n===Vi)return i.UNSIGNED_INT;if(n===bi)return i.FLOAT;if(n===Hn)return i.HALF_FLOAT;if(n===Nd)return i.ALPHA;if(n===Ud)return i.RGB;if(n===xi)return i.RGBA;if(n===es)return i.DEPTH_COMPONENT;if(n===ir)return i.DEPTH_STENCIL;if(n===ph)return i.RED;if(n===mh)return i.RED_INTEGER;if(n===sr)return i.RG;if(n===gh)return i.RG_INTEGER;if(n===bh)return i.RGBA_INTEGER;if(n===yc||n===vc||n===Mc||n===Ec)if(a===Vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===yc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===vc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Mc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ec)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===yc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===vc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Mc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ec)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xh||n===_h||n===yh||n===vh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_h)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Mh||n===Eh||n===Sh||n===Th||n===wh||n===Sc||n===Ah)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Mh||n===Eh)return a===Vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sh)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Th)return r.COMPRESSED_R11_EAC;if(n===wh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Sc)return r.COMPRESSED_RG11_EAC;if(n===Ah)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Rh||n===Ch||n===Ph||n===Ih||n===Lh||n===Dh||n===Fh||n===Nh||n===Uh||n===Oh||n===Bh||n===Hh||n===kh||n===zh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Rh)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ch)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ph)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ih)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Lh)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Dh)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fh)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nh)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Uh)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Oh)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bh)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hh)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===kh)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zh)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gh||n===Vh||n===Wh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Gh)return a===Vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qh||n===Xh||n===Tc||n===jh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===qh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Tc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===jh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ka?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var H1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,k1=`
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

}`,uf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new jo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new rn({vertexShader:H1,fragmentShader:k1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new J(new Bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},df=class extends ts{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,g=null,y=typeof XRWebGLBinding<"u",m=new uf,p={},b=t.getContextAttributes(),_=null,x=null,E=[],S=[],C=new he,v=null,w=null,I=new Kt;I.viewport=new $t;let F=new Kt;F.viewport=new $t;let H=[I,F],z=new rh,U=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let re=E[te];return re===void 0&&(re=new La,E[te]=re),re.getTargetRaySpace()},this.getControllerGrip=function(te){let re=E[te];return re===void 0&&(re=new La,E[te]=re),re.getGripSpace()},this.getHand=function(te){let re=E[te];return re===void 0&&(re=new La,E[te]=re),re.getHandSpace()};function K(te){let re=S.indexOf(te.inputSource);if(re===-1)return;let Ne=E[re];Ne!==void 0&&(Ne.update(te.inputSource,te.frame,l||a),Ne.dispatchEvent({type:te.type,data:te.inputSource}))}function Y(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",de);for(let te=0;te<E.length;te++){let re=S[te];re!==null&&(S[te]=null,E[te].disconnect(re))}U=null,V=null,m.reset();for(let te in p)delete p[te];if(e.setRenderTarget(_),f=null,u=null,d=null,s=null,x=null,_t.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(C.width,C.height,!1),w!==null){let te=w.camera;te.fov=w.fov,te.zoom=w.zoom,te.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,n.isPresenting===!0&&ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){o=te,n.isPresenting===!0&&ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(te){l=te},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",de),b.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(C),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ne=null,ht=null,Me=null;b.depth&&(Me=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ne=b.stencil?ir:es,ht=b.stencil?Ka:Vi);let Ce={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ce),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new Tn(u.textureWidth,u.textureHeight,{format:xi,type:ai,depthTexture:new Qs(u.textureWidth,u.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,Ne),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ne={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ne),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Tn(f.framebufferWidth,f.framebufferHeight,{format:xi,type:ai,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),_t.setContext(s),_t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function de(te){for(let re=0;re<te.removed.length;re++){let Ne=te.removed[re],ht=S.indexOf(Ne);ht>=0&&(S[ht]=null,E[ht].disconnect(Ne))}for(let re=0;re<te.added.length;re++){let Ne=te.added[re],ht=S.indexOf(Ne);if(ht===-1){for(let Ce=0;Ce<E.length;Ce++)if(Ce>=S.length){S.push(Ne),ht=Ce;break}else if(S[Ce]===null){S[Ce]=Ne,ht=Ce;break}if(ht===-1)break}let Me=E[ht];Me&&Me.connect(Ne)}}let Z=new R,le=new R;function ce(te,re,Ne){Z.setFromMatrixPosition(re.matrixWorld),le.setFromMatrixPosition(Ne.matrixWorld);let ht=Z.distanceTo(le),Me=re.projectionMatrix.elements,Ce=Ne.projectionMatrix.elements,dt=Me[14]/(Me[10]-1),ee=Me[14]/(Me[10]+1),fe=(Me[9]+1)/Me[5],_e=(Me[9]-1)/Me[5],Ee=(Me[8]-1)/Me[0],we=(Ce[8]+1)/Ce[0],Pe=dt*Ee,Ge=dt*we,et=ht/(-Ee+we),lt=et*-Ee;if(re.matrixWorld.decompose(te.position,te.quaternion,te.scale),te.translateX(lt),te.translateZ(et),te.matrixWorld.compose(te.position,te.quaternion,te.scale),te.matrixWorldInverse.copy(te.matrixWorld).invert(),Me[10]===-1)te.projectionMatrix.copy(re.projectionMatrix),te.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{let N=dt+et,Bt=ee+et,yt=Pe-lt,P=Ge+(ht-lt),M=fe*ee/Bt*N,G=_e*ee/Bt*N;te.projectionMatrix.makePerspective(yt,P,M,G,N,Bt),te.projectionMatrixInverse.copy(te.projectionMatrix).invert()}}function Xe(te,re){re===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(re.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let re=te.near,Ne=te.far;m.texture!==null&&(m.depthNear>0&&(re=m.depthNear),m.depthFar>0&&(Ne=m.depthFar)),z.near=F.near=I.near=re,z.far=F.far=I.far=Ne,(U!==z.near||V!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),U=z.near,V=z.far),z.layers.mask=te.layers.mask|6,I.layers.mask=z.layers.mask&-5,F.layers.mask=z.layers.mask&-3;let ht=te.parent,Me=z.cameras;Xe(z,ht);for(let Ce=0;Ce<Me.length;Ce++)Xe(Me[Ce],ht);Me.length===2?ce(z,I,F):z.projectionMatrix.copy(I.projectionMatrix),w===null&&te.isPerspectiveCamera&&(w={camera:te,fov:te.fov,zoom:te.zoom}),Le(te,z,ht)};function Le(te,re,Ne){Ne===null?te.matrix.copy(re.matrixWorld):(te.matrix.copy(Ne.matrixWorld),te.matrix.invert(),te.matrix.multiply(re.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(re.projectionMatrix),te.projectionMatrixInverse.copy(re.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=Ir*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(te){c=te,u!==null&&(u.fixedFoveation=te),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=te)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(te){return p[te]};let ft=null;function xt(te,re){if(h=re.getViewerPose(l||a),g=re,h!==null){let Ne=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let ht=!1;Ne.length!==z.cameras.length&&(z.cameras.length=0,ht=!0);for(let ee=0;ee<Ne.length;ee++){let fe=Ne[ee],_e=null;if(f!==null)_e=f.getViewport(fe);else{let we=d.getViewSubImage(u,fe);_e=we.viewport,ee===0&&(e.setRenderTargetTextures(x,we.colorTexture,we.depthStencilTexture),e.setRenderTarget(x))}let Ee=H[ee];Ee===void 0&&(Ee=new Kt,Ee.layers.enable(ee),Ee.viewport=new $t,H[ee]=Ee),Ee.matrix.fromArray(fe.transform.matrix),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.projectionMatrix.fromArray(fe.projectionMatrix),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert(),Ee.viewport.set(_e.x,_e.y,_e.width,_e.height),ee===0&&(z.matrix.copy(Ee.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),ht===!0&&z.cameras.push(Ee)}let Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let ee=d.getDepthInformation(Ne[0]);ee&&ee.isValid&&ee.texture&&m.init(ee,s.renderState)}if(Me&&Me.includes("camera-access")&&y){e.state.unbindTexture(),d=n.getBinding();for(let ee=0;ee<Ne.length;ee++){let fe=Ne[ee].camera;if(fe){let _e=p[fe];_e||(_e=new jo,p[fe]=_e);let Ee=d.getCameraImage(fe);_e.sourceTexture=Ee}}}}for(let Ne=0;Ne<E.length;Ne++){let ht=S[Ne],Me=E[Ne];ht!==null&&Me!==void 0&&Me.update(ht,re,l||a)}ft&&ft(te,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),g=null}let _t=new Em;_t.setAnimationLoop(xt),this.setAnimationLoop=function(te){ft=te},this.dispose=function(){}}},z1=new gt,Cm=new vt;Cm.set(-1,0,0,0,1,0,0,0,1);function G1(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Gd(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,_,x){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,b,_):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===wn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===wn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),_=b.envMap,x=b.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(z1.makeRotationFromEuler(x)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Cm),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,b,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===wn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function V1(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,E){let S=E.program;n.uniformBlockBinding(x,S)}function l(x,E){let S=s[x.id];S===void 0&&(m(x),S=h(x),s[x.id]=S,x.addEventListener("dispose",b));let C=E.program;n.updateUBOMapping(x,C);let v=e.render.frame;r[x.id]!==v&&(u(x),r[x.id]=v)}function h(x){let E=d();x.__bindingPointIndex=E;let S=i.createBuffer(),C=x.__size,v=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,C,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,S),S}function d(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return pt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){let E=s[x.id],S=x.uniforms,C=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let v=0,w=S.length;v<w;v++){let I=S[v];if(Array.isArray(I))for(let F=0,H=I.length;F<H;F++)f(I[F],v,F,C);else f(I,v,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,E,S,C){if(y(x,E,S,C)===!0){let v=x.__offset,w=x.value;if(Array.isArray(w)){let I=0;for(let F=0;F<w.length;F++){let H=w[F],z=p(H);g(H,x.__data,I),typeof H!="number"&&typeof H!="boolean"&&!H.isMatrix3&&!ArrayBuffer.isView(H)&&(I+=z.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(w,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,x.__data)}}function g(x,E,S){typeof x=="number"||typeof x=="boolean"?E[0]=x:x.isMatrix3?(E[0]=x.elements[0],E[1]=x.elements[1],E[2]=x.elements[2],E[3]=0,E[4]=x.elements[3],E[5]=x.elements[4],E[6]=x.elements[5],E[7]=0,E[8]=x.elements[6],E[9]=x.elements[7],E[10]=x.elements[8],E[11]=0):ArrayBuffer.isView(x)?E.set(new x.constructor(x.buffer,x.byteOffset,E.length)):x.toArray(E,S)}function y(x,E,S,C){let v=x.value,w=E+"_"+S;if(C[w]===void 0)return typeof v=="number"||typeof v=="boolean"?C[w]=v:ArrayBuffer.isView(v)?C[w]=v.slice():C[w]=v.clone(),!0;{let I=C[w];if(typeof v=="number"||typeof v=="boolean"){if(I!==v)return C[w]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(I.equals(v)===!1)return I.copy(v),!0}}return!1}function m(x){let E=x.uniforms,S=0,C=16;for(let w=0,I=E.length;w<I;w++){let F=Array.isArray(E[w])?E[w]:[E[w]];for(let H=0,z=F.length;H<z;H++){let U=F[H],V=Array.isArray(U.value)?U.value:[U.value];for(let K=0,Y=V.length;K<Y;K++){let de=V[K],Z=p(de),le=S%C,ce=le%Z.boundary,Xe=le+ce;S+=ce,Xe!==0&&C-Xe<Z.storage&&(S+=C-Xe),U.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=S,S+=Z.storage}}}let v=S%C;return v>0&&(S+=C-v),x.__size=S,x.__cache={},this}function p(x){let E={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(E.boundary=4,E.storage=4):x.isVector2?(E.boundary=8,E.storage=8):x.isVector3||x.isColor?(E.boundary=16,E.storage=12):x.isVector4?(E.boundary=16,E.storage=16):x.isMatrix3?(E.boundary=48,E.storage=48):x.isMatrix4?(E.boundary=64,E.storage=64):x.isTexture?ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(E.boundary=16,E.storage=x.byteLength):ot("WebGLRenderer: Unsupported uniform value type.",x),E}function b(x){let E=x.target;E.removeEventListener("dispose",b);let S=a.indexOf(E.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function _(){for(let x in s)i.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:c,update:l,dispose:_}}var W1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ls=null;function q1(){return ls===null&&(ls=new Na(W1,16,16,sr,Hn),ls.name="DFG_LUT",ls.minFilter=mn,ls.magFilter=mn,ls.wrapS=wi,ls.wrapT=wi,ls.generateMipmaps=!1,ls.needsUpdate=!0),ls}var oi=class{constructor(e={}){let{canvas:t=W0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=ai}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let y=f,m=new Set([bh,gh,mh]),p=new Set([ai,Vi,ja,Ka,dh,fh]),b=new Uint32Array(4),_=new Int32Array(4),x=new R,E=null,S=null,C=[],v=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,F=!1,H=null,z=null,U=null,V=null;this._outputColorSpace=zt;let K=0,Y=0,de=null,Z=-1,le=null,ce=new $t,Xe=new $t,Le=null,ft=new De(0),xt=0,_t=t.width,te=t.height,re=1,Ne=null,ht=null,Me=new $t(0,0,_t,te),Ce=new $t(0,0,_t,te),dt=!1,ee=new Ua,fe=!1,_e=!1,Ee=new gt,we=new R,Pe=new $t,Ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},et=!1;function lt(){return de===null?re:1}let N=n;function Bt(T,B){return t.getContext(T,B)}let yt,P,M,G,X,ne,Te,Ae,ie,ue,Ue,rt,ke,Oe,it,Fe,Mt,O,Be,se,Re,je,ve;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",Ht,!1),t.addEventListener("webglcontextrestored",kt,!1),t.addEventListener("webglcontextcreationerror",ti,!1),N===null){let B="webgl2";if(N=Bt(B,T),N===null)throw Bt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}at()}catch(T){throw t.removeEventListener("webglcontextlost",Ht,!1),t.removeEventListener("webglcontextrestored",kt,!1),t.removeEventListener("webglcontextcreationerror",ti,!1),pt("WebGLRenderer: "+T.message),T}function at(){yt=new $y(N),yt.init(),Re=new B1(N,yt),P=new Gy(N,yt,e,Re),M=new U1(N,yt),P.reversedDepthBuffer&&u&&M.buffers.depth.setReversed(!0),z=N.createFramebuffer(),U=N.createFramebuffer(),V=N.createFramebuffer(),G=new tv(N),X=new M1,ne=new O1(N,yt,M,X,P,Re,G),Te=new Zy(I),Ae=new ix(N),je=new ky(N,Ae),ie=new Qy(N,Ae,G,je),ue=new iv(N,ie,Ae,je,G),O=new nv(N,P,ne),it=new Vy(X),Ue=new v1(I,Te,yt,P,je,it),rt=new G1(I,X),ke=new S1,Oe=new P1(yt),Mt=new Hy(I,Te,M,ue,g,c),Fe=new N1(I,ue,P),ve=new V1(N,G,P,M),Be=new zy(N,yt,G),se=new ev(N,yt,G),G.programs=Ue.programs,I.capabilities=P,I.extensions=yt,I.properties=X,I.renderLists=ke,I.shadowMap=Fe,I.state=M,I.info=G}y!==ai&&(w=new rv(y,t.width,t.height,o,s,r));let Ye=new df(I,N);this.xr=Ye,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let T=yt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=yt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(T){T!==void 0&&(re=T,this.setSize(_t,te,!1))},this.getSize=function(T){return T.set(_t,te)},this.setSize=function(T,B,$=!0){if(Ye.isPresenting){ot("WebGLRenderer: Can't change size while VR device is presenting.");return}_t=T,te=B,t.width=Math.floor(T*re),t.height=Math.floor(B*re),$===!0&&(t.style.width=T+"px",t.style.height=B+"px"),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(_t*re,te*re).floor()},this.setDrawingBufferSize=function(T,B,$){_t=T,te=B,re=$,t.width=Math.floor(T*$),t.height=Math.floor(B*$),this.setViewport(0,0,T,B)},this.setEffects=function(T){if(y===ai){pt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let B=0;B<T.length;B++)if(T[B].isOutputPass===!0){ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ce)},this.getViewport=function(T){return T.copy(Me)},this.setViewport=function(T,B,$,W){T.isVector4?Me.set(T.x,T.y,T.z,T.w):Me.set(T,B,$,W),M.viewport(ce.copy(Me).multiplyScalar(re).round())},this.getScissor=function(T){return T.copy(Ce)},this.setScissor=function(T,B,$,W){T.isVector4?Ce.set(T.x,T.y,T.z,T.w):Ce.set(T,B,$,W),M.scissor(Xe.copy(Ce).multiplyScalar(re).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(T){M.setScissorTest(dt=T)},this.setOpaqueSort=function(T){Ne=T},this.setTransparentSort=function(T){ht=T},this.getClearColor=function(T){return T.copy(Mt.getClearColor())},this.setClearColor=function(){Mt.setClearColor(...arguments)},this.getClearAlpha=function(){return Mt.getClearAlpha()},this.setClearAlpha=function(){Mt.setClearAlpha(...arguments)},this.clear=function(T=!0,B=!0,$=!0){let W=0;if(T){let j=!1;if(de!==null){let Ve=de.texture.format;j=m.has(Ve)}if(j){let Ve=de.texture.type,qe=p.has(Ve),He=Mt.getClearColor(),Je=Mt.getClearAlpha(),Qe=He.r,Tt=He.g,Pt=He.b;qe?(b[0]=Qe,b[1]=Tt,b[2]=Pt,b[3]=Je,N.clearBufferuiv(N.COLOR,0,b)):(_[0]=Qe,_[1]=Tt,_[2]=Pt,_[3]=Je,N.clearBufferiv(N.COLOR,0,_))}else W|=N.COLOR_BUFFER_BIT}B&&(W|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(W|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&N.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),H=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Ht,!1),t.removeEventListener("webglcontextrestored",kt,!1),t.removeEventListener("webglcontextcreationerror",ti,!1),Mt.dispose(),ke.dispose(),Oe.dispose(),X.dispose(),Te.dispose(),ue.dispose(),je.dispose(),ve.dispose(),Ue.dispose(),Ye.dispose(),Ye.removeEventListener("sessionstart",bs),Ye.removeEventListener("sessionend",qi),hi.stop()};function Ht(T){T.preventDefault(),Oo("WebGLRenderer: Context Lost."),F=!0}function kt(){Oo("WebGLRenderer: Context Restored."),F=!1;let T=G.autoReset,B=Fe.enabled,$=Fe.autoUpdate,W=Fe.needsUpdate,j=Fe.type;at(),G.autoReset=T,Fe.enabled=B,Fe.autoUpdate=$,Fe.needsUpdate=W,Fe.type=j}function ti(T){pt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ln(T){let B=T.target;B.removeEventListener("dispose",Ln),Bc(B)}function Bc(T){fo(T),X.remove(T)}function fo(T){let B=X.get(T).programs;B!==void 0&&(B.forEach(function($){Ue.releaseProgram($)}),T.isShaderMaterial&&Ue.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,$,W,j,Ve){B===null&&(B=Ge);let qe=j.isMesh&&j.matrixWorld.determinantAffine()<0,He=xu(T,B,$,W,j);M.setMaterial(W,qe);let Je=$.index,Qe=1;if(W.wireframe===!0){if(Je=ie.getWireframeAttribute($),Je===void 0)return;Qe=2}let Tt=$.drawRange,Pt=$.attributes.position,$e=Tt.start*Qe,St=(Tt.start+Tt.count)*Qe;Ve!==null&&($e=Math.max($e,Ve.start*Qe),St=Math.min(St,(Ve.start+Ve.count)*Qe)),Je!==null?($e=Math.max($e,0),St=Math.min(St,Je.count)):Pt!=null&&($e=Math.max($e,0),St=Math.min(St,Pt.count));let It=St-$e;if(It<0||It===1/0)return;je.setup(j,W,He,$,Je);let Ft,wt=Be;if(Je!==null&&(Ft=Ae.get(Je),wt=se,wt.setIndex(Ft)),j.isMesh)W.wireframe===!0?(M.setLineWidth(W.wireframeLinewidth*lt()),wt.setMode(N.LINES)):wt.setMode(N.TRIANGLES);else if(j.isLine){let Cn=W.linewidth;Cn===void 0&&(Cn=1),M.setLineWidth(Cn*lt()),j.isLineSegments?wt.setMode(N.LINES):j.isLineLoop?wt.setMode(N.LINE_LOOP):wt.setMode(N.LINE_STRIP)}else j.isPoints?wt.setMode(N.POINTS):j.isSprite&&wt.setMode(N.TRIANGLES);if(j.isBatchedMesh)if(yt.get("WEBGL_multi_draw"))wt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Cn=j._multiDrawStarts,Ke=j._multiDrawCounts,hn=j._multiDrawCount,Ut=Je?Ae.get(Je).bytesPerElement:1,Kn=X.get(W).currentProgram.getUniforms();for(let Mi=0;Mi<hn;Mi++)Kn.setValue(N,"_gl_DrawID",Mi),wt.render(Cn[Mi]/Ut,Ke[Mi])}else if(j.isInstancedMesh)wt.renderInstances($e,It,j.count);else if($.isInstancedBufferGeometry){let Cn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ke=Math.min($.instanceCount,Cn);wt.renderInstances($e,It,Ke)}else wt.render($e,It)};function na(T,B,$,W){H!==null&&T.isNodeMaterial&&H.setObject(W,T),fe===!0&&it.setState(T,$,!1),T.transparent===!0&&T.side===An&&T.forceSinglePass===!1?(T.side=wn,T.needsUpdate=!0,Dn(T,B,W),T.side=cs,T.needsUpdate=!0,Dn(T,B,W),T.side=An):Dn(T,B,W)}this.compile=function(T,B,$=null){$===null&&($=T),H!==null&&H.renderStart(T,B,$),S=Oe.get($),S.init(B),v.push(S),$.traverseVisible(function(j){j.isLight&&j.layers.test(B.layers)&&(S.pushLight(j),j.castShadow&&S.pushShadow(j))}),T!==$&&T.traverseVisible(function(j){j.isLight&&j.layers.test(B.layers)&&(S.pushLight(j),j.castShadow&&S.pushShadow(j))}),S.setupLights(),H!==null&&H.updateLights(S.state.lightsArray),_e=this.localClippingEnabled,fe=it.init(this.clippingPlanes,_e),fe===!0&&it.setGlobalState(this.clippingPlanes,B),H!==null&&Fe.render(S.state.shadowsArray,$,B);let W=new Set;return T.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Ve=j.material;if(Ve)if(Array.isArray(Ve))for(let qe=0;qe<Ve.length;qe++){let He=Ve[qe];na(He,$,B,j),W.add(He)}else na(Ve,$,B,j),W.add(Ve)}),S=v.pop(),H!==null&&H.renderEnd(),W},this.compileAsync=function(T,B,$=null){let W=this.compile(T,B,$);return new Promise(j=>{function Ve(){if(W.forEach(function(qe){let Je=X.get(qe).currentProgram;(Je===void 0||Je.isReady())&&W.delete(qe)}),W.size===0){j(T);return}setTimeout(Ve,10)}yt.get("KHR_parallel_shader_compile")!==null?Ve():setTimeout(Ve,10)})};let fn=null;function gr(T){fn&&fn(T)}function bs(){hi.stop()}function qi(){hi.start()}let hi=new Em;hi.setAnimationLoop(gr),typeof self<"u"&&hi.setContext(self),this.setAnimationLoop=function(T){fn=T,Ye.setAnimationLoop(T),T===null?hi.stop():hi.start()},Ye.addEventListener("sessionstart",bs),Ye.addEventListener("sessionend",qi),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;H!==null&&H.renderStart(T,B);let $=Ye.enabled===!0&&Ye.isPresenting===!0,W=w!==null&&(de===null||$)&&w.begin(I,de);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Ye.enabled===!0&&Ye.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(Ye.cameraAutoUpdate===!0&&Ye.updateCamera(B),B=Ye.getCamera()),T.isScene===!0&&T.onBeforeRender(I,T,B,de),S=Oe.get(T,v.length),S.init(B),S.state.textureUnits=ne.getTextureUnits(),v.push(S),Ee.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),ee.setFromProjectionMatrix(Ee,Hi,B.reversedDepth),_e=this.localClippingEnabled,fe=it.init(this.clippingPlanes,_e),E=ke.get(T,C.length),E.init(),C.push(E),Ye.enabled===!0&&Ye.isPresenting===!0){let qe=I.xr.getDepthSensingMesh();qe!==null&&Hs(qe,B,-1/0,I.sortObjects)}Hs(T,B,0,I.sortObjects),E.finish(),H!==null&&H.updateLights(S.state.lightsArray),I.sortObjects===!0&&E.sort(Ne,ht),et=Ye.enabled===!1||Ye.isPresenting===!1||Ye.hasDepthSensing()===!1,et&&Mt.addToRenderList(E,T),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),fe===!0&&it.beginShadows();let j=S.state.shadowsArray;if(Fe.render(j,T,B),fe===!0&&it.endShadows(),(W&&w.hasRenderPass())===!1){let qe=E.opaque,He=E.transmissive;if(S.setupLights(),B.isArrayCamera){let Je=B.cameras;if(He.length>0)for(let Qe=0,Tt=Je.length;Qe<Tt;Qe++){let Pt=Je[Qe];Xi(qe,He,T,Pt)}et&&Mt.render(T);for(let Qe=0,Tt=Je.length;Qe<Tt;Qe++){let Pt=Je[Qe];br(E,T,Pt,Pt.viewport)}}else He.length>0&&Xi(qe,He,T,B),et&&Mt.render(T),br(E,T,B)}de!==null&&Y===0&&(ne.updateMultisampleRenderTarget(de),ne.updateRenderTargetMipmap(de)),W&&w.end(I),T.isScene===!0&&T.onAfterRender(I,T,B),je.resetDefaultState(),Z=-1,le=null,v.pop(),v.length>0?(S=v[v.length-1],ne.setTextureUnits(S.state.textureUnits),fe===!0&&it.setGlobalState(I.clippingPlanes,S.state.camera)):S=null,C.pop(),C.length>0?E=C[C.length-1]:E=null,H!==null&&H.renderEnd()};function Hs(T,B,$,W){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)$=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLightProbeGrid)S.pushLightProbeGrid(T);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||T.intersectsFrustum(ee)){W&&Pe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ee);let qe=ue.update(T),He=T.material;He.visible&&E.push(T,qe,He,$,Pe.z,null,B)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||T.intersectsFrustum(ee))){let qe=ue.update(T),He=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Pe.copy(T.boundingSphere.center)):(qe.boundingSphere===null&&qe.computeBoundingSphere(),Pe.copy(qe.boundingSphere.center)),Pe.applyMatrix4(T.matrixWorld).applyMatrix4(Ee)),Array.isArray(He)){let Je=qe.groups;for(let Qe=0,Tt=Je.length;Qe<Tt;Qe++){let Pt=Je[Qe],$e=He[Pt.materialIndex];$e&&$e.visible&&E.push(T,qe,$e,$,Pe.z,Pt,B)}}else He.visible&&E.push(T,qe,He,$,Pe.z,null,B)}}let Ve=T.children;for(let qe=0,He=Ve.length;qe<He;qe++)Hs(Ve[qe],B,$,W)}function br(T,B,$,W){let{opaque:j,transmissive:Ve,transparent:qe}=T;S.setupLightsView($),fe===!0&&it.setGlobalState(I.clippingPlanes,$),W&&M.viewport(ce.copy(W)),j.length>0&&xr(j,B,$),Ve.length>0&&xr(Ve,B,$),qe.length>0&&xr(qe,B,$),M.buffers.depth.setTest(!0),M.buffers.depth.setMask(!0),M.buffers.color.setMask(!0),M.setPolygonOffset(!1)}function Xi(T,B,$,W){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[W.id]===void 0){let $e=yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[W.id]=new Tn(1,1,{generateMipmaps:!0,type:$e?Hn:ai,minFilter:Gi,samples:Math.max(4,P.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Rt.workingColorSpace})}let Ve=S.state.transmissionRenderTarget[W.id],qe=W.viewport||ce;Ve.setSize(qe.z*I.transmissionResolutionScale,qe.w*I.transmissionResolutionScale);let He=I.getRenderTarget(),Je=I.getActiveCubeFace(),Qe=I.getActiveMipmapLevel();I.setRenderTarget(Ve),I.getClearColor(ft),xt=I.getClearAlpha(),xt<1&&I.setClearColor(16777215,.5),I.clear(),et&&Mt.render($);let Tt=I.toneMapping;I.toneMapping=zi;let Pt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),S.setupLightsView(W),fe===!0&&it.setGlobalState(I.clippingPlanes,W),xr(T,$,W),ne.updateMultisampleRenderTarget(Ve),ne.updateRenderTargetMipmap(Ve),yt.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let St=0,It=B.length;St<It;St++){let Ft=B[St],{object:wt,geometry:Cn,material:Ke,group:hn}=Ft;if(Ke.side===An&&wt.layers.test(W.layers)){let Ut=Ke.side;Ke.side=wn,Ke.needsUpdate=!0,Di(wt,$,W,Cn,Ke,hn),Ke.side=Ut,Ke.needsUpdate=!0,$e=!0}}$e===!0&&(ne.updateMultisampleRenderTarget(Ve),ne.updateRenderTargetMipmap(Ve))}I.setRenderTarget(He,Je,Qe),I.setClearColor(ft,xt),Pt!==void 0&&(W.viewport=Pt),I.toneMapping=Tt}function xr(T,B,$){let W=B.isScene===!0?B.overrideMaterial:null;for(let j=0,Ve=T.length;j<Ve;j++){let qe=T[j],{object:He,geometry:Je,group:Qe}=qe,Tt=qe.material;Tt.allowOverride===!0&&W!==null&&(Tt=W),He.layers.test($.layers)&&Di(He,B,$,Je,Tt,Qe)}}function Di(T,B,$,W,j,Ve){H!==null&&j.isNodeMaterial&&H.setObject(T,j),T.onBeforeRender(I,B,$,W,j,Ve),T.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),j.onBeforeRender(I,B,$,W,T,Ve),j.transparent===!0&&j.side===An&&j.forceSinglePass===!1?(j.side=wn,j.needsUpdate=!0,I.renderBufferDirect($,B,W,j,T,Ve),j.side=cs,j.needsUpdate=!0,I.renderBufferDirect($,B,W,j,T,Ve),j.side=An):I.renderBufferDirect($,B,W,j,T,Ve),T.onAfterRender(I,B,$,W,j,Ve)}function Dn(T,B,$){B.isScene!==!0&&(B=Ge);let W=X.get(T),j=S.state.lights,Ve=S.state.shadowsArray,qe=j.state.version,He=Ue.getParameters(T,j.state,Ve,B,$,S.state.lightProbeGridArray),Je=Ue.getProgramCacheKey(He),Qe=W.programs;W.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?B.environment:null,W.fog=B.fog;let Tt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;W.envMap=Te.get(T.envMap||W.environment,Tt),W.envMapRotation=W.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,Qe===void 0&&(T.addEventListener("dispose",Ln),Qe=new Map,W.programs=Qe);let Pt=Qe.get(Je);if(Pt!==void 0){if(W.currentProgram===Pt&&W.lightsStateVersion===qe)return _r(T,He),Pt}else He.uniforms=Ue.getUniforms(T),H!==null&&T.isNodeMaterial&&H.build(T,$,He),T.onBeforeCompile(He,I),Pt=Ue.acquireProgram(He,Je),Qe.set(Je,Pt),W.uniforms=He.uniforms;let $e=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&($e.clippingPlanes=it.uniform),_r(T,He),W.needsLights=Hc(T),W.lightsStateVersion=qe,W.needsLights&&($e.ambientLightColor.value=j.state.ambient,$e.lightProbe.value=j.state.probe,$e.sunLights.value=j.state.sun,$e.sunLightShadows.value=j.state.sunShadow,$e.directionalLights.value=j.state.directional,$e.directionalLightShadows.value=j.state.directionalShadow,$e.spotLights.value=j.state.spot,$e.spotLightShadows.value=j.state.spotShadow,$e.rectAreaLights.value=j.state.rectArea,$e.ltc_1.value=j.state.rectAreaLTC1,$e.ltc_2.value=j.state.rectAreaLTC2,$e.pointLights.value=j.state.point,$e.pointLightShadows.value=j.state.pointShadow,$e.hemisphereLights.value=j.state.hemi,$e.sunShadowMatrix.value=j.state.sunShadowMatrix,$e.sunShadowCascade.value=j.state.sunShadowCascade,$e.directionalShadowMatrix.value=j.state.directionalShadowMatrix,$e.spotLightMatrix.value=j.state.spotLightMatrix,$e.spotLightMap.value=j.state.spotLightMap,$e.pointShadowMatrix.value=j.state.pointShadowMatrix),W.lightProbeGrid=S.state.lightProbeGridArray.length>0,W.currentProgram=Pt,W.uniformsList=null,Pt}function ks(T){if(T.uniformsList===null){let B=T.currentProgram.getUniforms();T.uniformsList=$a.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function _r(T,B){let $=X.get(T);$.outputColorSpace=B.outputColorSpace,$.batching=B.batching,$.batchingColor=B.batchingColor,$.instancing=B.instancing,$.instancingColor=B.instancingColor,$.instancingMorph=B.instancingMorph,$.skinning=B.skinning,$.morphTargets=B.morphTargets,$.morphNormals=B.morphNormals,$.morphColors=B.morphColors,$.morphTargetsCount=B.morphTargetsCount,$.numClippingPlanes=B.numClippingPlanes,$.numIntersection=B.numClipIntersection,$.vertexAlphas=B.vertexAlphas,$.vertexTangents=B.vertexTangents,$.toneMapping=B.toneMapping}function bu(T,B){if(T.length===0)return null;if(T.length===1)return T[0].texture!==null?T[0]:null;x.setFromMatrixPosition(B.matrixWorld);for(let $=0,W=T.length;$<W;$++){let j=T[$];if(j.texture!==null&&j.boundingBox.containsPoint(x))return j}return null}function xu(T,B,$,W,j){B.isScene!==!0&&(B=Ge),ne.resetTextureUnits();let Ve=B.fog,qe=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?B.environment:null,He=de===null?I.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:Rt.workingColorSpace,Je=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Qe=Te.get(W.envMap||qe,Je),Tt=W.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Pt=!!$.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),$e=!!$.morphAttributes.position,St=!!$.morphAttributes.normal,It=!!$.morphAttributes.color,Ft=zi;W.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(Ft=I.toneMapping);let wt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Cn=wt!==void 0?wt.length:0,Ke=X.get(W),hn=S.state.lights;if(fe===!0&&(_e===!0||T!==le)){let Jt=T===le&&W.id===Z;it.setState(W,T,Jt)}let Ut=!1;W.version===Ke.__version?(Ke.needsLights&&Ke.lightsStateVersion!==hn.state.version||Ke.outputColorSpace!==He||j.isBatchedMesh&&Ke.batching===!1||!j.isBatchedMesh&&Ke.batching===!0||j.isBatchedMesh&&Ke.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Ke.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Ke.instancing===!1||!j.isInstancedMesh&&Ke.instancing===!0||j.isSkinnedMesh&&Ke.skinning===!1||!j.isSkinnedMesh&&Ke.skinning===!0||j.isInstancedMesh&&Ke.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Ke.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Ke.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Ke.instancingMorph===!1&&j.morphTexture!==null||Ke.envMap!==Qe||W.fog===!0&&Ke.fog!==Ve||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==it.numPlanes||Ke.numIntersection!==it.numIntersection)||Ke.vertexAlphas!==Tt||Ke.vertexTangents!==Pt||Ke.morphTargets!==$e||Ke.morphNormals!==St||Ke.morphColors!==It||Ke.toneMapping!==Ft||Ke.morphTargetsCount!==Cn||!!Ke.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(Ut=!0):(Ut=!0,Ke.__version=W.version);let Kn=Ke.currentProgram;Ut===!0&&(Kn=Dn(W,B,j),H&&W.isNodeMaterial&&H.onUpdateProgram(W,Kn,Ke));let Mi=!1,ji=!1,zs=!1,qt=Kn.getUniforms(),an=Ke.uniforms;if(M.useProgram(Kn.program)&&(Mi=!0,ji=!0,zs=!0),W.id!==Z&&(Z=W.id,ji=!0),Ke.needsLights){let Jt=bu(S.state.lightProbeGridArray,j);Ke.lightProbeGrid!==Jt&&(Ke.lightProbeGrid=Jt,ji=!0)}if(Mi||le!==T){M.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),qt.setValue(N,"projectionMatrix",T.projectionMatrix),qt.setValue(N,"viewMatrix",T.matrixWorldInverse);let Fi=qt.map.cameraPosition;Fi!==void 0&&Fi.setValue(N,we.setFromMatrixPosition(T.matrixWorld)),P.logarithmicDepthBuffer&&qt.setValue(N,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&qt.setValue(N,"isOrthographic",T.isOrthographicCamera===!0),le!==T&&(le=T,ji=!0,zs=!0)}if(Ke.needsLights&&(hn.state.sunShadowMap.length>0&&qt.setValue(N,"sunShadowMap",hn.state.sunShadowMap,ne),hn.state.directionalShadowMap.length>0&&qt.setValue(N,"directionalShadowMap",hn.state.directionalShadowMap,ne),hn.state.spotShadowMap.length>0&&qt.setValue(N,"spotShadowMap",hn.state.spotShadowMap,ne),hn.state.pointShadowMap.length>0&&qt.setValue(N,"pointShadowMap",hn.state.pointShadowMap,ne)),j.isSkinnedMesh){qt.setOptional(N,j,"bindMatrix"),qt.setOptional(N,j,"bindMatrixInverse");let Jt=j.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),qt.setValue(N,"boneTexture",Jt.boneTexture,ne))}j.isBatchedMesh&&(qt.setOptional(N,j,"batchingTexture"),qt.setValue(N,"batchingTexture",j._matricesTexture,ne),qt.setOptional(N,j,"batchingIdTexture"),qt.setValue(N,"batchingIdTexture",j._indirectTexture,ne),qt.setOptional(N,j,"batchingColorTexture"),j._colorsTexture!==null&&qt.setValue(N,"batchingColorTexture",j._colorsTexture,ne));let Ei=$.morphAttributes;if((Ei.position!==void 0||Ei.normal!==void 0||Ei.color!==void 0)&&O.update(j,$,Kn),(ji||Ke.receiveShadow!==j.receiveShadow)&&(Ke.receiveShadow=j.receiveShadow,qt.setValue(N,"receiveShadow",j.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&B.environment!==null&&(an.envMapIntensity.value=B.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=q1()),ji){if(qt.setValue(N,"toneMappingExposure",I.toneMappingExposure),Ke.needsLights&&_u(an,zs),Ve&&W.fog===!0&&rt.refreshFogUniforms(an,Ve),rt.refreshMaterialUniforms(an,W,re,te,S.state.transmissionRenderTarget[T.id]),Ke.needsLights&&Ke.lightProbeGrid){let Jt=Ke.lightProbeGrid;an.probesSH.value=Jt.texture,an.probesMin.value.copy(Jt.boundingBox.min),an.probesMax.value.copy(Jt.boundingBox.max),an.probesResolution.value.copy(Jt.resolution)}$a.upload(N,ks(Ke),an,ne)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&($a.upload(N,ks(Ke),an,ne),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&qt.setValue(N,"center",j.center),qt.setValue(N,"modelViewMatrix",j.modelViewMatrix),qt.setValue(N,"normalMatrix",j.normalMatrix),qt.setValue(N,"modelMatrix",j.matrixWorld),W.uniformsGroups!==void 0){let Jt=W.uniformsGroups;for(let Fi=0,Si=Jt.length;Fi<Si;Fi++){let yr=Jt[Fi];ve.update(yr,Kn),ve.bind(yr,Kn)}}return Kn}function _u(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.sunLights.needsUpdate=B,T.sunLightShadows.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function Hc(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return de},this.setRenderTargetTextures=function(T,B,$){let W=X.get(T);W.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),X.get(T.texture).__webglTexture=B,X.get(T.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:$,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,B){let $=X.get(T);$.__webglFramebuffer=B,$.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,$=0){de=T,K=B,Y=$;let W=null,j=!1,Ve=!1;if(T){let He=X.get(T);if(He.__useDefaultFramebuffer!==void 0){M.bindFramebuffer(N.FRAMEBUFFER,He.__webglFramebuffer),ce.copy(T.viewport),Xe.copy(T.scissor),Le=T.scissorTest,M.viewport(ce),M.scissor(Xe),M.setScissorTest(Le),Z=-1;return}else if(He.__webglFramebuffer===void 0)ne.setupRenderTarget(T);else if(He.__hasExternalTextures)ne.rebindTextures(T,X.get(T.texture).__webglTexture,X.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Tt=T.depthTexture;if(He.__boundDepthTexture!==Tt){if(Tt!==null&&X.has(Tt)&&(T.width!==Tt.image.width||T.height!==Tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(T)}}let Je=T.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(Ve=!0);let Qe=X.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Qe[B])?W=Qe[B][$]:W=Qe[B],j=!0):T.samples>0&&ne.useMultisampledRTT(T)===!1?W=X.get(T).__webglMultisampledFramebuffer:Array.isArray(Qe)?W=Qe[$]:W=Qe,ce.copy(T.viewport),Xe.copy(T.scissor),Le=T.scissorTest}else ce.copy(Me).multiplyScalar(re).floor(),Xe.copy(Ce).multiplyScalar(re).floor(),Le=dt;if($!==0&&(W=z),M.bindFramebuffer(N.FRAMEBUFFER,W)&&M.drawBuffers(T,W),M.viewport(ce),M.scissor(Xe),M.setScissorTest(Le),j){let He=X.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+B,He.__webglTexture,$)}else if(Ve){let He=B;for(let Je=0;Je<T.textures.length;Je++){let Qe=X.get(T.textures[Je]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Je,Qe.__webglTexture,$,He)}}else if(T!==null&&$!==0){let He=X.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,He.__webglTexture,$)}Z=-1};function po(T){let B=X.get(T);return(B.__readFormat!==T.format||B.__readType!==T.type)&&(B.__readFormat=T.format,B.__readType=T.type,B.__formatReadable=P.textureFormatReadable(T.format),B.__typeReadable=P.textureTypeReadable(T.type)),B}this.readRenderTargetPixels=function(T,B,$,W,j,Ve,qe,He=0){if(!(T&&T.isWebGLRenderTarget)){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Je=X.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&qe!==void 0&&(Je=Je[qe]),Je){M.bindFramebuffer(N.FRAMEBUFFER,Je);try{let Qe=T.textures[He],Tt=Qe.format,Pt=Qe.type;T.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+He);let $e=po(Qe);if($e.__formatReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($e.__typeReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-W&&$>=0&&$<=T.height-j&&N.readPixels(B,$,W,j,Re.convert(Tt),Re.convert(Pt),Ve)}finally{let Qe=de!==null?X.get(de).__webglFramebuffer:null;M.bindFramebuffer(N.FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(T,B,$,W,j,Ve,qe,He=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Je=X.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&qe!==void 0&&(Je=Je[qe]),Je)if(B>=0&&B<=T.width-W&&$>=0&&$<=T.height-j){M.bindFramebuffer(N.FRAMEBUFFER,Je);let Qe=T.textures[He],Tt=Qe.format,Pt=Qe.type;T.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+He);let $e=po(Qe);if($e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let St=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,St),N.bufferData(N.PIXEL_PACK_BUFFER,Ve.byteLength,N.STREAM_READ),N.readPixels(B,$,W,j,Re.convert(Tt),Re.convert(Pt),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let It=de!==null?X.get(de).__webglFramebuffer:null;M.bindFramebuffer(N.FRAMEBUFFER,It);let Ft=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await X0(N,Ft,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,St),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Ve),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(St),N.deleteSync(Ft),Ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,B=null,$=0){let W=Math.pow(2,-$),j=Math.floor(T.image.width*W),Ve=Math.floor(T.image.height*W),qe=B!==null?B.x:0,He=B!==null?B.y:0;ne.setTexture2D(T,0),N.copyTexSubImage2D(N.TEXTURE_2D,$,0,0,qe,He,j,Ve),M.unbindTexture()},this.copyTextureToTexture=function(T,B,$=null,W=null,j=0,Ve=0){let qe,He,Je,Qe,Tt,Pt,$e,St,It,Ft=T.isCompressedTexture?T.mipmaps[Ve]:T.image;if($!==null)qe=$.max.x-$.min.x,He=$.max.y-$.min.y,Je=$.isBox3?$.max.z-$.min.z:1,Qe=$.min.x,Tt=$.min.y,Pt=$.isBox3?$.min.z:0;else{let an=Math.pow(2,-j);qe=Math.floor(Ft.width*an),He=Math.floor(Ft.height*an),T.isDataArrayTexture?Je=Ft.depth:T.isData3DTexture?Je=Math.floor(Ft.depth*an):Je=1,Qe=0,Tt=0,Pt=0}W!==null?($e=W.x,St=W.y,It=W.z):($e=0,St=0,It=0);let wt=Re.convert(B.format),Cn=Re.convert(B.type),Ke;B.isData3DTexture?(ne.setTexture3D(B,0),Ke=N.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(ne.setTexture2DArray(B,0),Ke=N.TEXTURE_2D_ARRAY):(ne.setTexture2D(B,0),Ke=N.TEXTURE_2D),M.activeTexture(N.TEXTURE0),M.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,B.flipY),M.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),M.pixelStorei(N.UNPACK_ALIGNMENT,B.unpackAlignment);let hn=M.getParameter(N.UNPACK_ROW_LENGTH),Ut=M.getParameter(N.UNPACK_IMAGE_HEIGHT),Kn=M.getParameter(N.UNPACK_SKIP_PIXELS),Mi=M.getParameter(N.UNPACK_SKIP_ROWS),ji=M.getParameter(N.UNPACK_SKIP_IMAGES);M.pixelStorei(N.UNPACK_ROW_LENGTH,Ft.width),M.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ft.height),M.pixelStorei(N.UNPACK_SKIP_PIXELS,Qe),M.pixelStorei(N.UNPACK_SKIP_ROWS,Tt),M.pixelStorei(N.UNPACK_SKIP_IMAGES,Pt);let zs=T.isDataArrayTexture||T.isData3DTexture,qt=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){let an=X.get(T),Ei=X.get(B),Jt=X.get(an.__renderTarget),Fi=X.get(Ei.__renderTarget);M.bindFramebuffer(N.READ_FRAMEBUFFER,Jt.__webglFramebuffer),M.bindFramebuffer(N.DRAW_FRAMEBUFFER,Fi.__webglFramebuffer);for(let Si=0;Si<Je;Si++)zs&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,X.get(T).__webglTexture,j,Pt+Si),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,X.get(B).__webglTexture,Ve,It+Si)),N.blitFramebuffer(Qe,Tt,qe,He,$e,St,qe,He,N.DEPTH_BUFFER_BIT,N.NEAREST);M.bindFramebuffer(N.READ_FRAMEBUFFER,null),M.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(j!==0||T.isRenderTargetTexture||X.has(T)){let an=X.get(T),Ei=X.get(B);M.bindFramebuffer(N.READ_FRAMEBUFFER,U),M.bindFramebuffer(N.DRAW_FRAMEBUFFER,V);for(let Jt=0;Jt<Je;Jt++)zs?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,an.__webglTexture,j,Pt+Jt):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,an.__webglTexture,j),qt?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ei.__webglTexture,Ve,It+Jt):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ei.__webglTexture,Ve),j!==0?N.blitFramebuffer(Qe,Tt,qe,He,$e,St,qe,He,N.COLOR_BUFFER_BIT,N.NEAREST):qt?N.copyTexSubImage3D(Ke,Ve,$e,St,It+Jt,Qe,Tt,qe,He):N.copyTexSubImage2D(Ke,Ve,$e,St,Qe,Tt,qe,He);M.bindFramebuffer(N.READ_FRAMEBUFFER,null),M.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else qt?T.isDataTexture||T.isData3DTexture?N.texSubImage3D(Ke,Ve,$e,St,It,qe,He,Je,wt,Cn,Ft.data):B.isCompressedArrayTexture?N.compressedTexSubImage3D(Ke,Ve,$e,St,It,qe,He,Je,wt,Ft.data):N.texSubImage3D(Ke,Ve,$e,St,It,qe,He,Je,wt,Cn,Ft):T.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Ve,$e,St,qe,He,wt,Cn,Ft.data):T.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Ve,$e,St,Ft.width,Ft.height,wt,Ft.data):N.texSubImage2D(N.TEXTURE_2D,Ve,$e,St,qe,He,wt,Cn,Ft);M.pixelStorei(N.UNPACK_ROW_LENGTH,hn),M.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ut),M.pixelStorei(N.UNPACK_SKIP_PIXELS,Kn),M.pixelStorei(N.UNPACK_SKIP_ROWS,Mi),M.pixelStorei(N.UNPACK_SKIP_IMAGES,ji),Ve===0&&B.generateMipmaps&&N.generateMipmap(Ke),M.unbindTexture()},this.initRenderTarget=function(T){X.get(T).__webglFramebuffer===void 0&&ne.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ne.setTextureCube(T,0):T.isData3DTexture?ne.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ne.setTexture2DArray(T,0):ne.setTexture2D(T,0),M.unbindTexture()},this.resetState=function(){K=0,Y=0,de=null,M.reset(),je.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Rt._getUnpackColorSpace()}};var to={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var _i=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},X1=new as(-1,1,1,-1,0,1),ff=class extends Ze{constructor(){super(),this.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new mt([0,2,0,0,2,0],2))}},j1=new ff,rr=class{constructor(e){this._mesh=new J(j1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,X1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var tu=class extends _i{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof rn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ns.clone(e.uniforms),this.material=new rn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new rr(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ic=class extends _i{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},nu=class extends _i{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var ar=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new he);this._width=n.width,this._height=n.height,t=new Tn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Hn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new tu(to),this.copyPass.material.blending=Ci,this.timer=new uc}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ic!==void 0&&(a instanceof Ic?n=!0:a instanceof nu&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new he);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var or=class extends _i{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new De}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Pm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new De(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Wi=class i extends _i{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new he(e.x,e.y):new he(256,256),this.clearColor=new De(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Tn(r,a,{type:Hn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new Tn(r,a,{type:Hn,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new Tn(r,a,{type:Hn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=Pm;this.highPassUniforms=Ns.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new rn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new he(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ns.clone(to.uniforms),this.blendMaterial=new rn({uniforms:this.copyUniforms,vertexShader:to.vertexShader,fragmentShader:to.fragmentShader,premultipliedAlpha:!0,blending:vn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new De,this._oldClearAlpha=1,this._basic=new At,this._fsQuad=new rr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new he(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],c=a+1<e?t[a+1]:0,l=o+c;s.push((a*o+(a+1)*c)/l),r.push(l)}return new rn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new he(.5,.5)},direction:{value:new he(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}};Wi.BlurDirectionX=new he(1,0);Wi.BlurDirectionY=new he(0,1);var Lc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var no=class extends _i{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ns.clone(Lc.uniforms),this.material=new ka({name:Lc.name,uniforms:this.uniforms,vertexShader:Lc.vertexShader,fragmentShader:Lc.fragmentShader}),this._fsQuad=new rr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Rt.getTransfer(this._outputColorSpace)===Vt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===fc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===pc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===mc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Qn?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===bc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===xc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===gc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};function pf(i,e){if(e===Od)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Ya||e===wc){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Ya)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Im(i){let e=new Map,t=new Map,n=i.clone();return Lm(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Lm(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Lm(i.children[n],e.children[n],t)}var ds=class extends rs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new vf(t)}),this.register(function(t){return new Mf(t)}),this.register(function(t){return new If(t)}),this.register(function(t){return new Lf(t)}),this.register(function(t){return new Df(t)}),this.register(function(t){return new Sf(t)}),this.register(function(t){return new Tf(t)}),this.register(function(t){return new wf(t)}),this.register(function(t){return new Af(t)}),this.register(function(t){return new yf(t)}),this.register(function(t){return new Rf(t)}),this.register(function(t){return new Ef(t)}),this.register(function(t){return new Pf(t)}),this.register(function(t){return new Cf(t)}),this.register(function(t){return new xf(t)}),this.register(function(t){return new iu(t,Nt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new iu(t,Nt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ff(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Ds.extractUrlBase(e);a=Ds.resolveURL(l,this.path)}else a=Ds.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Ga(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Om){try{a[Nt.KHR_BINARY_GLTF]=new Nf(e)}catch(d){s&&s(d);return}r=JSON.parse(a[Nt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Gf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let d=this.pluginCallbacks[h](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let d=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(d){case Nt.KHR_MATERIALS_UNLIT:a[d]=new _f;break;case Nt.KHR_DRACO_MESH_COMPRESSION:a[d]=new Uf(r,this.dracoLoader);break;case Nt.KHR_TEXTURE_TRANSFORM:a[d]=new Of;break;case Nt.KHR_MESH_QUANTIZATION:a[d]=new Bf;break;default:u.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function K1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Mn(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Nt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},xf=class{constructor(e){this.parser=e,this.name=Nt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new De(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Zn);let d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new $n(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new qn(h),l.distance=d;break;case"spot":l=new Vr(h),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),us(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},_f=class{constructor(){this.name=Nt.KHR_MATERIALS_UNLIT}getMaterialType(){return At}extendParams(e,t,n){let s=[];e.color=new De(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Zn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,zt))}return Promise.all(s)}},yf=class{constructor(e){this.parser=e,this.name=Nt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Mn(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},vf=class{constructor(e){this.parser=e,this.name=Nt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Mn(this.parser,e,this.name)!==null?si:null}extendMaterialParams(e,t){let n=Mn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new he(r,r)}return Promise.all(s)}},Mf=class{constructor(e){this.parser=e,this.name=Nt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Mn(this.parser,e,this.name)!==null?si:null}extendMaterialParams(e,t){let n=Mn(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Ef=class{constructor(e){this.parser=e,this.name=Nt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Mn(this.parser,e,this.name)!==null?si:null}extendMaterialParams(e,t){let n=Mn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Sf=class{constructor(e){this.parser=e,this.name=Nt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Mn(this.parser,e,this.name)!==null?si:null}extendMaterialParams(e,t){let n=Mn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new De(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Zn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,zt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Tf=class{constructor(e){this.parser=e,this.name=Nt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Mn(this.parser,e,this.name)!==null?si:null}extendMaterialParams(e,t){let n=Mn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},wf=class{constructor(e){this.parser=e,this.name=Nt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Mn(this.parser,e,this.name)!==null?si:null}extendMaterialParams(e,t){let n=Mn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new De().setRGB(r[0],r[1],r[2],Zn),Promise.all(s)}},Af=class{constructor(e){this.parser=e,this.name=Nt.KHR_MATERIALS_IOR}getMaterialType(e){return Mn(this.parser,e,this.name)!==null?si:null}extendMaterialParams(e,t){let n=Mn(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Rf=class{constructor(e){this.parser=e,this.name=Nt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Mn(this.parser,e,this.name)!==null?si:null}extendMaterialParams(e,t){let n=Mn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new De().setRGB(r[0],r[1],r[2],Zn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,zt)),Promise.all(s)}},Cf=class{constructor(e){this.parser=e,this.name=Nt.EXT_MATERIALS_BUMP}getMaterialType(e){return Mn(this.parser,e,this.name)!==null?si:null}extendMaterialParams(e,t){let n=Mn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Pf=class{constructor(e){this.parser=e,this.name=Nt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Mn(this.parser,e,this.name)!==null?si:null}extendMaterialParams(e,t){let n=Mn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},If=class{constructor(e){this.parser=e,this.name=Nt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Lf=class{constructor(e){this.parser=e,this.name=Nt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Df=class{constructor(e){this.parser=e,this.name=Nt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},iu=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,d=s.byteStride,u=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,d,u,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*d);return a.decodeGltfBuffer(new Uint8Array(f),h,d,u,s.mode,s.filter),f})})}else return null}},Ff=class{constructor(e){this.name=Nt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Ii.TRIANGLES&&l.mode!==Ii.TRIANGLE_STRIP&&l.mode!==Ii.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),d=h.isGroup?h.children:[h],u=l[0].count,f=[];for(let g of d){let y=new gt,m=new R,p=new Nn,b=new R(1,1,1),_=new Fr(g.geometry,g.material,u);for(let E=0;E<u;E++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,E),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,E),c.SCALE&&b.fromBufferAttribute(c.SCALE,E),_.setMatrixAt(E,y.compose(m,p,b));let x=null;for(let E in c)if(E==="_COLOR_0"){let S=c[E];_.instanceColor=new Ts(S.array,S.itemSize,S.normalized)}else if(E!=="TRANSLATION"&&E!=="ROTATION"&&E!=="SCALE"){if(x===null){let C=_.geometry;x=new Ze,x.name=C.name;for(let v in C.attributes)x.setAttribute(v,C.attributes[v]);for(let v in C.morphAttributes)x.morphAttributes[v]=C.morphAttributes[v];C.index!==null&&x.setIndex(C.index),x.morphTargetsRelative=C.morphTargetsRelative;for(let v of C.groups)x.addGroup(v.start,v.count,v.materialIndex);C.boundingBox!==null&&(x.boundingBox=C.boundingBox.clone()),C.boundingSphere!==null&&(x.boundingSphere=C.boundingSphere.clone()),x.drawRange.start=C.drawRange.start,x.drawRange.count=C.drawRange.count,x.userData=Object.assign({},C.userData),_.geometry=x}let S=c[E];x.setAttribute(E,new Ts(S.array,S.itemSize,S.normalized))}Yt.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),f.push(_)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Om="glTF",Dc=12,Dm={JSON:1313821514,BIN:5130562},Nf=class{constructor(e){this.name=Nt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Dc),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Om)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Dc,r=new DataView(e,Dc),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===Dm.JSON){let l=new Uint8Array(e,Dc+a,o);this.content=n.decode(l)}else if(c===Dm.BIN){let l=Dc+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Uf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Nt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let d=kf[h]||h.toLowerCase();o[d]=a[h]}for(let h in e.attributes){let d=kf[h]||h.toLowerCase();if(a[h]!==void 0){let u=n.accessors[e.attributes[h]],f=io[u.componentType];l[d]=f.name,c[d]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(d,u){s.decodeDracoFile(h,function(f){for(let g in f.attributes){let y=f.attributes[g],m=c[g];m!==void 0&&(y.normalized=m)}d(f)},o,l,Zn,u)})})}},Of=class{constructor(){this.name=Nt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Bf=class{constructor(){this.name=Nt.KHR_MESH_QUANTIZATION}},su=class extends ss{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-t,d=(n-t)/h,u=d*d,f=u*d,g=e*l,y=g-l,m=-2*f+3*u,p=f-u,b=1-m,_=p-u+d;for(let x=0;x!==o;x++){let E=a[y+x+o],S=a[y+x+c]*h,C=a[g+x+o],v=a[g+x]*h;r[x]=b*E+_*S+m*C+p*v}return r}},Y1=new Nn,Hf=class extends su{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Y1.fromArray(r).normalize().toArray(r),r}},Ii={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},io={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Fm={9728:yn,9729:mn,9984:hh,9985:Xa,9986:Xr,9987:Gi},Nm={33071:wi,33648:Ys,10497:Qi},mf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},kf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},cr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},J1={CUBICSPLINE:void 0,LINEAR:Pr,STEP:Cr},gf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Z1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new nt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:cs})),i.DefaultMaterial}function Yr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function us(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function $1(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let d=e[l];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let d=e[l];if(n){let u=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;a.push(u)}if(s){let u=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;o.push(u)}if(r){let u=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;c.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],d=l[1],u=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=d),r&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function Q1(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function eM(i){let e,t=i.extensions&&i.extensions[Nt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+bf(t.attributes):e=i.indices+":"+bf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+bf(i.targets[n]);return e}function bf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function zf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function tM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var nM=new gt,Gf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new K1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new Ls(this.options.manager):this.textureLoader=new hc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ga(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Yr(r,o,s),us(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Nt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Ds.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=mf[s.type],o=io[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new Et(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=mf[s.type],l=io[s.componentType],h=l.BYTES_PER_ELEMENT,d=h*c,u=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,y,m;if(f&&f!==d){let p=Math.floor(u/f),b="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,_=t.cache.get(b);_||(y=new l(o,p*f,s.count*f/h),_=new Lr(y,f/h),t.cache.add(b,_)),m=new Zs(_,c,u%f/h,g)}else o===null?y=new l(s.count*c):y=new l(o,u,s.count*c),m=new Et(y,c,g);if(s.sparse!==void 0){let p=mf.SCALAR,b=io[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,E=new b(a[1],_,s.sparse.count*p),S=new l(a[2],x,s.sparse.count*c);o!==null&&(m=new Et(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let C=0,v=E.length;C<v;C++){let w=E[C];if(m.setX(w,S[C*c]),c>=2&&m.setY(w,S[C*c+1]),c>=3&&m.setZ(w,S[C*c+2]),c>=4&&m.setW(w,S[C*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let u=(r.samplers||{})[a.sampler]||{};return h.magFilter=Fm[u.magFilter]||mn,h.minFilter=Fm[u.minFilter]||Gi,h.wrapS=Nm[u.wrapS]||Qi,h.wrapT=Nm[u.wrapT]||Qi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==yn&&h.minFilter!==mn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(d){l=!0;let u=new Blob([d],{type:a.mimeType});return c=o.createObjectURL(u),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(d){return new Promise(function(u,f){let g=u;t.isImageBitmapLoader===!0&&(g=function(y){let m=new Sn(y);m.needsUpdate=!0,u(m)}),t.load(Ds.resolveURL(d,r.path),g,void 0,f)})}).then(function(d){return l===!0&&o.revokeObjectURL(c),us(d,a),d.userData.mimeType=a.mimeType||tM(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Nt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Nt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[Nt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new pi,Vn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Qt,Vn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return nt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[Nt.KHR_MATERIALS_UNLIT]){let d=s[Nt.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),l.push(d.extendParams(o,r,t))}else{let d=r.pbrMetallicRoughness||{};if(o.color=new De(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){let u=d.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],Zn),o.opacity=u[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",d.baseColorTexture,zt)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=An);let h=r.alphaMode||gf.OPAQUE;if(h===gf.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===gf.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==At&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new he(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;o.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&a!==At&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==At){let d=r.emissiveFactor;o.emissive=new De().setRGB(d[0],d[1],d[2],Zn)}return r.emissiveTexture!==void 0&&a!==At&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,zt)),Promise.all(l).then(function(){let d=new a(o);return r.name&&(d.name=r.name),us(d,r),t.associations.set(d,{materials:e}),r.extensions&&Yr(s,d,r),d})}createUniqueName(e){let t=en.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[Nt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Um(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=eM(l),d=s[h];if(d)a.push(d.promise);else{let u;l.extensions&&l.extensions[Nt.KHR_DRACO_MESH_COMPRESSION]?u=r(l):u=Um(new Ze,l,t),l.mode===Ii.TRIANGLE_STRIP?u=u.then(f=>pf(f,wc)):l.mode===Ii.TRIANGLE_FAN&&(u=u.then(f=>pf(f,Ya))),s[h]={primitive:l,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?Z1(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],d=[];for(let f=0,g=h.length;f<g;f++){let y=h[f],m=a[f],p,b=l[f];if(m.mode===Ii.TRIANGLES||m.mode===Ii.TRIANGLE_STRIP||m.mode===Ii.TRIANGLE_FAN||m.mode===void 0){let _=r.isSkinnedMesh===!0,x=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");_&&x===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=_&&x?new Go(y,b):new J(y,b),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(m.mode===Ii.LINES)p=new On(y,b);else if(m.mode===Ii.LINE_STRIP)p=new tn(y,b);else if(m.mode===Ii.LINE_LOOP)p=new Wo(y,b);else if(m.mode===Ii.POINTS)p=new Wn(y,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Q1(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),us(p,r),m.extensions&&Yr(s,p,m),t.assignFinalMaterial(p),d.push(p)}for(let f=0,g=d.length;f<g;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return r.extensions&&Yr(s,d[0],r),d[0];let u=new ct;r.extensions&&Yr(s,u,r),t.associations.set(u,{meshes:e});for(let f=0,g=d.length;f<g;f++)u.add(d[f]);return u})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Kt(ei.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new as(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),us(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let d=a[l];if(d){o.push(d);let u=new gt;r!==null&&u.fromArray(r.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Vo(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let d=0,u=s.channels.length;d<u;d++){let f=s.channels[d],g=s.samplers[f.sampler],y=f.target,m=y.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,b=s.parameters!==void 0?s.parameters[g.output]:g.output;y.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",b)),l.push(g),h.push(y))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(d){let u=d[0],f=d[1],g=d[2],y=d[3],m=d[4],p=[];for(let _=0,x=u.length;_<x;_++){let E=u[_],S=f[_],C=g[_],v=y[_],w=m[_];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let I=n._createAnimationTracks(E,S,C,v,w);if(I)for(let F=0;F<I.length;F++)p.push(I[F])}let b=new oc(r,void 0,p);return us(b,s),b})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],d=l[1],u=l[2];u!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(u,nM)});for(let f=0,g=d.length;f<g;f++)h.add(d[f]);if(h.userData.pivot!==void 0&&d.length>0){let f=h.userData.pivot,g=d[0];h.pivot=new R().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],g.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new Fa:l.length>1?h=new ct:l.length===1?h=l[0]:h=new Yt,h!==l[0])for(let d=0,u=l.length;d<u;d++)h.add(l[d]);if(r.name&&(h.userData.name=r.name,h.name=a),us(h,r),r.extensions&&Yr(n,h,r),r.matrix!==void 0){let d=new gt;d.fromArray(r.matrix),h.applyMatrix4(d)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let d=s.associations.get(h);s.associations.set(h,{...d})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new ct;n.name&&(r.name=s.createUniqueName(n.name)),us(r,n),n.extensions&&Yr(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,d=c.length;h<d;h++){let u=c[h];u.parent!==null?r.add(Im(u)):r.add(u)}let l=h=>{let d=new Map;for(let[u,f]of s.associations)(u instanceof Vn||u instanceof Sn)&&d.set(u,f);return h.traverse(u=>{let f=s.associations.get(u);f!=null&&d.set(u,f)}),d};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}cr[r.path]===cr.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let h;switch(cr[r.path]){case cr.weights:h=Cs;break;case cr.rotation:h=Ps;break;case cr.translation:case cr.scale:h=er;break;default:n.itemSize===1?h=Cs:h=er;break}let d=s.interpolation!==void 0?J1[s.interpolation]:Pr,u=this._getArrayFromAccessor(n);for(let f=0,g=c.length;f<g;f++){let y=new h(c[f]+"."+cr[r.path],t.array,u,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),a.push(y)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=zf(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ps?Hf:su;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function iM(i,e,t){let n=e.attributes,s=new xn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new R(c[0],c[1],c[2]),new R(l[0],l[1],l[2])),o.normalized){let h=zf(io[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new R,c=new R;for(let l=0,h=r.length;l<h;l++){let d=r[l];if(d.POSITION!==void 0){let u=t.json.accessors[d.POSITION],f=u.min,g=u.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),u.normalized){let y=zf(io[u.componentType]);c.multiplyScalar(y)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new ii;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Um(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=kf[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return Rt.workingColorSpace!==Zn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Rt.workingColorSpace}" not supported.`),us(i,e),iM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?$1(i,e.targets,t):i})}var lr=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var b=new Uint8Array(p.length),_=0;_<p.length;++_){var x=p.charCodeAt(_);b[_]=x>96?x-97:x>64?x-39:x+4}for(var E=0,_=0;_<p.length;++_)b[E++]=b[_]<60?n[b[_]]:(b[_]-60)*64+b[++_];return b.buffer.slice(0,E)}function c(p,b,_,x,E,S,C){var v=p.exports.sbrk,w=x+3&-4,I=v(w*E),F=v(S.length),H=new Uint8Array(p.exports.memory.buffer);H.set(S,F);var z=b(I,x,E,F,S.length);if(z==0&&C&&C(I,w,E),_.set(H.subarray(I,I+x*E)),v(I-v(0)),z!=0)throw new Error("Malformed buffer data: "+z)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],u=0;function f(p){var b={object:new Worker(p),pending:0,requests:{}};return b.object.onmessage=function(_){var x=_.data;b.pending-=x.count,b.requests[x.id][x.action](x.value),delete b.requests[x.id]},b}function g(p){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),_=new Blob([b],{type:"text/javascript"}),x=URL.createObjectURL(_),E=d.length;E<p;++E)d[E]=f(x);for(var E=p;E<d.length;++E)d[E].object.postMessage({});d.length=p,URL.revokeObjectURL(x)}function y(p,b,_,x,E){for(var S=d[0],C=1;C<d.length;++C)d[C].pending<S.pending&&(S=d[C]);return new Promise(function(v,w){var I=new Uint8Array(_),F=++u;S.pending+=p,S.requests[F]={resolve:v,reject:w},S.object.postMessage({id:F,count:p,size:b,source:I,mode:x,filter:E},[I.buffer])})}function m(p){var b=p.data;self.ready.then(function(_){if(!b.id)return self.close();try{var x=new Uint8Array(b.count*b.size);c(_,_.exports[b.mode],x,b.count,b.size,b.source,_.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:x},[x.buffer])}catch(E){self.postMessage({id:b.id,count:b.count,action:"reject",value:E})}})}return{ready:a,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,b,_,x,E){c(r,r.exports.meshopt_decodeVertexBuffer,p,b,_,x,r.exports[l[E]])},decodeIndexBuffer:function(p,b,_,x){c(r,r.exports.meshopt_decodeIndexBuffer,p,b,_,x)},decodeIndexSequence:function(p,b,_,x){c(r,r.exports.meshopt_decodeIndexSequence,p,b,_,x)},decodeGltfBuffer:function(p,b,_,x,E,S){c(r,r.exports[h[E]],p,b,_,x,r.exports[l[S]])},decodeGltfBufferAsync:function(p,b,_,x,E){return d.length>0?y(p,b,_,h[x],l[E]):a.then(function(){var S=new Uint8Array(p*b);return c(r,r.exports[h[x]],S,p,b,_,r.exports[l[E]]),S})}}})();var fs=class extends Un{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Wt;e.deleteAttribute("uv");let t=new nt({side:wn}),n=new nt,s=new qn(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new J(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Fr(e,n,6),o=new Yt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let c=new J(e,so(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new J(e,so(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new J(e,so(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new J(e,so(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let u=new J(e,so(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let f=new J(e,so(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function so(i){return new rc({color:0,emissive:16777215,emissiveIntensity:i})}var Jr=document.getElementById("roboHandCanvas"),Bm={show(){},grab(){},release(){}};if(Jr&&!window.SAFE_MODE)try{Bm=sM()}catch{}window.roboHand=Bm;function sM(){let i=new oi({canvas:Jr,alpha:!0,antialias:!0});i.setClearColor(0,0),i.toneMapping=Qn;let e=new Un,t=new Pi(i);e.environment=t.fromScene(new fs,.04).texture;let n=new Kt(35,1.6,.1,100);n.position.set(0,0,10),n.lookAt(0,0,0),e.add(new Gr(12374783,1053466,.6));let s=new $n(16777215,1.6);s.position.set(-3,5,8),e.add(s);let r=new qn(16747036,30,14);r.position.set(-2,-1,3),e.add(r);let a=new qn(3718648,18,14);a.position.set(3,2,2),e.add(a);let o=new nt({color:12831186,metalness:.95,roughness:.22}),c=new nt({color:9279139,metalness:.85,roughness:.38}),l=new nt({color:1777446,metalness:.55,roughness:.42}),h=new nt({color:2293640,emissive:2293640,emissiveIntensity:2.2}),d=new nt({color:16747036,emissive:16747036,emissiveIntensity:2.4}),u=new nt({color:16724016,emissive:16724016,emissiveIntensity:2.4}),f=new ct;e.add(f);let g=new ct;g.position.set(0,-.95,-.3),f.add(g);let y=new J(new Wt(1.05,1,.3),c);g.add(y);let m=new J(new Wt(.95,.85,.08),l);m.position.z=-.18,g.add(m);let p=new J(new sn(.22,.22,.05,24),l);p.rotation.x=Math.PI/2,p.position.set(0,0,.16),g.add(p);let b=new J(new Dt(.07,16,12),u);b.position.set(0,0,.2),g.add(b);let _=[];[[-.38,.92],[-.13,1],[.13,.97],[.38,.85]].forEach(([Me,Ce],dt)=>{let ee=new ct;ee.position.set(Me,.5,.02),g.add(ee);let fe=[];[.42,.3,.24].forEach((Ee,we)=>{let Pe=Ee*Ce,Ge=new J(new Dt(.1-we*.012,18,12),o);if(ee.add(Ge),we===0){let Bt=new J(new Dt(.035,10,8),dt%2?d:h);Bt.position.set(0,0,.1),ee.add(Bt)}let et=new J(new sn(.075-we*.01,.085-we*.01,Pe,14),we===1?l:c);et.position.y=Pe/2,ee.add(et);let lt=new J(new Wt(.1,Pe*.7,.03),o);lt.position.set(0,Pe/2,-.08),ee.add(lt),fe.push(ee);let N=new ct;N.position.y=Pe,ee.add(N),ee=N});let _e=new J(new Dt(.06,12,10),o);ee.add(_e),_.push(fe)});let x=new ct;x.position.set(-.55,-.15,.08),x.rotation.z=.9,g.add(x);let E=[];{let Me=x;[.4,.3].forEach((Ce,dt)=>{Me.add(new J(new Dt(.11,16,12),o));let ee=new J(new sn(.08,.09,Ce,14),dt?c:l);ee.position.y=Ce/2,Me.add(ee),E.push(Me);let fe=new ct;fe.position.y=Ce,Me.add(fe),Me=fe}),Me.add(new J(new Dt(.065,12,10),o))}let S=new J(new sn(.42,.46,.5,28),o);S.position.y=-.72,g.add(S);let C=new J(new sn(.5,.62,7,28),l);C.position.y=-4.4,g.add(C),[-1.4,-2.6].forEach(Me=>{let Ce=new J(new As(.55,.05,10,32),o);Ce.rotation.x=Math.PI/2,Ce.position.y=Me,g.add(Ce);let dt=new J(new Dt(.06,10,8),Me>-2?h:u);dt.position.set(.3,Me,.48),g.add(dt)});let v=document.createElement("canvas");v.width=256,v.height=128;let w=v.getContext("2d"),I=new gn(v),F=new J(new Bn(.95,.48),new At({map:I,transparent:!0}));F.position.set(.05,-1.95,.6),F.rotation.x=-.15,g.add(F);let H=new J(new Wt(1.05,.58,.06),o);H.position.set(.05,-1.95,.55),H.rotation.x=-.15,g.add(H);let z=new J(new Wt(.62,.62,.62),new nt({color:16751918,emissive:16742936,emissiveIntensity:1.1,transparent:!0,opacity:.78,metalness:.2,roughness:.15})),U=new On(new Ur(z.geometry),new Qt({color:16769712}));z.add(U),z.position.set(0,0,.25),f.add(z),z.visible=!1,f.scale.setScalar(.78);let V={x:-1e4,y:-1e4},K=0,Y=0;window.addEventListener("mousemove",Me=>{V.x=Me.clientX,V.y=Me.clientY},{passive:!0});let de=!1,Z=0,le=performance.now(),ce=0,Xe=0,Le=[],ft=new R,xt=new R,_t=!1;function te(Me,Ce){let dt=Jr.getBoundingClientRect(),fe=new R((Me-dt.left)/dt.width*2-1,-((Ce-dt.top)/dt.height)*2+1,.5).unproject(n).sub(n.position).normalize(),_e=-n.position.z/fe.z;return n.position.clone().addScaledVector(fe,_e)}function re(){let Me=Jr.getBoundingClientRect();return te(Me.right-Me.width*.055,Me.bottom-Me.height*.16)}function Ne(Me){w.clearRect(0,0,256,128),w.fillStyle="rgba(4,20,28,0.92)",w.fillRect(0,0,256,128),w.strokeStyle="#38e1ff",w.lineWidth=3,w.strokeRect(3,3,250,122);for(let Ce=0;Ce<14;Ce++){let dt=8+44*Math.abs(Math.sin(Me*3+Ce*.7));w.fillStyle=Ce%4?"#22d3ee":"#4ade80",w.fillRect(14+Ce*16,92-dt,11,dt)}w.fillStyle=_t?"#ffb35c":"#4ade80",w.beginPath(),w.arc(232,110,5,0,Math.PI*2),w.fill(),w.fillStyle="#7df3ff",w.font="bold 15px monospace",w.fillText("FAST RAY",14,114),I.needsUpdate=!0}function ht(Me){if(!de){Z=0;return}let Ce=Math.min(.05,(Me-le)/1e3),dt=Me/1e3;le=Me;let ee=Jr.clientWidth,fe=Jr.clientHeight,_e=Math.min(2,window.devicePixelRatio||1);i.getPixelRatio()!==_e&&i.setPixelRatio(_e);let Ee=i.getSize(new he);if((Ee.x!==ee||Ee.y!==fe)&&(i.setSize(ee,fe,!1),n.aspect=ee/Math.max(1,fe),n.updateProjectionMatrix()),Le.length){let Pe=Le[0];if(Pe.t=(Pe.t||0)+Ce,Pe.kind==="move"){Pe.from||(Pe.from=ft.clone());let Ge=Math.min(1,Pe.t/Pe.dur),et=Ge<.5?2*Ge*Ge:1-Math.pow(-2*Ge+2,2)/2;xt.lerpVectors(Pe.from,Pe.to,et)}Pe.kind==="grip"&&(Xe=Pe.value,Pe.value?_t=!0:_t=!1),Pe.t>=(Pe.dur||0)&&Le.shift()}ft.lerp(xt,Math.min(1,Ce*14));{let Pe=ft.clone().project(n),Ge=Jr.getBoundingClientRect(),et=Ge.left+(Pe.x+1)/2*Ge.width,lt=Ge.top+(1-Pe.y)/2*Ge.height,N=Math.hypot(V.x-et,V.y-lt)<150&&Le.length===0;K=N?K+Ce:0,Y+=(K>.6||Y>.05&&N?1-Y:-Y)*Math.min(1,Ce*5)}f.position.copy(ft).add(new R(1.6*Y,-1.1*Y+Math.sin(dt*1.6)*.03,0));let we=Math.atan2(ft.y-re().y+6,ft.x-re().x-4);f.rotation.set(.15+Math.sin(dt*.9)*.03,-.35,we-Math.PI/2+.2),ce+=(Xe-ce)*Math.min(1,Ce*9),_.forEach((Pe,Ge)=>Pe.forEach((et,lt)=>{et.rotation.x=ce*(lt===0?.85:.75)+Math.sin(dt*2+Ge+lt)*.02*(1-ce)})),E.forEach((Pe,Ge)=>{Pe.rotation.x=ce*(Ge?.6:.35),Pe.rotation.y=-ce*.4}),z.visible=_t&&ce>.5,z.rotation.y+=Ce*.8,z.rotation.x=.4,Ne(dt),i.render(e,n),Z=requestAnimationFrame(ht)}return ft.copy(re()),xt.copy(ft),{show(Me){de=Me,Me&&(ft.copy(re()),xt.copy(ft),Le=[],_t=!1,Xe=0,Z||(le=performance.now(),Z=requestAnimationFrame(ht)))},grab(Me,Ce,dt,ee,fe){let _e=te(Me,Ce),Ee=te(dt,ee);Le=[{kind:"grip",value:0,dur:.05},{kind:"move",to:_e,dur:.45},{kind:"grip",value:1,dur:.22},{kind:"move",to:Ee,dur:.55}],fe&&Le.push({kind:"grip",value:0,dur:.3},{kind:"move",to:re(),dur:.6})},release(){Le=[{kind:"grip",value:0,dur:.25},{kind:"move",to:re(),dur:.5}]}}}var _n=window.crateGalaxy={mounted:!1,mode:"off",stars:0},un=null,ur=null,ci=null,ro=null,Hm=null,Os,ps,au=0,Rn=[],fr=new Map,$r="",oo="",Nc=0,co=-1,zm=()=>{},Gm=()=>{},Vm=()=>{},Fc={i:-1,t:0},hr=null,ao=null,dr=null,Zr=null,ou=null,Us=!1,bt={yaw:.6,pitch:.35,dist:3.4,target:new R,goal:new R,tour:!1,tourT:0,tourI:0},ru=new R;function qf(i){let e=2166136261;for(let t=0;t<i.length;t++)e^=i.charCodeAt(t),e=Math.imul(e,16777619);return(e>>>0)%1e4/1e4}var rM=i=>i<0?-1:i>=12?(i%12+3)%12:i%12,aM=i=>(rM(i)*7%12+7)%12+1;function lu(i){let e=new De;return i==null||i<0?e.setHSL(0,0,.55):e.setHSL((aM(i)-1)*30/360,.75,i>=12?.58:.68)}function oM(i,e){if(!i||!e||!i.tb||!e.tb)return 0;let t=0;for(let c=0;c<8;c++)t+=(i.tb[c]-e.tb[c])**2;let n=0,s=0,r=0;for(let c=0;c<12;c++)n+=(i.ch?.[c]||0)**2,s+=(e.ch?.[c]||0)**2,r+=(i.ch?.[c]||0)*(e.ch?.[c]||0);let a=n>0&&s>0?r/Math.sqrt(n*s):.5,o=i.bpm>0&&e.bpm>0?Math.abs(Math.log2(i.bpm/e.bpm)):.5;return o=Math.min(o,Math.abs(o-1)),.45*Math.exp(-t*4)+.35*a+.2*Math.exp(-o*8)}function cM(i){let e=i.map(s=>{let r=s.tb||[.3,.4,.2,.3,.4,.2,.5,1],a=(s.lufs??-14)/10+r[6]*1.2,o=r[0]*.7+r[1]*.3,c=(s.k>=12?-.6:.6)+(r[5]-r[3])*1.5;return[a,o,c]}),t=[1e9,1e9,1e9],n=[-1e9,-1e9,-1e9];return e.forEach(s=>s.forEach((r,a)=>{t[a]=Math.min(t[a],r),n[a]=Math.max(n[a],r)})),e.map((s,r)=>{let a=s.map((l,h)=>n[h]-t[h]>1e-6?((l-t[h])/(n[h]-t[h])-.5)*2:0),o=qf(i[r].p||String(r)),c=qf((i[r].p||"")+"#");return new R(a[0]+(o-.5)*.12,a[1]+(c-.5)*.12,a[2]+(o-c)*.12)})}function lM(){let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.18,"rgba(255,255,255,0.85)"),t.addColorStop(.45,"rgba(255,255,255,0.22)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64);let n=new gn(i);return n.colorSpace=zt,n}var hM=`attribute float size; attribute vec3 color; attribute float alpha; varying vec3 vC; varying float vA;
  uniform float uScale; uniform float uTime; attribute float phase;
  void main() { vC = color; vA = alpha * (0.82 + 0.18 * sin(uTime * 1.7 + phase * 6.283)); vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = size * uScale / -mv.z; gl_Position = projectionMatrix * mv; }`,uM=`uniform sampler2D uTex; varying vec3 vC; varying float vA;
  void main() { vec4 t = texture2D(uTex, gl_PointCoord); gl_FragColor = vec4(vC * t.rgb, t.a * vA); }`;function dM(){Os=new Un,ps=new Kt(50,1,.01,100);let i=1400,e=new Float32Array(i*3),t=new Float32Array(i*3),n=new Float32Array(i),s=new Float32Array(i),r=new Float32Array(i);for(let u=0;u<i;u++){let f=2.2+Math.random()*4,g=Math.random()*Math.PI*2,y=(Math.random()-.5)*Math.PI;e.set([f*Math.cos(g)*Math.cos(y),f*Math.sin(y)*.6,f*Math.sin(g)*Math.cos(y)],u*3);let m=new De().setHSL(.55+Math.random()*.35,.6,.5);t.set([m.r,m.g,m.b],u*3),n[u]=.015+Math.random()*.035,s[u]=.08+Math.random()*.22,r[u]=Math.random()}ou=new Wn(jf(e,t,n,s,r),Xf()),Os.add(ou),dr=new J(new ic(.09,.1,64),new At({color:16777215,transparent:!0,opacity:.85,side:An,blending:vn,depthWrite:!1})),dr.visible=!1,Os.add(dr);let a=40,o=new Float32Array(a*3),c=new Float32Array(a*3).fill(1),l=new Float32Array(a).fill(.014),h=new Float32Array(a).fill(.9),d=new Float32Array(a);for(let u=0;u<a;u++)d[u]=u/a;Zr=new Wn(jf(o,c,l,h,d),Xf()),Zr.visible=!1,Os.add(Zr),ao=new On(new Ze,new Qt({color:10406911,transparent:!0,opacity:.35,blending:vn,depthWrite:!1})),Os.add(ao)}var Vf=null;function Xf(){return Vf=Vf||lM(),new rn({uniforms:{uTex:{value:Vf},uScale:{value:300},uTime:{value:0}},vertexShader:hM,fragmentShader:uM,transparent:!0,depthWrite:!1,blending:vn})}function jf(i,e,t,n,s){let r=new Ze;return r.setAttribute("position",new Et(i,3)),r.setAttribute("color",new Et(e,3)),r.setAttribute("size",new Et(t,1)),r.setAttribute("alpha",new Et(n,1)),r.setAttribute("phase",new Et(s,1)),r}function Wm(){if(!Os)return;hr&&(Os.remove(hr),hr.geometry.dispose(),hr.material.dispose(),hr=null);let i=Rn.length;if(_n.stars=i,!i)return;let e=new Float32Array(i*3),t=new Float32Array(i*3),n=new Float32Array(i),s=new Float32Array(i),r=new Float32Array(i);Rn.forEach((a,o)=>{e.set([a.pos.x,a.pos.y,a.pos.z],o*3);let c=lu(a.k);t.set([c.r,c.g,c.b],o*3),n[o]=.07+(a.fit??50)/100*.15+(a.st?.04:0),s[o]=a.dim?.15:.75+(a.st?.25:0),r[o]=qf(a.p||String(o))}),hr=new Wn(jf(e,t,n,s,r),Xf()),Os.add(hr),hu()}function hu(){if(!ao)return;let i=fr.get($r)||fr.get(oo),e=[];i&&Rn.filter(t=>t!==i).map(t=>[t,oM(i,t)]).sort((t,n)=>n[1]-t[1]).slice(0,5).forEach(([t])=>e.push(i.pos.x,i.pos.y,i.pos.z,t.pos.x,t.pos.y,t.pos.z)),ao.geometry.dispose(),ao.geometry=new Ze,ao.geometry.setAttribute("position",new mt(e,3))}function fM(){let i=Math.cos(bt.pitch);return new R(Math.sin(bt.yaw)*i,Math.sin(bt.pitch),Math.cos(bt.yaw)*i).multiplyScalar(bt.dist).add(bt.target)}function Yf(i,e,t){return ru.copy(i).project(ps),{x:(ru.x*.5+.5)*e,y:(-ru.y*.5+.5)*t,z:ru.z}}function cu(i,e,t){let n=i.clone().sub(bt.target),s=Math.cos(bt.yaw),r=Math.sin(bt.yaw),a=Math.cos(bt.pitch),o=Math.sin(bt.pitch),c=n.x*s-n.z*r,l=n.x*r+n.z*s,h=n.y*a-l*o,d=n.y*o+l*a,u=bt.dist-d,f=t*.9/Math.max(.2,u);return{x:e/2+c*f,y:t/2-h*f,z:u>.05?.5:2,s:f}}var Kf=performance.now();function qm(){if(!_n.mounted||(au=requestAnimationFrame(qm),!un.offsetParent))return;let i=performance.now(),e=Math.min(.05,(i-Kf)/1e3);Kf=i;let t=un.clientWidth,n=un.clientHeight;if(!t||!n)return;if(bt.tour&&Rn.length){if(bt.tourT+=e,bt.tourT>3.5){bt.tourT=0;let a=Rn.filter(o=>!o.dim).sort((o,c)=>(c.fit??0)-(o.fit??0)).slice(0,8);a.length&&(bt.tourI=(bt.tourI+1)%a.length,bt.goal.copy(a[bt.tourI].pos),co=Rn.indexOf(a[bt.tourI]))}bt.yaw+=e*.12}else bt.yaw+=e*.02;if(bt.target.lerp(bt.goal,1-Math.pow(.02,e)),Us)return pM(t,n,i/1e3);(ci.domElement.width!==Math.round(t*ci.getPixelRatio())||ci.domElement.height!==Math.round(n*ci.getPixelRatio()))&&(ci.setSize(t,n,!1),ro.setSize(t,n),ps.aspect=t/n,ps.updateProjectionMatrix()),ps.position.copy(fM()),ps.lookAt(bt.target);let s=i/1e3;[hr,ou,Zr].forEach(a=>{a&&(a.material.uniforms.uTime.value=s,a.material.uniforms.uScale.value=n/(2*Math.tan(ei.degToRad(ps.fov/2))))}),ou.rotation.y=s*.01;let r=fr.get(oo);if(dr.visible=Zr.visible=!!r,r){dr.position.copy(r.pos),dr.quaternion.copy(ps.quaternion);let a=1+Nc*1.6+.15*Math.sin(s*4);dr.scale.setScalar(a),dr.material.color.copy(lu(r.k));let o=Zr.geometry.attributes.position,c=Zr.geometry.attributes.phase;for(let l=0;l<o.count;l++){let h=c.array[l]*Math.PI*2+s*(.8+Nc*3),d=.12+.05*Math.sin(s*2+l)+Nc*.08;o.setXYZ(l,r.pos.x+Math.cos(h)*d,r.pos.y+Math.sin(h*1.3)*d*.5,r.pos.z+Math.sin(h)*d)}o.needsUpdate=!0}ro.render(),Xm(t,n,a=>Yf(a,t,n))}function pM(i,e,t){let n=un.getContext("2d"),s=Math.min(2,window.devicePixelRatio||1);un.width!==Math.round(i*s)&&(un.width=Math.round(i*s),un.height=Math.round(e*s)),n.setTransform(s,0,0,s,0,0),n.clearRect(0,0,i,e),n.fillStyle="#04060b",n.fillRect(0,0,i,e),Rn.map(a=>({b:a,p:cu(a.pos,i,e)})).sort((a,o)=>o.p.s-a.p.s).forEach(({b:a,p:o})=>{let c=Math.max(1.5,(3+(a.fit??50)/100*6)*o.s/(e*.3)),l=lu(a.k);n.globalAlpha=a.dim?.15:.9,n.fillStyle=`rgb(${l.r*255|0},${l.g*255|0},${l.b*255|0})`,n.beginPath(),n.arc(o.x,o.y,c,0,Math.PI*2),n.fill(),a.p===oo&&(n.strokeStyle="#fff",n.lineWidth=1.5,n.beginPath(),n.arc(o.x,o.y,c+4+Nc*8,0,Math.PI*2),n.stroke())}),n.globalAlpha=1,Xm(i,e,a=>cu(a,i,e),n)}function Xm(i,e,t,n){let s=n;if(!s){let d=Math.min(2,window.devicePixelRatio||1);(ur.width!==Math.round(i*d)||ur.height!==Math.round(e*d))&&(ur.width=Math.round(i*d),ur.height=Math.round(e*d)),s=ur.getContext("2d"),s.setTransform(d,0,0,d,0,0),s.clearRect(0,0,i,e)}let r=[],a=(d,u,f,g,y)=>{s.font=(y?"600 ":"")+Math.max(9,Math.min(12,i/90))+"px system-ui, sans-serif";let m=s.measureText(d).width+10,p=16;u=Math.max(4,Math.min(i-m-4,u)),f=Math.max(4,Math.min(e-p-4,f));for(let b=0;b<6&&r.some(_=>u<_.x+_.w&&_.x<u+m&&f<_.y+_.h&&_.y<f+p);b++)f+=p+2;r.some(b=>u<b.x+b.w&&b.x<u+m&&f<b.y+b.h&&b.y<f+p)||f>e-p-4||(r.push({x:u,y:f,w:m,h:p}),s.fillStyle="rgba(4,6,11,0.72)",s.fillRect(u,f,m,p),s.strokeStyle=g,s.globalAlpha=.6,s.strokeRect(u+.5,f+.5,m-1,p-1),s.globalAlpha=1,s.fillStyle="#e5e7eb",s.fillText(d,u+5,f+12))},o=Rn[co],c=fr.get(oo),l=fr.get($r),h=[];o&&h.push([o,!0]),c&&c!==o&&h.push([c,!0]),l&&l!==o&&l!==c&&h.push([l,!0]),Rn.filter(d=>!d.dim&&!h.some(u=>u[0]===d)).sort((d,u)=>(u.fit??0)-(d.fit??0)).slice(0,6).forEach(d=>h.push([d,!1])),h.forEach(([d,u])=>{let f=t(d.pos);if(f.z>1||f.z<-1)return;let g="#"+lu(d.k).getHexString();a((d===c?"\u25B6 ":"")+d.n+(u?`  \xB7  ${Math.round(d.bpm||0)} BPM \xB7 ${d.keyName||""} \xB7 fit ${d.fit??"?"}`:""),f.x+10,f.y-8,g,u)}),s.font="600 9px system-ui, sans-serif",s.fillStyle="rgba(156,163,175,0.7)",s.fillText("ENERGY \u27F6",i-70,e-8),s.save(),s.translate(10,70),s.rotate(-Math.PI/2),s.fillText("BRIGHTER \u27F6",0,0),s.restore(),s.fillText("DARK \u25C2 MOOD \u25B8 BRIGHT",10,e-8),Rn.length||(s.font="13px system-ui, sans-serif",s.fillStyle="#9ca3af",s.textAlign="center",s.fillText("Add a folder of beats to see your galaxy",i/2,e/2),s.textAlign="left")}function Wf(i,e){let t=un.clientWidth,n=un.clientHeight,s=-1,r=484;return Rn.forEach((a,o)=>{let c=Us?cu(a.pos,t,n):Yf(a.pos,t,n);if(c.z>1)return;let l=(c.x-i)**2+(c.y-e)**2;a.p===$r&&(l*=.35),l<r&&(r=l,s=o)}),s}function km(){let i=null,e=0,t=n=>{let s=un.getBoundingClientRect();return[n.clientX-s.left,n.clientY-s.top]};un.addEventListener("pointerdown",n=>{i={x:n.clientX,y:n.clientY,shift:n.shiftKey},e=0,un.setPointerCapture(n.pointerId),bt.tour=!1}),un.addEventListener("pointermove",n=>{if(i){let o=n.clientX-i.x,c=n.clientY-i.y;if(i.x=n.clientX,i.y=n.clientY,e+=Math.abs(o)+Math.abs(c),i.shift){let l=new R(Math.cos(bt.yaw),0,-Math.sin(bt.yaw));bt.goal.addScaledVector(l,-o*.004*bt.dist).add(new R(0,c*.004*bt.dist,0))}else bt.yaw-=o*.006,bt.pitch=Math.max(-1.3,Math.min(1.3,bt.pitch+c*.005));return}let[s,r]=t(n),a=Wf(s,r);a!==co&&(co=a,un.style.cursor=a>=0?"pointer":"grab",Gm(a>=0?Rn[a]:null))}),un.addEventListener("pointerup",n=>{let s=e>4;if(i=null,s||performance.now()-Fc.t<450)return;let[r,a]=t(n),o=Wf(r,a);o>=0&&(Fc={i:o,t:performance.now()},$r=Rn[o].p,bt.goal.copy(Rn[o].pos),hu(),zm(Rn[o]))}),un.addEventListener("dblclick",n=>{let[s,r]=t(n),a=performance.now()-Fc.t<600&&Fc.i>=0?Fc.i:Wf(s,r);a>=0?Vm(Rn[a]):_n.resetView()}),un.addEventListener("wheel",n=>{n.preventDefault(),bt.dist=Math.max(.4,Math.min(9,bt.dist*(n.deltaY>0?1.1:1/1.1)))},{passive:!1})}_n.mount=(i,e,t={})=>{if(!(_n.mounted&&un===i)){if(un=i,ur=e,_n.mounted=!0,Us=!!t.flat,!Us&&!ci){try{ci=new oi({canvas:un,antialias:!0,alpha:!1,powerPreference:"high-performance"})}catch{ci=null}!ci||!ci.getContext()?(ci=null,Us=!0):(ci.setPixelRatio(Math.min(1.5,window.devicePixelRatio||1)),ci.setClearColor(263691,1),dM(),Wm(),ro=new ar(ci),ro.addPass(new or(Os,ps)),Hm=new Wi(new he(256,256),.9,.55,.15),ro.addPass(Hm),ro.addPass(new no),km())}else Us&&!_n._bound2d&&(_n._bound2d=!0,km());_n.mode=Us?"2d":"webgl",un.dataset.mode=_n.mode,ur&&(ur.style.display=Us?"none":""),cancelAnimationFrame(au),Kf=performance.now(),au=requestAnimationFrame(qm)}};_n.unmount=()=>{_n.mounted=!1,cancelAnimationFrame(au)};_n.setBeats=i=>{let e=cM(i);Rn=i.map((t,n)=>Object.assign({},t,{pos:e[n]})),fr=new Map(Rn.map(t=>[t.p,t])),_n.stars=Rn.length,co>=Rn.length&&(co=-1),Wm()};_n.setNow=(i,e)=>{i!==oo&&(oo=i||"",hu()),Nc=Math.max(0,Math.min(1,e||0))};_n.setSelected=i=>{if(i===$r)return;$r=i||"";let e=fr.get($r);e&&bt.goal.copy(e.pos),hu()};_n.onPick=i=>{zm=i};_n.onHover=i=>{Gm=i};_n.onPlay=i=>{Vm=i};_n.tour=i=>(bt.tour=i===void 0?!bt.tour:!!i,bt.tourT=9,bt.tour);_n.resetView=()=>{bt.yaw=.6,bt.pitch=.35,bt.dist=3.4,bt.goal.set(0,0,0),bt.tour=!1};_n.starScreen=i=>{let e=fr.get(i);if(!e||!un)return null;let t=un.clientWidth,n=un.clientHeight;return Us?cu(e.pos,t,n):ps?Yf(e.pos,t,n):null};var Uc=new R;function Li(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Uc.copy(e),Uc[n]=0,Uc.normalize();let l=.5*a/(a+o),h=1-Uc.angleTo(i)/c;return Math.sign(Uc[t])===1?h*l:o/(a+o)+l+l*(1-h)}var ms=class i extends Wt{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new R,l=new R,h=new R(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,g=d.length/6,y=new R,m=.5/a;for(let p=0,b=0;p<d.length;p+=3,b+=2)switch(c.fromArray(d,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),d[p+0]=h.x*Math.sign(c.x)+l.x*r,d[p+1]=h.y*Math.sign(c.y)+l.y*r,d[p+2]=h.z*Math.sign(c.z)+l.z*r,u[p+0]=l.x,u[p+1]=l.y,u[p+2]=l.z,Math.floor(p/g)){case 0:y.set(1,0,0),f[b+0]=Li(y,l,"z","y",r,n),f[b+1]=1-Li(y,l,"y","z",r,t);break;case 1:y.set(-1,0,0),f[b+0]=1-Li(y,l,"z","y",r,n),f[b+1]=1-Li(y,l,"y","z",r,t);break;case 2:y.set(0,1,0),f[b+0]=1-Li(y,l,"x","z",r,e),f[b+1]=Li(y,l,"z","x",r,n);break;case 3:y.set(0,-1,0),f[b+0]=1-Li(y,l,"x","z",r,e),f[b+1]=1-Li(y,l,"z","x",r,n);break;case 4:y.set(0,0,1),f[b+0]=1-Li(y,l,"x","y",r,e),f[b+1]=1-Li(y,l,"y","x",r,t);break;case 5:y.set(0,0,-1),f[b+0]=Li(y,l,"x","y",r,e),f[b+1]=1-Li(y,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var mM="/models3d/crate_rig.glb",Jf=null;function gM(){return Jf||(Jf=new Promise((i,e)=>{let t=new ds;t.setMeshoptDecoder(lr),t.load(mM,i,void 0,e)})),Jf}var fu="Fast Ray the Engineer",uu=fu,Zf=new Set;function Km(i){let e=i.trim().split(/\s+/);if(e.length<3&&i.length<14)return[i.toUpperCase(),""];let t=e.findIndex((n,s)=>s>0&&/^(the|da|tha|aka|a\.k\.a\.)$/i.test(n));return t<1&&(t=Math.ceil(e.length/2)),[e.slice(0,t).join(" ").toUpperCase(),e.slice(t).join(" ")]}function bM(i){let e=document.createElement("canvas");e.width=e.height=1024;let t=e.getContext("2d"),n=uo(31),[s,r]=Km(i);lo(t,s,512,r?440:512,Math.min(210,1500/Math.max(4,s.length)),li[0],n,-.1),r&&ho(t,r,512-Math.min(380,r.length*26),650,110,"#ffe600",n,-.06);let a=new gn(e);return a.colorSpace=zt,a.anisotropy=8,a.flipY=!1,a}function xM(i){let e=document.createElement("canvas");e.width=512,e.height=214;let t=e.getContext("2d");t.fillStyle="#f4f2ee",t.fillRect(0,0,512,214);let n=i.length>14?Km(i):[i,""];t.fillStyle="#16161a",t.textAlign="center",t.textBaseline="middle";let s=n[1]?70:Math.min(120,1100/Math.max(6,i.length));t.font=`italic ${s}px "Segoe Print", "Brush Script MT", "Segoe Script", cursive`,n[1]?(t.fillText(n[0].charAt(0)+n[0].slice(1).toLowerCase(),256,70),t.fillText(n[1],256,150)):t.fillText(i,256,112);let r=new gn(e);return r.colorSpace=zt,r}function _M(i){let e=document.createElement("canvas");e.width=2048,e.height=300;let t=e.getContext("2d"),n=uo(53);lo(t,i.toUpperCase(),1024,150,Math.min(190,3e3/Math.max(6,i.length)),li[2],n,-.02);let s=new gn(e);return s.colorSpace=zt,s.anisotropy=8,s}var li=[["#ff2e88","#ffd400","#00e5ff"],["#7cff00","#ff6a00","#8a2be2"],["#00f0ff","#ff00c8","#fff200"],["#ff4500","#00ff9c","#ffe066"],["#c400ff","#00d4ff","#ff9900"]];function uo(i){let e=i>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}var Ym='"Impact", "Arial Black", "Haettenschweiler", sans-serif';function Jm(i,e,t,n,s,r,a=120){i.fillStyle=s;for(let o=0;o<a;o++){let c=r()*Math.PI*2,l=Math.pow(r(),1.8)*n;i.globalAlpha=.15+r()*.35,i.fillRect(e+Math.cos(c)*l,t+Math.sin(c)*l,1.4,1.4)}i.globalAlpha=1}function lo(i,e,t,n,s,r,a,o=0){i.save(),i.translate(t,n),i.rotate(o),i.font=`${s}px ${Ym}`,i.textBaseline="middle",i.lineJoin="round";let c=e.split(""),l=0,h=[];c.forEach((g,y)=>{let m=i.measureText(g).width;h.push([l,(a()-.5)*s*.18,(a()-.5)*.18,g]),l+=m*.86});let d=l;i.translate(-d/2,0);let u=g=>h.forEach(([y,m,p,b])=>{i.save(),i.translate(y,m),i.rotate(p),g(b),i.restore()});for(let g=Math.round(s*.12);g>0;g-=2)u(y=>{i.fillStyle="#120018",i.fillText(y,g,g)});u(g=>{i.lineWidth=s*.22,i.strokeStyle="#05000a",i.strokeText(g,0,0)}),u(g=>{i.lineWidth=s*.11,i.strokeStyle=r[2],i.strokeText(g,0,0)});let f=i.createLinearGradient(0,-s/2,0,s/2);f.addColorStop(0,r[1]),f.addColorStop(.55,r[0]),f.addColorStop(1,r[0]),u(g=>{i.fillStyle=f,i.fillText(g,0,0)}),i.globalAlpha=.55,u(g=>{i.save(),i.beginPath(),i.rect(-s,-s*.55,s*3,s*.22),i.clip(),i.fillStyle="#fff",i.fillText(g,0,0),i.restore()}),i.globalAlpha=1;for(let g=0;g<c.length*.7;g++){let y=a()*d,m=s*(.2+a()*.6),p=s*(.03+a()*.04);i.fillStyle=r[0],i.fillRect(y,s*.32,p,m),i.beginPath(),i.arc(y+p/2,s*.32+m,p*.9,0,Math.PI*2),i.fill()}for(let g=0;g<3;g++){let y=a()*d,m=-s*.55+a()*s*.2,p=s*.12;i.fillStyle="#fff",i.beginPath();for(let b=0;b<8;b++){let _=b*Math.PI/4,x=b%2?p*.25:p;i.lineTo(y+Math.cos(_)*x,m+Math.sin(_)*x)}i.fill()}i.restore()}function ho(i,e,t,n,s,r,a,o=0){i.save(),i.translate(t,n),i.rotate(o),i.font=`italic ${s}px "Brush Script MT", "Segoe Script", cursive`,i.lineWidth=s*.08,i.strokeStyle=r,i.fillStyle=r,i.fillText(e,0,0),i.beginPath(),i.moveTo(0,s*.25),i.quadraticCurveTo(i.measureText(e).width*.5,s*.55,i.measureText(e).width*1.05,s*.1),i.stroke(),i.restore()}function yM(i,e,t,n,s,r,a){i.save(),i.translate(e,t),i.rotate(a),i.fillStyle="#e8172b",i.fillRect(-n/2,-s/2,n,s),i.fillStyle="#fff",i.fillRect(-n/2+4,-s/2+s*.36,n-8,s*.56),i.fillStyle="#fff",i.font=`bold ${s*.17}px Arial`,i.textAlign="center",i.fillText("HELLO",0,-s/2+s*.17),i.font=`${s*.09}px Arial`,i.fillText("my name is",0,-s/2+s*.29),ho(i,"Fast Ray",-n*.36,s*.18,s*.3,"#111",r,-.05),i.restore()}function du(i,e,t,n="silver",s=["BILLET","AUDIO"],r=!0){let a=document.createElement("canvas");a.width=i,a.height=e;let o=a.getContext("2d"),c=uo(t);if(n==="silver"){let d=o.createLinearGradient(0,0,i,e);d.addColorStop(0,"#9aa0a6"),d.addColorStop(.5,"#c9ced3"),d.addColorStop(1,"#8b9096"),o.fillStyle=d}else o.fillStyle=n==="black"?"#141416":n;o.fillRect(0,0,i,e);for(let d=0;d<e;d+=2)o.globalAlpha=.05+c()*.05,o.fillStyle=c()>.5?"#fff":"#000",o.fillRect(0,d,i,1);o.globalAlpha=1;for(let d=0;d<40;d++){o.strokeStyle=`rgba(0,0,0,${.1+c()*.2})`,o.lineWidth=.5+c(),o.beginPath();let u=c()*i,f=c()*e;o.moveTo(u,f),o.lineTo(u+(c()-.5)*60,f+(c()-.5)*20),o.stroke()}let l=li[t%li.length];for(let d=0;d<5;d++)Jm(o,c()*i,c()*e,30+c()*60,li[(t+d)%li.length][c()>.5?0:2],c,260);s.forEach((d,u)=>lo(o,d,i*(.32+.36*u)+(c()-.5)*i*.08,e*(.42+.22*u),Math.min(i/(d.length*.62),e*.32),li[(t+u*2)%li.length],c,(c()-.5)*.25)),r&&(ho(o,"Fast Ray",i*.06,e*.12,e*.09,l[2],c,-.08),ho(o,"B.A. '84",i*.66,e*.9,e*.08,"#ffffff",c,.05),yM(o,i*.86,e*.18,i*.13,e*.2,c,.12));let h=new gn(a);return h.colorSpace=zt,h.anisotropy=8,h}function jm(i,e,t){let n=document.createElement("canvas");n.width=n.height=512;let s=n.getContext("2d"),r=uo(t);s.fillStyle="#060606",s.beginPath(),s.arc(256,256,256,0,Math.PI*2),s.fill();for(let c=100;c<254;c+=1.5)s.strokeStyle=`rgba(255,255,255,${.015+r()*.035})`,s.beginPath(),s.arc(256,256,c,0,Math.PI*2),s.stroke();s.strokeStyle="rgba(255,255,255,0.12)",s.lineWidth=2,[140,190,225].forEach(c=>{s.beginPath(),s.arc(256,256,c,0,Math.PI*2),s.stroke()}),s.fillStyle=e,s.beginPath(),s.arc(256,256,92,0,Math.PI*2),s.fill(),s.fillStyle="rgba(0,0,0,0.75)",s.textAlign="center",s.font=`bold 20px ${Ym}`,s.fillText("BILLET AUDIO",256,200),s.font="bold 15px Arial";let a=(i||"\u2014 no record \u2014").slice(0,22);s.fillText(a,256,306),s.font="11px Arial",s.fillText("FAST RAY RECORDS \xB7 33\u2153",256,326),s.fillStyle="#ddd",s.beginPath(),s.arc(256,256,7,0,Math.PI*2),s.fill();let o=new gn(n);return o.colorSpace=zt,o}function vM(i){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d"),n=uo(i);t.fillStyle="#111",t.beginPath(),t.arc(256,256,256,0,Math.PI*2),t.fill(),lo(t,"FAST RAY",256,256,92,li[(i+1)%li.length],n,-.12);let s=new gn(e);return s.colorSpace=zt,s}function MM(){let i=document.createElement("canvas");i.width=1024,i.height=32;let e=i.getContext("2d");e.fillStyle="#b8bcc0",e.fillRect(0,0,1024,32);for(let n=0;n<3;n++)for(let s=0;s<180;s++)e.fillStyle="#2a2d31",e.fillRect(s*1024/180,3+n*10,2.4,6);let t=new gn(i);return t.wrapS=Qi,t}function EM(i){let e=document.createElement("canvas");e.width=2048,e.height=1024;let t=e.getContext("2d"),n=uo(i);t.fillStyle="#2b2522",t.fillRect(0,0,2048,1024);for(let r=0;r<1024;r+=48)for(let a=r/48%2?-60:0;a<2048;a+=120){let o=30+n()*25;t.fillStyle=`rgb(${o+40},${o+12},${o})`,t.fillRect(a+3,r+3,114,42)}for(let r=0;r<10;r++)Jm(t,n()*2048,n()*1024,80+n()*120,li[r%li.length][r%3],n,900);lo(t,"BILLET AUDIO",1024,560,210,li[0],n,-.04),lo(t,"FAST RAY",1540,820,130,li[2],n,.06),ho(t,"the engineer",230,830,66,"#ffe600",n,-.06),ho(t,"est. '84",1700,180,60,"#00e5ff",n,.04);let s=new gn(e);return s.colorSpace=zt,s}var $f=class{constructor(e,t,n){if(this.canvas=e,this.overlay=t,this.mode=n,this.handlers={},this.state={decks:[{},{}]},this.renderer=new oi({canvas:e,antialias:!0,alpha:!1,powerPreference:"high-performance"}),!this.renderer.getContext())throw new Error("no WebGL");this.renderer.setPixelRatio(Math.min(1.5,window.devicePixelRatio||1)),this.renderer.setClearColor(657160,1),this.renderer.toneMapping=Qn,this.renderer.toneMappingExposure=.95,this.scene=new Un,this.scene.fog=new Ho(657160,3,9),this.camera=new Kt(38,1,.01,50),this.cam=n==="mini"?{yaw:0,pitch:1.05,dist:.62,target:new R(0,.06,0)}:n==="face"?{yaw:0,pitch:.42,dist:1.38,target:new R(0,.14,-.08)}:{yaw:0,pitch:.72,dist:.8,target:new R(0,.04,.03)},this.home={...this.cam,target:this.cam.target.clone()},this.expl=0,this.explGoal=0,this.parts=[],this.decks=[],this.light(),n==="mini"?this.decks.push(this.turntable(0,new R(0,0,0),11)):(this.decks.push(this.turntable(0,new R(-.36,0,0),11)),this.decks.push(this.turntable(1,new R(.36,0,0),23)),this.mixer=this.battleMixer(new R(0,0,0)),this.table(),n==="face"&&this.wall()),this.composer=new ar(this.renderer),this.composer.addPass(new or(this.scene,this.camera)),this.composer.addPass(new Wi(new he(256,256),.55,.4,2.2)),this.ray=new os,this.bindInput(),this.t0=performance.now(),this.alive=!0,this.raf=requestAnimationFrame(()=>this.frame()),Zf.add(this),n!=="mini"&&gM().then(s=>{this.alive&&this.attachModel(s.scene.clone(!0))}).catch(s=>console.info("Crate 3D model not installed - using the code-built rig.",s&&s.message))}attachModel(e){this.decks.forEach(u=>this.scene.remove(u.g)),this.mixer&&this.scene.remove(this.mixer.g),this.parts=[],this.model=e,e.position.set(0,-.02,.19),this.scene.add(e),e.updateMatrixWorld(!0);let t=u=>e.getObjectByName(u),n=new R;if(!this.envTex){let u=new Pi(this.renderer);this.envTex=u.fromScene(new fs,.04).texture,u.dispose()}this.scene.environment=this.envTex,this.scene.traverse(u=>{u.isSpotLight&&(u.intensity*=.5)});let s=this.composer.passes.find(u=>u instanceof Wi);s&&(s.threshold=3.2),e.traverse(u=>{u.isMesh&&u.material&&(Array.isArray(u.material)?u.material:[u.material]).forEach(g=>{if(g.map&&(g.map.anisotropy=8),"metalness"in g){if(g.metalnessMap||g.roughnessMap)g.metalnessMap=null,g.roughnessMap=null,g.metalness=.35,g.roughness=.55;else if(/^record/.test(g.name)){g.metalness=0,g.roughness=.72,g.envMapIntensity=.04;return}else g.metalness=Math.min(g.metalness,.5),g.roughness=Math.max(g.roughness,.45);g.envMapIntensity=.35,g.needsUpdate=!0}})});let r=u=>{let f=0,g=new gt().copy(u.matrixWorld).invert();return u.traverse(y=>{if(!y.isMesh)return;let m=y.geometry.attributes.position,p=new gt().multiplyMatrices(g,y.matrixWorld);for(let b=0;b<m.count;b+=3)n.fromBufferAttribute(m,b).applyMatrix4(p),f=Math.max(f,Math.hypot(n.x,n.z))}),f},a=u=>{let f=new xn().setFromObject(u);return(f.max.x-f.min.x)/2},o=new At({visible:!1});this.decks=["a","b"].map((u,f)=>{let g=t("spin_"+u),y=t("arm_"+u),m=t("plinth_"+u),p=t("record_"+u),b=new xn().setFromObject(m),_=new J(new Wt(.07,.03,.05),o);_.position.set(b.min.x+.06,b.max.y-.01,b.max.z-.04),_.userData.action=["play",f],this.scene.add(_);let x=null;return t("slipmat_name_"+u)?.traverse(E=>{E.isMesh&&!x&&(x=E)}),this.addPart(g,"PLATTER \xB7 SLIPMAT \xB7 VINYL",new R(0,.22,0)),this.addPart(y,"TONEARM",new R(.06,.16,-.06)),this.addPart(m,f?"DECK B":"DECK A \xB7 BILLET AUDIO WORKS",new R(0,0,0)),{g:m,platter:new Yt,slip:new Yt,record:g,rec:p,recMat:null,arm:y,start:_,startMat:new nt,pcap:t("pitch_"+u),nameMesh:x,L:r(y),R:p?a(p):.12,spinAng:0,armAng:0,name:null,key:null}});let c=[];for(let u=1;u<=12;u++){let f=t("knob_"+String(u).padStart(2,"0"));f&&c.push(f)}let l=t("crossfader");l&&(l.userData.action=["xfade"]),this.mixer={g:t("mixer"),knobs:c,caps:[t("fader_a"),t("fader_b")],xcap:l,leds:[[],[]]},this.addPart(this.mixer.g,"BATTLE MIXER",new R(0,0,0)),[...c,...this.mixer.caps,l,...this.decks.map(u=>u.pcap)].forEach(u=>u&&this.addPart(u,"",new R(0,.12,0)));let h=(u,f,g,y,m,p)=>{let b=new J(new Bn(u,f),new nt({map:p,transparent:!0,roughness:.9,color:13619151,envMapIntensity:.1,polygonOffset:!0,polygonOffsetFactor:-2}));return b.position.set(g,y,m),e.add(b),b};this.sticker=h(.066,.032,-.0125,.0595,.0012,null);let d=new xn().setFromObject(t("plinth_b"));e.worldToLocal(d.min),e.worldToLocal(d.max),this.deckTag=h((d.max.x-d.min.x)*.85,.05,(d.min.x+d.max.x)/2,d.min.y+(d.max.y-d.min.y)*.5,d.max.z+.0015,null),this.addPart(this.sticker,"",new R(0,0,0)),this.addPart(this.deckTag,"",new R(0,0,0)),this.applyName(),(this.state.decks||[]).forEach((u,f)=>{this.decks[f]&&(this.decks[f].name=null,this.setRecord(f,u.name||"",u.keyHex))})}addPart(e,t,n){e&&(e.userData.home=e.position.clone(),e.userData.explode=n,e.userData.label=t,this.parts.push(e))}applyName(){if(!this.model)return;let e=uu||fu,t=(n,s)=>{n&&(n.map&&n.map.dispose(),n.map=s,n.transparent=!0,n.needsUpdate=!0)};this.decks.forEach(n=>n.nameMesh&&t(n.nameMesh.material,bM(e))),t(this.sticker.material,xM(e)),this.sticker.material.transparent=!1,t(this.deckTag.material,_M(e))}armAngleFor(e,t){let n=e.arm.position,s=e.record.position,r=s.x-n.x,a=s.z-n.z,o=Math.hypot(r,a),c=Math.max(-o,Math.min(o,(e.L*e.L+o*o-t*t)/(2*e.L))),l=Math.atan2(r,a),h=Math.acos(c/o),d=l+h,u=l-h;return Math.abs(d)<Math.abs(u)?d:u}updateModel(e,t){let n=this.state;this.decks.forEach((o,c)=>{let l=(n.decks||[])[c]||{};l.playing&&!l.scratching&&(o.spinAng-=e*(33.333/60)*2*Math.PI*(l.speed||1)),o.record.rotation.y=o.spinAng;let h=Math.max(0,Math.min(1,l.progress||0)),d=l.name?l.playing||l.progress>0?this.armAngleFor(o,o.R*(.95-.58*h)):this.armAngleFor(o,o.R*1.02):0;if(o.armAng+=(d-o.armAng)*(1-Math.pow(.05,e)),o.arm.rotation.y=o.armAng,o.pcap&&o.pcap.userData.home){let u=o.pcap.userData,f=(u.travel_min+u.travel_max)/2,g=(u.travel_max-u.travel_min)/2;o.pcap.userData.home.z=-(f-Math.max(-1,Math.min(1,(l.pitch||0)/16))*g)}});let s=this.mixer,r=s.xcap;if(r&&r.userData.home){let o=r.userData;r.userData.home.x=o.travel_min+(n.xfade??.5)*(o.travel_max-o.travel_min)}(n.vol||[.8,.8]).forEach((o,c)=>{let l=s.caps[c];if(l&&l.userData.home){let h=l.userData;l.userData.home.z=-(h.travel_min+o*(h.travel_max-h.travel_min))}});let a=o=>s.knobs.filter(c=>c.userData.column===o).sort((c,l)=>c.userData.row-l.userData.row);(n.eq||[[0,0,0],[0,0,0]]).forEach((o,c)=>{let l=a(c?4:1);o.forEach((h,d)=>{l[d+1]&&(l[d+1].rotation.y=-(h/26)*2.4)})})}xfadeAt(e){if(this.model&&this.mixer.xcap){let t=this.mixer.xcap.userData,n=this.model.worldToLocal(new R(e,0,0));return Math.max(0,Math.min(1,(n.x-t.travel_min)/(t.travel_max-t.travel_min)))}return Math.max(0,Math.min(1,(e-this.mixer.g.position.x+.065)/.13))}on(e,t){return this.handlers[e]=t,this}emit(e,...t){this.handlers[e]&&this.handlers[e](...t)}light(){this.scene.add(new Gr(16769988,2363440,1.1));let e=new $n(16773600,1.2);e.position.set(-.8,1.6,1.2),this.scene.add(e);let t=new Vr(16769200,30,6,.8,.6,1.4);t.position.set(.6,2.2,1.4),t.target.position.set(0,0,0),this.scene.add(t,t.target);let n=new qn(16723592,2.2,3);n.position.set(-1.2,.5,-.6),this.scene.add(n);let s=new qn(58879,2.2,3);s.position.set(1.2,.5,-.6),this.scene.add(s)}part(e,t,n,s){return e.userData.home=e.position.clone(),e.userData.explode=n,e.userData.label=t,(s||this.scene).add(e),this.parts.push(e),e}turntable(e,t,n){let s=new ct;s.position.copy(t),this.scene.add(s);let r=.46,a=.36,o=.075,c=du(1024,800,n,e===0?"silver":"black",e===0?["BILLET","AUDIO"]:["FAST","RAY"]),l=du(1024,180,n+5,e===0?"silver":"black",[e===0?"B.A.":"F.R."],!1),h=new nt({map:c,metalness:e===0?.55:.25,roughness:.45}),d=new nt({map:l,metalness:.4,roughness:.5}),u=new J(new ms(r,o,a,4,.012),[d,d,h,d,d,d]);u.position.y=o/2,this.part(u,"PLINTH (cast, 80s silver-black)",new R(0,0,0),s),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([ft,xt])=>{let _t=new J(new sn(.03,.034,.02,24),new nt({color:1710618,roughness:.9}));_t.position.set(ft*(r/2-.05),-.008,xt*(a/2-.05)),u.add(_t),_t.position.y-=o/2});let f=-.05,g=0,y=new ct;y.position.set(f,o,g);let m=MM(),p=new J(new sn(.152,.152,.022,96,1,!0),new nt({map:m,metalness:.85,roughness:.25}));p.position.y=.011,y.add(p);let b=new J(new mi(.152,96),new nt({color:2829102,metalness:.6,roughness:.4}));b.rotation.x=-Math.PI/2,b.position.y=.022,y.add(b),this.part(y,"PLATTER (direct drive, strobe dots)",new R(0,.12,0),s);let _=new J(new sn(.149,.149,.003,96),[new nt({color:1118481,roughness:1}),new nt({map:vM(n),roughness:.95}),new nt({color:1118481})]);_.position.set(f,o+.0245,g),this.part(_,"SLIPMAT (FAST RAY)",new R(0,.24,0),s);let x=new nt({map:jm("","#555",n),roughness:.28,metalness:.15}),E=new J(new sn(.15,.15,.0025,128),[new nt({color:328965,roughness:.3}),x,new nt({color:328965})]);E.position.set(f,o+.0275,g),this.part(E,"VINYL",new R(0,.36,0),s);let S=new J(new sn(.0035,.0035,.02,12),new nt({color:14540253,metalness:1,roughness:.2}));S.position.y=.01,E.add(S);let C=new ct;C.position.set(.16,o+.03,-.12);let v=new nt({color:14212578,metalness:1,roughness:.18}),w=new J(new sn(.03,.034,.03,32),new nt({color:2236964,metalness:.7,roughness:.35}));w.position.y=-.015,C.add(w);let I=new ct;C.add(I);let F=new is([new R(0,.012,.03),new R(0,.012,-.03),new R(-.03,.012,.09),new R(-.08,.012,.17),new R(-.13,.012,.215)]),H=new J(new kr(F,40,.0045,10),v);I.add(H);let z=new J(new sn(.016,.016,.03,24),v);z.rotation.x=Math.PI/2,z.position.set(0,.012,-.055),I.add(z);let U=new J(new Wt(.02,.006,.04),new nt({color:1118481,metalness:.5,roughness:.4}));U.position.set(-.135,.01,.225),U.rotation.y=.35,I.add(U);let V=new J(new Wt(.014,.012,.018),new nt({color:16723592,emissive:3342353,roughness:.5}));V.position.set(-.137,0,.232),V.rotation.y=.35,I.add(V);let K=new J(new sn(.004,.004,.035,8),v);K.position.set(.02,-.005,.12),C.add(K),this.part(C,"TONEARM (S-shape, counterweight)",new R(.12,.18,-.08),s);let Y=new nt({color:2894895,metalness:.4,roughness:.45,emissive:0}),de=new J(new ms(.055,.012,.04,2,.004),Y);de.position.set(-.185,o+.006,.14),s.add(de),de.userData.action=["play",e];let Z=new J(new ms(.026,.008,.016,2,.003),Y.clone());Z.position.set(-.13,o+.004,.15),s.add(Z);let le=Z.clone();le.position.x=-.098,s.add(le);let ce=new J(new Wt(.008,.002,.13),new nt({color:328965}));ce.position.set(.19,o+.001,.07),s.add(ce);let Xe=new J(new ms(.024,.014,.016,2,.003),new nt({color:1776411,metalness:.3,roughness:.5}));Xe.position.set(.19,o+.008,.07),s.add(Xe);let Le=new J(new sn(.012,.012,.02,16),new nt({color:3346688,emissive:16726784,emissiveIntensity:.4}));return Le.position.set(-.2,o+.01,-.15),s.add(Le),{g:s,platter:y,slip:_,record:E,recMat:x,arm:I,start:de,startMat:Y,pcap:Xe,lamp:Le,H:o,px:f,pz:g,spinAng:0,armAng:-.2,name:null,key:null}}battleMixer(e){let t=new ct;t.position.copy(e),this.scene.add(t);let n=.22,s=.34,r=.085,a=new nt({map:du(512,800,37,"black",["B.A."],!1),metalness:.35,roughness:.5}),o=new nt({color:1579035,metalness:.4,roughness:.5}),c=new J(new ms(n,r,s,4,.01),[o,o,a,o,o,o]);c.position.y=r/2,this.part(c,"BATTLE MIXER (2 channels)",new R(0,0,0),t);let l=new ct;l.position.y=r,this.part(l,"FADERS, EQ & LEDs",new R(0,.2,0),t);let h=new nt({color:1118481,metalness:.2,roughness:.5}),d=[];[-.05,.05].forEach((p,b)=>[-.13,-.095,-.06].forEach((_,x)=>{let E=new ct;E.position.set(p,0,_);let S=new J(new sn(.011,.013,.016,24),h);S.position.y=.008,E.add(S);let C=new J(new Wt(.002,.002,.009),new nt({color:16777215,emissive:6710886}));C.position.set(0,.017,-.006),E.add(C),l.add(E),d.push(E)}));let u=[],f=[];[-.05,.05].forEach(p=>{let b=new J(new Wt(.006,.002,.11),new nt({color:328965}));b.position.set(p,.001,.03),l.add(b);let _=new J(new ms(.022,.016,.014,2,.003),new nt({color:15921906,roughness:.35}));_.position.set(p,.008,.03),l.add(_),f.push(_)});let g=new J(new Wt(.15,.002,.006),new nt({color:328965}));g.position.set(0,.001,.135),l.add(g);let y=new J(new ms(.018,.018,.026,2,.004),new nt({color:16723592,roughness:.4,emissive:2228240}));y.position.set(0,.009,.135),l.add(y),y.userData.action=["xfade"];let m=[[],[]];return[-.012,.012].forEach((p,b)=>{for(let _=0;_<10;_++){let x=_>7?16718362:_>5?16765952:2752362,E=new J(new Wt(.01,.003,.006),new nt({color:1118481,emissive:x,emissiveIntensity:.05}));E.position.set(p,.002,.08-_*.009),l.add(E),m[b].push(E)}}),{g:t,knobs:d,caps:f,xcap:y,leds:m}}table(){let e=new J(new Wt(1.5,.04,.6),new nt({color:1709074,roughness:.85}));e.position.y=-.04,this.scene.add(e);let t=new J(new Bn(12,12),new nt({color:854538,roughness:1}));t.rotation.x=-Math.PI/2,t.position.y=-.75,this.scene.add(t)}wall(){let e=new J(new Bn(3.4,1.7),new nt({map:EM(7),roughness:.95}));e.position.set(0,.55,-.75),this.scene.add(e)}setRecord(e,t,n){let s=this.decks[e];if(!s||s.name===t&&s.key===n)return;if(s.name=t,s.key=n,!s.recMat){s.rec&&(s.rec.visible=!!t);return}let r=s.recMat.map;s.recMat.map=jm(t,n||"#555",11+e*7),s.recMat.needsUpdate=!0,r&&r.dispose(),s.record.visible=!!t}setState(e){this.state=Object.assign(this.state,e),(e.decks||[]).forEach((t,n)=>{this.decks[n]&&this.setRecord(n,t.name||"",t.keyHex)})}explode(e){return this.explGoal=e===void 0?this.explGoal?0:1:e?1:0,!!this.explGoal}resetView(){Object.assign(this.cam,{yaw:this.home.yaw,pitch:this.home.pitch,dist:this.home.dist}),this.cam.target.copy(this.home.target)}bindInput(){let e=this.canvas,t=null,n=o=>{let c=e.getBoundingClientRect();return new he((o.clientX-c.left)/c.width*2-1,-(o.clientY-c.top)/c.height*2+1)},s=o=>(this.ray.setFromCamera(n(o),this.camera),this.ray.intersectObjects(this.scene.children,!0)[0]),r=(o,c)=>{this.ray.setFromCamera(n(o),this.camera);let l=c.record.getWorldPosition(new R),h=new R;return this.ray.ray.intersectPlane(new Gn(new R(0,1,0),-l.y),h)?Math.atan2(h.z-l.z,h.x-l.x):null};e.addEventListener("pointerdown",o=>{e.setPointerCapture(o.pointerId);let c=s(o),l=-1;c&&this.decks.forEach((d,u)=>{let f=c.object;for(;f;)(f===d.record||f===d.slip||f===d.platter)&&(l=u),f=f.parent});let h=null;if(c){let d=c.object;for(;d&&!h;)h=d.userData.action,d=d.parent}if(h&&h[0]==="play"){this.emit("play",h[1]),t=null;return}if(h&&h[0]==="xfade"){t={kind:"xfade"};return}if(l>=0&&!this.explGoal){let d=r(o,this.decks[l]);t={kind:"scratch",deck:l,a:d},this.emit("scratch",l,!0,0);return}t={kind:"orbit",x:o.clientX,y:o.clientY}}),e.addEventListener("pointermove",o=>{if(t){if(t.kind==="orbit")this.cam.yaw-=(o.clientX-t.x)*.006,this.cam.pitch=Math.max(.12,Math.min(1.45,this.cam.pitch+(o.clientY-t.y)*.005)),t.x=o.clientX,t.y=o.clientY;else if(t.kind==="scratch"){let c=r(o,this.decks[t.deck]);if(c==null||t.a==null){t.a=c;return}let l=c-t.a;l>Math.PI&&(l-=2*Math.PI),l<-Math.PI&&(l+=2*Math.PI),t.a=c,this.decks[t.deck].spinAng-=l,this.emit("scratch",t.deck,!0,-l/(2*Math.PI)*1.8)}else if(t.kind==="xfade"&&this.mixer){this.ray.setFromCamera(n(o),this.camera);let c=new R,l=this.mixer.xcap.getWorldPosition(new R).y;this.ray.ray.intersectPlane(new Gn(new R(0,1,0),-l),c)&&this.emit("xfade",this.xfadeAt(c.x))}}});let a=()=>{t&&t.kind==="scratch"&&this.emit("scratch",t.deck,!1,0),t=null};e.addEventListener("pointerup",a),e.addEventListener("pointercancel",a),e.addEventListener("wheel",o=>{o.preventDefault(),this.cam.dist=Math.max(.35,Math.min(4,this.cam.dist*(o.deltaY>0?1.08:1/1.08)))},{passive:!1}),e.addEventListener("dblclick",o=>{s(o)||this.resetView()})}frame(){if(!this.alive||(this.raf=requestAnimationFrame(()=>this.frame()),!this.canvas.offsetParent||this.paused))return;let e=performance.now(),t=Math.min(.05,(e-(this.last||e))/1e3);this.last=e;let n=(e-this.t0)/1e3,s=this.canvas.clientWidth,r=this.canvas.clientHeight;if(!s||!r)return;let a=this.renderer.getPixelRatio();(this.canvas.width!==Math.round(s*a)||this.canvas.height!==Math.round(r*a))&&(this.renderer.setSize(s,r,!1),this.composer.setSize(s,r),this.camera.aspect=s/r,this.camera.updateProjectionMatrix()),this.mode==="face"&&!this.dragging&&(this.cam.yaw=Math.sin(n*.12)*.35);let o=this.mode==="mini"?1:Math.max(1,2.3/this.camera.aspect),c=Math.cos(this.cam.pitch),l=this.cam.dist*o*(1+.35*this.expl);this.camera.position.set(Math.sin(this.cam.yaw)*c,Math.sin(this.cam.pitch),Math.cos(this.cam.yaw)*c).multiplyScalar(l).add(this.cam.target).add(new R(0,.12*this.expl,0)),this.camera.lookAt(this.cam.target),this.expl+=(this.explGoal-this.expl)*(1-Math.pow(.004,t));let h=this.expl*this.expl*(3-2*this.expl);if(this.parts.forEach(u=>u.position.copy(u.userData.home).addScaledVector(u.userData.explode,h)),this.model){this.updateModel(t,n),this.parts.forEach(u=>u.position.copy(u.userData.home).addScaledVector(u.userData.explode,h)),this.composer.render(),this.drawLabels(s,r);return}let d=this.state;if(this.decks.forEach((u,f)=>{let g=(d.decks||[])[f]||{};g.playing&&!g.scratching&&(u.spinAng-=t*(33.333/60)*2*Math.PI*(g.speed||1)),u.record.rotation.y=u.spinAng,u.slip.rotation.y=u.spinAng,u.platter.rotation.y=u.spinAng*(g.scratching?.2:1);let y=g.name?g.playing||g.progress>0?.2+.28*Math.max(0,Math.min(1,g.progress||0)):.06:-.22;u.armAng+=(y-u.armAng)*(1-Math.pow(.05,t)),u.arm.rotation.y=u.armAng,u.startMat.emissive.setHex(g.playing?2293606:0),u.startMat.emissiveIntensity=g.playing?1.8:0,u.lamp.material.emissiveIntensity=g.playing?5+.8*Math.sin(n*30):.25,u.pcap.position.z=.07-(g.pitch||0)/16*.055}),this.mixer){let u=this.mixer;u.xcap.position.x=((d.xfade??.5)-.5)*.13,(d.vol||[.8,.8]).forEach((f,g)=>{u.caps[g].position.z=.03+.05-f*.1}),(d.eq||[[0,0,0],[0,0,0]]).forEach((f,g)=>f.forEach((y,m)=>{u.knobs[g*3+m].rotation.y=-(y/26)*2.4})),[0,1].forEach(f=>{let g=Math.min(1,((d.decks||[])[f]||{}).level*1.6||0);u.leds[f].forEach((y,m)=>{y.material.emissiveIntensity=m/10<g?6:.05})})}this.composer.render(),this.drawLabels(s,r)}drawLabels(e,t){let n=this.overlay;if(!n)return;let s=Math.min(2,window.devicePixelRatio||1);n.width!==Math.round(e*s)&&(n.width=Math.round(e*s),n.height=Math.round(t*s));let r=n.getContext("2d");if(r.setTransform(s,0,0,s,0,0),r.clearRect(0,0,e,t),this.expl<.3)return;r.globalAlpha=Math.min(1,(this.expl-.3)/.4),r.font="600 10px system-ui, sans-serif";let a=[];this.parts.forEach(o=>{if(!o.userData.label)return;let c=o.getWorldPosition(new R).project(this.camera);if(c.z>1)return;let l=(c.x*.5+.5)*e+14,h=(-c.y*.5+.5)*t-8,d=r.measureText(o.userData.label).width+10;l=Math.max(4,Math.min(e-d-4,l)),h=Math.max(4,Math.min(t-20,h));for(let u=0;u<6&&a.some(f=>l<f.x+f.w&&f.x<l+d&&h<f.y+16&&f.y<h+16);u++)h+=17;a.push({x:l,y:h,w:d}),r.fillStyle="rgba(8,5,10,0.8)",r.fillRect(l,h,d,16),r.strokeStyle="#ff2e88",r.strokeRect(l+.5,h+.5,d-1,15),r.fillStyle="#fff",r.fillText(o.userData.label,l+5,h+11.5)}),r.globalAlpha=1}dispose(){this.alive=!1,Zf.delete(this),cancelAnimationFrame(this.raf),this.renderer.dispose()}};window.crateRig={create(i,e,t){try{return new $f(i,e,t||"dj")}catch(n){return console.warn("rig unavailable",n),null}},graffitiTexture:du,setName(i){return uu=String(i||"").trim().slice(0,32)||fu,Zf.forEach(e=>e.applyName()),uu},getName(){return uu},defaultName:fu};var Qf={stage:{k:[[-.08388,.13147,.13845,.21609,.66903,.71113,.01107],[-.04964,.13979,.11572,.27994,.67253,.68508,.01053],[-.01612,.14851,.09103,.24625,.84906,.46739,.00998],[-.06086,.11019,.15665,.31267,.68073,.66246,.00971],[-.02756,.11782,.13413,.22351,.69267,.68575,.00955],[.00587,.12423,.10951,.22427,.70753,.67015,.01097],[.11731,.11438,.07955,.40477,.80002,.44287,.01057],[.15133,.12186,.05472,.44726,.72123,.52895,.01045],[.18301,.12968,.0327,.39283,.80162,.45066,.01072]],t:[[-.03314,.07667,.18008,.16779,-.66822,.7248,.00801],[-.01177,.08164,.16559,-.08399,-.39337,.91553,.00813],[.00954,.08731,.14641,-.76863,-.08626,.63385,.00829],[.03361,.09262,.12984,-.24765,-.50464,.82705,.00844],[.05649,.09857,.11475,.08985,-.40104,.91165,.00859],[.07818,.10662,.09824,-.27943,.01146,.9601,.00874]]},land:{k:[[-.0793,.13705,.1462,.84794,-.52828,-.04383,.00947],[-.03699,.1402,.13434,.76164,-.34073,.55119,.00861],[-.06459,.09352,.17505,.26261,.41426,.87145,.00874],[-.02381,.09645,.15759,.20459,.46508,.86131,.0083],[.11153,.16005,.05632,.30997,.51775,.79741,.01068],[.15634,.16269,.04,.40628,.51655,.75373,.00989],[.13005,.08625,.09562,.11651,.24989,.96124,.01219],[.17305,.0907,.07601,.37819,.51402,.76991,.01017],[.23281,.12185,-.05362,.39057,.13019,.91132,.00994]],t:[[.00152,.04291,.16053,.5857,.27659,.76187,.00675],[.02529,.04455,.15751,.19612,-.78446,.58835,.00677],[.04858,.04686,.14711,-.28579,-.14341,.9475,.00688],[.07129,.04671,.13645,.22642,-.76159,.60722,.007],[.09514,.04798,.12732,.47848,-.49391,.72603,.00711],[.11656,.0482,.11643,-.20357,-.7785,.59372,.00724]]},loft:{k:[[-.06304,.12577,.17888,.29714,.53679,.78966,.00872],[-.02961,.13199,.1565,.33083,.60829,.72148,.0097],[.00352,.13937,.1324,.20472,.55507,.80622,.01344],[-.04563,.09781,.19493,.35273,.75197,.55689,.0096],[-.01319,.10524,.16914,.39967,.64429,.65204,.01358],[.02134,.11245,.1472,.39566,.67892,.61848,.00905],[.14772,.16703,.03452,-.24788,-.22647,.94195,.01264],[.16444,.14068,.04989,-.20331,.21833,.95446,.01375],[.18154,.11272,.06808,-.57025,-.10227,.81508,.01353]],t:[[-.03284,.0633,.19809,-.06555,.22881,.97126,.00744],[-.01463,.07079,.18166,-.20314,.81254,.54636,.00759],[.00285,.07404,.16847,-.1202,.90381,.41071,.00772],[.0214,.07665,.16278,.21131,-.62797,.749,.00778],[.04031,.07671,.14908,.32258,.88372,.33908,.00792],[.05745,.0803,.13688,-.13661,-.48086,.86609,.00805]]},orbit:{k:[[-.08802,.12666,.17306,.15878,-.24751,.95579,.01014],[-.07027,.10542,.18918,.30924,.55316,.77356,.01141],[-.05559,.08169,.2062,.22019,.24002,.94547,.0081],[-.05732,.13181,.15201,-.16803,-.81462,.55513,.01138],[-.04041,.1098,.1696,-.25149,-.25977,.93235,.01138],[-.02416,.08804,.178,.20984,.74317,.63534,.0078],[.11336,.08562,.11176,-.60369,-.04916,.7957,.00934],[.14709,.09127,.0876,-.52443,-.45061,.72244,.01258],[.17957,.09733,.06461,-.76875,-.22683,.59797,.01268]],t:[[-.01006,.1106,.12265,.87895,-.14259,.4551,.01012],[.00405,.11406,.11405,-.15895,-.72411,.67112,.01024],[.01915,.11793,.10671,-.05176,-.54737,.83529,.01034],[.03248,.121,.08806,.03388,.98055,.19332,.0106],[.04717,.12407,.07677,.35572,.71992,.59597,.01077],[.06187,.12722,.06602,.33939,.705,.62273,.01093]]},bridge:{k:[[-.05217,.12152,.18239,-.76083,-.32309,.56281,.00864],[-.02362,.13072,.16964,-.71543,-.6193,.32346,.00951],[.00321,.14065,.14765,-.82994,-.39217,.39673,.00904],[-.03526,.09728,.19227,-.89727,-.2405,.37021,.00781],[-.00609,.10663,.17941,-.7488,-.4849,.45186,.00938],[.02175,.11575,.15534,-.69858,-.32432,.63781,.00932],[.12841,.09412,.12294,-.75898,-.34389,.5529,.01262],[.16589,.10833,.10535,-.12663,.23876,.96279,.013],[.19797,.11759,.07961,-.81704,-.31625,.48212,.01139]],t:[[-.01637,.07247,.19717,.5801,.6303,.51595,.00741],[-.00365,.07581,.19198,.21072,.32242,.92284,.00746],[.00878,.07898,.17985,.42939,.36533,.82593,.00758],[.02104,.08202,.17202,.36534,.47775,.79893,.00767],[.03318,.08565,.1701,-.67092,-.50003,.54758,.00769],[.04462,.08921,.16402,-.07205,-.70865,.70187,.00776]]},void:{k:[[-.11471,.1338,.10704,.27481,.67362,.68609,.01066],[-.07933,.13745,.11399,.9176,-.05957,.39301,.01117],[-.05122,.14334,.09611,.04228,.69807,.71478,.01171],[-.09488,.10789,.12628,.23947,.72108,.65015,.01036],[-.06441,.11178,.11037,.21736,.721,.65796,.01049],[-.03298,.11697,.11518,.76901,.11681,.62847,.01175],[.1288,.07319,.08824,.83877,.29248,.45927,.01142],[.16322,.07915,.06742,.47372,.28966,.83168,.01175],[.19817,.08406,.04802,.51921,.30949,.79664,.01171]],t:[[-.01032,.11645,.08361,.27732,.69742,.66083,.00932],[.00805,.12282,.0696,.26081,.70332,.6613,.00946],[.02574,.12574,.05933,.26145,.70439,.65991,.00956],[.0442,.12872,.04878,.26266,.70388,.65997,.00968],[.06233,.13064,.03955,.31358,.76736,.55931,.00978],[.08231,.13299,.03029,.51957,.74135,.42478,.00989]]},anchor:{k:[[-.03911,.07099,.20956,0,0,1,.00586],[-.05895,.06169,.21024,.10833,.02763,.99373,.00543],[-.03913,.05569,.20687,-.10257,-.92054,.37694,.00588],[-.03934,.0417,.21145,.01192,.03675,.99925,.00581],[.03602,.07123,.20876,-.55935,.00233,.82893,.00528],[.05842,.06224,.2106,-.16617,.18281,.969,.0055],[.03457,.05583,.20577,-.14733,.03241,.98856,.00615],[.04685,.05289,.2057,-.26567,-.04279,.96311,.00532],[.03628,.04211,.2111,-.24216,.17159,.95494,.00523]],t:[[-.05013,.02317,.20452,.32721,.19231,.92518,.00442],[-.03719,.02314,.20474,.01806,.30097,.95346,.00442],[-.02611,.02313,.20544,.23401,.21624,.94788,.00441],[.02314,.02304,.20556,.4082,.1478,.90085,.00443],[.03497,.02302,.20525,-.18181,-.00256,.98333,.00445],[.04787,.023,.20512,.31673,.07678,.9454,.00447]]},aether:{k:[[-.07476,.14031,.16071,.33507,.53704,.77415,.01233],[-.03781,.15067,.14112,.26975,.51119,.81604,.00971],[92e-5,.15719,.11841,.27975,.46625,.83925,.00959],[-.05796,.10908,.17896,.27644,.47641,.83464,.01376],[-.02018,.11703,.15665,.28267,.64265,.71211,.01128],[.01535,.124,.13695,.24393,.52853,.81312,.01118],[.09778,.08008,.14039,.17781,.63362,.75293,.01521],[.1365,.08469,.11727,.14384,.16128,.97637,.01234],[.17478,.09055,.09859,-.6221,-.26088,.7382,.0123]],t:[[-.0489,.07497,.18174,-.46791,-.63375,.61598,.00755],[-.03336,.077,.17028,-.44886,-.22867,.86385,.00765],[-.01697,.08094,.16005,-.71133,.52745,.46454,.00773],[-54e-5,.08386,.14875,.12739,.78019,.61244,.00784],[.0173,.08653,.1455,-.93434,.0916,.34442,.00787],[.03444,.08894,.13569,-.95486,-.07698,.28692,.00796]]},mosaic:{k:[[.06147,.1414,.05447,.54648,.58484,.59943,.02142],[-.08086,.08671,.15462,.29492,.51504,.80484,.01562],[-.03948,.08871,.13572,.31785,.50295,.80375,.01521],[.00252,.08943,.11712,.32874,.51876,.78919,.01445],[.0436,.08929,.09564,.53204,.613,.58409,.0167],[.14024,.1439,.01107,.41852,.57976,.69908,.02186],[.08755,.09147,.07378,.46152,.67458,.57614,.01834],[.13085,.09246,.05576,.32786,.49848,.80251,.01373],[.17194,.0911,.03757,.35633,.4115,.83887,.01614]],t:[[-.07032,.05352,.17421,-.76618,-.33853,.54622,.01221],[-.02838,.05305,.15049,-.04492,-.84154,.53832,.01253],[.01267,.05332,.12623,-.08854,-.79686,.59764,.01291],[.09549,.05523,.09035,-.11207,-.86657,.48632,.01355],[.13815,.05807,.07236,-.60422,-.48097,.63528,.01391],[.18301,.05736,.02703,.31629,.52548,.78983,.01476]]},innerspace:{k:[[-.05579,.14017,.1458,.89842,-.35607,.25703,.01179],[-.02057,.14803,.12577,-.68112,-.11115,.72369,.01145],[.01471,.15479,.09917,.34918,-.57024,.74357,.01053],[-.03182,.11008,.16651,.96634,-.25176,-.05292,.01041],[82e-5,.11554,.14641,.33333,-.66667,.66667,.00882],[.03821,.12472,.12248,.21675,-.71376,.666,.01112],[.11046,.09624,.12019,.10139,-.44938,.88757,.01123],[.14345,.10428,.09721,-.01905,-.14652,.98902,.01446],[.17613,.11006,.07521,-.29728,-.44115,.84677,.01254]],t:[[-.01644,.07111,.1838,.32969,.71691,.61428,.00832],[.00157,.0745,.17122,.30448,.71902,.62474,.00848],[.01793,.0766,.16129,.31524,.7093,.63049,.00861],[.03484,.08087,.14874,.31005,.6976,.64593,.00878],[.05141,.08471,.13743,.36808,.68225,.63171,.00894],[.06892,.0887,.12552,.3684,.67735,.63677,.00912]]},scope:{k:[[-.06436,.0502,.19287,-.25396,.01089,.96715,.01419],[-.03217,.05602,.15037,-.53094,-.24254,.81196,.01089],[-.00683,.05916,.13841,-.47711,-.23957,.84556,.01078],[.02018,.0599,.12516,-.58132,-.22066,.78318,.01101],[.04633,.06261,.11236,-.71163,-.20752,.67121,.00996],[.16716,.06715,.08303,-.70318,-.19262,.68442,.01411],[.07401,.06614,.10062,-.70353,-.18205,.68695,.00886],[.10249,.0685,.08973,-.6382,-.18339,.74771,.00904],[.12889,.06821,.07668,-.72001,-.18,.67022,.00927]],t:[[-.00747,.04009,.15699,.13368,.90366,.40685,.00869],[.01655,.04197,.14517,.12706,.90162,.41344,.00886],[.04455,.04367,.13356,.14961,.88312,.44465,.00904],[.07136,.04513,.12187,.16781,.88487,.43456,.00924],[.09975,.04617,.11214,.19705,.86626,.45909,.00942],[.12696,.04661,.10261,.08125,.88784,.45292,.00961]]},pitwall:{k:[[.13997,.08842,.106,.44276,-.11584,.88913,.01407],[.02576,.05539,.18636,.44603,-.04999,.89362,.01288]],t:[[.14133,.05014,.11608,.43089,-.1266,.89348,.01581],[.19608,.06253,.10306,.44276,-.11584,.88913,.00901]],d:[[-.04591,.05222,.2063,.43105,-.05873,.90041,.03132]]}};var pu={az:0,el:0},Xt=null;function TM(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d"),t=e.createRadialGradient(64,64,4,64,64,62);return t.addColorStop(0,"rgba(0,0,0,0.55)"),t.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),new gn(i)}function wM(i,e,t={}){$m();let n;try{n=new oi({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return Promise.resolve({ok:!1,err:"This computer's graphics can't show 3D here (no WebGL)"})}if(!n.getContext())return Promise.resolve({ok:!1,err:"This computer's graphics can't show 3D here (no WebGL)"});n.setClearColor(0,0),n.toneMapping=Qn,n.toneMappingExposure=1.05,n.setPixelRatio(Math.min(window.devicePixelRatio||1,t.lowQuality?1:2));let s=n.domElement;s.className="unit3d-canvas",s.style.cssText="position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab;",i.appendChild(s);let r=new Un,a=new Pi(n);r.environment=a.fromScene(new fs,.04).texture;let o=new $n(16777215,1.4);o.position.set(-1.2,2,1.6),r.add(o);let c=new $n(new De(t.accent||"#88aaff"),.6);c.position.set(1.5,.8,-1.8),r.add(c);let l=new Kt(30,1,.001,100),h={az:pu.az,el:pu.el,zoom:1,spin:t.spin!==!1,dirty:!0,raf:0,size:1,center:new R,drag:null,pinch:null,lastUser:0,model:null,disposed:!1,camMoved:0,occl:null};Xt={renderer:n,scene:r,cam:l,st:h,host:i,cv:s,pmrem:a};let d=()=>{let p=h.az*Math.PI/180,b=h.el*Math.PI/180,_=h.size*1.45/h.zoom,x=h.center;l.position.set(x.x+_*Math.sin(p)*Math.cos(b),x.y+_*Math.sin(b),x.z+_*Math.cos(p)*Math.cos(b)),l.lookAt(x)},u=()=>{let p=Math.max(1,i.clientWidth),b=Math.max(1,i.clientHeight);n.setSize(p,b,!1),l.aspect=p/b,l.updateProjectionMatrix(),h.dirty=!0},f=new ResizeObserver(u);f.observe(i),Xt.ro=f,u();let g=performance.now(),y=p=>{if(h.disposed)return;h.raf=requestAnimationFrame(y);let b=Math.min(.1,(p-g)/1e3);g=p,h.spin&&!h.drag&&p-h.lastUser>6e3&&h.model&&(h.az+=b*9,h.dirty=!0),h.occl&&p-h.camMoved>150&&(h.occl(),h.occl=null),!(!h.dirty||document.hidden)&&(h.dirty=!1,d(),n.render(r,l),Xt&&Xt.placeCtl&&(Xt.placeCtl(),h.camMoved=p,h.occl=Xt.occlude))};h.raf=requestAnimationFrame(y),s.addEventListener("pointerdown",p=>{if(s.setPointerCapture(p.pointerId),h.lastUser=performance.now(),h.drag&&p.pointerType==="touch"){h.pinch={d:Math.hypot(p.clientX-h.drag.x,p.clientY-h.drag.y),z:h.zoom};return}h.drag={x:p.clientX,y:p.clientY,az:h.az,el:h.el,id:p.pointerId},s.style.cursor="grabbing"}),s.addEventListener("pointermove",p=>{if(!h.drag)return;if(h.lastUser=performance.now(),h.pinch&&p.pointerId!==h.drag.id){let _=Math.hypot(p.clientX-h.drag.x,p.clientY-h.drag.y);h.zoom=ei.clamp(h.pinch.z*_/Math.max(1,h.pinch.d),.6,4),h.dirty=!0;return}if(p.pointerId!==h.drag.id)return;let b=p.shiftKey?.12:.4;h.az=h.drag.az-(p.clientX-h.drag.x)*b,h.el=ei.clamp(h.drag.el+(p.clientY-h.drag.y)*b,-12,80),h.dirty=!0});let m=p=>{h.drag&&p.pointerId===h.drag.id?(h.drag=null,h.pinch=null,s.style.cursor="grab"):h.pinch=null};return s.addEventListener("pointerup",m),s.addEventListener("pointercancel",m),s.addEventListener("wheel",p=>{p.preventDefault(),h.lastUser=performance.now(),h.zoom=ei.clamp(h.zoom*(p.deltaY<0?1.1:1/1.1),.6,4),h.dirty=!0},{passive:!1}),s.addEventListener("dblclick",()=>Zm()),new Promise(p=>{new ds().setMeshoptDecoder(lr).load(e,_=>{if(h.disposed)return p({ok:!1,err:"closed"});let x=_.scene;r.add(x),h.model=x;let E=new xn().setFromObject(x);E.getCenter(h.center),h.size=E.getSize(new R).length();let S=new J(new Bn(1,1),new At({map:TM(),transparent:!0,depthWrite:!1})),C=E.getSize(new R);S.scale.set(C.x*1.5,C.z*1.7,1),S.rotation.x=-Math.PI/2,S.position.set(h.center.x,E.min.y+5e-4,h.center.z),r.add(S);let v=0;x.traverse(I=>{I.isMesh&&(v+=(I.geometry.index?I.geometry.index.count:I.geometry.attributes.position.count)/3)});let w=AM(Xt,t,x);h.dirty=!0,p({ok:!0,triangles:Math.round(v),controls:w})},void 0,_=>p({ok:!1,err:String(_&&_.message||_)}))})}function AM(i,e,t){let n=Qf[e.unit],s=e.controls;if(!n||!s)return 0;let r=document.createElement("div");r.className="u3d-ctl",r.style.cssText="position:absolute;inset:0;pointer-events:none;overflow:hidden;",i.host.appendChild(r),i.layer=r;let a=[],o=[];t.traverse(m=>{m.isMesh&&o.push(m)});let c=(m,p,b)=>{if(!m)return;let _=document.createElement("div");_.className="u3d-"+p,_.dataset.i=b,_.style.cssText="position:absolute;pointer-events:auto;",r.appendChild(_),a.push({el:_,kind:p,i:b,p:new R(m[0],m[1],m[2]),n:new R(m[3],m[4],m[5]),r:m[6],hidden:!1,blocked:!1})};(n.k||[]).forEach((m,p)=>{s.knobs[p]&&c(m,"k",p)}),(n.t||[]).forEach((m,p)=>{s.toggles[p]&&c(m,"t",p)}),(n.d||[]).forEach((m,p)=>{s.meters&&s.meters[p]&&c(m,"d",p)});let l=m=>`<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="27" fill="none" stroke="rgba(0,0,0,.55)" stroke-width="7" stroke-dasharray="127 170" transform="rotate(135 32 32)"/><circle cx="32" cy="32" r="27" fill="none" stroke="var(--accent)" stroke-width="5" stroke-linecap="round" stroke-dasharray="${(m*127).toFixed(1)} 170" transform="rotate(135 32 32)"/></svg>`,h=m=>{let p=(-50+100*m)*Math.PI/180,b=32+24*Math.sin(p),_=44-24*Math.cos(p);return`<svg viewBox="0 0 64 64"><path d="M13.6 28.6 A24 24 0 0 1 50.4 28.6" fill="none" stroke="rgba(0,0,0,.5)" stroke-width="4"/><path d="M39.7 21.3 A24 24 0 0 1 50.4 28.6" fill="none" stroke="#e0402a" stroke-width="4"/><line x1="32" y1="44" x2="${b.toFixed(1)}" y2="${_.toFixed(1)}" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round"/><circle cx="32" cy="44" r="3" fill="var(--accent)"/></svg>`},d=m=>{if(m.kind==="d"){let p=s.meters[m.i],b=Math.round(Math.min(1,Math.max(0,p.get()))*200)/200;m.lastN!==b&&(m.lastN=b,m.el.innerHTML=h(b)),m.el.setAttribute("data-tip",p.label+": "+p.text());return}if(m.kind==="k"){let p=s.knobs[m.i],b=p.get();m.lastN!==b&&(m.lastN=b,m.el.innerHTML=l(b)),m.el.setAttribute("data-tip",p.label+": "+p.text()+" \xB7 drag up / down (Shift = fine), wheel, double-click = default")}else{let p=s.toggles[m.i],b=!!p.on();m.el.classList.toggle("on",b),m.el.setAttribute("data-tip",p.label+(b?": ON":": off")+" \xB7 click")}};a.forEach(m=>{if(d(m),m.kind==="d"){m.el.addEventListener("pointerdown",p=>p.stopPropagation());return}if(m.kind==="k"){let p=s.knobs[m.i];m.el.addEventListener("pointerdown",_=>{_.stopPropagation(),_.preventDefault(),m.el.setPointerCapture(_.pointerId),m.drag={y:_.clientY,n:p.get()},m.el.classList.add("turning")}),m.el.addEventListener("pointermove",_=>{m.drag&&(_.stopPropagation(),p.setNorm(Math.min(1,Math.max(0,m.drag.n-(_.clientY-m.drag.y)/160*(_.shiftKey?.2:1)))),d(m))});let b=()=>{m.drag=null,m.el.classList.remove("turning")};m.el.addEventListener("pointerup",b),m.el.addEventListener("pointercancel",b),m.el.addEventListener("wheel",_=>{_.preventDefault(),_.stopPropagation(),p.setNorm(Math.min(1,Math.max(0,p.get()+(_.deltaY<0?1:-1)*(_.shiftKey?.005:.02)))),d(m)},{passive:!1}),m.el.addEventListener("dblclick",_=>{_.stopPropagation(),p.reset(),d(m)})}else{let p=s.toggles[m.i];m.el.addEventListener("pointerdown",b=>b.stopPropagation()),m.el.addEventListener("click",b=>{b.stopPropagation(),p.click(),setTimeout(()=>d(m),60)}),m.el.addEventListener("dblclick",b=>b.stopPropagation())}}),i.ctlTimer=setInterval(()=>a.forEach(m=>{m.kind!=="d"&&d(m)}),250),a.some(m=>m.kind==="d")&&(i.meterTimer=setInterval(()=>a.forEach(m=>{m.kind==="d"&&!m.hidden&&!m.blocked&&d(m)}),50));let u=new R,f=new R,g=new R;i.placeCtl=()=>{let m=i.host.clientWidth,p=i.host.clientHeight,b=i.ctlOn!==!1;for(let _ of a){f.copy(i.cam.position).sub(_.p).normalize();let x=_.n.dot(f);u.copy(_.p).project(i.cam),g.copy(f).cross(i.cam.up).normalize().multiplyScalar(_.r).add(_.p).project(i.cam);let E=Math.max(_.kind==="t"?6:9,Math.hypot((g.x-u.x)*m/2,(g.y-u.y)*p/2)*(_.kind==="t"?.9:_.kind==="d"?1:1.25));_.hidden=!b||x<.12||u.z>1,_.el.style.display=_.hidden||_.blocked?"none":"",_.el.style.left=(u.x+1)/2*m-E+"px",_.el.style.top=(1-u.y)/2*p-E+"px",_.el.style.width=_.el.style.height=2*E+"px",_.el.style.opacity=Math.min(1,(x-.12)*4).toFixed(2)}};let y=new os;return i.occlude=()=>{for(let m of a){if(m.hidden){m.blocked=!1;continue}let p=i.cam.position.distanceTo(m.p);y.set(i.cam.position,u.copy(m.p).sub(i.cam.position).normalize()),y.far=p;let b=y.intersectObjects(o,!1)[0];m.blocked=!!b&&b.distance<p-Math.max(m.r*1.5,.004),m.el.style.display=m.hidden||m.blocked?"none":""}},i.ctlItems=a,a.length}function RM(i){Xt&&(Xt.ctlOn=!!i,Xt.st.dirty=!0)}function Zm(){if(!Xt)return;let i=Xt.st;i.az=pu.az,i.el=pu.el,i.zoom=1,i.lastUser=performance.now(),i.dirty=!0}function CM(i){Xt&&(Xt.st.spin=!!i,Xt.st.lastUser=0,Xt.st.dirty=!0)}function PM(i){Xt&&(Xt.st.az+=i,Xt.st.lastUser=performance.now(),Xt.st.dirty=!0)}function IM(){if(!Xt)return{open:!1};let i=Xt.ctlItems||[];return{open:!0,az:Xt.st.az,el:Xt.st.el,zoom:Xt.st.zoom,loaded:!!Xt.st.model,spin:Xt.st.spin,controls:i.length,controlsOn:Xt.ctlOn!==!1,shown:i.filter(e=>e.el.style.display!=="none").length}}function $m(){if(!Xt)return;let i=Xt;Xt=null,i.st.disposed=!0,cancelAnimationFrame(i.st.raf),i.ro.disconnect(),clearInterval(i.ctlTimer),clearInterval(i.meterTimer),i.layer&&i.layer.remove(),i.scene.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&[].concat(e.material).forEach(t=>{for(let n in t)t[n]&&t[n].isTexture&&t[n].dispose();t.dispose()})}),i.pmrem.dispose(),i.renderer.dispose(),i.renderer.forceContextLoss(),i.cv.remove()}window.unit3d={open:wM,close:$m,reset:Zm,setSpin:CM,turn:PM,state:IM,showControls:RM,hasControls:i=>!!Qf[i]};var gu=[["v8","TWIN-TURBO V8"],["rotary","ROTARY"],["electric","ELECTRIC"],["drag","SUPERCHARGED DRAG"]],LM=16742938;function ng(){let i=(e,t,n,s)=>new nt(Object.assign({color:e,metalness:t,roughness:n},s||{}));return{orange:i(LM,.55,.3),gun:i(3817286,.85,.36),dark:i(2106151,.75,.48),chrome:i(15659508,1,.1),copper:i(13136954,.95,.28),rubber:i(1250067,0,.85),carbon:i(1776928,.35,.42),blued:i(5988232,.95,.3),hv:i(16738816,.1,.45),amber:i(16757575,.2,.4,{emissive:16747034,emissiveIntensity:.9}),alu:i(12172998,.9,.3)}}var jt=(i,e,t,n)=>new J(new Wt(i,e,t),n),nn=(i,e,t,n,s=28)=>new J(new sn(i,e,t,s),n),tp=(i,e,t,n=40)=>new J(new As(i,e,14,n),t),pr=(i,e,t)=>new J(new kr(new is(i.map(n=>new R(...n))),40,e,10,!1),t),ze=(i,e,t,n,s=0,r=0,a=0)=>(i.position.set(e,t,n),i.rotation.set(s,r,a),i),on=(...i)=>{let e=new ct;return i.forEach(t=>e.add(t)),e};function Qr(i,e,t,n,s,r="z"){let a=new ct;for(let o=0;o<n;o++){let c=(o+.5)/n-.5;a.add(ze(jt(r==="z"?i:i/(n*2.2),e,r==="z"?t/(n*2.2):t,s),r==="x"?c*i:0,0,r==="z"?c*t:0))}return a}function DM(i,e){let t=on(tp(.042,.022,i.alu),ze(nn(.03,.034,.03,i.alu),0,0,0,Math.PI/2),ze(nn(.022,.022,.06,i.chrome),0,0,.045,Math.PI/2)),n=ze(on(tp(.038,.02,i.blued),ze(nn(.024,.024,.05,i.blued),0,-.04,0)),0,0,-.06),s=ze(nn(.018,.018,.05,i.dark),0,0,-.03,Math.PI/2),r=on(t,s,n);return r.rotation.y=e*Math.PI/2,r}function FM(i,e,t=120){let n=new ki;for(let s=0;s<=t;s++){let r=s/t*Math.PI*2,a=e*Math.cos(3*r)+i*Math.cos(r),o=e*Math.sin(3*r)+i*Math.sin(r);s?n.lineTo(a,o):n.moveTo(a,o)}return n}function NM(i){let e=new ki,t=[0,1,2].map(s=>[i*Math.cos(Math.PI/2+s*2*Math.PI/3),i*Math.sin(Math.PI/2+s*2*Math.PI/3)]),n=i*Math.sqrt(3);e.moveTo(...t[0]);for(let s=0;s<3;s++){let r=t[s],a=t[(s+1)%3],o=t[(s+2)%3],c=Math.atan2(r[1]-o[1],r[0]-o[0]),l=Math.atan2(a[1]-o[1],a[0]-o[0]);e.absarc(o[0],o[1],n*.92,c,l+(l<c?2*Math.PI:0),!1)}return e}function Qm(i,e,t,n,s){let r=new ki,a=.02;r.moveTo(-i/2+a,-e/2),r.lineTo(i/2-a,-e/2),r.quadraticCurveTo(i/2,-e/2,i/2,-e/2+a),r.lineTo(i/2,e/2-a),r.quadraticCurveTo(i/2,e/2,i/2-a,e/2),r.lineTo(-i/2+a,e/2),r.quadraticCurveTo(-i/2,e/2,-i/2,e/2-a),r.lineTo(-i/2,-e/2+a),r.quadraticCurveTo(-i/2,-e/2,-i/2+a,-e/2),n&&r.holes.push(n);let o=new Ba(r,{depth:t,bevelEnabled:!0,bevelThickness:.003,bevelSize:.003,bevelSegments:2,curveSegments:48});return o.translate(0,0,-t/2),new J(o,s)}function eg(i,e,t){let n=new ct;for(let s=0;s<3;s++){let r=ze(jt(e*.55,e*2,i,t),0,0,0,0,0,s*Math.PI/3);n.add(r)}return n.add(ze(nn(.01,.01,i+.05,t),0,0,0,Math.PI/2)),n}function tg(i,e){e(ze(jt(.34,.14,.44,i.gun),0,.1,0),"ENGINE BLOCK",[0,-.05,-.03]),[-1,1].forEach(n=>{let s=on(jt(.12,.055,.42,i.gun),ze(jt(.105,.03,.4,i.orange),0,.04,0),ze(Qr(.08,.012,.38,9,i.orange),0,.06,0));e(ze(s,n*.13,.215,0,0,0,-n*.7),n<0?"CYLINDER HEAD (LEFT)":"CYLINDER HEAD (RIGHT)",[n*.24,.1,0]);let r=on(...[0,1,2,3].map(a=>pr([[n*.2,.17,-.15+a*.1],[n*.27,.12,-.13+a*.09],[n*.3,.12,.02+a*.015]],.011,i.chrome)));e(r,n<0?"EXHAUST HEADER (LEFT)":"EXHAUST HEADER (RIGHT)",[n*.16,-.06,-.02]),e(ze(DM(i,n),n*.33,.16,.1),n<0?"TURBO (LEFT)":"TURBO (RIGHT)",[n*.22,.1,.12])});let t=on(jt(.1,.05,.38,i.chrome),...[0,1,2,3,4,5,6,7].map(n=>ze(nn(.012,.012,.08,i.chrome),(n%2?1:-1)*.05,-.03,-.16+Math.floor(n/2)*.1,0,0,(n%2?-1:1)*.9)));e(ze(t,0,.285,0),"INTAKE PLENUM",[0,.26,-.02]),e(ze(nn(.035,.035,.05,i.alu),0,.285,.23,Math.PI/2),"THROTTLE BODY",[0,.22,.2]),e(ze(on(jt(.5,.11,.028,i.alu),ze(Qr(.48,.1,.03,24,i.dark,"x"),0,0,.012)),0,.12,.37),"INTERCOOLER",[0,-.02,.24]),e(ze(nn(.05,.05,.025,i.chrome),0,.09,.235,Math.PI/2),"CRANK PULLEY",[0,-.08,.34]),e(ze(jt(.27,.05,.38,i.dark),0,.012,0),"OIL PAN",[0,-.16,0])}function UM(i,e){let t=()=>FM(.1,.016);[["FRONT IRON",-.105,"plate"],["ROTOR HOUSING (FRONT)",-.06,"housing"],["INTERMEDIATE PLATE",0,"plate"],["ROTOR HOUSING (REAR)",.06,"housing"],["REAR IRON",.105,"plate"]].forEach(([a,o,c],l)=>{let h=new Or;h.absarc(0,0,.03,0,Math.PI*2,!0);let d=c==="housing"?Qm(.32,.27,.05,t(),i.gun):Qm(.32,.27,.02,h,c==="plate"&&l===2?i.alu:i.dark);c==="housing"&&d.add(ze(Qr(.3,.012,.05,1,i.orange),0,.135,0,0,0,0)),e(ze(d,o,.15,0,0,Math.PI/2,0),a,o?[o*2.6,.02*(l%2?1:-1),0]:[0,-.05,-.06])}),[-1,1].forEach((a,o)=>{let c=new Ba(NM(.083),{depth:.04,bevelEnabled:!0,bevelThickness:.003,bevelSize:.003,bevelSegments:2,curveSegments:24});c.translate(0,0,-.02);let l=new J(c,i.orange);l.add(ze(nn(.026,.026,.044,i.chrome),0,0,0,Math.PI/2)),e(ze(l,a*.06,.15+(o?-.012:.012),0,0,Math.PI/2,o*Math.PI/3),o?"ROTOR (REAR)":"ROTOR (FRONT)",[a*.21,.2,.02])});let s=on(ze(nn(.012,.012,.46,i.chrome),0,0,0,0,0,Math.PI/2),ze(nn(.028,.028,.04,i.chrome),-.06,.012,0,0,0,Math.PI/2),ze(nn(.028,.028,.04,i.chrome),.06,-.012,0,0,0,Math.PI/2),ze(nn(.05,.05,.02,i.alu),-.22,0,0,0,0,Math.PI/2));e(ze(s,0,.15,0),"ECCENTRIC SHAFT",[0,-.15,.2]);let r=on(...[-1,1].map(a=>pr([[a*.06,.28,-.02],[a*.05,.33,-.08],[a*.02,.34,-.2]],.02,i.alu)),ze(jt(.12,.05,.08,i.alu),0,.34,-.22));e(r,"INTAKE MANIFOLD",[0,.2,-.1]),e(pr([[0,.15,.14],[.02,.15,.24],[.15,.12,.33],[.36,.1,.34]],.022,i.chrome),"PERIPHERAL EXHAUST",[.1,-.02,.18]),e(ze(on(jt(.26,.09,.03,i.alu),ze(Qr(.25,.08,.03,18,i.dark,"x"),0,0,.012)),-.05,.08,.37),"OIL COOLER",[-.12,-.06,.22]),e(ze(jt(.3,.04,.24,i.dark),0,.02,0),"SUMP",[0,-.14,0])}function OM(i,e){e(ze(jt(.62,.03,.42,i.dark),0,.015,-.12),"BATTERY TRAY",[0,-.12,-.04]);for(let r=0;r<3;r++)for(let a=0;a<4;a++){let o=on(jt(.13,.065,.12,i.gun),ze(jt(.12,.008,.11,i.orange),0,.036,0),ze(nn(.008,.008,.012,i.copper),-.04,.044,0),ze(nn(.008,.008,.012,i.copper),.04,.044,0));e(ze(o,-.225+a*.15,.065,-.26+r*.135),r===0&&a===0?"BATTERY MODULES":"",[(a-1.5)*.07,.07+r*.03,(r-1)*.08-.05])}let t=on(ze(nn(.085,.085,.17,i.gun,36),0,0,0,0,0,Math.PI/2),...[0,1,2,3,4,5,6].map(r=>ze(tp(.087,.006,i.dark),-.075+r*.025,0,0,0,Math.PI/2,0)));e(ze(t,-.05,.11,.2),"MOTOR HOUSING",[0,.12,.08]),e(ze(on(ze(nn(.07,.07,.15,i.copper,36),0,0,0,0,0,Math.PI/2),ze(nn(.045,.045,.152,i.dark,24),0,0,0,0,0,Math.PI/2)),-.05,.11,.2),"STATOR WINDINGS",[0,.26,.16]),e(ze(on(ze(nn(.04,.04,.16,i.chrome,24),0,0,0,0,0,Math.PI/2),ze(nn(.012,.012,.3,i.chrome),0,0,0,0,0,Math.PI/2)),-.05,.11,.2),"ROTOR + SHAFT",[-.3,.06,.2]),e(ze(nn(.09,.09,.02,i.orange,36),-.145,.11,.2,0,0,Math.PI/2),"END CAP",[-.2,-.02,.06]);let n=on(jt(.1,.16,.14,i.gun),ze(nn(.045,.045,.02,i.chrome,24),.055,.03,.02,0,0,Math.PI/2),ze(nn(.028,.028,.02,i.chrome,18),.055,-.04,-.03,0,0,Math.PI/2));e(ze(n,.1,.11,.2),"REDUCTION GEARS",[.22,.04,.12]);let s=on(jt(.22,.06,.15,i.carbon),ze(Qr(.2,.01,.13,10,i.dark),0,.035,0),...[-1,0,1].map(r=>ze(nn(.012,.012,.03,i.hv),.12,0,r*.04,0,0,Math.PI/2)));e(ze(s,.18,.21,-.05),"INVERTER",[.18,.2,-.02]),e(on(...[-1,0,1].map(r=>pr([[.29,.21,-.05+r*.04],[.31,.16,.05+r*.02],[.18,.14,.2+r*.015]],.009,i.hv))),"HIGH-VOLTAGE CABLES",[.26,.08,.04]),e(ze(jt(.3,.012,.2,i.alu),.12,.17,-.05),"COOLANT PLATE",[.04,.12,-.18])}function BM(i,e){e(ze(jt(.36,.16,.46,i.gun),0,.1,0),"BIG-BLOCK",[0,-.05,-.03]),[-1,1].forEach(r=>{let a=on(jt(.13,.06,.44,i.gun),ze(jt(.115,.032,.42,i.orange),0,.045,0),ze(Qr(.09,.012,.4,10,i.orange),0,.066,0));e(ze(a,r*.14,.225,0,0,0,-r*.65),r<0?"CYLINDER HEAD (LEFT)":"CYLINDER HEAD (RIGHT)",[r*.26,.08,0]);let o=on(...[0,1,2,3].map(c=>pr([[r*.21,.16,-.16+c*.105],[r*.3,.17,-.17+c*.105],[r*.36,.25,-.24+c*.105]],.013,i.chrome)));e(o,r<0?"ZOOMIE HEADERS (LEFT)":"ZOOMIE HEADERS (RIGHT)",[r*.18,.04,-.02])}),e(ze(jt(.18,.025,.36,i.alu),0,.27,0),"BLOWER MANIFOLD",[0,.14,0]);let t=on(jt(.17,.12,.36,i.orange),...[-1,1].map(r=>ze(nn(.06,.06,.36,i.orange,32),r*.045,0,0,Math.PI/2)),ze(Qr(.16,.13,.34,8,i.gun),0,0,0));e(ze(t,0,.345,0),"BLOWER CASE",[0,.2,0]),e(ze(on(ze(eg(.34,.045,i.alu),-.045,0,0),ze(eg(.34,.045,i.alu),.045,0,0)),0,.345,0),"BLOWER ROTORS",[0,.1,.3]);let n=on(jt(.16,.08,.2,i.chrome),ze(jt(.12,.05,.03,i.dark),0,.01,.1),...[-1,1].map(r=>ze(jt(.05,.004,.05,i.alu),r*.035,.042,0,0,0,.3)));e(ze(n,0,.45,-.02),"INJECTOR HAT",[0,.27,-.12]);let s=on(ze(nn(.05,.05,.04,i.chrome),0,.345,.2,Math.PI/2),ze(nn(.045,.045,.04,i.chrome),0,.1,.24,Math.PI/2),pr([[.05,.345,.21],[.05,.1,.25]],.006,i.rubber),pr([[-.05,.345,.21],[-.045,.1,.25]],.006,i.rubber));e(s,"BLOWER BELT + PULLEYS",[0,.04,.32]),e(on(...[-1,1].map(r=>pr([[r*.06,.45,-.12],[r*.12,.38,-.2],[r*.16,.2,-.24]],.006,i.hv))),"FUEL LINES",[0,.12,-.24]),e(ze(jt(.29,.06,.4,i.dark),0,.012,0),"OIL PAN",[0,-.16,0])}function ig(i,e,t){let n=(a,o,c,l)=>(Object.assign(a.userData,{label:o||"",home:a.position.clone(),dir:new R(...c),homeRot:a.rotation.clone(),rot:l||null}),e.add(a),t.push(a),a),s=on(ze(jt(1,.02,.92,i.dark),0,-.05,0),ze(jt(.02,.2,.92,i.gun),-.5,.05,0),ze(jt(.02,.2,.92,i.gun),.5,.05,0),ze(jt(1,.2,.02,i.gun),0,.05,-.46));s.userData.chassis=!0,e.add(s);let r=ze(jt(1.02,.265,.025,i.orange),0,.075,.475);return r.name="faceplate",n(r,"FACEPLATE",[0,.27,-1.15],[-.2,0,0]),n}function sg(i){let e=ng(),t=new ct,n=[],s=ig(e,t,n);return({v8:tg,rotary:UM,electric:OM,drag:BM}[i]||tg)(e,s),t.userData={kind:gu.some(r=>r[0]===i)?i:"v8",parts:n,materials:e,real:!1},t}var Oc={v8:[{id:"pw_v8_block",label:"ENGINE BLOCK",at:[0,-.04,-.03],fit:[.4,.34,.46],dir:[0,-.07,-.16]},{id:"pw_v8_plenum",label:"INTAKE PLENUM",optional:!0,at:[0,.2,-.03],fit:[.22,.14,.38],dir:[0,.14,.12]},{id:"pw_v8_headers",label:"EXHAUST HEADERS (LEFT)",rot:[0,0,-90],at:[-.27,-.03,-.05],fit:[.1,.3,.4],dir:[-.3,.08,-.04]},{id:"pw_v8_headers",label:"EXHAUST HEADERS (RIGHT)",copy:!0,mirror:!0,rot:[0,0,-90],at:[.27,-.03,-.05],fit:[.1,.3,.4],dir:[.3,.08,-.04]},{id:"pw_v8_turbo",label:"TURBO (LEFT)",at:[-.37,0,.25],fit:[.2,.2,.2],dir:[-.16,.22,.16]},{id:"pw_v8_turbo",label:"TURBO (RIGHT)",copy:!0,mirror:!0,at:[.37,0,.25],fit:[.2,.2,.2],dir:[.16,.22,.16]},{id:"pw_v8_intercooler",label:"INTERCOOLER",rot:[0,90,0],at:[0,-.03,.39],fit:[.5,.22,.08],dir:[0,.06,.3]}],rotary:[{id:"pw_rot_housing",label:"ROTOR HOUSINGS",at:[-.06,-.04,-.1],fit:[.36,.34,.36],dir:[-.06,-.06,-.18]},{id:"pw_rot_rotor",label:"ROTOR + ECCENTRIC SHAFT",at:[-.06,-.03,.2],fit:[.3,.24,.2],dir:[0,.16,.26]},{id:"pw_rot_intake",label:"INTAKE MANIFOLD",at:[.3,-.04,-.12],fit:[.3,.26,.42],dir:[.26,.12,-.06]},{id:"pw_rot_turbo",label:"TURBO",at:[-.37,-.03,.14],fit:[.2,.22,.22],dir:[-.2,.22,.1]},{id:"pw_rot_oilcooler",label:"OIL COOLER",rot:[0,90,0],at:[.24,-.03,.39],fit:[.4,.18,.08],dir:[.1,.06,.3]}],electric:[{id:"pw_ev_battery",label:"BATTERY PACK",rot:[0,90,0],at:[0,-.04,-.25],fit:[.62,.2,.36],dir:[0,-.08,-.2]},{id:"pw_ev_inverter",label:"INVERTER",rot:[0,90,0],at:[0,.15,-.25],fit:[.36,.1,.3],dir:[-.22,.2,.14]},{id:"pw_ev_motor",label:"DRIVE MOTOR",rot:[0,90,0],at:[-.17,-.04,.1],fit:[.42,.24,.24],dir:[-.28,.12,.06]},{id:"pw_ev_gearbox",label:"REDUCTION GEARBOX",rot:[0,90,0],at:[.22,-.04,.1],fit:[.3,.22,.2],dir:[.26,.12,.06]},{id:"pw_ev_radiator",label:"RADIATOR + FAN",rot:[0,90,0],at:[0,-.03,.34],fit:[.5,.24,.2],dir:[0,.08,.32]}],drag:[{id:"pw_drag_block",label:"BIG-BLOCK",at:[0,-.04,-.05],fit:[.4,.36,.5],dir:[0,-.08,-.16]},{id:"pw_drag_blower",label:"BLOWER + INJECTOR HAT",at:[0,.22,-.06],fit:[.24,.3,.3],dir:[.12,.22,.2]},{id:"pw_drag_headers",label:"ZOOMIE HEADERS",at:[-.33,-.02,-.06],fit:[.2,.16,.46],dir:[-.24,.06,-.04]},{id:"pw_drag_fuelpump",label:"FUEL PUMP",at:[.35,-.04,0],fit:[.18,.22,.22],dir:[.24,.12,.04]},{id:"pw_drag_pulley",label:"BLOWER BELT DRIVE",at:[0,-.02,.3],fit:[.36,.24,.12],dir:[0,.1,.3]}]},HM=i=>[...new Set((Oc[i]||[]).map(e=>e.id))];function kM(i,e){let t=new ct;t.add(i),e.rot&&t.rotation.set(...e.rot.map(c=>c*Math.PI/180)),e.mirror&&(t.scale.x=-1),t.updateMatrixWorld(!0);let n=new xn().setFromObject(t),s=n.getSize(new R),r=Math.min(e.fit[0]/Math.max(s.x,1e-6),e.fit[1]/Math.max(s.y,1e-6),e.fit[2]/Math.max(s.z,1e-6)),a=n.getCenter(new R),o=new ct;return o.name=e.id+(e.copy?"_2":""),o.scale.setScalar(r),o.add(t),t.position.set(-a.x,-n.min.y,-a.z),o.position.set(e.at[0],e.at[1],e.at[2]),o}function rg(i,e){if(!Oc[i]||Oc[i].some(c=>!c.optional&&!e[c.id]))return null;let t=ng(),n=new ct,s=[],r=new Set,a=[],o=ig(t,n,s);for(let c of Oc[i]){let l=e[c.id];if(!l){a.push(c.id);continue}let h=c.copy||r.has(c.id)?l.clone(!0):l;r.add(c.id),o(kM(h,c),c.label,c.dir)}return n.userData={kind:i,parts:s,materials:t,real:!0,ids:[...r],missing:a},n}function ip(i,e){i.forEach(t=>{let n=t.userData;t.position.copy(n.home).addScaledVector(n.dir,e),n.rot&&t.rotation.set(n.homeRot.x+n.rot[0]*e,n.homeRot.y+n.rot[1]*e,n.homeRot.z+n.rot[2]*e)})}var ea=null;function zM(i){let{layer:e,cam:t,engine:n}=i,s=i.host.clientWidth,r=i.host.clientHeight,a=i.e>.35;if(e.style.opacity=a?String(Math.min(1,(i.e-.35)/.4)):"0",!a){e.childElementCount&&(e.innerHTML="");return}let o=n.userData.parts.filter(p=>p.userData.label),c=new R,l=new xn;e.childElementCount!==o.length&&(e.innerHTML="",o.forEach(p=>{let b=document.createElement("span");b.textContent=p.userData.label,e.appendChild(b)}));let h=[],d=[...e.children],u=i.host.querySelector(".pe-bar"),f=i.host.querySelector(".pe-hint"),g=u?u.offsetTop+u.offsetHeight+4:34,y=f?r-f.offsetTop+3:22,m=o.map((p,b)=>(l.setFromObject(p).getCenter(c),c.project(t),{i:b,x:(c.x*.5+.5)*s,y:(-c.y*.5+.5)*r,z:c.z})).sort((p,b)=>p.y-b.y);for(let p of m){let b=d[p.i];b.offsetWidth&&(b._w=b.offsetWidth,b._h=b.offsetHeight);let _=b._w||90,x=b._h||16,E=Math.max(4,Math.min(s-_-4,p.x+10)),S=Math.max(g,Math.min(r-x-y,p.y-x/2));for(let v=0;v<40&&h.some(w=>E<w.x+w.w+3&&w.x<E+_+3&&S<w.y+w.h+2&&w.y<S+x+2);v++)S+=x+3;if(S>r-x-y){S=Math.max(g,Math.min(r-x-y,p.y-x/2));for(let v=0;v<40&&h.some(w=>E<w.x+w.w+3&&w.x<E+_+3&&S<w.y+w.h+2&&w.y<S+x+2);v++)E=Math.min(s-_-4,E+24)}let C=S<g||S>r-x-y||h.some(v=>E<v.x+v.w+3&&v.x<E+_+3&&S<v.y+v.h+2&&v.y<S+x+2);b.style.display=C||p.z>1?"none":"",C||(h.push({x:E,y:S,w:_,h:x}),b.style.transform=`translate(${E.toFixed(1)}px, ${S.toFixed(1)}px)`)}}function GM(i,e={}){lg();let t;try{t=new oi({antialias:!e.lowQuality,alpha:!0,powerPreference:"high-performance"})}catch{return Promise.resolve({ok:!1,err:"no WebGL"})}if(!t.getContext())return Promise.resolve({ok:!1,err:"no WebGL"});t.setClearColor(0,0),t.toneMapping=Qn,t.toneMappingExposure=1.1,t.setPixelRatio(Math.min(window.devicePixelRatio||1,e.lowQuality?1:2));let n=t.domElement;n.className="pe-canvas",n.style.cssText="position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab;",i.appendChild(n);let s=document.createElement("div");s.className="pe-labels",i.appendChild(s);let r=new Un,a=new Pi(t);r.environment=a.fromScene(new fs,.04).texture;let o=new $n(16777215,1.6);o.position.set(-1.5,2.2,1.8),r.add(o);let c=new $n(new De(e.accent||"#ff7a1a"),.9);c.position.set(1.6,.9,-1.6),r.add(c);let l=(()=>{let b=document.createElement("canvas");b.width=b.height=128;let _=b.getContext("2d"),x=_.createRadialGradient(64,64,6,64,64,62);return x.addColorStop(0,"rgba(0,0,0,0.6)"),x.addColorStop(1,"rgba(0,0,0,0)"),_.fillStyle=x,_.fillRect(0,0,128,128),new gn(b)})(),h=ze(new J(new Bn(1.9,1.6),new At({map:l,transparent:!0,depthWrite:!1})),0,-.065,0,-Math.PI/2);r.add(h);let d=new Kt(32,1,.01,50),u=ea={host:i,renderer:t,cv:n,layer:s,scene:r,cam:d,pmrem:a,engine:null,kind:e.engine||"v8",e:0,goal:0,az:-32,el:34,zoom:1,dirty:!0,raf:0,drag:null,disposed:!1,faceTex:null,token:0,loading:!1};new Ls().load("/modules/hw_pitwall_face.webp",b=>{u.disposed||(b.colorSpace=zt,b.anisotropy=4,u.faceTex=b,og(u),u.dirty=!0)},void 0,()=>{});let f=()=>{let b=u.az*Math.PI/180,_=u.el*Math.PI/180,x=1.8/u.zoom*(1+.4*u.e);d.position.set(x*Math.sin(b)*Math.cos(_),.12+x*Math.sin(_),x*Math.cos(b)*Math.cos(_)),d.lookAt(0,.12+.1*u.e,.08*u.e)},g=()=>{let b=Math.max(1,i.clientWidth),_=Math.max(1,i.clientHeight);t.setSize(b,_,!1),d.aspect=b/_,d.updateProjectionMatrix(),u.dirty=!0};u.ro=new ResizeObserver(g),u.ro.observe(i),g();let y=performance.now(),m=b=>{if(u.disposed)return;u.raf=requestAnimationFrame(m);let _=Math.min(.1,(b-y)/1e3);y=b,Math.abs(u.goal-u.e)>1e-4&&(u.e+=(u.goal-u.e)*(1-Math.pow(.02,_)),Math.abs(u.goal-u.e)<.001&&(u.e=u.goal),u.dirty=!0),!u.drag&&b-(u.lastUser||0)>5e3&&(u.az+=_*6,u.dirty=!0),!(!u.dirty||document.hidden)&&(u.dirty=!1,u.engine&&ip(u.engine.userData.parts,ag(u.e)),f(),t.render(r,d),zM(u))};u.raf=requestAnimationFrame(m),n.addEventListener("pointerdown",b=>{n.setPointerCapture(b.pointerId),u.drag={x:b.clientX,y:b.clientY,az:u.az,el:u.el},u.lastUser=performance.now(),n.style.cursor="grabbing"}),n.addEventListener("pointermove",b=>{u.drag&&(u.az=u.drag.az-(b.clientX-u.drag.x)*.4,u.el=ei.clamp(u.drag.el+(b.clientY-u.drag.y)*.3,4,80),u.lastUser=performance.now(),u.dirty=!0)});let p=()=>{u.drag=null,n.style.cursor="grab"};return n.addEventListener("pointerup",p),n.addEventListener("pointercancel",p),n.addEventListener("wheel",b=>{b.preventDefault(),u.zoom=ei.clamp(u.zoom*(b.deltaY<0?1.1:1/1.1),.6,3),u.lastUser=performance.now(),u.dirty=!0},{passive:!1}),n.addEventListener("dblclick",()=>{u.az=-32,u.el=34,u.zoom=1,u.dirty=!0}),cg(u.kind).then(()=>({ok:!0}))}var ag=i=>i*i*(3-2*i);function og(i){if(!i.engine||!i.faceTex)return;let e=i.engine.getObjectByName("faceplate");if(!e)return;let t=new nt({map:i.faceTex,metalness:.35,roughness:.45}),n=e.material;e.material=[n,n,n,n,t,n]}var mu=null;function VM(i){return mu||(mu=new ds,mu.setMeshoptDecoder(lr)),new Promise(e=>mu.load("/models3d/"+i+".glb",t=>e(t.scene),void 0,()=>e(null)))}function ep(i,e){i.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&[].concat(t.material).forEach(n=>{for(let s in n)n[s]&&n[s].isTexture&&n[s]!==e&&n[s].dispose();n.dispose()})})}function np(i,e){let t=i.host.querySelector(".pe-wait");if(!e){t&&t.remove();return}t||(t=document.createElement("div"),t.className="pe-wait",t.style.cssText="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);color:#ffb347;font:600 12px system-ui,sans-serif;letter-spacing:0.08em;pointer-events:none;",i.host.appendChild(t)),t.textContent=e}function cg(i){let e=ea;if(!e)return Promise.resolve(null);e.kind=gu.some(s=>s[0]===i)?i:"v8";let t=++e.token;e.engine&&(e.scene.remove(e.engine),ep(e.engine,e.faceTex),e.engine=null),e.layer.innerHTML="",e.loading=!0,e.dirty=!0,np(e,"BRINGING IN THE "+gu.find(s=>s[0]===e.kind)[1]+"\u2026");let n=HM(e.kind);return Promise.all(n.map(s=>VM(s))).then(s=>{if(e.disposed||t!==e.token)return s.forEach(o=>o&&ep(o)),null;let r={};n.forEach((o,c)=>{r[o]=s[c]});let a=rg(e.kind,r);return a||(s.forEach(o=>o&&ep(o)),a=sg(e.kind),a.userData.missing=n.filter((o,c)=>!s[c])),e.engine=a,e.scene.add(a),og(e),e.loading=!1,np(e,""),e.layer.innerHTML="",ip(a.userData.parts,ag(e.e)),e.dirty=!0,e.kind})}function WM(i){let e=ea;return e?(e.goal=i===void 0?e.goal>.5?0:1:i?1:0,e.dirty=!0,e.goal>.5):!1}function qM(){let i=ea;if(!i)return{open:!1};let e=i.engine?i.engine.userData.parts:[],t=i.engine?i.engine.userData:{};return{open:!0,engine:i.kind,exploded:i.goal>.5,e:i.e,parts:e.length,labels:e.filter(n=>n.userData.label).map(n=>n.userData.label),loading:!!i.loading,real:!!t.real,ids:t.ids||[],missing:t.missing||[]}}function XM(i={}){let e=ea;e&&(i.az!==void 0&&(e.az=i.az),i.el!==void 0&&(e.el=i.el),i.zoom!==void 0&&(e.zoom=i.zoom),e.lastUser=performance.now()+1e9,e.dirty=!0)}function lg(){let i=ea;i&&(ea=null,np(i,""),i.disposed=!0,cancelAnimationFrame(i.raf),i.ro.disconnect(),i.scene.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&[].concat(e.material).forEach(t=>{for(let n in t)t[n]&&t[n].isTexture&&t[n].dispose();t.dispose()})}),i.pmrem.dispose(),i.renderer.dispose(),i.renderer.forceContextLoss(),i.cv.remove(),i.layer.remove())}typeof window<"u"&&(window.pitEngine={ENGINES:gu,REAL:Oc,open:GM,close:lg,setEngine:cg,explode:WM,state:qM,view:XM,buildEngine:sg,assembleReal:rg,explodeAt:ip});var jM=new TextEncoder,gs=(...i)=>new Uint8Array(i),cn=i=>gs(i>>>8&255,i&255),ut=i=>gs(i>>>24&255,i>>>16&255,i>>>8&255,i&255),Bs=i=>jM.encode(i);function mr(i){let e=0;for(let s of i)e+=s.length;let t=new Uint8Array(e),n=0;for(let s of i)t.set(s,n),n+=s.length;return t}var vi=(i,...e)=>{let t=mr(e);return mr([ut(8+t.length),Bs(i),t])},jn=(i,e,t,...n)=>vi(i,gs(e,t>>>16&255,t>>>8&255,t&255),...n),ug=mr([ut(65536),ut(0),ut(0),ut(0),ut(65536),ut(0),ut(0),ut(0),ut(1073741824)]),yi=i=>new Uint8Array(i);function hg(i){let e=[];for(let t of i){let n=e[e.length-1];n&&n[1]===t?n[0]++:e.push([1,t])}return e}function KM(i,e,t,n){let s=Math.round(i.duration/i.timescale*t),r=i.kind==="video",a=jn("tkhd",0,3,ut(0),ut(0),ut(e),ut(0),ut(s),yi(8),cn(0),cn(0),cn(r?0:256),cn(0),ug,ut(r?i.width<<16:0),ut(r?i.height<<16:0)),o=jn("mdhd",0,0,ut(0),ut(0),ut(i.timescale),ut(i.duration),cn(21956),cn(0)),c=jn("hdlr",0,0,ut(0),Bs(r?"vide":"soun"),yi(12),Bs(r?"VideoHandler\0":"SoundHandler\0")),l=r?jn("vmhd",0,1,yi(8)):jn("smhd",0,0,yi(4)),h=vi("dinf",jn("dref",0,0,ut(1),jn("url ",0,1))),d;if(r)d=vi("avc1",yi(6),cn(1),yi(16),cn(i.width),cn(i.height),ut(4718592),ut(4718592),ut(0),cn(1),yi(32),cn(24),cn(65535),vi("avcC",i.description));else if(i.codec==="aac"){let m=i.description,p=mr([gs(5,m.length),m]),b=mr([gs(4,13+p.length,64,21,0,0,0),ut(i.bitrate),ut(i.bitrate),p]),_=mr([gs(3,3+b.length+3,0,1,0),b,gs(6,1,2)]);d=vi("mp4a",yi(6),cn(1),yi(8),cn(i.channels),cn(16),cn(0),cn(0),ut(i.sampleRate*65536>>>0),jn("esds",0,0,_))}else d=vi("Opus",yi(6),cn(1),yi(8),cn(i.channels),cn(16),cn(0),cn(0),ut(48e3*65536>>>0),vi("dOps",gs(0,i.channels),cn(i.preSkip),ut(i.sampleRate),cn(0),gs(0)));let u=jn("stsd",0,0,ut(1),d),f=hg(i.samples.map(m=>m.dur)),g=jn("stts",0,0,ut(f.length),...f.map(([m,p])=>mr([ut(m),ut(p)]))),y=[u,g];if(r){let m=0,p=i.samples.map(_=>{let x=_.cts-m;return m+=_.dur,x});if(p.some(_=>_!==0)){let _=hg(p);y.push(jn("ctts",1,0,ut(_.length),..._.map(([x,E])=>mr([ut(x),ut(E>>>0)]))))}let b=[];i.samples.forEach((_,x)=>{_.key&&b.push(x+1)}),y.push(jn("stss",0,0,ut(b.length),...b.map(ut)))}return y.push(jn("stsc",0,0,ut(1),ut(1),ut(1),ut(1))),y.push(jn("stsz",0,0,ut(0),ut(i.samples.length),...i.samples.map(m=>ut(m.data.length)))),y.push(jn("stco",0,0,ut(n.length),...n.map(ut))),vi("trak",a,vi("mdia",o,c,vi("minf",l,h,vi("stbl",...y))))}function dg(i){let t=vi("ftyp",Bs("isom"),ut(512),Bs("isom"),Bs("iso2"),Bs("avc1"),Bs("mp41")),n=[];i.forEach((l,h)=>{let d=0;l.samples.forEach((u,f)=>{n.push({ti:h,si:f,time:d/l.timescale}),d+=u.dur})}),n.sort((l,h)=>l.time-h.time||l.ti-h.ti);let s=l=>{let h=i.map(()=>[]),d=l;for(let g of n)h[g.ti][g.si]=d,d+=i[g.ti].samples[g.si].data.length;let u=Math.max(...i.map(g=>Math.round(g.duration/g.timescale*1e3))),f=jn("mvhd",0,0,ut(0),ut(0),ut(1e3),ut(u),ut(65536),cn(256),yi(10),ug,yi(24),ut(i.length+1));return vi("moov",f,...i.map((g,y)=>KM(g,y+1,1e3,h[y])))},r=8;for(let l of i)for(let h of l.samples)r+=h.data.length;let a=s(0);a=s(t.length+a.length+8);let o=new Uint8Array(t.length+a.length+r),c=0;o.set(t,c),c+=t.length,o.set(a,c),c+=a.length,o.set(ut(r),c),o.set(Bs("mdat"),c+4),c+=8;for(let l of n){let h=i[l.ti].samples[l.si].data;o.set(h,c),c+=h.length}return o}async function fg(i=1080,e=1920){if(!window.VideoEncoder||!window.AudioEncoder||!window.VideoFrame||!window.AudioData)return{ok:!1,why:"no WebCodecs"};let t={codec:"avc1.640028",width:i,height:e,bitrate:8e6,framerate:30,avc:{format:"avc"}},n=null,s="no-preference";for(let a of["prefer-hardware","no-preference"])for(let o of["avc1.640028","avc1.4D0028","avc1.42E028"]){if(n)break;try{(await VideoEncoder.isConfigSupported({...t,codec:o,hardwareAcceleration:a})).supported&&(n=o,s=a)}catch{}}if(!n)return{ok:!1,why:"no H.264 encoder"};let r=null;for(let a of["mp4a.40.2","opus"])try{if((await AudioEncoder.isConfigSupported({codec:a,sampleRate:48e3,numberOfChannels:2,bitrate:192e3})).supported){r=a;break}}catch{}return r?{ok:!0,video:n,audio:r,hw:s}:{ok:!1,why:"no AAC / Opus encoder"}}async function YM(i){let e=await fg(i.W,i.H);if(!e.ok)throw new Error(e.why);let t=i.fps||30,n=Math.max(1,Math.round(i.sec*t)),s=9e4,r=s/t,a={kind:"video",timescale:s,duration:n*r,width:i.W,height:i.H,samples:[],description:null},o=48e3,c=2,l={kind:"audio",timescale:o,duration:0,channels:c,sampleRate:o,bitrate:192e3,samples:[],description:null,codec:e.audio==="opus"?"opus":"aac",preSkip:312},h=null,d=new VideoEncoder({output:(_,x)=>{x&&x.decoderConfig&&x.decoderConfig.description&&!a.description&&(a.description=new Uint8Array(x.decoderConfig.description.slice?x.decoderConfig.description.slice(0):x.decoderConfig.description));let E=new Uint8Array(_.byteLength);_.copyTo(E),a.samples.push({data:E,dur:r,cts:Math.round(_.timestamp/1e6*s),key:_.type==="key"})},error:_=>{h=_}});d.configure({codec:e.video,width:i.W,height:i.H,bitrate:8e6,framerate:t,avc:{format:"avc"},latencyMode:"quality",hardwareAcceleration:e.hw});let u=new AudioEncoder({output:(_,x)=>{if(x&&x.decoderConfig&&x.decoderConfig.description&&!l.description){let S=new Uint8Array(x.decoderConfig.description.slice?x.decoderConfig.description.slice(0):x.decoderConfig.description);l.description=S,l.codec==="opus"&&S.length>=12&&String.fromCharCode(...S.slice(0,8))==="OpusHead"&&(l.preSkip=S[10]|S[11]<<8)}let E=new Uint8Array(_.byteLength);_.copyTo(E),l.samples.push({data:E,dur:Math.round((_.duration||0)/1e6*o),ts:_.timestamp})},error:_=>{h=_}});u.configure({codec:e.audio,sampleRate:o,numberOfChannels:c,bitrate:192e3});let f=i.audio,g=Math.min(f.length,Math.round(i.sec*o)),y=f.getChannelData(0),m=f.getChannelData(Math.min(1,f.numberOfChannels-1));for(let _=0;_<g;_+=1024){let x=Math.min(1024,g-_),E=new Float32Array(x*2);E.set(y.subarray(_,_+x),0),E.set(m.subarray(_,_+x),x);let S=new AudioData({format:"f32-planar",sampleRate:o,numberOfFrames:x,numberOfChannels:2,timestamp:Math.round(_/o*1e6),data:E});u.encode(S),S.close(),u.encodeQueueSize>64&&await new Promise(C=>setTimeout(C,0))}let p=u.flush();for(let _=0;_<n;_++){if(h)throw h;if(i.cancelled&&i.cancelled()){try{d.close(),u.close()}catch{}throw new Error("cancelled")}let x=await i.draw(_/t),E=new VideoFrame(x,{timestamp:Math.round(_/t*1e6),duration:Math.round(1e6/t)});for(d.encode(E,{keyFrame:_%(t*2)===0}),E.close();d.encodeQueueSize>6;)await new Promise(S=>setTimeout(S,1));i.progress&&_%5===0&&i.progress(_,n)}if(await d.flush(),await p,d.close(),u.close(),h)throw h;if(!a.description)throw new Error("the video encoder gave no H.264 header");l.codec==="aac"&&!l.description&&(l.description=gs(17,144)),l.samples.forEach(_=>{_.dur||(_.dur=l.codec==="aac"?1024:960)}),l.duration=l.samples.reduce((_,x)=>_+x.dur,0);let b=dg(l.samples.length?[a,l]:[a]);return i.progress&&i.progress(n,n),new Blob([b],{type:"video/mp4"})}window.clipEnc={supported:fg,render:YM,muxMp4:dg};function JM(i,e,t){let n=t.length,s=[];if(!n)return s;let r=t.map(()=>0),a=(i&&i.length?i:[0]).filter(o=>o>=0&&o<e);a[0]!==0&&a.unshift(0);for(let o=0;o<a.length;o++){let c=a[o],l=o+1<a.length?a[o+1]:e,h=l-c,d=o%n,u=t[d]||0;r[d]+h>u&&(r[d]=0),s.push({t0:c,t1:l,src:d,from:Math.min(r[d],Math.max(0,u-h))}),r[d]+=h}return s}function ZM(i,e){let t=0,n=i.length-1;for(;t<n;){let r=t+n+1>>1;i[r].t0<=e?t=r:n=r-1}let s=i[t];return s?{src:s.src,time:s.from+(e-s.t0),index:t}:null}function $M(i,e,t=.15){let n=0;for(let s of i||[]){let r=e-s;if(r>=0&&r<t&&(n=Math.max(n,1-r/t)),s>e)break}return n}function QM(i,e,t){if(!i||!i.length)return 0;let n=i._top??(i._top=Math.max(1e-6,...i)),s=Math.min(i.length-1,Math.max(0,Math.floor(t*e)));return i[s]/n}async function eE(i,e=.25,t=()=>!1){let a=(typeof OffscreenCanvas<"u"?new OffscreenCanvas(64,36):Object.assign(document.createElement("canvas"),{width:64,height:36})).getContext("2d",{willReadFrequently:!0}),o=i.duration||0,c=[],l=d=>new Promise(u=>{let f=()=>{i.removeEventListener("seeked",f),clearTimeout(g),u()},g=setTimeout(f,800);i.addEventListener("seeked",f),i.currentTime=d}),h=null;for(let d=0;d<o&&!t();d+=e){await l(d),a.drawImage(i,0,0,64,36);let u=a.getImageData(0,0,64,36).data,f=new Float32Array(2304);for(let g=0;g<2304;g++)f[g]=.299*u[g*4]+.587*u[g*4+1]+.114*u[g*4+2];c.push(pg(f,h,64,36)),h=f}return mg(c,e)}function pg(i,e,t,n){let s=new Float32Array(t);if(e)for(let o=0;o<n;o++)for(let c=0;c<t;c++)s[c]+=Math.abs(i[o*t+c]-e[o*t+c]);let r=0,a=0;for(let o=0;o<t;o++)r+=s[o],a+=s[o]*(o+.5);if(r>t*n*2)return a/r/t;r=0,a=0;for(let o=0;o<n;o++)for(let c=0;c<t;c++){let l=i[o*t+c]**2;r+=l,a+=l*(c+.5)}return r>0?a/r/t:.5}function mg(i,e,t=.35){if(!i.length)return{step:e,x:[]};let n=[i[0]],s=t*e;for(let r=1;r<i.length;r++){let a=n[r-1]+(i[r]-n[r-1])*.5;n.push(n[r-1]+Math.max(-s,Math.min(s,a-n[r-1])))}return{step:e,x:n}}function tE(i,e){if(!i||!i.x.length)return .5;let t=e/i.step,n=Math.max(0,Math.min(i.x.length-1,Math.floor(t))),s=Math.min(i.x.length-1,n+1),r=Math.max(0,Math.min(1,t-n));return i.x[n]*(1-r)+i.x[s]*r}function nE(i,e,t,n,s=.5){let r=Math.max(t/i,n/e),a=t/r,o=n/r,c=Math.max(0,Math.min(i-a,s*i-a/2)),l=(e-o)/2;return{x:c,y:l,w:a,h:o}}function iE(i,e=1){let t=[],n=0;for(let s=0;s<e;s++)for(let r of[0,1])t.push({t0:n,t1:n+i,beat:r,label:"BEAT "+"AB"[r]}),n+=i;return t}function sE(i){let e=y=>String(y||"").replace(/\s+/g," ").trim(),t=e(i.style),n=e(i.name)||"Untitled",s=e(i.producer),r=e(i.tags).split(/\s*,\s*/).filter(Boolean),a=r.slice(0,2).join(" "),o=i.bpm>0?Math.round(i.bpm)+" BPM":"",c=e(i.key),l=[t?t+" Type Beat":a?a.replace(/\b\w/g,y=>y.toUpperCase())+" Type Beat":"Type Beat",'"'+n+'"'].join(" - ")+(o?" | "+o:""),h=['"'+n+'"'+(s?" - prod. by "+s:""),[o,c?"Key: "+c:""].filter(Boolean).join(" | "),r.length?"Mood: "+r.join(", "):"","",i.lease?"Licence: "+e(i.lease):"Licence / purchase: (add your terms and link)"].filter((y,m,p)=>y||m>0&&p[m-1]),d=[t&&t+" type beat",t&&t+" instrumental",...r.map(y=>y+" type beat"),...r,o&&o.toLowerCase(),c&&c.toLowerCase()+" beat","type beat","instrumental",s&&s.toLowerCase()].filter(Boolean),u=[...new Set(d.map(y=>y.toLowerCase()))],f=0,g=u.filter(y=>(f+=y.length+1)<=480);return{title:l.slice(0,100),description:h.join(`
`),tags:g}}typeof window<"u"&&(window.clipTools={editPlan:JM,shotAt:ZM,pulse:$M,levelAt:QM,analyseMotion:eE,centreOf:pg,smoothPath:mg,pathAt:tE,cropRect:nE,battleOrder:iE,typeBeatText:sE});var ln=window.stageApi,ta=document.getElementById("glCanvas"),Se=window.gl3d={active:!1,flying:!1,clashHits:[],gpuInfo:null,fps:0,quality:"auto",lowQuality:!1},dn;if(window.SAFE_MODE)dn=null;else try{dn=new oi({canvas:ta,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{dn=null}if(dn&&dn.getContext()){Se.active=!0;let i=dn.getContext(),e=i.getExtension("WEBGL_debug_renderer_info");Se.gpuInfo={renderer:e?i.getParameter(e.UNMASKED_RENDERER_WEBGL):i.getParameter(i.RENDERER),vendor:e?i.getParameter(e.UNMASKED_VENDOR_WEBGL):i.getParameter(i.VENDOR),webgl:dn.capabilities.isWebGL2?"WebGL 2":"WebGL 1",maxTexture:dn.capabilities.maxTextureSize},rE()}function rE(){dn.setClearColor(0,0),dn.toneMapping=Qn;let i=new Un;i.fog=new Js(329483,.045);let e=new Kt(52,1.6,.05,200),t=new ar(dn);t.addPass(new or(i,e));let n=new Wi(new he(512,512),.6,.45,.32);t.addPass(n),t.addPass(new no);let s=new lc(7043737,.55);i.add(s);let r=new qn(16769712,40,40);r.position.set(3,6,-4),i.add(r);let a=new qn(3718648,30,40);a.position.set(-5,3,6),i.add(a);let o=7,c=new ct;i.add(c);let l=new J(new mi(o+1,96),new At({color:660514,transparent:!0,opacity:.55,depthWrite:!1}));l.rotation.x=-Math.PI/2,l.position.y=-.002,c.add(l);let h=new Qt({color:3718648,transparent:!0,opacity:.22}),d=new Qt({color:13938487,transparent:!0,opacity:.6});[1,2,4,8,16,32].forEach(A=>{let L=ln.distToR(A),D=[];for(let k=0;k<=128;k++){let q=k/128*Math.PI*2;D.push(new R(L*Math.sin(q),0,L*Math.cos(q)))}c.add(new tn(new Ze().setFromPoints(D),A===2?d:h))});let u=[];for(let A=0;A<360;A+=30){let L=A*Math.PI/180;u.push(new R(0,0,0),new R(o*Math.sin(L),0,o*Math.cos(L)))}c.add(new On(new Ze().setFromPoints(u),new Qt({color:3718648,transparent:!0,opacity:.08})));let f=new Float32Array(1800*3);for(let A=0;A<1800;A++){let L=new R().randomDirection().multiplyScalar(60+Math.random()*60);L.y=Math.abs(L.y)*.8+2,f.set([L.x,L.y,L.z],A*3)}let g=new Wn(new Ze().setAttribute("position",new Et(f,3)),new pi({color:12572415,size:.18,transparent:!0,opacity:.7,fog:!1}));i.add(g);let y={morning:{file:"w_01_morning_clearing",sky:11050630,horizon:8878164,ground:4339480,light:16769712,amb:.9},berries:{file:"w_02_wildberry_glade",sky:12560284,horizon:7224369,ground:4268057,light:16765632,amb:.85},campfire:{file:"w_03_night_campfire",sky:394765,horizon:393987,ground:5319705,light:16751178,amb:.45},forest:{file:"w_04_forest_canopy",sky:6178618,horizon:7626831,ground:2169863,light:16767392,amb:.7},river:{file:"w_05_turquoise_riverbank",sky:12172987,horizon:9470053,ground:5726556,light:16774368,amb:1},sunset:{file:"w_06_sunset_meadow",sky:16179671,horizon:11833955,ground:2298373,light:16756848,amb:.85}};Se.worldIds=Object.keys(y);let m={glass:null,wire:{sky:132620,fog:199186,rings:6220500,bright:!0},stars:{sky:66056,fog:131850,rings:10466559,stars:2.2},fire:{sky:1705730,fog:2755586,rings:16742954},lava:{sky:1311756,fog:2754584,rings:16732064},rain:{sky:528924,fog:792612,rings:10475775}},p=30,b=2*Math.PI*p/4,_=b/(1280/704),x=-5.5,E=new ct;E.visible=!1,i.add(E);let S=new At({side:wn,fog:!1,depthWrite:!1,toneMapped:!1}),C=new J(new sn(p,p,_,128,1,!0),S);C.position.y=x-.45*_+_/2,C.renderOrder=-10,E.add(C);let v=new At({fog:!1,depthWrite:!1,toneMapped:!1}),w=new J(new mi(p*1.01,96),v);w.rotation.x=-Math.PI/2,w.position.y=C.position.y-_/2+.05,w.renderOrder=-11,E.add(w);let I=document.createElement("canvas");I.width=I.height=256;let F=new gn(I);F.colorSpace=zt;let H=new At({map:F,transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1}),z=new J(new mi(p*.98,96),H);z.rotation.x=-Math.PI/2,z.position.y=-.01,z.renderOrder=-9,E.add(z);let U=A=>"#"+A.toString(16).padStart(6,"0");function V(A){let L=I.getContext("2d"),D=L.createRadialGradient(128,128,0,128,128,128);D.addColorStop(0,U(A.ground)+"e6"),D.addColorStop(.28,U(A.ground)+"cc"),D.addColorStop(.5,U(A.ground)+"40"),D.addColorStop(.62,U(A.ground)+"00"),D.addColorStop(1,U(A.ground)+"00"),L.clearRect(0,0,256,256),L.fillStyle=D,L.fillRect(0,0,256,256),F.needsUpdate=!0,v.color.set(U(A.ground)).convertSRGBToLinear()}let K=null,Y=null,de="",Z=!1;function le(A){Y&&Y!==A&&Y.dispose(),Y=A,A.colorSpace=zt,A.wrapS=Ys,A.repeat.set(4,1),S.map=A,S.needsUpdate=!0,Z=!0}function ce(A){let L=y[A];if(!L||A===de)return;de=A,Z=!1,S.map=null,S.color.setHex(L.horizon),S.needsUpdate=!0,K&&(K.pause(),K.removeAttribute("src"),K.load(),K=null);let D=()=>new Ls().load("/worlds/"+L.file+".webp",q=>{de===A&&(S.color.setHex(16777215),le(q))},void 0,()=>{if(de===A){let q=Se.onWorldMissing||window.worldMissing;q&&q(A)}}),k=document.createElement("video");k.muted=!0,k.loop=!0,k.playsInline=!0,k.crossOrigin="anonymous",k.preload="auto",k.addEventListener("loadeddata",()=>{de===A&&(S.color.setHex(16777215),le(new qo(k)))},{once:!0}),k.addEventListener("error",()=>{de===A&&D()},{once:!0}),k.src="/worlds/"+L.file+".mp4",K=k,k.play().catch(()=>{})}Se._world={ground:z,back:C,floor:l,worldGrp:E},Se.worldState=()=>({id:de,shown:E.visible,loaded:Z,video:!!(Y&&Y.isVideoTexture),playing:!!(K&&!K.paused)});let Xe={fog:329483,amb:7043737,ambI:.55,key:16769712,rings:3718648};function Le(){let A=Se.globeStyle,L=y[A],D=m[A],k=!!L&&!Se.globe;E.visible=k,l.visible=!k,L?(ce(A),V(L)):K&&K.pause(),K&&L&&K.play().catch(()=>{}),L?(i.background=Se.globe?null:new De(L.sky),Se.globe||(i.fog=new Js(L.horizon,.012)),s.color.setHex(L.light),s.intensity=L.amb,r.color.setHex(L.light),h.opacity=.14,g.visible=!Se.globe&&A==="campfire"):(i.background=D&&!Se.globe?new De(D.sky):null,Se.globe||(i.fog=new Js(D?D.fog:Xe.fog,.045)),s.color.setHex(Xe.amb),s.intensity=Xe.ambI,r.color.setHex(Xe.key),h.opacity=D&&D.bright?.5:.22,g.visible=!Se.globe,g.material.size=D&&D.stars?.18*D.stars:.18),h.color.setHex(D?D.rings:L?L.light:Se.themeRing??Xe.rings)}Se.applyLook=Le,document.addEventListener("visibilitychange",()=>{K&&(document.hidden?K.pause():(E.visible||Se.globe)&&K.play().catch(()=>{}))});let ft=new ct;i.add(ft);let xt=new nt({color:15067115,emissive:10134706,emissiveIntensity:.35,roughness:.4}),_t=new J(new Dt(.16,24,16),xt);_t.position.y=.25,ft.add(_t);let te=new J(new ns(.035,.12,12),xt);te.rotation.x=Math.PI/2,te.position.set(0,.25,.18),ft.add(te);let re=new J(new As(.19,.022,8,32,Math.PI),new nt({color:3718648,emissive:3718648,emissiveIntensity:1.2}));re.position.y=.25,re.rotation.y=Math.PI/2,ft.add(re);let Ne=new On(new zr(new Dt(ln.distToR(2),24,12)),new Qt({color:3718648,transparent:!0,opacity:.12}));ft.add(Ne);let ht=new On(new Ze,new Qt({color:13938487,transparent:!0,opacity:.32}));i.add(ht);let Me="",Ce=new tn(new Ze,new za({color:16763213,dashSize:.25,gapSize:.15}));i.add(Ce);let dt="",ee=new Qt({color:16728128}),fe=[],_e=new ct,Ee=new nt({color:15910811,emissive:7027999,emissiveIntensity:.25,roughness:.55,metalness:.05}),we=new J(new Wt(.09,.03,.1),Ee);_e.add(we);let Pe=[];[-.033,-.011,.011,.033].forEach((A,L)=>{let D=new ct;D.position.set(A,0,.05);let k=new J(new Nr(.009,.045-Math.abs(L-1.5)*.006,4,8),Ee);k.rotation.x=Math.PI/2,k.position.z=.03,D.add(k),_e.add(D),Pe.push(D)});let Ge=new ct;Ge.position.set(-.05,0,0);let et=new J(new Nr(.01,.035,4,8),Ee);et.rotation.z=Math.PI/2.6,et.position.set(-.02,0,.02),Ge.add(et),_e.add(Ge);let lt=new tn(new Ze().setFromPoints([new R,new R]),new Qt({color:16765562,transparent:!0,opacity:.85}));i.add(lt),lt.visible=!1,e.add(_e),i.add(e),_e.position.set(.2,-.1,-.5),_e.rotation.set(-.35,.25,.1),_e.scale.setScalar(.72);let N=["auto","manta","phoenix","jellyfish","serpent","fireflies","orb","whale","dragon","owl","butterfly","octopus","koi","comet","crystal"];Se.creatureNames={auto:"Auto",manta:"Manta ray",phoenix:"Phoenix",jellyfish:"Jellyfish",serpent:"Serpent",fireflies:"Firefly swarm",orb:"Orb guardian",whale:"Whale",dragon:"Dragon",owl:"Owl",butterfly:"Butterfly",octopus:"Octopus",koi:"Koi fish",comet:"Comet",crystal:"Crystal"};function Bt(A){if((A.width||1)>1.55)return"jellyfish";let L=A.tone||1e3;return L<220?"manta":L<650?"serpent":L<2600?"phoenix":"fireflies"}let yt=(A,L=1.6)=>new nt({color:A,emissive:A,emissiveIntensity:L,roughness:.35,metalness:.1});function P(A,L,D,k,q=.035){let ge=new At({color:16777215}),ae=new At({color:328965});[-1,1].forEach(ye=>{let oe=new J(new Dt(q,12,8),ge);oe.position.set(L*ye,D,k),A.add(oe);let Q=new J(new Dt(q*.5,8,6),ae);Q.position.set(L*ye,D,k+q*.75),A.add(Q)})}function M(A,L){let D=new ki;return D.moveTo(0,0),D.quadraticCurveTo(A*.5,L*.9,A,L*.1),D.quadraticCurveTo(A*.55,-L*.2,0,-L*.5),new sc(D)}function G(A,L){let D=new ct,k={kind:A},q=yt(L),ge=yt(L,.6);if(q.side=ge.side=An,A==="manta"){let Q=new J(new Dt(.32,24,12),q);Q.scale.set(1,.28,1.25),D.add(Q),k.wings=[-1,1].map(me=>{let xe=new J(M(.75,.7),ge);xe.rotation.x=-Math.PI/2,xe.scale.x=me;let pe=new ct;return pe.add(xe),pe.position.x=me*.18,D.add(pe),pe});let be=new J(new ns(.03,.8,8),ge);be.rotation.x=-Math.PI/2,be.position.z=-.75,D.add(be),P(D,.13,.07,.33)}else if(A==="phoenix"){let Q=new J(new Dt(.16,20,12),q);Q.scale.set(.8,.8,1.5),D.add(Q);let be=new J(new Dt(.1,16,12),q);be.position.set(0,.07,.25),D.add(be);let me=new J(new ns(.035,.12,8),yt(16765562,2));me.rotation.x=Math.PI/2,me.position.set(0,.06,.37),D.add(me),k.wings=[-1,1].map(xe=>{let pe=new J(M(.65,.32),ge);pe.rotation.x=-Math.PI/2,pe.scale.x=xe;let Ie=new ct;return Ie.add(pe),Ie.position.x=xe*.1,D.add(Ie),Ie}),k.tail=[-.12,0,.12].map(xe=>{let pe=new J(new Bn(.06,.45),ge);return pe.position.z=-.38,pe.rotation.set(-Math.PI/2,0,xe),D.add(pe),pe}),P(D,.05,.11,.31,.025)}else if(A==="jellyfish"){let Q=yt(L,1.2);Q.transparent=!0,Q.opacity=.75;let be=new J(new Dt(.34,28,14,0,Math.PI*2,0,Math.PI/2),Q);D.add(be),k.bell=be,k.tentacles=[];for(let me=0;me<9;me++){let xe=me/9*Math.PI*2,pe=14,Ie=new Float32Array(pe*3),Ot=new Ze().setAttribute("position",new Et(Ie,3)),tt=new tn(Ot,new Qt({color:L,transparent:!0,opacity:.8}));tt.userData={a:xe,n:pe},D.add(tt),k.tentacles.push(tt)}}else if(A==="serpent"){k.segs=[];for(let be=0;be<11;be++){let me=new J(new Dt(.11*(1-be*.065),14,10),be===0?q:ge);D.add(me),k.segs.push(me)}let Q=new ct;P(Q,.05,.05,.07,.022),k.segs[0].add(Q)}else if(A==="fireflies"){let be=new Float32Array(210),me=[];for(let pe=0;pe<70;pe++)me.push([Math.random()*6.28,Math.random()*6.28,.2+Math.random()*.35,.5+Math.random()]);let xe=new Wn(new Ze().setAttribute("position",new Et(be,3)),new pi({color:L,size:.07,transparent:!0,opacity:.95,blending:vn,depthWrite:!1}));D.add(xe),k.swarm={pts:xe,seeds:me},D.add(new J(new Dt(.05,10,8),q))}else if(A==="whale"){let Q=new J(new Dt(.3,24,14),q);Q.scale.set(.8,.65,1.6),D.add(Q);let be=new J(new Dt(.28,20,10),yt(14870768,.5));be.scale.set(.7,.4,1.4),be.position.y=-.08,D.add(be),k.wings=[-1,1].map(xe=>{let pe=new J(M(.28,.16),ge);pe.rotation.x=-Math.PI/2,pe.scale.x=xe;let Ie=new ct;return Ie.add(pe),Ie.position.set(xe*.2,-.08,.12),D.add(Ie),Ie});let me=new ct;[-1,1].forEach(xe=>{let pe=new J(M(.26,.16),ge);pe.rotation.x=-Math.PI/2,pe.scale.x=xe,me.add(pe)}),me.position.z=-.55,D.add(me),k.fluke=me,P(D,.2,.02,.32,.028)}else if(A==="dragon"){k.segs=[];for(let me=0;me<9;me++){let xe=new J(new Dt(.12*(1-me*.08),14,10),me===0?q:ge);D.add(xe),k.segs.push(xe)}let Q=k.segs[0];[-1,1].forEach(me=>{let xe=new J(new ns(.02,.12,6),yt(16765562,1.8));xe.position.set(me*.05,.1,-.02),xe.rotation.x=-.5,Q.add(xe)});let be=new ct;P(be,.05,.04,.08,.022),Q.add(be),k.wings=[-1,1].map(me=>{let xe=new J(M(.6,.45),ge);xe.rotation.x=-Math.PI/2,xe.scale.x=me;let pe=new ct;return pe.add(xe),pe.position.set(me*.08,.05,-.15),D.add(pe),pe})}else if(A==="owl"){let Q=new J(new Dt(.2,20,14),q);Q.scale.set(1,1.25,.9),D.add(Q);let be=new J(new mi(.15,24),yt(15857145,.4));be.position.set(0,.08,.17),D.add(be),[-1,1].forEach(me=>{let xe=new J(new ns(.04,.1,6),q);xe.position.set(me*.11,.27,.02),D.add(xe)}),k.wings=[-1,1].map(me=>{let xe=new J(M(.5,.3),ge);xe.rotation.x=-Math.PI/2,xe.scale.x=me;let pe=new ct;return pe.add(xe),pe.position.set(me*.15,.02,0),D.add(pe),pe}),P(D,.06,.1,.18,.045)}else if(A==="butterfly"){let Q=new J(new Nr(.03,.3,4,10),q);Q.rotation.x=Math.PI/2,D.add(Q);let be=yt(L,1);be.side=An,be.transparent=!0,be.opacity=.85,k.wings=[-1,1].map(me=>{let xe=new ct,pe=new J(new mi(.28,24),be);pe.scale.set(1,.75,1),pe.rotation.x=-Math.PI/2,pe.position.set(me*.26,0,.08),xe.add(pe);let Ie=new J(new mi(.18,20),be);return Ie.rotation.x=-Math.PI/2,Ie.position.set(me*.18,0,-.14),xe.add(Ie),D.add(xe),xe}),[-1,1].forEach(me=>{let xe=new J(new sn(.004,.004,.18),q);xe.position.set(me*.04,.06,.24),xe.rotation.set(.9,0,me*-.3),D.add(xe)})}else if(A==="octopus"){let Q=new J(new Dt(.24,24,16),q);Q.scale.set(1,1.2,1),Q.position.y=.12,D.add(Q),k.bell=Q,k.tentacles=[];for(let be=0;be<8;be++){let me=be/8*Math.PI*2,xe=16,pe=new Float32Array(xe*3),Ie=new Ze().setAttribute("position",new Et(pe,3)),Ot=new tn(Ie,new Qt({color:L}));Ot.userData={a:me,n:xe,curl:!0},D.add(Ot),k.tentacles.push(Ot)}P(D,.09,.12,.2,.04)}else if(A==="koi"){k.segs=[];for(let me=0;me<7;me++){let xe=new J(new Dt(.13*(1-me*.11),16,10),me%2?yt(16317180,.6):q);xe.scale.set(.8,.7,1.2),D.add(xe),k.segs.push(xe)}let Q=new J(M(.18,.2),ge);Q.rotation.set(0,Math.PI/2,0),k.segs[6].add(Q),k.koiTail=Q;let be=new ct;P(be,.07,.03,.08,.02),k.segs[0].add(be)}else if(A==="comet"){let Q=new J(new Hr(.13,1),q);D.add(Q),k.cage=Q;let be=90,me=new Float32Array(be*3),xe=[];for(let Ie=0;Ie<be;Ie++)xe.push([Math.random(),(Math.random()-.5)*2,(Math.random()-.5)*2,.6+Math.random()]);let pe=new Wn(new Ze().setAttribute("position",new Et(me,3)),new pi({color:L,size:.06,transparent:!0,opacity:.9,blending:vn,depthWrite:!1}));D.add(pe),k.trail={pts:pe,seeds:xe}}else if(A==="crystal"){let Q=new J(new Ha(.26,0),q);Q.scale.set(.7,1.3,.7),D.add(Q),k.cage=Q,k.shards=[0,1,2,3,4].map(be=>{let me=new J(new Ha(.06,0),ge);return me.userData.a=be/5*Math.PI*2,D.add(me),me})}else{let Q=new J(new Dt(.16,20,14),q);D.add(Q);let be=new J(new Hr(.3,1),new At({color:L,wireframe:!0,transparent:!0,opacity:.5}));D.add(be),k.cage=be,P(D,.05,.04,.14,.03)}let ae=new J(new mi(.4,32),new At({color:L,transparent:!0,opacity:.09,depthWrite:!1}));ae.rotation.x=-Math.PI/2,k.shadow=ae;let ye=new tn(new Ze().setFromPoints([new R,new R]),new za({color:9741240,dashSize:.05,gapSize:.05,transparent:!0,opacity:.5}));k.heightLine=ye;let oe=new J(new Dt(.55,8,6),new At({visible:!1}));return D.add(oe),k.hit=oe,k.mats=[q,ge],{group:D,parts:k}}let X=new Map,ne=["umi","kodri","ume","baby_capybara","mimith","splash","fox","axolotl","gecko","giraffe","llama","mama_bear","dog_mom","dog_dad","ember","fern","pebble","midnight","kitten_orange","kitten_calico","kitten_grey","kitten_cream","kitten_black_white"];Se.cast=ne.slice(),Se.castOn=!0;let Te=new Map,Ae=null,ie=0,ue=A=>ne[A.self?0:(1+Math.max(0,A.slot||0))%ne.length];function Ue(A){let L=Te.get(A);return L&&L!=="loading"&&L!=="missing"?L:(L||(Ae||(Ae=new ds,Ae.setMeshoptDecoder(lr)),Te.set(A,"loading"),Ae.load("/models3d/cast_"+A+".glb",D=>{Te.set(A,D.scene),ie++},void 0,()=>{Te.set(A,"missing"),ie++})),null)}Se.setCast=A=>{Se.castOn=!!A,ie++},Se.castState=()=>({on:Se.castOn,loaded:[...Te.entries()].filter(([,A])=>typeof A=="object").map(([A])=>A),missing:[...Te.entries()].filter(([,A])=>A==="missing").map(([A])=>A),shown:[...X.values()].filter(A=>A.castName).map(A=>A.castName)});function rt(A,L,D){let k=A.group,q=new Set([A.parts.hit]),ge=new ct;[...k.children].forEach(ye=>{q.has(ye)||ge.add(ye)}),ge.visible=!1,k.add(ge);let ae=D.clone(!0);ae.scale.setScalar(.62),ae.position.y=-.15,k.add(ae),ae.traverse(ye=>{ye.isMesh&&(ye.frustumCulled=!0)}),A.castName=L}function ke(A){if(A.self)return new De(16101931);let L=Math.max(0,Math.min(1,Math.log((A.tone||1e3)/60)/Math.log(8e3/60))),D=L<.1?L*180:70+(L-.1)/.9*200;return new De().setHSL(D/360,.85,.58)}function Oe(A){let L=new Set;A.forEach(D=>{let k=D.self?"self":"s"+D.slot;L.add(k);let q=D.creature>0&&N[D.creature]?N[D.creature]:Bt(D),ge=ke(D),ae=ge.getHexString(),ye=X.get(k),oe=Se.castOn?ue(D):"",Q=oe?Ue(oe):null,be=oe+(Q?":ok":"");if(!ye||ye.kind!==q||ye.colourKey!==ae||ye.castKey!==be){let me=ye?ye.pos:null;ye&&(i.remove(ye.group),i.remove(ye.parts.shadow),i.remove(ye.parts.heightLine));let xe=G(q,ge);ye={group:xe.group,parts:xe.parts,kind:q,colourKey:ae,pos:me,castKey:be,castName:""},Q&&rt(ye,oe,Q),i.add(ye.group),i.add(ye.parts.shadow),i.add(ye.parts.heightLine),X.set(k,ye)}ye.obj=D});for(let[D,k]of X)L.has(D)||(i.remove(k.group),i.remove(k.parts.shadow),i.remove(k.parts.heightLine),X.delete(D))}function it(A,L,D){let k=A.obj,q=A.parts,ge=new R(...ln.worldPos(k.az,k.el,k.dist));A.pos?A.pos.lerp(ge,Math.min(1,D*10)):A.pos=ge.clone();let ae=Math.max(0,Math.min(1,((k.lufs??-40)+50)/44)),ye=Math.sin(L*1.3+(k.slot||0))*.05;A.group.position.copy(A.pos).add(new R(0,.15+ye,0));let oe=A.castName?new R(e.position.x-A.pos.x,0,e.position.z-A.pos.z):new R(-A.pos.x,0,-A.pos.z);oe.lengthSq()>1e-4&&(A.group.rotation.y=Math.atan2(oe.x,oe.z));let Q=.75+.6*ae,be=.75+.35*(k.width??1);A.group.scale.set(Q*be,Q,Q),q.mats.forEach((pe,Ie)=>pe.emissiveIntensity=(Ie?.5:1.2)+1.6*ae);let me=2+7*ae;if(q.wings&&q.wings.forEach((pe,Ie)=>pe.rotation.z=(Ie?-1:1)*Math.sin(L*me)*(q.kind==="manta"?.45:.9)),q.tail&&q.tail.forEach((pe,Ie)=>pe.rotation.y=Math.sin(L*3+Ie)*.25),q.bell){let pe=1+.12*Math.sin(L*(2+3*ae));q.bell.scale.set(pe,1/pe,pe)}if(q.tentacles&&q.tentacles.forEach(pe=>{let{a:Ie,n:Ot}=pe.userData,tt=pe.geometry.attributes.position.array;if(pe.userData.curl){for(let st=0;st<Ot;st++){let Gt=st/(Ot-1),bn=.18+Gt*.3,Yn=Math.sin(L*1.6+Ie*2+Gt*3)*.35*Gt;tt[st*3]=Math.cos(Ie+Yn)*bn,tt[st*3+1]=-Gt*.55+Math.sin(L*2+st*.6+Ie)*.04+Gt*Gt*.2,tt[st*3+2]=Math.sin(Ie+Yn)*bn}pe.geometry.attributes.position.needsUpdate=!0;return}for(let st=0;st<Ot;st++){let Gt=st/(Ot-1);tt[st*3]=Math.cos(Ie)*.24*(1-Gt*.4)+Math.sin(L*2+st*.5+Ie)*.05*Gt,tt[st*3+1]=-Gt*.85,tt[st*3+2]=Math.sin(Ie)*.24*(1-Gt*.4)+Math.cos(L*1.7+st*.4)*.05*Gt}pe.geometry.attributes.position.needsUpdate=!0}),q.segs&&q.segs.forEach((pe,Ie)=>pe.position.set(Math.sin(L*3-Ie*.6)*.12*(Ie/10+.2),Math.sin(L*2-Ie*.4)*.03,-Ie*.11)),q.swarm){let pe=q.swarm.pts.geometry.attributes.position.array;q.swarm.seeds.forEach(([Ie,Ot,tt,st],Gt)=>{let bn=L*st*(1+ae);pe[Gt*3]=Math.cos(Ie+bn)*tt*Math.cos(Ot+bn*.7),pe[Gt*3+1]=Math.sin(Ot+bn*.9)*tt*.7,pe[Gt*3+2]=Math.sin(Ie+bn)*tt*Math.cos(Ot+bn*.5)}),q.swarm.pts.geometry.attributes.position.needsUpdate=!0}if(q.fluke&&(q.fluke.rotation.x=Math.sin(L*me*.5)*.35),q.koiTail&&(q.koiTail.rotation.y=Math.PI/2+Math.sin(L*me)*.5),q.trail){let pe=q.trail.pts.geometry.attributes.position.array;q.trail.seeds.forEach(([Ie,Ot,tt,st],Gt)=>{let bn=(Ie+L*.35*st*(1+ae))%1;pe[Gt*3]=Ot*bn*.12,pe[Gt*3+1]=tt*bn*.12,pe[Gt*3+2]=-bn*(.6+.8*ae)}),q.trail.pts.geometry.attributes.position.needsUpdate=!0}q.shards&&q.shards.forEach(pe=>{let Ie=pe.userData.a+L*(.6+ae);pe.position.set(Math.cos(Ie)*.38,Math.sin(L*1.5+pe.userData.a)*.12,Math.sin(Ie)*.38),pe.rotation.y+=D*2}),q.cage&&(q.cage.rotation.y+=D*(.5+ae*2),q.cage.rotation.x+=D*.3),q.shadow.position.set(A.pos.x,.003,A.pos.z),q.shadow.scale.setScalar(.6+.5*(k.width??1)),q.heightLine.geometry.attributes.position.array.set([A.pos.x,0,A.pos.z,A.group.position.x,A.group.position.y,A.group.position.z]),q.heightLine.geometry.attributes.position.needsUpdate=!0,q.heightLine.computeLineDistances()}let Fe={pos:new R,yaw:0,pitch:0,keys:{},speed:2.6};Se.enterFly=()=>{Se.flying||(Se.flying=!0,Fe.pos.copy(e.position),Fe.yaw=ln.cam.yaw,Fe.pitch=-.35,ln.flash("\u2708 FLY: WASD move \xB7 Q/E down/up \xB7 Shift fast \xB7 drag to look \xB7 click a creature to grab \xB7 wheel pull/push \xB7 Esc exit"))},Se.exitFly=()=>{Se.flying&&(Se.flying=!1,Fe.keys={},ln.flash("Orbit view"))},window.addEventListener("keydown",A=>{if(!Se.flying)return;let L=A.key.toLowerCase();"wasdqe".includes(L)&&L.length===1&&(Fe.keys[L]=!0,A.stopImmediatePropagation(),A.preventDefault()),A.key==="Shift"&&(Fe.keys.shift=!0)},!0),window.addEventListener("keyup",A=>{let L=A.key.toLowerCase();L.length===1&&(Fe.keys[L]=!1),A.key==="Shift"&&(Fe.keys.shift=!1)},!0),Se.look=(A,L)=>{Fe.yaw+=A*.006,Fe.pitch=Math.max(-1.45,Math.min(1.45,Fe.pitch-L*.005))};function Mt(A){let L=ta.clientWidth||560,D=ta.clientHeight||360;if(e.aspect=L/D,Se.flying){let k=new R(Math.sin(Fe.yaw)*Math.cos(Fe.pitch),Math.sin(Fe.pitch),Math.cos(Fe.yaw)*Math.cos(Fe.pitch)),q=new R(Math.cos(Fe.yaw),0,-Math.sin(Fe.yaw)),ge=new R,ae=Fe.keys;ae.w&&ge.add(k),ae.s&&ge.sub(k),ae.d&&ge.add(q),ae.a&&ge.sub(q),ae.e&&(ge.y+=1),ae.q&&(ge.y-=1),O.move&&ge.add(k.clone().multiplyScalar(-O.move[1])).add(q.clone().multiplyScalar(O.move[0])),O.updown&&(ge.y+=O.updown),ge.lengthSq()>0&&Fe.pos.addScaledVector(ge.normalize(),A*Fe.speed*(ae.shift||O.fast?3:1)),Fe.pos.y=Math.max(.15,Math.min(12,Fe.pos.y)),e.position.copy(Fe.pos),e.lookAt(Fe.pos.clone().add(k))}else if(Se.globe){let k=ln.cam,q=.3,ge=2.4/Math.max(.6,Math.min(1.6,k.zoom)),ae=Math.cos(q);e.position.set(0,ge*Math.sin(q),-ge*ae),e.lookAt(0,0,0)}else{let k=ln.vizMode()===1,q=ln.cam,ge=k?1.48:q.pitch,ae=k?0:q.yaw,ye=(k?12.5:8.6)/q.zoom,oe=Math.cos(ge),Q=new R(0,k?0:.5,k?.4:1.8);e.position.set(Q.x-ye*Math.sin(ae)*oe,Q.y+ye*Math.sin(ge),Q.z-ye*Math.cos(ae)*oe),e.lookAt(Q)}e.updateProjectionMatrix(),e.updateMatrixWorld()}let O={move:null,updown:0,fast:!1,prev:{}};function Be(A){let L=navigator.getGamepads?Array.from(navigator.getGamepads()).filter(Boolean):[];if(O.move=null,O.updown=0,O.fast=!1,!L.length)return;let D=L[0],k=me=>Math.abs(me)<.15?0:me,q=k(D.axes[0]||0),ge=k(D.axes[1]||0),ae=k(D.axes[2]||0),ye=k(D.axes[3]||0),oe=me=>D.buttons[me]&&D.buttons[me].pressed,Q=me=>D.buttons[me]?D.buttons[me].value:0,be=me=>oe(me)&&!O.prev[me];!Se.flying&&(q||ge||ae||ye)&&Se.enterFly(),be(9)&&(Se.flying?Se.exitFly():Se.enterFly()),Se.flying&&(O.move=[q,ge],Fe.yaw+=ae*A*2.2,Fe.pitch=Math.max(-1.45,Math.min(1.45,Fe.pitch-ye*A*1.8)),O.updown=Q(7)-Q(6),O.fast=oe(10),be(0)&&(se?at():ve()),be(1)&&(se&&at(),Se.exitFly()),se&&(oe(4)&&(Re=Math.max(.6,Re-A*2.5)),oe(5)&&(Re=Math.min(o,Re+A*2.5)),oe(12)&&ln.nudgeWidth(se,.6*A),oe(13)&&ln.nudgeWidth(se,-.6*A))),D.buttons.forEach((me,xe)=>O.prev[xe]=me.pressed)}let se=null,Re=2,je=0;function ve(){let A=new os;A.setFromCamera(new he(0,0),e);let L=ti(A);L&&(se=L,Re=e.position.distanceTo(Ye(L).group.position),ln.beginHold(L))}function at(){se&&ln.endHold(se),se=null}function Ye(A){return X.get(A.self?"self":"s"+A.slot)}let Ht=new os;function kt(A,L){return new he(A/(ta.clientWidth||1)*2-1,-(L/(ta.clientHeight||1))*2+1)}function ti(A){let L=null,D=1/0;for(let k of X.values()){let q=A.intersectObject(k.parts.hit,!1)[0];q&&q.distance<D&&(D=q.distance,L=k.obj)}return L}Se.pick=(A,L)=>Se.globe?null:(Ht.setFromCamera(kt(A,L),e),ti(Ht)),Se.floorHit=(A,L)=>{Ht.setFromCamera(kt(A,L),e);let D=new R;return Ht.ray.intersectPlane(new Gn(new R(0,1,0),0),D)?[D.x,0,D.z]:null};let Ln=null;Se.beginMouseHold=A=>{let L=Ye(A);Ln=L?e.position.distanceTo(L.group.position):3},Se.endMouseHold=()=>{Ln=null},Se.pull=A=>{Ln!==null&&(Ln=Math.max(.6,Math.min(14,Ln*(A>0?1.08:1/1.08))))};function Bc(A){let L=Math.max(.05,A.length());return{az:Math.atan2(A.x,A.z)*180/Math.PI,el:Math.max(-90,Math.min(90,Math.asin(Math.max(-1,Math.min(1,A.y/L)))*180/Math.PI)),dist:ln.rToDist(Math.min(o,L))}}Se.dragTarget=(A,L)=>{if(!Se.flying||Ln===null)return null;Ht.setFromCamera(kt(A,L),e);let D=Ht.ray.origin.clone().addScaledVector(Ht.ray.direction,Ln);return D.y-=.15,Bc(D)};function fo(A,L,D){let k=A.clone().project(e);return k.z>1?null:{x:(k.x+1)/2*L,y:(1-k.y)/2*D}}Se.drawOverlay=(A,L,D)=>{let k=[],q=(ae,ye,oe,Q,be,me)=>{A.font=(me?"bold ":"")+"10px monospace";let xe=A.measureText(ae).width+12,pe=15,Ie=oe;for(let Ot=0;Ot<6;Ot++){let tt=k.find(st=>ye-xe/2<st.x+st.w&&ye+xe/2>st.x&&Ie-pe<st.y+st.h&&Ie>st.y);if(!tt)break;Ie=tt.y+tt.h+pe+1}return k.push({x:ye-xe/2,y:Ie-pe,w:xe,h:pe}),A.fillStyle=Q,A.beginPath(),A.roundRect?A.roundRect(ye-xe/2,Ie-pe,xe,pe,7):A.rect(ye-xe/2,Ie-pe,xe,pe),A.fill(),A.fillStyle=be,A.textAlign="center",A.fillText(ae,ye,Ie-4),A.textAlign="left",{x:ye-xe/2,y:Ie-pe,w:xe,h:pe}};if(Se.globe){let ae=Math.min(L,D)/2,ye=Math.max(8,Math.min(12,ae/14));A.font=`600 ${ye}px PlateFont, 'Arial Narrow', sans-serif`,A.textAlign="center";let oe=[];[...ia.values()].map(Q=>({n:Q,p:fo(Q.pos.clone().applyMatrix4(It.matrixWorld),L,D)})).filter(Q=>Q.p).sort((Q,be)=>Q.p.y-be.p.y).forEach(({n:Q,p:be})=>{let me=Q.obj,xe=(me.name||me.module||"").toUpperCase().slice(0,18),pe=A.measureText(xe).width+6,Ie=be.y-ye-1;be.x=Math.max(L/2-ae*.86+pe/2,Math.min(L/2+ae*.86-pe/2,be.x));for(let Ot=0;Ot<8;Ot++){let tt=oe.find(st=>Math.abs(st.x-be.x)<(st.w+pe)/2&&Math.abs(st.y-Ie)<12);if(!tt)break;Ie=tt.y-13}oe.push({x:be.x,y:Ie,w:pe}),Math.abs(Ie-(be.y-12))>2&&(A.strokeStyle="rgba(255,210,150,0.35)",A.lineWidth=1,A.beginPath(),A.moveTo(be.x,be.y-4),A.lineTo(be.x,Ie+2),A.stroke()),A.fillStyle="rgba(0,0,0,0.6)",A.fillText(xe,be.x+1,Ie+1),A.fillStyle=me.self?"#FFE2A8":"rgba(190,230,255,0.95)",A.fillText(xe,be.x,Ie)}),A.textAlign="left",Se.clashHits=[];return}[...X.values()].map(ae=>({c:ae,p:fo(ae.group.position.clone().add(new R(0,-.55,0)),L,D),d:e.position.distanceTo(ae.group.position)})).filter(ae=>ae.p).sort((ae,ye)=>ae.d-ye.d).forEach(({c:ae,p:ye})=>{let oe=ae.obj;q(((oe.name||oe.module||"")+(oe.self?" (you)":"")).slice(0,26),ye.x,ye.y+16,"rgba(5,7,10,0.72)",oe.self?"#F5D27A":"rgba(229,231,235,0.92)",oe.self)}),Se.clashHits=[],Lu.forEach(ae=>{let ye=Ye(ae.a),oe=Ye(ae.b);if(!ye||!oe)return;let Q=ye.group.position.clone().add(oe.group.position).multiplyScalar(.5).add(new R(0,.75,0)),be=fo(Q,L,D);if(!be)return;let me=q(`\u26A0 CLASH ${ae.band} \xB7 CLICK TO UNMASK`,be.x,be.y,"rgba(127,29,29,0.95)","#fff",!0);Se.clashHits.push(Object.assign(me,{clash:ae}))}),Se.flying&&(A.strokeStyle="rgba(245,210,122,0.85)",A.lineWidth=1.5,A.beginPath(),A.arc(L/2,D/2,7,0,Math.PI*2),A.moveTo(L/2-13,D/2),A.lineTo(L/2-9,D/2),A.moveTo(L/2+9,D/2),A.lineTo(L/2+13,D/2),A.stroke(),A.fillStyle="rgba(56,189,248,0.85)",A.font="bold 10px monospace",A.fillText("\u2708 FLYING \xB7 WASD \xB7 Q/E \xB7 drag to look \xB7 click to grab \xB7 Esc",12,D-92))};let na=(new URLSearchParams(location.search).get("module")||"").toLowerCase(),fn=new ct;i.add(fn);let gr=new Qt({color:16747036,transparent:!0,opacity:.85,blending:vn,depthWrite:!1}),bs=new Qt({color:3718648,transparent:!0,opacity:.6,blending:vn,depthWrite:!1}),qi=na.includes("bunker")?"cube":na.includes("orbit")?"dome":na.includes("aether")?"spectral":"ring",hi=null,Hs=[],br=null,Xi=[],xr=0;if(qi==="cube"){fn.position.set(0,2.5,7.2),fn.scale.setScalar(1.35),fn.add(new On(new Ur(new Wt(2.4,1.4,1.4)),gr)),hi=new tn(new Ze().setAttribute("position",new Et(new Float32Array(384),3)),bs),fn.add(hi);for(let A=0;A<12;A++){let L=new J(new Wt(.14,1,.14),new At({color:16747036,transparent:!0,opacity:.4,blending:vn,depthWrite:!1}));L.position.set(-1.05+A*.19,-.7,.55),fn.add(L),Hs.push(L)}}else if(qi==="dome"){br=new J(new Dt(o+.6,48,24,0,Math.PI*2,0,Math.PI/2),new At({color:2282478,transparent:!0,opacity:.05,side:An,depthWrite:!1,blending:vn})),i.add(br);let A=new On(new zr(new Dt(o+.6,24,8,0,Math.PI*2,0,Math.PI/2)),bs);A.material=bs.clone(),A.material.opacity=.12,i.add(A);for(let L=0;L<3;L++){let D=new tn(new Ze().setFromPoints(new ws(0,0,1.2+L*.5,1.2+L*.5).getPoints(96).map(k=>new R(k.x,0,k.y))),gr);D.rotation.set(.4*(L+1),L,0),fn.add(D)}fn.position.set(0,3.2,6.5),fn.scale.setScalar(.8)}else if(qi==="spectral"){fn.position.set(0,.6,7.4);for(let A=0;A<18;A++){let L=new tn(new Ze().setAttribute("position",new Et(new Float32Array(108),3)),A?bs:gr);fn.add(L),Xi.push(L)}}else{fn.position.set(0,3.1,6.8);for(let A=0;A<2;A++){let L=new tn(new Ze().setFromPoints(new ws(0,0,.9+A*.35,.9+A*.35).getPoints(96).map(D=>new R(D.x,D.y,0))),A?bs:gr);fn.add(L)}}let Di={cube:{w:2.2,h:.09,y:-1.25,z:.75},ring:{w:1.4,h:.05,y:0,z:.05},dome:{w:2.6,h:.1,y:-1.4,z:0},spectral:{w:8,h:.12,y:0,z:-.4}}[qi],Dn=64,ks=new ct;ks.position.set(0,Di.y,Di.z),fn.add(ks);let _r=(A,L)=>{let D=new tn(new Ze().setAttribute("position",new Et(new Float32Array(A*3),3)),L);return ks.add(D),D},bu=new Qt({color:16765562,transparent:!0,opacity:1,blending:vn,depthWrite:!1}),xu=new Qt({color:8246268,transparent:!0,opacity:.7,blending:vn,depthWrite:!1}),_u=new Qt({color:9741240,transparent:!0,opacity:.25,depthWrite:!1}),Hc=new Qt({color:3718648,transparent:!0,opacity:.35,blending:vn,depthWrite:!1}),po=_r(Dn,bu),T=_r(Dn,xu),B=_r(Dn,Hc);_r(2,_u).geometry.attributes.position.array.set([-Di.w/2,0,0,Di.w/2,0,0]);let W=new Ze;W.setAttribute("position",new Et(new Float32Array(Dn*2*3),3));let j=[];for(let A=0;A<Dn-1;A++){let L=A*2;j.push(L,L+1,L+2,L+1,L+3,L+2)}W.setIndex(j);let Ve=new At({color:16747036,transparent:!0,opacity:.18,side:An,blending:vn,depthWrite:!1});ks.add(new J(W,Ve));let qe=new Float32Array(Dn),He=new Float32Array(Dn),Je=A=>Di.w/2-Di.w*A/(Dn-1),Qe=A=>Math.max(-14,Math.min(14,A))*Di.h;function Tt(A){let L=window._respCurve,D=1-Math.exp(-A/.12),k=po.geometry.attributes.position.array,q=T.geometry.attributes.position.array,ge=W.attributes.position.array,ae=0;for(let oe=0;oe<Dn;oe++){let Q=L&&L.l&&L.l[Math.round(oe*(L.l.length-1)/(Dn-1))]||0,be=L&&L.r&&L.r[Math.round(oe*(L.r.length-1)/(Dn-1))]||0;qe[oe]+=(Q-qe[oe])*D,He[oe]+=(be-He[oe])*D,ae=Math.max(ae,Math.abs(qe[oe]-He[oe])),k.set([Je(oe),Qe(qe[oe]),.01],oe*3),q.set([Je(oe),Qe(He[oe]),-.01],oe*3),ge.set([Je(oe),0,0,Je(oe),Qe(qe[oe]),0],oe*6)}T.visible=ae>.3,po.geometry.attributes.position.needsUpdate=!0,T.geometry.attributes.position.needsUpdate=!0,W.attributes.position.needsUpdate=!0;let ye=(window._scope||{}).spec;if(ye&&ye.length){let oe=B.geometry.attributes.position.array;for(let Q=0;Q<Dn;Q++){let be=ye[Math.floor(Q*(ye.length-1)/(Dn-1))]??-90;oe.set([Je(Q),Math.max(-14,(be+60)/4)*Di.h,-.02],Q*3)}B.geometry.attributes.position.needsUpdate=!0}}Se.ribbon=()=>({l:Array.from(qe),visibleR:T.visible});function Pt(A,L){Tt(L),ks.rotation.y=-fn.rotation.y;let D=window._scope||{};if(fn.rotation.y=qi==="cube"?Math.sin(A*.3)*.35:qi==="ring"?A*.4:fn.rotation.y,qi==="dome"&&fn.children.forEach((k,q)=>{k.rotation.z+=L*(.2+q*.15)}),hi&&D.lr&&D.lr.length){let k=hi.geometry.attributes.position.array,q=128,ge=Math.max(1,Math.floor(D.lr.length/2/q));for(let ae=0;ae<q;ae++){let ye=D.lr[ae*ge*2]||0;k[ae*3]=-1.15+2.3*ae/(q-1),k[ae*3+1]=Math.max(-.65,Math.min(.65,ye*1.6)),k[ae*3+2]=Math.sin(ae*.2+A)*.15}hi.geometry.attributes.position.needsUpdate=!0}if(Hs.length&&D.spec&&Hs.forEach((k,q)=>{let ge=D.spec[Math.min(D.spec.length-1,q)]??-90,ae=Math.max(.05,(ge+70)/60);k.scale.y=ae,k.position.y=-.7+ae/2}),Xi.length&&D.spec&&(xr+=L)>.08){xr=0;for(let q=Xi.length-1;q>0;q--)Xi[q].geometry.attributes.position.array.set(Xi[q-1].geometry.attributes.position.array);let k=Xi[0].geometry.attributes.position.array;for(let q=0;q<36;q++){let ge=D.spec[Math.floor(q*D.spec.length/36)]??-90;k[q*3]=-4+8*q/35,k[q*3+1]=Math.max(0,(ge+72)/22),k[q*3+2]=0}Xi.forEach((q,ge)=>{let ae=q.geometry.attributes.position.array;for(let ye=0;ye<36;ye++)ae[ye*3+2]=ge*.35;q.geometry.attributes.position.needsUpdate=!0})}}let $e={"":[13938487,3718648],hypercar:[16747036,16761446],deco:[15317321,6213887],dome:[2282478,15235577],abyssal:[3003583,6333946],brass:[15904843,16245424],holo:[16498468,2282478],sunset:[16738842,3910143]};Se.setTheme=A=>{let[L,D]=$e[A]||$e[""];gr.color.setHex(L),bs.color.setHex(D),Ve.color.setHex(L),Hc.color.setHex(D),d.color.setHex(L),h.color.setHex(D),Se.themeRing=D,Hs.forEach(k=>k.material.color.setHex(L)),br&&br.material.color.setHex(D)},Se.setTheme(document.documentElement.getAttribute("data-theme")||""),Se.setHead=(A,L)=>{ft.rotation.y=-A*Math.PI/180,_t.rotation.x=-L*Math.PI/180*.6};let St=vn,It=new ct;It.visible=!1,i.add(It);let Ft=new De(16751150),wt=new De(16767392),Cn=[],Ke=[],hn=(A,L=Ft)=>{let D=new Qt({color:L,transparent:!0,opacity:A,blending:St,depthWrite:!1,fog:!1});return(L===Ft?Cn:L===wt?Ke:[]).push(D),D},Ut=hn(.3),Kn=hn(.34),Mi=hn(.5),ji=hn(.035),zs=hn(.85,wt),qt=hn(.7,wt),an=(A,L)=>{let D=[];for(let k=0;k<=A;k++)D.push(L(k/A*Math.PI*2));return new Ze().setFromPoints(D)};for(let A=0;A<8;A++){let L=new tn(an(96,D=>new R(Math.sin(D),Math.cos(D),0)),Ut);L.rotation.y=A/8*Math.PI,It.add(L)}let Ei=[];for(let A=-3;A<=3;A++){let L=A*22.5*Math.PI/180,D=new tn(new Ze().setAttribute("position",new Et(new Float32Array(291),3)),Kn);D.userData.lat=L,It.add(D),Ei.push(D)}let Jt=new On(new zr(new Hr(1.002,2)),ji);It.add(Jt);let Fi=new J(new Dt(1,48,32),new rn({uniforms:{c:{value:Ft},k:{value:1}},transparent:!0,depthWrite:!1,blending:St,vertexShader:"varying vec3 n; varying vec3 v; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); n = normalize(normalMatrix * normal); v = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:"uniform vec3 c; uniform float k; varying vec3 n; varying vec3 v; void main(){ float f = pow(1.0 - abs(dot(n, v)), 2.6); gl_FragColor = vec4(c * f * 0.9 * k, f * 0.55 * k); }"}));It.add(Fi);let Si=192,yr=new tn(new Ze().setAttribute("position",new Et(new Float32Array((Si+1)*3),3)),zs);It.add(yr);let kc=new tn(an(96,A=>new R(Math.cos(A),0,Math.sin(A))),qt);It.add(kc);let yu=[[1.22,.5,.3],[1.12,-.8,1.2],[1.3,1.2,2.1]].map(([A,L,D],k)=>{let q=new ct;q.rotation.set(L,D,.2*k),q.add(new tn(an(128,ae=>new R(Math.cos(ae)*A,0,Math.sin(ae)*A*.92)),Mi));let ge=[0,1,2].map(ae=>{let ye=new J(new Dt(.022,10,8),new At({color:wt,transparent:!0,blending:St,depthWrite:!1}));return ye.userData={r:A,ph:ae*2.1+k},q.add(ye),ye});return It.add(q),{g:q,sparks:ge,speed:.35+k*.17}}),sp=A=>{let L=new Float32Array(A*3);for(let D=0;D<A;D++){let k=new R().randomDirection();L.set([k.x,k.y,k.z],D*3)}return new Wn(new Ze().setAttribute("position",new Et(L,3)),new pi({color:wt,size:.018,transparent:!0,opacity:.6,blending:St,depthWrite:!1,fog:!1}))},zc=sp(220),Gc=sp(220);It.add(zc,Gc);let gg=new J(new Dt(.045,16,12),new At({color:16773584}));It.add(gg);let vu=new J(new Dt(.07,16,12),new At({color:Ft,transparent:!0,opacity:.28,blending:St,depthWrite:!1}));It.add(vu);let Mu=(()=>{let A=document.createElement("canvas");A.width=A.height=64;let L=A.getContext("2d"),D=L.createRadialGradient(32,32,0,32,32,32);return D.addColorStop(0,"rgba(255,255,255,1)"),D.addColorStop(.25,"rgba(255,255,255,0.45)"),D.addColorStop(1,"rgba(255,255,255,0)"),L.fillStyle=D,L.fillRect(0,0,64,64),new gn(A)})(),ia=new Map,rp=A=>{let L=(A.az||0)*Math.PI/180,D=(A.el||0)*Math.PI/180,k=Math.max(.5,A.dist||2),q=.3+.62*Math.min(1,Math.log(k/.5)/Math.log(64));return new R(q*Math.cos(D)*Math.sin(L),q*Math.sin(D),q*Math.cos(D)*Math.cos(L))};function bg(A,L){let D=new Set;A.forEach(k=>{let q=k.self?"self":"s"+k.slot;D.add(q);let ge=ia.get(q);if(!ge){let oe=k.self?wt:new De(8246268);ge={dot:new J(new Dt(k.self?.026:.02,12,8),new At({color:oe})),halo:new Da(new Dr({map:Mu,color:oe,transparent:!0,opacity:.7,blending:St,depthWrite:!1})),tether:new tn(new Ze().setAttribute("position",new Et(new Float32Array(6),3)),hn(.45,oe))},It.add(ge.dot,ge.halo,ge.tether),ia.set(q,ge)}let ae=rp(k);ge.obj=k,ge.pos=ae,ge.dot.position.copy(ae),ge.halo.position.copy(ae);let ye=Math.max(0,Math.min(1,((k.lufs??-40)+50)/44));ge.halo.scale.setScalar((k.self?.16:.12)*(1+.7*ye+.1*Math.sin(L*3+(k.slot||0)))),ge.tether.geometry.attributes.position.array.set([0,0,0,ae.x,ae.y,ae.z]),ge.tether.geometry.attributes.position.needsUpdate=!0});for(let[k,q]of ia)D.has(k)||(It.remove(q.dot,q.halo,q.tether),ia.delete(k))}function xg(A,L,D){let k=window._scope||{},q=k.spec||[],ge=0;if(q.length){for(let xe of q)ge+=Math.max(0,(xe+70)/60);ge/=q.length}Pu||(Mr.multiplyScalar(Math.pow(.04,L)),Mr.lengthSq()>1e-8&&up(Mr.x*L,Mr.y*L));let ae=new Nn().setFromAxisAngle(new R(0,1,0),Iu?0:Math.sin(A*.12)*.35);It.quaternion.copy(Cu).multiply(ae),Ei.forEach((xe,pe)=>{let Ie=xe.geometry.attributes.position.array,Ot=xe.userData.lat,tt=q.length?q[Math.min(q.length-1,Math.round(pe/(Ei.length-1)*(q.length-1)))]??-90:-90,st=1+.07*Math.max(0,Math.min(1,(tt+60)/50)),Gt=Math.cos(Ot)*st,bn=Math.sin(Ot);for(let Yn=0;Yn<=96;Yn++){let ui=Yn/96*Math.PI*2;Ie.set([Math.cos(ui)*Gt,bn,Math.sin(ui)*Gt],Yn*3)}xe.geometry.attributes.position.needsUpdate=!0});let ye=yr.geometry.attributes.position.array,oe=k.lr||[],Q=Math.max(1,Math.floor(oe.length/2/Si));for(let xe=0;xe<=Si;xe++){let pe=xe/Si*Math.PI*2,Ie=xe%Si*Q,Ot=0;if(oe.length){for(let Gt=0;Gt<Q;Gt++)Ot+=oe[(Ie+Gt)*2]||0;Ot/=Q}else Ot=Math.sin(pe*9+A*2)*.02;let tt=.55+.45*Math.cos(pe*2),st=1.04+Math.max(-.1,Math.min(.1,Ot*.3))*tt;ye.set([Math.cos(pe)*st,Math.max(-.12,Math.min(.12,Ot*.35))*tt,Math.sin(pe)*st],xe*3)}yr.geometry.attributes.position.needsUpdate=!0;let be=Math.sin(A*.7);kc.position.y=be,kc.scale.setScalar(Math.sqrt(Math.max(0,1-be*be))*1.004),qt.opacity=.25+.4*(1-Math.abs(be)),yu.forEach(xe=>{xe.g.rotation.y+=L*.05,xe.sparks.forEach(pe=>{let Ie=A*xe.speed+pe.userData.ph;pe.position.set(Math.cos(Ie)*pe.userData.r,0,Math.sin(Ie)*pe.userData.r*.92)})}),zc.material.opacity=.25+.35*(.5+.5*Math.sin(A*2.3)),Gc.material.opacity=.25+.35*(.5+.5*Math.sin(A*2.3+Math.PI)),Fi.material.uniforms.k.value=.8+.6*ge;let me=y[Se.globeStyle]?"glass":Se.globeStyle;me!=="glass"&&(Ut.opacity=.26+.25*ge),vu.scale.setScalar(1+.6*ge+.08*Math.sin(A*4)),bg(D,A),me!=="wire"&&(yg(A,L,D),Mg(A,L,me)),hp()}let Ki=new ct;It.add(Ki);let Eu=new J(new Dt(.985,48,32),new rn({uniforms:{c:{value:Ft},t:{value:0}},transparent:!0,depthWrite:!1,side:wn,vertexShader:"varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform vec3 c; uniform float t; varying vec3 p; void main(){ float h = clamp(p.y * 0.5 + 0.5, 0.0, 1.0); float caust = 0.5 + 0.5 * sin(p.x * 11.0 + t * 1.3) * sin(p.z * 9.0 - t * 1.1); vec3 col = mix(c * 0.02, c * 0.2, pow(h, 2.2)) + c * 0.08 * caust * h * h; gl_FragColor = vec4(col, 0.4); }"}));Ki.add(Eu);let Su=[-.35,0,.3].map((A,L)=>{let D=new ns(.22+L*.05,1.7,24,1,!0);D.translate(0,-.85,0);let k=new J(D,new At({color:wt,transparent:!0,opacity:.05,blending:St,depthWrite:!1,side:An}));return k.position.set(A,.98,.1*L),k.rotation.z=A*.6,Ki.add(k),k}),ni=96,_g=[0,1,2,3,4].map(A=>{let L=new tn(new Ze().setAttribute("position",new Et(new Float32Array((ni+1)*3),3)),hn(A?.45-A*.07:1,A?Ft:wt));return Ki.add(L),L}),mo=[],Tu=70,ap=new Float32Array(Tu*3),op=[];for(let A=0;A<Tu;A++){let L=Math.random()*6.28,D=Math.sqrt(Math.random())*.75;op.push([Math.cos(L)*D,Math.sin(L)*D,Math.random()*2-1,.08+Math.random()*.12])}let wu=new Wn(new Ze().setAttribute("position",new Et(ap,3)),new pi({color:wt,size:.02,transparent:!0,opacity:.55,blending:St,depthWrite:!1,fog:!1}));Ki.add(wu);let Vc=new Map;function yg(A,L,D){Eu.material.uniforms.t.value=A,Su.forEach((oe,Q)=>oe.material.opacity=.016+.012*Math.sin(A*.6+Q*2));let k=(window._scope||{}).lr||[],q=new Float32Array(ni+1),ge=Math.max(1,Math.floor(k.length/2/ni));for(let oe=0;oe<=ni;oe++){let Q=0;if(k.length){let be=oe%ni*ge;for(let me=0;me<ge;me++){let xe=k[(be+me)*2]||0;Math.abs(xe)>Math.abs(Q)&&(Q=xe)}}else Q=.04*Math.sin(oe/ni*6.28*5+A*2);q[oe]=Q}let ae=new Float32Array(ni+1);for(let oe=0;oe<1;oe++){for(let Q=0;Q<=ni;Q++){let be=0;for(let me=-2;me<=2;me++)be+=q[(Q+me+ni)%ni];ae[Q]=be/5}q.set(ae)}for(let oe=0;oe<=ni;oe++)q[oe]=Math.tanh(q[oe]*3)*.26;q[ni]=q[0],mo.unshift(q),mo.length>24&&mo.pop(),_g.forEach((oe,Q)=>{let be=mo[Math.min(mo.length-1,Q*4)],me=oe.geometry.attributes.position.array,xe=Q*.035*(Q%2?1:-1);for(let pe=0;pe<=ni;pe++){let Ie=pe/ni*Math.PI*2+A*.15+Q*.08,Ot=be[pe]*(1-Q*.12),tt=.97-Math.abs(Ot)*.25+Q*.012;me.set([Math.cos(Ie)*tt,Ot+xe,Math.sin(Ie)*tt],pe*3)}oe.geometry.attributes.position.needsUpdate=!0});for(let oe=0;oe<Tu;oe++){let Q=op[oe];Q[2]+=L*Q[3],Q[2]>.95&&(Q[2]=-.95);let be=Math.sqrt(Math.max(0,.9-Q[2]*Q[2]));ap.set([Q[0]*be+Math.sin(A+oe)*.01,Q[2],Q[1]*be],oe*3)}wu.geometry.attributes.position.needsUpdate=!0;let ye=new Set;D.forEach(oe=>{let Q=oe.self?"self":"s"+oe.slot;ye.add(Q);let be=oe.creature>0&&N[oe.creature]?N[oe.creature]:Bt(oe),me=ke(oe),xe=Vc.get(Q);if(!xe||xe.kind!==be){xe&&Ki.remove(xe.group);let Ie=G(be,me);xe={group:Ie.group,parts:Ie.parts,kind:be,pos:null},Ki.add(xe.group),Vc.set(Q,xe)}xe.obj=oe,it(xe,A,L);let pe=rp(oe).multiplyScalar(.92);pe.y+=Math.sin(A*1.1+(oe.slot||0))*.03,xe.group.position.copy(pe),xe.group.scale.setScalar((oe.self?.3:.24)*(.85+.3*Math.max(0,Math.min(1,((oe.lufs??-40)+50)/44)))),xe.group.rotation.y=A*.4+(oe.slot||0)});for(let[oe,Q]of Vc)ye.has(oe)||(Ki.remove(Q.group),Vc.delete(oe))}let go=420,Au=new Float32Array(go*3),Ru=new Float32Array(go*3),Wc=[];for(let A=0;A<go;A++)Wc.push([Math.random(),Math.random(),Math.random(),Math.random()]);let bo=new Ze;bo.setAttribute("position",new Et(Au,3)),bo.setAttribute("color",new Et(Ru,3));let qc=new Wn(bo,new pi({size:.03,map:Mu,vertexColors:!0,transparent:!0,opacity:.9,blending:St,depthWrite:!1,fog:!1})),Xc=new Ze;Xc.setAttribute("position",new Et(new Float32Array(960),3));let cp=new On(Xc,new Qt({color:12575999,transparent:!0,opacity:.55,blending:St,depthWrite:!1,fog:!1})),xo=[0,1,2,3,4,5].map(A=>{let L=new J(new Dt(1,28,20),new At({color:16734751,transparent:!0,opacity:.85,blending:St,depthWrite:!1}));return L.userData={ph:A*1.7,sp:.18+A*.03,x:(Math.random()-.5)*.7,z:(Math.random()-.5)*.5,r:.12+Math.random()*.13},L}),_o=xo.map(A=>new Da(new Dr({map:Mu,color:16742954,transparent:!0,opacity:.6,blending:St,depthWrite:!1}))),sa=new ct;sa.add(qc,cp,...xo,..._o),Ki.add(sa);let vg=(A,L,D,k)=>{let q=A*6.283,ge=Math.acos(2*L-1),ae=Math.cbrt(D)*k;return[ae*Math.sin(ge)*Math.cos(q),ae*Math.cos(ge),ae*Math.sin(ge)*Math.sin(q)]},vr=0;function Mg(A,L,D){let k=(window._scope||{}).spec||[],q=0;if(k.length){for(let ge of k)q+=Math.max(0,(ge+70)/60);q/=k.length}if(vr+=(q-vr)*.15,qc.visible=D==="stars"||D==="fire",cp.visible=D==="rain",xo.forEach((ge,ae)=>ge.visible=_o[ae].visible=D==="lava"),D==="stars"){qc.material.size=.045;for(let ge=0;ge<go;ge++){let[ae,ye,oe,Q]=Wc[ge],be=vg(ae,ye,oe,.93);Au.set(be,ge*3);let me=.45+.55*Math.max(0,Math.sin(A*(1.5+Q*3)+Q*40))*(.6+vr);Ru.set([me*(.75+Q*.25),me*.85,me],ge*3)}sa.rotation.y+=L*(.03+vr*.2)}else if(D==="fire"){qc.material.size=.11,sa.rotation.y=0;for(let ge=0;ge<go;ge++){let ae=Wc[ge];ae[1]+=L*(.25+ae[3]*.35)*(.6+vr*2.2),ae[1]>1&&(ae[1]=0,ae[0]=Math.random(),ae[2]=Math.random());let ye=ae[1],oe=-.85+ye*1.6,Q=.42*(1-ye*.75)*Math.sqrt(ae[2]),be=ae[0]*6.283+A*.6+ye*3;Au.set([Math.cos(be)*Q+Math.sin(A*3+ge)*.02,oe,Math.sin(be)*Q],ge*3);let me=1-ye;Ru.set([1*me+.3,.75*me*me+.05,.25*me*me*me],ge*3)}}else if(D==="rain"){sa.rotation.y=0;let ge=Xc.attributes.position.array;for(let ae=0;ae<160;ae++){let ye=Wc[ae];ye[1]-=L*(1.1+ye[3]*.8)*(.8+vr*1.5),ye[1]<0&&(ye[1]=1,ye[0]=Math.random(),ye[2]=Math.random());let oe=(ye[0]-.5)*1.5,Q=(ye[2]-.5)*1.5,be=Math.sqrt(Math.max(0,.85-oe*oe-Q*Q)),me=-be+ye[1]*2*be;if(be<=0){ge.set([0,0,0,0,0,0],ae*6);continue}ge.set([oe,me,Q,oe-.01,me+.09,Q],ae*6)}Xc.attributes.position.needsUpdate=!0}else D==="lava"&&(sa.rotation.y=0,xo.forEach((ge,ae)=>{let ye=ge.userData,oe=Math.sin(A*ye.sp+ye.ph)*.55,Q=1+.12*Math.sin(A*1.3+ye.ph)+vr*.35;ge.position.set(ye.x*Math.cos(oe),oe,ye.z),ge.scale.set(ye.r*Q,ye.r*(1.15+.2*Math.sin(A*.9+ae)),ye.r*Q),_o[ae].position.copy(ge.position),_o[ae].scale.setScalar(ye.r*4.5)}));(D==="stars"||D==="fire")&&(bo.attributes.position.needsUpdate=!0,bo.attributes.color.needsUpdate=!0)}let lp={glass:null,stars:725040,fire:2755586,lava:1705488,rain:792612};Se.globeStyle="glass";function hp(){let A=y[Se.globeStyle]?"glass":Se.globeStyle,L=A!=="wire";Eu.material.uniforms.c.value=lp[A]?new De(lp[A]).multiplyScalar(3):Ft,Su.forEach(D=>D.visible=A==="glass"||A==="rain"),xo.forEach(D=>D.material.color.copy(Ft).lerp(new De(16726544),.5)),_o.forEach(D=>D.material.color.copy(Ft)),Ki.visible=L,Jt.visible=kc.visible=yr.visible=!L,yu.forEach(D=>D.g.visible=!L),Ut.opacity=L?.07:.3,Kn.opacity=L?.06:.34,zc.visible=Gc.visible=!L;for(let D of ia.values())D.dot.visible=D.tether.visible=!L;Le()}Se.setGlobeStyle=A=>{Se.globeStyle=["glass","wire","stars","fire","lava","rain",...Object.keys(y)].includes(A)?A:"glass",hp()};let Cu=new Nn,Mr=new he,Pu=!1,Iu=!1;function up(A,L){let D=new R(0,1,0).applyQuaternion(e.quaternion),k=new R(1,0,0).applyQuaternion(e.quaternion),q=new Nn().setFromAxisAngle(D,A).multiply(new Nn().setFromAxisAngle(k,L));Cu.premultiply(q).normalize()}Se.globeRotate=(A,L,D)=>{if(D==="start"){Pu=!0,Mr.set(0,0),Iu=!0;return}if(D==="end"){Pu=!1;return}let k=.009;up(A*k,L*k),Mr.set(A*k*30,L*k*30)},Se.globeReset=()=>{Cu.identity(),Mr.set(0,0),Iu=!1};let Eg=[n.strength,n.radius,n.threshold];Se.globe=!1,Se.setGlobe=A=>{Se.globe=!!A,It.visible=Se.globe,[c,g,ft,fn,ht,Ce].forEach(L=>L.visible=!Se.globe),Se.globe?(n.strength=1.15,n.radius=.55,n.threshold=.05,i.fog=null):([n.strength,n.radius,n.threshold]=Eg,i.fog=new Js(329483,.045)),Le()},Se.setGlobeColour=(A,L)=>{Ft.setHex(A),wt.set(L!==void 0?L:new De(A).lerp(new De(16777215),.55)),Cn.forEach(D=>D.color.copy(Ft)),Ke.forEach(D=>D.color.copy(wt)),[wu,zc,Gc].forEach(D=>D.material.color.copy(wt)),Su.forEach(D=>D.material.color.copy(wt)),vu.material.color.copy(Ft),yu.forEach(D=>D.sparks.forEach(k=>k.material.color.copy(wt)))},document.documentElement.classList.contains("plate-on")&&(Se.setGlobe(!0),window.applyGlobeLook&&window.applyGlobeLook());let Lu=[],dp=performance.now(),Du=0,jc=0,yo=0,fp=0;Se.render=()=>{let A=performance.now(),L=Math.min(.1,(A-dp)/1e3),D=A/1e3;dp=A,Du++,jc+=L,jc>=1&&(Se.fps=Math.round(Du/jc),Du=0,jc=0);let k=Se.quality;k==="auto"?(yo=L>1/35?yo+L:Math.max(0,yo-L*.5),yo>2&&(Se.lowQuality=!0),yo===0&&Se.fps>55&&(Se.lowQuality=!1)):Se.lowQuality=k==="low";let q=ta.clientWidth||560,ge=ta.clientHeight||360,ae=Se.lowQuality?1:Math.min(2,window.devicePixelRatio||1);dn.getPixelRatio()!==ae&&dn.setPixelRatio(ae);let ye=dn.getSize(new he);(ye.x!==q||ye.y!==ge)&&(dn.setSize(q,ge,!1),t.setSize(q,ge)),t.setPixelRatio(ae),Be(L),Mt(L);let oe=ln.objects();Oe(oe);for(let tt of X.values())it(tt,D,L),tt.group.visible=tt.parts.shadow.visible=tt.parts.heightLine.visible=!Se.globe;Se.globe&&xg(D,L,oe),Lu=Se.globe?[]:ln.findClashes(oe);let Q=ln.state(),be=ln.rack()||{};re.visible=Ne.visible=Q.binaural_mode>.5;let me=be.roomDims?be.roomDims.join(","):"";if(me!==Me){Me=me;let tt=[];if(be.roomDims){let[st,Gt,bn]=be.roomDims,Yn=-st/2,ui=st/2,Er=-.4*Gt,Kc=.6*Gt,mp=[[Yn,0,Er],[ui,0,Er],[ui,0,Kc],[Yn,0,Kc],[Yn,bn,Er],[ui,bn,Er],[ui,bn,Kc],[Yn,bn,Kc]].map(Gs=>new R(...ln.mapRoomPoint(Gs[0],Gs[1]-1.2,Gs[2])).setY(ln.mapRoomPoint(Gs[0],Gs[1]-1.2,Gs[2])[1]+1.2*.35));[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]].forEach(([Gs,Sg])=>tt.push(mp[Gs],mp[Sg]))}ht.geometry.dispose(),ht.geometry=new Ze().setFromPoints(tt)}let xe=ln.pathPoints(),pe=JSON.stringify(xe);if(pe!==dt){dt=pe;let tt=xe.map(st=>new R(...ln.worldPos(st[0],st[1],st[2])).add(new R(0,.15,0)));if(Ce.geometry.dispose(),tt.length>1){let st=new is(tt,!ln.isDrawingPath());Ce.geometry=new Ze().setFromPoints(st.getPoints(tt.length*12)),Ce.computeLineDistances()}else Ce.geometry=new Ze}Ce.material.dashOffset=-D*.6,fe.forEach(tt=>i.remove(tt)),fe.length=0,Lu.forEach(tt=>{let st=Ye(tt.a),Gt=Ye(tt.b);if(!st||!Gt)return;let bn=[];for(let ui=0;ui<=12;ui++){let Er=st.group.position.clone().lerp(Gt.group.position,ui/12);ui>0&&ui<12&&Er.add(new R((Math.random()-.5)*.18,(Math.random()-.5)*.18,(Math.random()-.5)*.18)),bn.push(Er)}let Yn=new tn(new Ze().setFromPoints(bn),ee);i.add(Yn),fe.push(Yn)});let Ie=se||ln.heldObject();_e.visible=Se.flying||!!Ie;let Ot=Ie?1:0;if(Pe.forEach((tt,st)=>tt.rotation.x=ei.lerp(tt.rotation.x,Ot*1.2+Math.sin(D*2+st)*.03,.25)),Ge.rotation.y=ei.lerp(Ge.rotation.y,Ot*.8,.25),lt.visible=!!Ie,Ie){let tt=Ye(Ie);if(tt){let st=_e.getWorldPosition(new R);lt.geometry.attributes.position.array.set([st.x,st.y,st.z,tt.group.position.x,tt.group.position.y,tt.group.position.z]),lt.geometry.attributes.position.needsUpdate=!0}}if(se&&A-fp>33){fp=A;let tt=new R;e.getWorldDirection(tt);let st=e.position.clone().addScaledVector(tt,Re);st.y-=.15,ln.move(se,Bc(st))}if(Pt(D,L),n.enabled=!Se.lowQuality,g.rotation.y+=L*.004,dn.xr.isPresenting){dn.render(i,e);let tt=dn.xr.getCamera(),st=new Ri().setFromQuaternion(tt.quaternion,"YXZ");A-pp>33&&(pp=A,Se.onXrPose&&Se.onXrPose(-st.y*180/Math.PI,st.x*180/Math.PI))}else t.render(L)};let pp=0,ra=null;Se.xrSupported=async()=>{try{return!!(navigator.xr&&await navigator.xr.isSessionSupported("immersive-vr"))}catch{return!1}},Se.enterVr=async()=>ra?(await ra.end(),!1):(ra=await navigator.xr.requestSession("immersive-vr",{optionalFeatures:["local-floor","bounded-floor"]}),dn.xr.enabled=!0,dn.xr.setReferenceSpaceType("local-floor"),await dn.xr.setSession(ra),e.position.set(0,1.6,4.5),dn.setAnimationLoop(()=>Se.render()),ra.addEventListener("end",()=>{ra=null,dn.setAnimationLoop(null),dn.xr.enabled=!1,Se.onXrEnd&&Se.onXrEnd()}),!0)}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
